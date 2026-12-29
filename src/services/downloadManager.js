import { getVocabularyByCategory } from '../data/vocabulary';
import { beforeEt, beforeSucre, contextualEnding, liaisonSound, phraseTokens } from '../pronunciation/tokenize';
import { extract, manifest, slicePath, topicSource } from '../learning/speechPacks';

const cacheName = (category) => 'lingolift-topic-fr-' + category;

// Study mode offers the headword, a sentence and inspection of each word.
// Collect all three, including the examples for silent or linked endings.
export async function categoryClips(category) {
    const words = getVocabularyByCategory(category);
    if (!words.length) return [];
    const texts = new Set();
    for (const word of words) {
        for (const phrase of [word.french, word.example?.french].filter(Boolean)) {
            const line = phrase.normalize('NFC').trim().toLowerCase();
            texts.add(line);
            for (const { word: token, next } of phraseTokens(line)) {
                texts.add(token);
                if (contextualEnding(token, next) || liaisonSound(token, next) ||
                    beforeEt(token, next) || beforeSucre(token, next)) texts.add(token + ' ' + next);
            }
        }
    }
    const { files, clips } = await manifest('fr');
    return [...texts].map((text) => {
        if (!Object.hasOwn(clips, text)) throw new Error('Unlisted topic audio');
        const [index, from, size] = clips[text];
        const file = files[index];
        return { file, from, size, path: slicePath(file, from, size) };
    });
}

async function paths(cache) {
    return new Set((await cache.keys()).map((request) => new URL(request.url).pathname));
}

export async function isCategoryDownloaded(category) {
    if (!globalThis.caches || !(await caches.has(cacheName(category)))) return false;
    const clips = await categoryClips(category);
    const present = await paths(await caches.open(cacheName(category)));
    return clips.length > 0 && clips.every((clip) => present.has(clip.path));
}

export async function downloadCategoryAssets(category, onProgress) {
    const clips = await categoryClips(category);
    if (!clips.length || !globalThis.caches) throw new Error('Topic unavailable');
    const cache = await caches.open(cacheName(category));
    const present = await paths(cache);
    let completed = 0;
    for (const file of new Set(clips.map((clip) => clip.file))) {
        let pack;
        for (const clip of clips.filter((c) => c.file === file)) {
            if (!present.has(clip.path)) {
                pack ??= await topicSource(file);
                await cache.put(clip.path, new Response(extract(pack, clip.from, clip.size)));
            }
            onProgress?.(++completed / clips.length);
        }
    }
    // An interrupted upgrade leaves the older clips in place until all
    // replacements have arrived. Never delete the main pack or another topic.
    const needed = new Set(clips.map((clip) => clip.path));
    for (const path of present) if (!needed.has(path)) await cache.delete(path);
    return true;
}

export async function deleteCategoryAssets(category) {
    return globalThis.caches?.delete(cacheName(category));
}
