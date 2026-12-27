import { extract, manifest, obtain } from './speechPacks';

// All course clips are independent 40 kb/s CBR mono MP3s with no file tags.
// Join complete clips into one seekable object URL. A phone then needs a single
// user gesture, and pausing or changing speed never drifts from the captions.
export function cueSheet(transcript, { files, clips }) {
    let bytes = 0;
    return transcript.map(({ text }) => {
        const key = text.trim().normalize('NFC').toLowerCase();
        if (!Object.hasOwn(clips, key)) throw new Error('Missing scene recording');
        const [pack, from, size] = clips[key];
        const start = bytes / 5000;
        bytes += size;
        return { file: files[pack], from, size, start, end: bytes / 5000 };
    });
}

export async function loadScene(clip) {
    const cues = cueSheet(clip.transcript, await manifest(clip.lang));
    const files = new Map();
    for (const { file } of cues) {
        if (!files.has(file))
            files.set(
                file,
                obtain(file).then((response) => response.blob())
            );
    }
    const takes = await Promise.all(
        cues.map(async ({ file, from, size }) => extract(await files.get(file), from, size))
    );
    return { cues, audio: new Blob(takes, { type: 'audio/mpeg' }) };
}

export function lineAt(cues, seconds) {
    const index = cues.findIndex((cue) => seconds < cue.end);
    return index === -1 ? cues.length - 1 : index;
}

export function clockTime(seconds) {
    const time = Math.floor(seconds);
    return Math.floor(time / 60) + ':' + String(time % 60).padStart(2, '0');
}
