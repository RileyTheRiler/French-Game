import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { contrastClip } from '../src/learning/data/contrasts.js';
import { firstWords } from '../src/learning/data/first.js';
import { soundExamples } from '../src/learning/data/patterns.js';
import { requestLines } from '../src/learning/growth/requests.js';
import { pictureLines } from '../src/learning/growth/picturePhrases.js';
import { stickerLines } from '../src/learning/stickers/lines.js';
import { orderLines } from '../src/learning/data/orders.js';
import { rehearsalLines } from '../src/learning/data/rehearsal.js';
import { travelLines } from '../src/learning/data/travel.js';
import { lookupModels } from '../src/learning/data/patterns.js';
import { walkLines } from '../src/learning/data/soundWalks.js';
import { analyzeWord } from '../src/pronunciation/analyze.js';
import { phraseTokens } from '../src/pronunciation/tokenize.js';
import { comparisonPath, slicePath } from '../src/learning/speechPacks.js';

function clipReader(lang, kind, packs) {
    const index = JSON.parse(readFileSync(new URL(`../src/learning/data/${lang}-${kind}.json`,import.meta.url),'utf8'));
    function clip(key) {
        if (!Object.hasOwn(index.clips,key)) throw new Error('Missing starter audio for '+key);
        const [i,start,size] = index.clips[key];
        if (i<index.core) return;
        const name=index.files[i];
        if (!packs.has(name)) packs.set(name,readFileSync(new URL('../public/speech/'+name,import.meta.url)));
        const source=packs.get(name).subarray(start,start+size);
        if (source.length!==size) throw new Error('Incomplete clip for '+key);
        return {path:slicePath(name,start,size),source};
    }
    return {index,clip};
}

// A short conversation can draw from many optional packs. Precache the same
// small MP3 slices used by topic downloads, without shipping the rest of them.
export function starterSpeech() {
    return {
        name:'starter-speech',
        apply:'build',
        generateBundle() {
            const samples=JSON.parse(readFileSync(new URL('../src/learning/growth/firstReports.json',import.meta.url),'utf8'));
            // The buttons below a letter can point into dozens of different
            // packs. Combine just those recordings into one additional file.
            const extra=[], offsets={};
            let bytes=0;
            function include(clip) {
                if (!clip || Object.hasOwn(offsets,clip.path)) return;
                offsets[clip.path]=bytes;
                extra.push(clip.source);
                bytes+=clip.source.length;
            }
            for (const lang of ['fr','es']) {
                const packs = new Map();
                const {index,clip}=clipReader(lang,'speech',packs);
                const other=clipReader(lang,'contrasts',packs);
                // The journal also names the noun by itself. In French the
                // clip for “l’eau” does not cover the separate word “eau”.
                const keys = new Set(Object.values(samples[lang].items).map(item=>item.word));
                const labels=firstWords(lang).map(item=>item.answer);
                for (const line of [...labels,...stickerLines(lang),...pictureLines(lang),...requestLines(lang)]) {
                    const key = line.toLowerCase();
                    keys.add(key);
                    for (const {word,next} of phraseTokens(key)) {
                        keys.add(word);
                        const pair=word+' '+next;
                        if (Object.hasOwn(index.clips,pair)) keys.add(pair);
                    }
                }
                for (const key of keys) {
                    const entry=clip(key);
                    if (entry) this.emitFile({ type:'asset', fileName:entry.path.slice(1), source:entry.source });
                    const alternate=contrastClip(lang,key);
                    if (alternate) include(other.clip(alternate.toLowerCase()));
                }
                // Walks use words from several units. Keep the optional
                // speaker and only the connected readings the panel plays.
                const examples=new Set(soundExamples[lang].map(s=>s.toLowerCase()));
                for (const line of [...walkLines(lang), ...orderLines(lang), ...rehearsalLines(lang), ...travelLines(lang), ...lookupModels[lang]]) {
                    examples.add(line.toLowerCase());
                    for (const {word,next,phrase} of phraseTokens(line.toLowerCase())) {
                        examples.add(word);
                        const reading=analyzeWord(word,lang,next,phrase);
                        if (reading.link || reading.muted || reading.beforeEt || reading.beforeSucre) {
                            examples.add(word+' '+next);
                        }
                    }
                }
                for (const key of examples) {
                    if (keys.has(key)) continue;
                    include(clip(key));
                    const alternate=contrastClip(lang,key);
                    if (alternate) include(other.clip(alternate.toLowerCase()));
                }
            }
            const source=Buffer.concat(extra);
            const digest=createHash('sha256').update(source).digest('hex').slice(0,12);
            const file='/speech/comparisons-'+digest+'.bin';
            this.emitFile({type:'asset', fileName:file.slice(1), source});
            this.emitFile({type:'asset', fileName:comparisonPath.slice(1), source:JSON.stringify({file,bytes,offsets})});
        }
    };
}
