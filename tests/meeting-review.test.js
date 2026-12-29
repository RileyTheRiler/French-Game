// @vitest-environment node
import { Buffer } from 'node:buffer';
import { createHash } from 'node:crypto';
import { readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { expect,it } from 'vitest';
import { correctionLines } from '../src/learning/picnic/corrections.js';
import { meetingForms, makeMeetingReview } from '../scripts/meeting-review.mjs';

for(const lang of ['fr','es']){
    it(lang+' · gives each listener six different plans and balances the two word orders',()=>{
        const forms=meetingForms(lang);
        expect(forms).toHaveLength(6);
        const all=forms.flatMap(f=>f.rows);
        expect(all.map(r=>r.text).sort()).toEqual(correctionLines(lang).sort());
        expect(new Set(all.map(r=>r.sha256)).size).toBe(36);
        for(const {rows} of forms){
            expect(rows).toHaveLength(6);
            expect(new Set(rows.map(r=>r.place+r.time)).size).toBe(6);
            expect(rows.filter(r=>r.order==='accepted first')).toHaveLength(3);
            expect(rows.filter(r=>r.excluded.includes(':'))).toHaveLength(3);
            expect(new Set(rows.map(r=>r.time)).size).toBe(4);
            expect(new Set(rows.map(r=>r.order+r.excluded.includes(':'))).size).toBe(4);
            for(const r of rows){
                const removed=r.excluded.includes(':')?r.place+r.excluded:r.excluded+r.time;
                expect(rows.map(other=>other.place+other.time+other.excluded)).not.toContain(
                    removed+(r.excluded.includes(':')?r.time:r.place));
            }
            for(const r of rows){
                expect(r.place).not.toBe(r.excluded);
                expect(r.time).not.toBe(r.excluded);
                expect(r.order).toBe(r.text.includes(lang==='fr'?' mais ':', sino ')?'rejected first':'accepted first');
            }
        }
    });
}

it('links each unlabelled recording to the private key and an empty response row',()=>{
    const folder=makeMeetingReview(tmpdir());
    const read=(...parts)=>readFileSync(join(folder,...parts),'utf8');
    try {
        const entries=read('coordinator-key.tsv').split('\n').slice(1,-1);
        expect(entries).toHaveLength(72);
        const key=new Map(entries.map(s=>[s.split('\t')[1],s.split('\t')]));
        expect(key.size).toBe(72);
        for(const {id,rows} of ['fr','es'].flatMap(meetingForms)){
            const html=read(id,'listen.html');
            const page=html.replace(/data:audio\/mpeg;base64,[^"]+/g,'');
            const sheet=read(id,'responses.tsv').split('\n').slice(1,-1);
            expect(sheet).toHaveLength(6);
            expect(page).toContain('Skip anything');
            expect(page).not.toMatch(/<script|<form|coordinator|marché|bibliothèque|sino|biblioteca|rejected first|accepted first/i);
            expect(read(id,'credits.txt')).toBe(readFileSync('public/speech-credits.txt','utf8'));
            const clips=[...html.matchAll(/src="data:audio\/mpeg;base64,([^"]+)"/g)];
            expect(clips).toHaveLength(6);
            for(const [i,row] of rows.entries()){
                const [version,code,...rest]=sheet[i].split('\t');
                expect(rest).toEqual(Array(6).fill(''));
                expect(code).toBe(row.code);
                const hash=createHash('sha256').update(Buffer.from(clips[i][1],'base64')).digest('hex');
                expect(key.get(code)).toEqual([version,code,row.scene,row.place,row.time,row.excluded,row.order,row.text,hash]);
                expect(page).not.toContain(row.text);
            }
        }
    } finally {
        rmSync(folder,{recursive:true,force:true});
    }
});
