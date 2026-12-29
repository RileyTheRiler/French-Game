import { speak } from '../utils/deviceSpeech';
import { languages } from './model';
import { SPEECH_CACHE as CACHE, manifest, fullDownload, fromCache, obtain, readClip } from './speechPacks';

let active;

export async function offlineInfo(lang) {
    const { files, bytes } = await fullDownload(lang);
    const available = await Promise.all(files.map(async name=>!!(await fromCache(name))));
    return { megabytes:(bytes/1e6).toFixed(1), ready:available.every(Boolean) };
}

// Only retire earlier downloads for this language once the replacement
// has finished. An interrupted download can still be resumed. Leave the
// service worker, other courses and all learner data alone.
async function retirePreviousAudio(lang, files, signal) {
    const current = new Set(files);
    const cache = await caches.open(CACHE);
    for (const request of await cache.keys()) {
        if (signal.aborted) return;
        const url = new URL(request.url);
        if (url.origin !== location.origin || url.search) continue;
        const match = url.pathname.match(/^\/speech\/((fr|es)-[a-f0-9]{12}\.bin)$/);
        if (match?.[2] === lang && !current.has(match[1])) await cache.delete(request);
    }
}

export async function storeSpeech(lang, progress, signal) {
    const { files } = await fullDownload(lang);
    for (const [index, name] of files.entries()) {
        if (signal.aborted) return;
        await obtain(name, true);
        progress(Math.round(100*(index+1)/files.length));
    }
    if (!signal.aborted) {
        // Storage cleanup is optional. Do not report a failed download if
        // this browser blocks cache enumeration.
        await retirePreviousAudio(lang, files, signal).catch(() => {});
    }
}

// A timed game must not charge for listening, including via the word inspector.
export const hasActiveExample = () => Boolean(active);

function releaseClip(take) {
    if (take.audio) {
        take.audio.onended = null;
        take.audio.onloadedmetadata = null;
        take.audio.pause();
        take.audio.removeAttribute('src');
        take.audio = null;
    }
    if (take.url) URL.revokeObjectURL(take.url);
    take.url = null;
}

export function stopExample() {
    const prior = active;
    active = undefined;
    if (prior) {
        releaseClip(prior);
        prior.onStop?.();
    }
    window.speechSynthesis?.cancel();
}

export async function playExample(text, lang, { rate=0.92, offlineOnly=false, secondVoice=false, pitch, onStart, onError, onEnd, onStop } = {}) {
    const take = {text,lang,secondVoice,offlineOnly,onStop};
    const prior = active;
    // A speed change on a playing recording needs only a rewind. Transfer
    // ownership before stopping the previous request. Never share a pending
    // play promise, a device voice or another speaker's recording.
    if (prior?.started && prior.audio && !prior.audio.ended && !prior.audio.error &&
        prior.text===text && prior.lang===lang && prior.secondVoice===secondVoice && prior.offlineOnly===offlineOnly) {
        take.audio = prior.audio;
        take.url = prior.url;
        prior.audio = prior.url = null;
    }
    stopExample();
    active = take;
    const fail = event => {
        if (active !== take) return;
        stopExample();
        onError?.(event);
    };
    // A media duration may still be unknown when playback begins. Report
    // the actual source separately, including when a device retries a clip.
    const start = source => {
        if (active!==take) return;
        const seconds = source==='device' ? null : take.audio.duration / take.audio.playbackRate;
        onStart?.(Number.isFinite(seconds)&&seconds>0 ? seconds : null, source);
    };
    const end = () => {
        if (active!==take) return;
        stopExample();
        onEnd?.();
    };
    try {
        if (take.audio) {
            take.audio.currentTime = 0;
        } else {
            const { clips, files } = await manifest(lang,secondVoice);
            if (active !== take) return;
            const key = text.normalize('NFC').trim().toLowerCase();
            if (!Object.hasOwn(clips,key)) throw new Error('Unlisted word');
            const [number, from, size] = clips[key];
            const clip = await readClip(files[number],from,size,offlineOnly);
            if (active !== take) return;
            take.url = URL.createObjectURL(clip);
            take.audio = new Audio(take.url);
        }
        const player = take.audio;
        const speed = Math.max(.5,Math.min(1.5,rate/.92));
        // Setting a non-default rate while WebKit is still opening an
        // MP3 can stall the media pipeline before it reports metadata.
        if (speed!==1 && player.readyState===0) {
            player.onloadedmetadata = () => {
                if (active!==take) return;
                player.onloadedmetadata = null;
                player.playbackRate = speed;
            };
        } else {
            player.playbackRate = speed;
        }
        player.preservesPitch = true;
        player.onended = end;
        await player.play();
        if (active !== take) return;
        take.started = true;
        start(secondVoice?'B':'A');
    } catch {
        if (active !== take) return;
        releaseClip(take);
        // A device voice cannot stand in for a specific second speaker.
        if (secondVoice) return fail();
        // A new word or an uncached clip can still use the device voice.
        try {
            if (!speak(text, languages[lang].voice, { rate, pitch, offlineOnly, onError:fail, onStart:()=>start('device'), onEnd:end, explicit:true })) fail();
        } catch { fail(); }
    }
}
