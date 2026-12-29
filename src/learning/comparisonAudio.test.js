// @vitest-environment node
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { Buffer } from 'node:buffer';
import { starterSpeech } from '../../scripts/starter-speech.mjs';
import { soundExamples } from './data/patterns';
import { comparisonPath, slicePath } from './speechPacks';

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

it('covers both comparison lists, reuses starter slices and preserves every installed recording byte',async()=>{
    const {readClip} = await import('./speechPacks');
    const visited = new Set();
    const original = new Map();
    for (const lang of ['fr','es']) {
        for (const voice of ['speech','contrasts']) {
            const {files,clips} = sample(lang,voice);
            const words = voice==='speech' ? new Set(soundExamples[lang].map(s=>s.toLowerCase())) :
                lang==='fr' ? ['tu','du','sur','ton','sous'] : ['la palabra es una.'];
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
