import { Buffer } from 'node:buffer';
import { createHash } from 'node:crypto';
import { readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { expect, it } from 'vitest';
import { bookForms, makeBookReview } from '../scripts/family-review.mjs';
import { familyLines } from '../src/learning/data/family';
import { firstWords } from '../src/learning/data/first';

for (const lang of ['fr','es']) {
    it(lang+' · covers the dialogue, avoids priming questions with statements and distinguishes speaker from target',()=>{
        const forms=bookForms(lang);
        expect(forms.map(form=>form.rows.length)).toEqual([4,4,3,4,4,8]);
        const rows=forms.flatMap(form=>form.rows);
        expect(new Set(rows.map(row=>row.sha256)).size).toEqual(rows.length);
        expect(forms.slice(0,-1).flatMap(form=>form.rows).map(r=>r.text).sort()).toEqual(familyLines(lang).sort());
        const [a,b,c,d,e,f]=forms;
        const names=[...a.rows,...b.rows].map(r=>r.target);
        expect(names.sort()).toEqual(firstWords(lang).map(card=>card.meaning).sort());
        expect(c.rows.filter(row=>row.target==='Mum').map(r=>r.speaker).sort()).toEqual(['Helper','Mum']);
        expect(d.rows.filter(row=>row.target==='unspecified')).toHaveLength(1);
        for (const who of ['Mum','baby']) {
            expect(e.rows.filter(row=>row.target===who).map(row=>row.intent).sort()).toEqual(['agrees','corrects']);
        }
        if (lang==='es') expect(f.rows.map(row=>row.text)).toContain('ti');
    });
}

it('keeps the script in the key and blank sheets with the matching offline audio',()=>{
    const dir=makeBookReview(tmpdir());
    const read=(...file)=>readFileSync(join(dir,...file),'utf8');
    try {
        const forms=['fr','es'].flatMap(bookForms);
        const key=read('coordinator-key.tsv').trim().split('\n').slice(1).map(line=>line.split('\t'));
        expect(key).toHaveLength(54);
        for (const {id,rows} of forms) {
            const sheet=read(id,'responses.tsv').trimEnd().split('\n');
            const html=read(id,'listen.html');
            expect(html).not.toContain('coordinator-key');
            expect(html).not.toMatch(/https?:\/\//u);
            expect(sheet).toHaveLength(rows.length+1);
            expect(sheet[0]).not.toMatch(/target|text|intent|speaker|sha256/);
            const clips=[...html.matchAll(/base64,([a-zA-Z0-9+/=]+)/gu)];
            expect(clips).toHaveLength(rows.length);
            rows.forEach(({text,code,sha256},i)=>{
                const [version,trial,...fields]=sheet[i+1].split('\t');
                expect(trial).toBe(code);
                expect(version).toMatch(/^[a-f\d]{12}$/u);
                expect(fields.every(x=>x==='')).toBe(true);
                expect(createHash('sha256').update(Buffer.from(clips[i][1],'base64')).digest('hex')).toBe(sha256);
                expect(key.find(row=>row[1]===code)).toEqual([version,code,expect.any(String),text,expect.any(String),expect.any(String),sha256]);
                expect(html).toContain(code);
                if (text.length>4) expect(html.split('base64,')[0]).not.toContain(text);
            });
        }
    } finally {
        rmSync(dir,{recursive:true,force:true});
    }
});
