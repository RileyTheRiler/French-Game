import {Buffer} from 'node:buffer';
import {createHash} from 'node:crypto';
import {readFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {expect,it} from 'vitest';
import {makeTravelReview,travelForms} from '../scripts/travel-review.mjs';
import {travelNotes,travelLines} from '../src/learning/data/travel.js';
import {phraseTokens} from '../src/pronunciation/tokenize.js';

for(const lang of ['fr','es']){
    const forms=travelForms(lang);
    const guests=forms.filter(form=>form.travel);
    it(lang+' · every request opens one form and closes another',()=>{
        expect(guests).toHaveLength(4);
        for(const {rows} of guests){
            expect(rows).toHaveLength(2);
            expect(rows[0].action).not.toEqual(rows[1].action);
            expect(rows.map(row=>row.position).sort()).toEqual(['first','last']);
            for(const row of rows) {
                const note=travelNotes(lang).find(note=>note.text===row.text);
                expect(row.action).toBe(note.action);
                expect(row.detail).toBe(note.detail);
                expect(row.position).toBe(row.text.startsWith(note.ask)?'first':'last');
            }
        }
        const all=travelNotes(lang).map(n=>n.text).sort();
        for(const i of [0,1])expect(guests.map(f=>f.rows[i].text).sort()).toEqual(all);
    });

    it(lang+' · the clip sheet covers both replies and all their words without a request',()=>{
        const clips=forms.filter(f=>!f.travel);
        expect(clips).toHaveLength(1);
        const words=new Set(clips[0].rows.map(row=>row.text.toLowerCase()));
        for(const line of travelLines(lang)){
            const request=travelNotes(lang).some(note=>note.text===line);
            expect(words.has(line.toLowerCase())).toBe(!request);
            for(const {word} of phraseTokens(line))expect(words.has(word.toLowerCase()),word).toBe(true);
        }
        expect(words.size).toBe(clips[0].rows.length);
    });
}

it('ships no requested actions or completed answers to listeners',()=>{
    const directory=makeTravelReview(tmpdir());
    try{
        const read=(...names)=>readFileSync(join(directory,...names),'utf8');
        const entries=read('coordinator-key.tsv').trim().split('\n').slice(1);
        const key=new Map(entries.map(line=>{
            const [version,code,...values]=line.split('\t');
            return [code,{version,values}];
        }));
        const checks=new Set();
        for (const {id,travel,rows} of ['fr','es'].flatMap(travelForms)) {
            const page=read(id,'listen.html');
            const doc=new DOMParser().parseFromString(page,'text/html');
            const visible=doc.body.textContent;
            expect(visible.includes('what you would do')).toBe(travel);
            expect(page).not.toMatch(/coordinator-key|https?:\/\/|<script|<form/);
            expect(read(id,'credits.txt')).toContain('LingoLift');
            const [columns,...answers]=read(id,'responses.tsv').trimEnd().split('\n');
            expect(columns.includes('first_action')).toBe(travel);
            expect(answers).toHaveLength(rows.length);
            // trimEnd also strips tabs. Check blanks in the untrimmed rows.
            const original=read(id,'responses.tsv').split('\n');
            const audio=doc.querySelectorAll('audio');
            expect(audio).toHaveLength(rows.length);
            for(const [i,row] of rows.entries()){
                const {version,values}=key.get(row.code);
                expect(values).toEqual([row.action??'',row.detail??'',row.position??'',row.text,row.sha256]);
                if(travel)for(const phrase of [row.action,row.detail,row.text]) expect(visible).not.toContain(phrase);
                const cells=original[i+1].split('\t');
                expect(cells).toEqual([version,row.code,...Array(travel?5:4).fill('')]);
                expect(audio[i].getAttribute('aria-label')).toBe('Recording '+row.code);
                const [mime,source]=audio[i].getAttribute('src').split(',');
                expect(mime).toBe('data:audio/mpeg;base64');
                expect(createHash('sha256').update(Buffer.from(source,'base64')).digest('hex')).toBe(row.sha256);
                checks.add(row.sha256);
                key.delete(row.code);
            }
        }
        expect(key.size).toBe(0);
        expect(checks.size).toBe(69);
    }finally{
        rmSync(directory,{recursive:true});
    }
});
