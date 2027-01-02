// @vitest-environment node
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { Buffer } from 'node:buffer';
import { starterSpeech } from '../../scripts/starter-speech.mjs';
import { phraseTokens } from '../pronunciation/tokenize';
import { numberExamples } from '../pronunciation/spellingPatterns';
import { analyzeWord } from '../pronunciation/analyze';
import { contrastClip } from './data/contrasts';
import { orderLines } from './data/orders.js';
import { rehearsalLines } from './data/rehearsal.js';
import { blueprintLines } from '../data/sentenceBlueprints.js';
import { swapLines } from './exchange/lines.js';
import { lanternLines } from './lantern/plans.js';
import { correctionLines } from './picnic/corrections.js';
import { handoffLines } from './return/lines.js';
import { previewLines } from './growth/preview.js';
import { gardenLines } from './garden/lines.js';
import { familyLines } from './data/family.js';
import { french } from './data/fr.js';
import { spanish } from './data/es.js';
import { travelLines } from './data/travel.js';
import { lookupModels } from './data/patterns.js';
import { predictionWords } from './data/trySounds.js';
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
const groups=[index,...(index.additions??[])];
const paths=groups.flatMap(group=>Object.keys(group.offsets));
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
    if (lang==='fr') for (const line of numberExamples) speech.add(line);
    if (lang==='es') speech.add('nunca');
    for (const {word} of predictionWords(lang)) speech.add(word.toLowerCase());
    // The explanation compares the positive article with the negative form.
    const syntax = lang==='fr' ? [...blueprintLines(), 'la'] : [];
    const contrasts = new Set(lang==='fr' ? ['tu','du','sur','ton','sous'] : ['la palabra es una.']);
    for (const line of [...walkLines(lang), ...orderLines(lang), ...rehearsalLines(lang), ...travelLines(lang), ...familyLines(lang), ...gardenLines(lang), ...handoffLines(lang), ...previewLines(lang), ...swapLines(lang), ...syntax, ...correctionLines(lang), ...lanternLines(lang), (lang==='fr'?french:spanish)[0].read[0], ...lookupModels[lang]]) {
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
                if (paths.includes(path)) {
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
    expect(visited).toEqual(new Set(paths));
    expect(visited.size).toBe(paths.length);
    for(const group of groups){
        expect(match.mock.calls.filter(([path])=>path===group.file)).toHaveLength(1);
    }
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

it('pins the revised giro and plus comparisons and checks the worker limit',()=>{
    expect(index.file).toBe('/speech/comparisons-1fad0996cfbe.bin');
    expect(index.bytes).toBe(1744924);
    expect(groups.map(({file})=>file).slice(1,8)).toEqual([
        '/speech/comparisons-338f4722c0a0.bin','/speech/comparisons-096ac37b2086.bin',
        '/speech/comparisons-8c908a471a01.bin','/speech/comparisons-2b29485c9f94.bin',
        '/speech/comparisons-1c5acfba79cc.bin','/speech/comparisons-5767a66c54c9.bin',
        '/speech/comparisons-8978dc2c9061.bin'
    ]);
    expect(groups[5].bytes).toBe(841916);
    const { files, clips } = sample('fr');
    const [n, start, length] = clips.plus;
    expect(Object.hasOwn(groups[5].offsets, slicePath(files[n], start, length))).toBe(true);
    expect(groups.length).toBeGreaterThan(8);
    for(const {file,bytes} of groups){
        expect(assets.get(file).length).toBe(bytes);
        expect(bytes).toBeGreaterThan(0);
        expect(bytes).toBeLessThanOrEqual(2*1024*1024);
    }
});

it('adds the French trees after the spelling practice without repacking any earlier clips',()=>{
    expect(groups[8].file).toBe('/speech/comparisons-569e30e6da32.bin');
    const {files,clips}=sample('fr');
    for(const line of blueprintLines()){
        const [n,start,length]=clips[line.toLowerCase()];
        const key=slicePath(files[n],start,length);
        expect(Object.hasOwn(groups[9].offsets,key),line).toBe(true);
        expect(paths.filter(path=>path===key)).toHaveLength(1);
    }
});

it('keeps all earlier packs when adding both orders of each meeting correction',()=>{
    expect(groups[9].file).toBe('/speech/comparisons-440c0c8945af.bin');
    for(const lang of ['fr','es']){
        const {files,clips}=sample(lang);
        for(const line of correctionLines(lang)){
            const [n,start,length]=clips[line.toLowerCase()];
            const key=slicePath(files[n],start,length);
            expect(Object.hasOwn(groups[10].offsets,key),line).toBe(true);
            expect(paths.filter(path=>path===key)).toHaveLength(1);
        }
    }
});

it('adds the new delivery models after the eleven existing packs and reuses available questions',()=>{
    expect(groups[10].file).toBe('/speech/comparisons-3086add16015.bin');
    for (const lang of ['fr','es']){
        const {files,clips}=sample(lang);
        const [, ...models]=lanternLines(lang);
        expect(models).toHaveLength(16);
        for(const line of models){
            const [n,start,length]=clips[line.toLowerCase()];
            const key=slicePath(files[n],start,length);
            expect(Object.hasOwn(groups[11].offsets,key),line).toBe(true);
            expect(paths.filter(path=>path===key)).toHaveLength(1);
        }
    }
});

it.each(['previous layout','missing addition','truncated addition','bad position'])('can still play the first pack with a %s',async fault=>{
    const {readClip}=await import('./speechPacks');
    const old={file:index.file,bytes:index.bytes,offsets:index.offsets};
    const {files,clips}=sample('fr');
    const [n,start,size]=clips.vtt;
    const name=files[n];
    const path=slicePath(name,start,size);
    const group=groups.slice(1).find(g=>Object.hasOwn(g.offsets,path));
    expect(group).toBeDefined();
    if(fault==='previous layout')data.set(comparisonPath,JSON.stringify(old));
    if(fault==='missing addition')data.delete(group.file);
    if(fault==='truncated addition')data.set(group.file,assets.get(group.file).subarray(0,-1));
    if(fault==='bad position')data.set(comparisonPath,JSON.stringify({...old,additions:[{...group,offsets:{[path]:-1}}]}));
    await expect(readClip(name,start,size,true)).rejects.toThrow('Lesson audio not downloaded');
    const [i,offset,length]=clips.bonjour;
    const known=await readClip(files[i],offset,length,true);
    expect(Buffer.from(await known.arrayBuffer())).toEqual(full(files[i]).subarray(offset,offset+length));
    data.set(packPath(name),full(name));
    const restored=await readClip(name,start,size,true);
    expect(Buffer.from(await restored.arrayBuffer())).toEqual(full(name).subarray(start,start+size));
    expect(fetch).not.toHaveBeenCalled();
});

it('adds nunca as one independent file and keeps the delivery pack intact',()=>{
    const {files, clips}=sample('es');
    const [i,start,size]=clips.nunca;
    const key=slicePath(files[i],start,size);
    expect(assets.get(key)).toHaveLength(size);
    expect(paths).not.toContain(key);
    expect(groups[11].file).toBe('/speech/comparisons-5611a7a62262.bin');
});
