import {Buffer} from 'node:buffer';
import {createHash} from 'node:crypto';
import {readFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {expect,it} from 'vitest';
import {frenchStoryForms,makeFrenchStoryReview} from '../scripts/french-stories-review.mjs';
import {album} from '../src/data/album';
import {stops} from '../src/games/SentenceBuilder/scenarios';

it('crosses voice assignments and picture requests between listeners',()=>{
    const lists=frenchStoryForms();
    const voices=lists.filter(list=>list.id.startsWith('fr-voices'));
    const pictures=lists.filter(list=>list.task==='photo');
    expect(voices).toHaveLength(2);
    expect(pictures).toHaveLength(2);
    const lines=stops.flatMap(({turns,recall})=>[...turns.map(t=>t.targetSentence),recall.model]);
    for(const {rows} of voices) {
        expect(rows.map(r=>r.text).sort()).toEqual([...lines].sort());
        expect(rows.filter(r=>r.voice==='A')).toHaveLength(9);
    }
    for(const text of lines) {
        const takes=voices.map(({rows})=>rows.find(r=>r.text===text));
        expect(takes[0].voice).not.toBe(takes[1].voice);
        expect(takes[0].sha256).not.toBe(takes[1].sha256);
    }
    for(const {notes,labels} of album) {
        const requests=pictures.map(list=>list.rows.find(r=>notes.some(note=>note.text===r.text)));
        expect(requests.map(r=>r.answer).sort()).toEqual([...labels].sort());
        for(const row of requests)expect(row.text).toBe(notes[labels.indexOf(row.answer)].text);
    }
    const dialogue=lists.filter(list=>list.task==='conversation');
    expect(dialogue).toHaveLength(stops.length);
    for(const [i,{turns,recall}] of stops.entries()) {
        const {instructions,rows}=dialogue[i];
        expect(instructions).toContain(recall.question);
        expect(rows.filter(r=>r.answer)).toEqual([rows.at(-1)]);
        expect(rows.at(-1).answer).toBe(recall.answer);
        expect(rows.map(r=>[r.voice,r.speaker,r.text])).toEqual(recall.evidence.flatMap(id=>{
            const turn=turns.find(t=>t.id===id);
            return [['B','Pierre',turn.targetSentence],['A',turn.speaker,turn.reply]];
        }));
    }
});

it('keeps the key private and matches each recording to the learner’s actual playback',()=>{
    const folder=makeFrenchStoryReview(tmpdir());
    try{
        const read=(...files)=>readFileSync(join(folder,...files),'utf8');
        expect(read('Read first.md')).toContain('blob/main/docs/SPEECH.md#two-voices-for-sound-contrasts');
        const keys=read('coordinator-key.tsv').trimEnd().split('\n').slice(1);
        expect(keys).toHaveLength(160);
        const audioKeys=new Map(keys.map(line=>{
            const [version,code,...cells]=line.split('\t');
            return [code,{version,cells}];
        }));
        const seen=new Set();
        const forms=frenchStoryForms();
        expect(forms).toHaveLength(15);
        for(const {id,rows,task} of forms) {
            const html=read(id,'listen.html');
            expect(html).not.toMatch(/coordinator-key|https?:\/\/|<script|<form/);
            expect(read(id,'credits.txt')).toContain('fr-6cca3e2b1364.bin');
            const doc=new DOMParser().parseFromString(html,'text/html');
            const visible=doc.body.textContent;
            const files=doc.querySelectorAll('audio');
            expect(files).toHaveLength(rows.length);
            const [columns,...sheet]=read(id,'responses.tsv').split('\n');
            expect(columns.includes('first_photo')).toBe(task==='photo');
            expect(columns.includes('answer_on_last_row')).toBe(task==='conversation');
            for(const [i,row] of rows.entries()) {
                const {version,cells}=audioKeys.get(row.code);
                expect(cells).toEqual([row.voice,row.speaker??'',row.text.replace(/\s+/gu,' '),row.answer??'',row.sha256]);
                expect(sheet[i].split('\t')).toEqual([version,row.code,...Array(columns.split('\t').length-2).fill('')]);
                if(row.answer)expect(visible.toLowerCase()).not.toContain(row.answer.toLowerCase());
                if(row.speaker)expect(files[i].parentElement.textContent).toContain(row.speaker);
                if(row.text.length>6)expect(visible).not.toContain(row.text);
                const [mime,base64]=files[i].getAttribute('src').split(',');
                expect(mime).toBe('data:audio/mpeg;base64');
                expect(createHash('sha256').update(Buffer.from(base64,'base64')).digest('hex')).toBe(row.sha256);
                seen.add(row.sha256);
                audioKeys.delete(row.code);
            }
        }
        expect(audioKeys.size).toBe(0);
        expect(seen.size).toBe(152);
    } finally {
        rmSync(folder,{recursive:true,force:true});
    }
});
