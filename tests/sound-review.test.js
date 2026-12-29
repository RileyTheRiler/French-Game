import { Buffer } from 'node:buffer';
import { createHash } from 'node:crypto';
import { readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { expect, it } from 'vitest';
import { makeSoundReview, soundForms } from '../scripts/sound-review.mjs';
import { predictionWords } from '../src/learning/data/trySounds';
import { patternSets } from '../src/pronunciation/spellingPatterns';
import { walks } from '../src/learning/data/soundWalks';

for(const lang of ['fr','es']){
    it(lang+' · listener forms cover each model, practice word and clue with separate contexts',()=>{
        const forms=soundForms(lang);
        expect(forms).toHaveLength(lang==='fr'?9:6);
        for(const {rows} of forms){
            expect(rows.length).toBeGreaterThanOrEqual(5);
            expect(rows.length).toBeLessThanOrEqual(10);
            expect(new Set(rows.map(r=>r.role==='line')).size).toBe(1);
        }
        const all=forms.flatMap(f=>f.rows);
        const models=all.filter(r=>r.role==='model').map(r=>r.text);
        const practice=all.filter(r=>r.role==='practice').map(r=>r.text);
        expect(models.sort()).toEqual([...new Set(Object.values(patternSets[lang]).flatMap(p=>p.words))].sort());
        expect(practice.sort()).toEqual(predictionWords(lang).map(p=>p.word).sort());
        expect(all.filter(r=>r.role!=='line').every(r=>r.readings.length>0)).toBe(true);
        expect(all.filter(r=>r.role==='line').map(r=>r.text).sort()).toEqual(
            walks[lang].flatMap(story=>story.steps.map(s=>s[4])).sort());
        expect(new Set(all.map(r=>r.sha256)).size).toBe(all.length);
    });
}

it('keeps first responses blank and each unlabelled recording matched to the coordinator key',()=>{
    const parent=makeSoundReview(tmpdir());
    try {
        const read=(...parts)=>readFileSync(join(parent,...parts),'utf8');
        const key=new Map(read('coordinator-key.tsv').trim().split('\n').slice(1).map(line=>{
            const [stamp,code,role,recording,word,reading,hash]=line.split('\t');
            return [code,{stamp,role,recording,word,reading,hash}];
        }));
        expect(key.size).toBe(131);
        expect(key.get('fr-listen-07-006').reading).toBe('c → /s/ and e → /ɛ/');
        expect(key.get('es-listen-03-007')).toMatchObject({recording:'giro',reading:'g → /x/'});
        expect(key.get('es-listen-05-002')).toMatchObject({recording:'¿Dónde giro?',reading:''});
        const manual=read('Read first.md');
        for(const [code] of manual.matchAll(/(?:es|fr)-listen-\d\d-\d{3}/g)){
            expect(key.has(code)).toBe(true);
            expect(manual).toContain(key.get(code).recording);
        }
        for(const {id,rows} of ['fr','es'].flatMap(soundForms)){
            const html=read(id,'listen.html');
            const instructions=html.replace(/data:audio\/mpeg;base64,[^"]+/g,'');
            expect(instructions).not.toMatch(/<script|<form|coordinator|→|giro|vanille|magasin/i);
            expect(instructions).toContain('Skip anything');
            expect(read(id,'credits.txt')).toBe(readFileSync('public/speech-credits.txt','utf8'));
            const audio=[...html.matchAll(/src="data:audio\/mpeg;base64,([^"]+)"/g)];
            const sheet=read(id,'responses.tsv').split('\n').slice(1,-1);
            expect(sheet).toHaveLength(rows.length);
            expect(audio).toHaveLength(rows.length);
            for(const [i,{code,text}] of rows.entries()){
                const {stamp,recording,hash}=key.get(code);
                expect(text).toBe(recording);
                expect(html).toContain('Recording '+code);
                expect(sheet[i].split('\t')).toEqual([stamp,code,'','','','']);
                expect(createHash('sha256').update(Buffer.from(audio[i][1],'base64')).digest('hex')).toBe(hash);
                key.delete(code);
            }
        }
        expect(key.size).toBe(0);
    } finally { rmSync(parent,{recursive:true,force:true}); }
});
