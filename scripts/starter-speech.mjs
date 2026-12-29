import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { contrastClip } from '../src/learning/data/contrasts.js';
import { blueprintLines } from '../src/data/sentenceBlueprints.js';
import { swapLines } from '../src/learning/exchange/lines.js';
import { lanternLines } from '../src/learning/lantern/plans.js';
import { correctionLines } from '../src/learning/picnic/corrections.js';
import { handoffLines } from '../src/learning/return/lines.js';
import { gardenLines } from '../src/learning/garden/lines.js';
import { familyLines } from '../src/learning/data/family.js';
import { french } from '../src/learning/data/fr.js';
import { spanish } from '../src/learning/data/es.js';
import { firstWords } from '../src/learning/data/first.js';
import { catalogExamples, soundExamples } from '../src/learning/data/patterns.js';
import { previewLines } from '../src/learning/growth/preview.js';
import { requestLines } from '../src/learning/growth/requests.js';
import { pictureLines } from '../src/learning/growth/picturePhrases.js';
import { stickerLines } from '../src/learning/stickers/lines.js';
import { orderLines } from '../src/learning/data/orders.js';
import { rehearsalLines } from '../src/learning/data/rehearsal.js';
import { travelLines } from '../src/learning/data/travel.js';
import { lookupModels } from '../src/learning/data/patterns.js';
import { predictionWords } from '../src/learning/data/trySounds.js';
import { walkLines } from '../src/learning/data/soundWalks.js';
import { numberExamples } from '../src/pronunciation/spellingPatterns.js';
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
            // Preserve the order and content digest of the installed set.
            // New lessons can reuse earlier clips without sending them again.
            const installed=[], additions=[], family=[], reading=[], garden=[], handoff=[], ages=[], swap=[], predictions=[], syntax=[], corrections=[], lantern=[], included=new Set();
            function include(clip,group) {
                if (!clip || included.has(clip.path)) return;
                included.add(clip.path);
                group.push(clip);
            }
            for (const lang of ['fr','es']) {
                const packs = new Map();
                const {index,clip}=clipReader(lang,'speech',packs);
                const other=clipReader(lang,'contrasts',packs);
                // The journal also names the noun by itself. In French the
                // clip for “l’eau” does not cover the separate word “eau”.
                const keys = new Set(Object.values(samples[lang].items).map(item=>item.word));
                // The transfer word reverses the two n sounds in pingüino.
                // A separate slice preserves all installed comparison packs.
                if (lang==='es') keys.add('nunca');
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
                    if (alternate) include(other.clip(alternate.toLowerCase()),installed);
                }
                // Walks use words from several units. Keep the optional
                // speaker and only the connected readings the panel plays.
                function addLesson(group,words,lines) {
                    const examples=new Set(words.map(s=>s.toLowerCase()));
                    for (const line of lines) {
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
                        include(clip(key),group);
                        const alternate=contrastClip(lang,key);
                        if (alternate) include(other.clip(alternate.toLowerCase()),group);
                    }
                }
                addLesson(installed,catalogExamples[lang],[
                    ...walkLines(lang), ...orderLines(lang), ...rehearsalLines(lang), ...lookupModels[lang]
                ]);
                addLesson(additions,soundExamples[lang],travelLines(lang));
                addLesson(family,[],familyLines(lang));
                // One short passage per language works on the first offline
                // visit. Reuse any words installed by the earlier activities.
                const course=lang==='fr'?french:spanish;
                addLesson(reading,[],[course.find(unit=>unit.id==='bakery').read[0]]);
                addLesson(garden,[],gardenLines(lang));
                addLesson(handoff,[],handoffLines(lang));
                addLesson(ages,[],previewLines(lang));
                addLesson(swap,[],swapLines(lang));
                addLesson(predictions,predictionWords(lang).map(item=>item.word),[]);
                if (lang==='fr') addLesson(syntax,['la'],blueprintLines());
                addLesson(corrections,[],correctionLines(lang));
                addLesson(lantern,[],lanternLines(lang));
                if (lang==='fr') addLesson(lantern,numberExamples,[]);
            }
            const emit=group=>{
                const offsets={};
                let bytes=0;
                for (const clip of group) {
                    offsets[clip.path]=bytes;
                    bytes+=clip.source.length;
                }
                const source=Buffer.concat(group.map(clip=>clip.source));
                const digest=createHash('sha256').update(source).digest('hex').slice(0,12);
                const file='/speech/comparisons-'+digest+'.bin';
                this.emitFile({type:'asset', fileName:file.slice(1), source});
                return {file,bytes,offsets};
            };
            // The original fields also work for clients with a single pack.
            const index={...emit(installed),additions:[emit(additions),emit(family),emit(reading),emit(garden),emit(handoff),emit(ages),emit(swap),emit(predictions),emit(syntax),emit(corrections),emit(lantern)]};
            this.emitFile({type:'asset', fileName:comparisonPath.slice(1), source:JSON.stringify(index)});
        }
    };
}
