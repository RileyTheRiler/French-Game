import { speak } from '../utils/audio';
import { languages } from './model';

// The app ships complete MP3 files packed together to avoid thousands of
// individual requests. Clip boundaries are byte offsets, never seek times.
const packPath = name => '/speech/' + name;
const CACHE = 'lingolift-speech-v1';
const manifest = async lang => (await (lang === 'es'
    ? import('./data/es-speech.json')
    : import('./data/fr-speech.json'))).default;
let active;

async function fromCache(name) {
    try {
        // Workbox appends a revision parameter to its starter pack keys.
        return await caches.match(packPath(name), { ignoreSearch: true });
    } catch { return null; }
}

async function obtain(name, keep = false) {
    const hit = await fromCache(name);
    if (hit) return hit;
    const url = packPath(name);
    const response = await fetch(url);
    if (!response.ok || response.headers.get('content-type')?.includes('text/html')) {
        throw new Error('Lesson audio unavailable');
    }
    try {
        const cache = await caches.open(CACHE);
        await cache.put(url, response.clone());
    } catch (error) {
        if (keep) throw error;
    }
    return response;
}

export async function offlineInfo(lang) {
    const { files, bytes } = await manifest(lang);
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
    const { files } = await manifest(lang);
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

export function stopExample() {
    const prior = active;
    active = undefined;
    prior?.onStop?.();
    if (prior?.audio) {
        prior.audio.pause();
        prior.audio.removeAttribute('src');
        prior.audio.load();
    }
    if (prior?.url) URL.revokeObjectURL(prior.url);
    window.speechSynthesis?.cancel();
}

export async function playExample(text, lang, { rate=0.92, onStart, onError, onEnd, onStop } = {}) {
    stopExample();
    const take = {onStop};
    active = take;
    const fail = event => {
        if (active !== take) return;
        stopExample();
        onError?.(event);
    };
    const start = () => {
        if (active===take) onStart?.(take.audio?.duration / take.audio?.playbackRate || null);
    };
    const end = () => {
        if (active!==take) return;
        stopExample();
        onEnd?.();
    };
    try {
        const { clips, files } = await manifest(lang);
        const key = text.normalize('NFC').trim().toLowerCase();
        if (!Object.hasOwn(clips,key)) throw new Error('Unlisted word');
        const [number, from, size] = clips[key];
        const response = await obtain(files[number]);
        const pack = await response.blob();
        if (active !== take) return;
        if (pack.size<from+size) throw new Error('Truncated speech file');
        take.url = URL.createObjectURL(pack.slice(from,from+size,'audio/mpeg'));
        const player = take.audio = new Audio(take.url);
        player.playbackRate = Math.max(.5,Math.min(1.5,rate/.92));
        player.preservesPitch = true;
        player.onended = end;
        await player.play();
        start();
    } catch {
        if (active !== take) return;
        if (take.url) URL.revokeObjectURL(take.url);
        take.url = null;
        // A new word or an uncached clip can still use the device voice.
        try {
            if (!speak(text, languages[lang].voice, { rate, onError:fail, onStart:start, onEnd:end, explicit:true })) fail();
        } catch { fail(); }
    }
}
