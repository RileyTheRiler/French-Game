// @vitest-environment node
import { expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { Buffer } from 'node:buffer';
import { portableFiles } from '../scripts/portable/index.mjs';
import { recordings } from '../scripts/portable/audio.mjs';
import { downloadPath, gamesFile, sheetFile } from '../src/learning/portable.js';

const root = new URL('../', import.meta.url);
const digest = (bytes, encoding='hex') => createHash('sha256').update(bytes).digest(encoding);

it('includes the story prompts, word comparisons and both voices in the same portable player', ()=>{
    const {banks,sources}=recordings(root);
    const [fr,otherFr]=banks.fr;
    const [es,otherEs]=banks.es;
    for(const [bank,examples] of [
        [fr,['tu vois le ballon ?', 'six heures','six pommes','dix heures','dix minutes']],
        [es,['¿ves la pelota?','¿dónde está mi pelota?', 'nunca','noche','pingüino','cinco']],
        [otherFr,['tu']], [otherEs,['la palabra es papá.']]
    ]){
        for(const word of examples) expect(bank.clips[word],word).toBeDefined();
    }
    // Each record references an individual clip rather than a whole pack.
    const used=new Set();
    for(const bank of [fr,es,otherFr,otherEs]){
        for(const [index,offset,size] of Object.values(bank.clips)){
            const hash=bank.files[index];
            const clip=Buffer.from(sources[hash],'base64');
            expect(offset).toBe(0);
            expect(clip.byteLength).toBe(size);
            expect(digest(clip)).toBe(hash);
            used.add(hash);
        }
    }
    expect(used.size).toBe(Object.keys(sources).length);
});

it('outputs two standalone attachments with intact script hashes and no external dependencies',async()=>{
    const files=new Map();
    await portableFiles().generateBundle.call({
        emitFile: ({fileName,source})=>files.set('/'+fileName,source)
    });
    expect(files.size).toBe(2);
    const config=JSON.parse(readFileSync(new URL('vercel.json',root)));
    for(const name of [gamesFile,sheetFile]){
        const path=downloadPath(name);
        const rule=config.headers.find(h=>h.source===path);
        expect(rule.headers).toContainEqual({key:'Content-Disposition',value:'attachment; filename="'+name+'"'});
        const source=files.get(path);
        expect(source?.startsWith('<!doctype html>')).toBe(true);
        const scripts=[...source.matchAll(/<script>([\s\S]*?)<\/script>/g)];
        expect(scripts.length).toBe(1);
        const script=scripts[0][1];
        expect(source.includes("script-src 'sha256-"+digest(script,'base64')+"'")).toBe(true);
        expect(source.includes("default-src 'none'")).toBe(true);
        expect(/@@[A-Z_]+@@|<(?:script|img|link)\b[^>]+(?:src|href)="https?:/i.test(source)).toBe(false);
        expect(/fetch\(|XMLHttpRequest|sendBeacon|localStorage|sessionStorage|indexedDB|document\.cookie|getUserMedia|speechSynthesis|eval\(/.test(script)).toBe(false);
    }
},30000);
