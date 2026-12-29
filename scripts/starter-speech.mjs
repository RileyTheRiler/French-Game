import { readFileSync } from 'node:fs';
import { pictureLines } from '../src/learning/growth/picturePhrases.js';
import { stickerLines } from '../src/learning/stickers/lines.js';
import { phraseTokens } from '../src/pronunciation/tokenize.js';
import { slicePath } from '../src/learning/speechPacks.js';

// A short conversation can draw from many optional packs. Precache the same
// small MP3 slices used by topic downloads, without shipping the rest of them.
export function starterSpeech() {
    return {
        name:'starter-speech',
        apply:'build',
        generateBundle() {
            const samples=JSON.parse(readFileSync(new URL('../src/learning/growth/firstReports.json',import.meta.url),'utf8'));
            for (const lang of ['fr','es']) {
                const index = JSON.parse(readFileSync(new URL(`../src/learning/data/${lang}-speech.json`,import.meta.url),'utf8'));
                const packs = new Map();
                // The journal also names the noun by itself. In French the
                // clip for “l’eau” does not cover the separate word “eau”.
                const keys = new Set(Object.values(samples[lang].items).map(item=>item.word));
                for (const line of [...stickerLines(lang),...pictureLines(lang)]) {
                    const key = line.toLowerCase();
                    keys.add(key);
                    for (const {word,next} of phraseTokens(key)) {
                        keys.add(word);
                        const pair=word+' '+next;
                        if (Object.hasOwn(index.clips,pair)) keys.add(pair);
                    }
                }
                for (const key of keys) {
                    if (!Object.hasOwn(index.clips,key)) throw new Error('Missing starter audio for '+key);
                    const [i,start,size]=index.clips[key];
                    if (i<index.core) continue;
                    const name=index.files[i];
                    if (!packs.has(name)) packs.set(name,readFileSync(new URL('../public/speech/'+name,import.meta.url)));
                    const source=packs.get(name).subarray(start,start+size);
                    if (source.length!==size) throw new Error('Incomplete clip for '+key);
                    this.emitFile({ type:'asset', fileName:slicePath(name,start,size).slice(1), source });
                }
            }
        }
    };
}
