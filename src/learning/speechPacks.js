// A pack contains complete MP3 files. Clip boundaries are byte offsets,
// never seek times. Names include the pack digest, so an old topic cannot
// satisfy a request for a changed example.
export const SPEECH_CACHE = 'lingolift-speech-v1';
export const packPath = (name) => '/speech/' + name;
export const slicePath = (name, from, size) => `/speech/clips/${name}-${from}-${size}.mp3`;
export const manifest = async (lang, secondVoice = false) => {
    if (secondVoice) return (await (lang === 'es'
        ? import('./data/es-contrasts.json') : import('./data/fr-contrasts.json'))).default;
    return (await (lang === 'es' ? import('./data/es-speech.json') : import('./data/fr-speech.json'))).default;
};

// A full download includes both voices. Individual topics use the main
// voice. The opening activities also include a few second-voice examples.
export async function fullDownload(lang) {
    const [main,other] = await Promise.all([manifest(lang),manifest(lang,true)]);
    return {files:[...main.files,...other.files],bytes:main.bytes+other.bytes};
}

async function match(url) {
    try {
        // Workbox appends a revision parameter to its starter pack keys.
        return await caches.match(url, { ignoreSearch: true });
    } catch {
        return null;
    }
}
export const fromCache = (name) => match(packPath(name));

async function requestPack(name) {
    const response = await fetch(packPath(name));
    if (!response.ok || response.headers.get('content-type')?.includes('text/html')) {
        throw new Error('Lesson audio unavailable');
    }
    return response;
}

// When extracting one topic only keep its MP3 slices in browser storage.
export async function topicSource(name) {
    const response = (await fromCache(name)) || (await requestPack(name));
    return response.blob();
}

export async function obtain(name, keep = false, offlineOnly = false) {
    const hit = await fromCache(name);
    if (hit) return hit;
    if (offlineOnly) throw new Error('Lesson audio not downloaded');
    const response = await requestPack(name);
    try {
        const cache = await caches.open(SPEECH_CACHE);
        await cache.put(packPath(name), response.clone());
    } catch (error) {
        if (keep) throw error;
    }
    return response;
}

export function extract(pack, from, size) {
    if (pack.size < from + size) throw new Error('Truncated speech file');
    return pack.slice(from, from + size, 'audio/mpeg');
}

export const comparisonPath = '/speech/comparisons.json';
let examples;
const recordings=new Map();

// Only inspect the installed copy. On a page without a service worker,
// or with an interrupted install, the original course packs still work.
// Each key contains the source pack digest, offset and exact clip length.
async function comparison(path, size) {
    if (!examples) {
        const index = await match(comparisonPath);
        if (!index) return;
        const first = await index.json();
        examples = [first,...(Array.isArray(first.additions) ? first.additions : [])];
    }
    const group = examples.find(g=>Object.hasOwn(g?.offsets??{},path));
    if (!group || !/^\/speech\/comparisons-[a-f0-9]{12}\.bin$/.test(group.file)) return;
    const start = group.offsets[path];
    if (!Number.isSafeInteger(start) || start < 0 || start + size > group.bytes) return;
    let pack = recordings.get(group.file);
    if (!pack) {
        const response = await match(group.file);
        if (!response) return;
        pack = await response.blob();
        if (pack.size !== group.bytes) return;
        recordings.set(group.file,pack);
    }
    return extract(pack, start, size);
}

export async function readClip(name, from, size, offlineOnly) {
    const path = slicePath(name, from, size);
    const cached = await match(path);
    if (cached) {
        const clip = await cached.blob();
        if (clip.size === size) return clip;
    }
    const example = await comparison(path, size).catch(() => null);
    if (example) return example;
    const response = await obtain(name, false, offlineOnly);
    return extract(await response.blob(), from, size);
}
