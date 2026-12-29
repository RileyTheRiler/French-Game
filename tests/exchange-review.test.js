import { Buffer } from 'node:buffer';
import { createHash } from 'node:crypto';
import { readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { expect, it } from 'vitest';
import { forms, makeExchange } from '../scripts/exchange-review.mjs';
import { hours, places } from '../src/learning/exchange/lines.js';

function recordings(page){
    expect(page).not.toMatch(/<script|<form|coordinator-key|src="https?:/iu);
    expect(page).toContain("form-action 'none'");
    return [...page.matchAll(/base64,([a-zA-Z0-9+/=]+)/gu)].map(([,bytes])=>
        createHash('sha256').update(Buffer.from(bytes,'base64')).digest('hex'));
}

for(const lang of ['fr','es']){
    it(lang+' · two possible changes per arrangement and two ways to reach each destination',()=>{
        const {speakers,listenerPage,ask}=forms(lang);
        expect(speakers).toHaveLength(8);
        for(const place of ['station','park']) for(const time of ['two','three']) {
            for(const end of ['original','target']){
                const items=speakers.filter(({card})=>card[end].place===place&&card[end].time===time);
                expect(items.map(({card})=>card.change).sort()).toEqual(['place','time']);
            }
        }
        const body=listenerPage.split('<main>')[1].split('</main>')[0].replace(/base64,[a-zA-Z0-9+/=]+/gu,'');
        expect(body).not.toMatch(/\b(station|park|two|three|parc|parque|gare|deux|trois|dos|tres|estación)\b|:00|<option|<select/iu);
        expect(body.match(/<textarea/gu)).toHaveLength(2);
        expect(body).toContain(lang==='fr'?'Où et à quelle heure ?':'¿Dónde y a qué hora?');
        expect(recordings(listenerPage)).toEqual([ask.sha256]);
    });
}

it('writes independent answer-free listener pages and exactly the two game recordings per speaker',()=>{
    const dir=makeExchange(tmpdir());
    const read=(...file)=>readFileSync(join(dir,...file),'utf8');
    try{
        const key=read('coordinator-key.tsv').trim().split('\n').slice(1).map(row=>row.split('\t'));
        expect(key).toHaveLength(16);
        expect(read('blank-observations.tsv').trimEnd().split('\n')).toHaveLength(1);
        expect(read('Start here.txt')).toContain('listener.html');
        for(const lang of ['fr','es']){
            const {speakers,listenerPage,ask}=forms(lang);
            expect(read(lang,'listener.html')).toBe(listenerPage);
            for(const {id,before,update,card} of speakers) {
                const page=read(lang,'speaker-'+id+'.html');
                expect(recordings(page)).toEqual([before.sha256,update.sha256]);
                const desc=[...page.matchAll(/<details><summary>Read the message<\/summary><p lang="(\w+)" class="caption">([^<]+)<\/p>/gu)];
                expect(desc.map(([,code,text])=>[code,text])).toEqual([[lang,before.text],[lang,update.text]]);
                expect(listenerPage).not.toContain(before.text);
                expect(listenerPage).not.toContain(update.text);
                const {original,change,target}=card;
                expect(key.find(([row])=>row===id)).toEqual([id,places[original.place],hours[original.time],change,
                    places[target.place],hours[target.time],before.sha256,update.sha256,ask.sha256]);
            }
        }
    }finally{rmSync(dir,{recursive:true,force:true});}
});
