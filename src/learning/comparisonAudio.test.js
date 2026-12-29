// @vitest-environment node
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { Buffer } from 'node:buffer';
import { starterSpeech } from '../../scripts/starter-speech.mjs';
import { phraseTokens } from '../pronunciation/tokenize';
import { analyzeWord } from '../pronunciation/analyze';
import { contrastClip } from './data/contrasts';
import { orderLines } from './data/orders.js';
import { rehearsalLines } from './data/rehearsal.js';
import { travelLines } from './data/travel.js';
import { lookupModels } from './data/patterns.js';
import { walkLines } from './data/soundWalks';
import { soundExamples } from './data/patterns';
import { comparisonPath, packPath, slicePath } from './speechPacks';

const assets = new Map();
starterSpeech().generateBundle.call({
    emitFile({fileName,source}) {
        assets.set('/'+fileName,source);
    }
});
const index = JSON.parse(assets.get(comparisonPath));
const read = path => readFileSync(new URL(path,import.meta.url));
const sample = (lang,voice='speech') => JSON.parse(read('./data/'+lang+'-'+voice+'.json'));
const full = name => read('../../public/speech/'+name);

let data;
let match;
beforeEach(()=>{
    vi.resetModules();
    data = new Map(assets);
    match = vi.fn(async path=>{
        if (!data.has(path)) return;
        const type=path.endsWith('.mp3') ? 'audio/mpeg' : 'application/octet-stream';
        return new Response(data.get(path),{headers:{'Content-Type':type}});
    });
    vi.stubGlobal('caches',{match});
    vi.stubGlobal('fetch',vi.fn(()=>{throw new Error('Unexpected network request');}));
});
afterEach(()=>vi.unstubAllGlobals());

// Build the expected word list from the inspector's actual rules. An isolated
// word cannot substitute for an audible liaison or a different speaker.
function needed(lang) {
    const speech = new Set(soundExamples[lang].map(s=>s.toLowerCase()));
    const contrasts = new Set(lang==='fr' ? ['tu','du','sur','ton','sous'] : ['la palabra es una.']);
    for (const line of [...walkLines(lang), ...orderLines(lang), ...rehearsalLines(lang), ...travelLines(lang), ...lookupModels[lang]]) {
        speech.add(line.toLowerCase());
        for (const {word,next,phrase} of phraseTokens(line.toLowerCase())) {
            speech.add(word);
            const reading=analyzeWord(word,lang,next,phrase);
            if (reading.beforeEt || reading.beforeSucre || reading.link || reading.muted) speech.add(word+' '+next);
        }
    }
    for (const word of speech) {
        const alternate=contrastClip(lang,word);
        if (alternate) contrasts.add(alternate.toLowerCase());
    }
    return {speech,contrasts};
}

it('covers the comparison lists and sound walks with the exact installed recordings',async()=>{
    const {readClip} = await import('./speechPacks');
    const visited = new Set();
    const original = new Map();
    for (const lang of ['fr','es']) {
        for (const voice of ['speech','contrasts']) {
            const {files,clips,core} = sample(lang,voice);
            // Vite also installs the first listening and speaking packs.
            // The train question already belongs to the first Spanish pack.
            for (const name of files.slice(0,core)) data.set(packPath(name),full(name));
            const words=needed(lang)[voice];
            for (const word of words) {
                const [pack,start,size] = clips[word];
                const name=files[pack];
                const path=slicePath(name,start,size);
                if (Object.hasOwn(index.offsets,path)) {
                    expect(assets.has(path),word).toBe(false);
                    visited.add(path);
                }
                const clip=await readClip(name,start,size,true);
                expect(clip.type,word).toBe('audio/mpeg');
                if (!original.has(name)) original.set(name,full(name));
                const expected=original.get(name).subarray(start,start+size);
                expect(Buffer.from(await clip.arrayBuffer()).equals(expected),lang+' '+word).toBe(true);
            }
        }
    }
    expect(visited).toEqual(new Set(Object.keys(index.offsets)));
    expect(match.mock.calls.filter(([path])=>path===index.file)).toHaveLength(1);
    expect(fetch).not.toHaveBeenCalled();
});

it.each(['absent','truncated','malformed','older'])('uses the original saved audio if comparison data is %s',async fault=>{
    const {readClip,packPath} = await import('./speechPacks');
    const {files,clips} = sample('fr');
    const [i,start,size] = clips.bonjour;
    const name=files[i];
    if (fault==='absent') data.delete(comparisonPath);
    if (fault==='truncated') data.set(index.file,assets.get(index.file).subarray(0,-1));
    if (fault==='malformed') data.set(comparisonPath,'{');
    if (fault==='older') data.set(comparisonPath,JSON.stringify({...index,offsets:{}}));
    await expect(readClip(name,start,size,true)).rejects.toThrow('Lesson audio not downloaded');
    const pack=full(name);
    data.set(packPath(name),pack);
    const clip=await readClip(name,start,size,true);
    expect(Buffer.from(await clip.arrayBuffer()).equals(pack.subarray(start,start+size))).toBe(true);
    expect(fetch).not.toHaveBeenCalled();
});
