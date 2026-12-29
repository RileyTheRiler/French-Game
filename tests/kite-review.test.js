import { Buffer } from 'node:buffer';
import { createHash } from 'node:crypto';
import { readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { expect, it } from 'vitest';
import { kiteForms, makeKiteReview } from '../scripts/kite-review.mjs';
import { dialogue, handoffLines, names, clocks } from '../src/learning/return/lines.js';
import { meeting, sites, times } from '../src/learning/return/meeting.js';

for (const lang of ['fr','es']) {
    it(lang+' · all eight listening forms preserve the unspoken detail and lead to the right meeting',()=>{
        const forms=kiteForms(lang);
        const heard=dialogue(lang);
        const pairs=forms.filter(f=>f.task==='plan');
        expect(pairs).toHaveLength(8);
        for(const place of sites) for(const time of times) {
            const original=meeting(lang,{place,time});
            const possible=pairs.filter(({rows})=>rows[0].text===original);
            expect(possible).toHaveLength(2);
            const [here,there]=place==='market'?['Market','Bakery']:['Bakery','Market'];
            const [early,late]=time==='four'?['16:00','17:00']:['17:00','16:00'];
            const to=place==='market'?heard.toBakery:heard.toMarket;
            const at=time==='four'?heard.toFive:heard.toFour;
            for (const {rows} of possible) {
                expect(rows).toHaveLength(2);
                expect(rows[0]).toMatchObject({place:names[place],time:clocks[time]});
            }
            expect(possible.map(({rows:[,news]})=>[news.text,news.place,news.time]))
                .toEqual(expect.arrayContaining([[to[0],there,early],[at[0],here,late]]));
        }
    });
    it(lang+' · the later forms include the words in isolation and every other turn',()=>{
        const forms=kiteForms(lang);
        expect(forms).toHaveLength(14);
        const lines=new Set(forms.filter(f=>f.task!=='words').flatMap(f=>f.rows.map(r=>r.text)));
        expect(lines).toEqual(new Set(handoffLines(lang)));
        const parts=forms.filter(f=>f.task==='words').flatMap(f=>f.rows.map(r=>r.text));
        expect(new Set(parts).size).toBe(10);
        expect(parts).toEqual(expect.arrayContaining(lang==='fr'?['différents','différentes','deux adresses']:['distintos','distintas','volarlo']));
    });
}
it('gives the coordinator the key and each listener anonymous clips with a matching empty response sheet',()=>{
    const dir=makeKiteReview(tmpdir());
    const read=(...file)=>readFileSync(join(dir,...file),'utf8');
    try {
        const key=read('coordinator-key.tsv').trim().split('\n').slice(1).map(row=>row.split('\t'));
        expect(key).toHaveLength(90);
        for (const {id,rows} of ['fr','es'].flatMap(kiteForms)) {
            const sheet=read(id,'responses.tsv').trimEnd().split('\n');
            const html=read(id,'listen.html');
            const clips=[...html.matchAll(/base64,([a-zA-Z0-9+/=]+)/gu)];
            expect(html).not.toMatch(/https?:\/\/|coordinator-key|<script/iu);
            expect(sheet).toHaveLength(rows.length+1);
            expect(sheet[0]).not.toMatch(/intended|location|intent|item|sha256/);
            expect(clips).toHaveLength(rows.length);
            const rendered=html.replace(/base64,[a-zA-Z0-9+/=]+/gu,'');
            rows.forEach(({text,code,sha256,meaning,place,time},i)=>{
                const [stamp,trial,...fields]=sheet[i+1].split('\t');
                expect(trial).toBe(code);
                expect(stamp).toMatch(/^[a-f\d]{12}$/u);
                expect(fields.every(x=>x==='')).toBe(true);
                expect(createHash('sha256').update(Buffer.from(clips[i][1],'base64')).digest('hex')).toBe(sha256);
                expect(key.find(row=>row[1]===code)).toEqual([stamp,code,text,meaning,place,time,sha256]);
                expect(rendered).toContain(code);
                if(text.length>6)expect(rendered).not.toContain(text);
            });
        }
    } finally {
        rmSync(dir,{recursive:true,force:true});
    }
});
