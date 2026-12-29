import { Buffer } from 'node:buffer';
import { createHash } from 'node:crypto';
import { readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { expect, it } from 'vitest';
import { gardenForms, makeGardenReview } from '../scripts/garden-review.mjs';
import { gardenLines, gardenWords, locationNames, objects, places } from '../src/learning/garden/lines.js';

for (const lang of ['fr','es']) {
    it(lang+' · covers every line once and preserves the actual object and place in the key',()=>{
        const forms=gardenForms(lang);
        const words=gardenWords(lang);
        const rows=forms.flatMap(form=>form.rows);
        expect(forms.map(f=>f.rows.length)).toEqual([4,4,4,3,3,3,6,6,3,3,4]);
        expect(new Set(rows.map(row=>row.sha256)).size).toBe(rows.length);
        const dialogue=forms.filter(form=>form.task!=='words').flatMap(form=>form.rows);
        expect(dialogue.map(r=>r.text).sort()).toEqual(gardenLines(lang).sort());
        const directions=forms.filter(form=>form.task==='look');
        for(const {rows} of directions) {
            expect(rows.filter(row=>!row.item)).toHaveLength(1);
            expect(new Set(rows.map(r=>r.item).filter(Boolean)).size).toBe(2);
            expect(new Set(rows.map(r=>r.location)).size).toBe(3);
        }
        for (const id of objects) for(const place of places) {
            const record=rows.find(r=>r.text===words.report(id,place));
            expect(record).toMatchObject({item:words.name(id),location:locationNames[place]});
        }
        expect(rows.find(r=>r.text===words.callAsk).intent).toBe('asks Mum where');
        expect(rows.find(r=>r.text===words.callPoint).intent).toBe('calls Mum’s attention');
        if(lang==='fr')expect(rows.map(r=>r.text)).toContain('l’ai');
    });
}

it('gives the coordinator the key and each listener anonymous clips with a matching empty response sheet',()=>{
    const dir=makeGardenReview(tmpdir());
    const read=(...file)=>readFileSync(join(dir,...file),'utf8');
    try {
        const key=read('coordinator-key.tsv').trim().split('\n').slice(1).map(row=>row.split('\t'));
        expect(key).toHaveLength(86);
        for (const {id,rows} of ['fr','es'].flatMap(gardenForms)) {
            const sheet=read(id,'responses.tsv').trimEnd().split('\n');
            const html=read(id,'listen.html');
            const clips=[...html.matchAll(/base64,([a-zA-Z0-9+/=]+)/gu)];
            expect(html).not.toMatch(/https?:\/\/|coordinator-key|<script/iu);
            expect(sheet).toHaveLength(rows.length+1);
            expect(sheet[0]).not.toMatch(/intended|location|intent|item|sha256/);
            expect(clips).toHaveLength(rows.length);
            const rendered=html.replace(/base64,[a-zA-Z0-9+/=]+/gu,'');
            rows.forEach(({text,code,sha256,item,location,intent},i)=>{
                const [stamp,trial,...fields]=sheet[i+1].split('\t');
                expect(trial).toBe(code);
                expect(stamp).toMatch(/^[a-f\d]{12}$/u);
                expect(fields.every(x=>x==='')).toBe(true);
                expect(createHash('sha256').update(Buffer.from(clips[i][1],'base64')).digest('hex')).toBe(sha256);
                expect(key.find(row=>row[1]===code)).toEqual([stamp,code,text,item,location,intent,sha256]);
                expect(rendered).toContain(code);
                if(text.length>6)expect(rendered).not.toContain(text);
            });
        }
    } finally {
        rmSync(dir,{recursive:true,force:true});
    }
});
