import { describe, expect, it } from 'vitest';
import { initialProfile, place, record, recordScene } from '../model';
import { firstWords } from '../data/first';
import { scenes, turnsPerScene } from './steps';
import { wordHistory } from './wordHistory';

function play(profile, id, n=turnsPerScene) {
    for(let i=0;i<n;i++) profile=recordScene(profile,id,i,true);
    return profile;
}

function exampleProfile(lang) {
    let profile=place(initialProfile(),'C2',[]);
    for (const word of firstWords(lang)) profile=record(profile,word,{correct:true});
    for (const scene of scenes) profile=play(profile,scene.id);
    return profile;
}

describe('Revisiting words in the growth journal',()=>{
    it('never invents earlier speech after a check-in or on a legacy profile',()=>{
        const profile=place(initialProfile(),'C2',[]);
        delete profile.growing;
        expect(wordHistory('fr',profile)).toEqual([]);
        expect(wordHistory('es',play(profile,'why'))).toEqual([]);
    });
    it('waits for a second encounter and keeps later examples and observations hidden',()=>{
        let profile=place(initialProfile(),'A1',[]);
        const water=firstWords('es').find(w=>w.object==='water');
        profile=record(profile,water,{correct:false});
        profile=play(profile,'hello');
        expect(wordHistory('es',profile)).toEqual([]);
        profile=record(profile,water,{correct:true});
        profile=play(profile,'more',2);
        const groups=wordHistory('es',profile);
        expect(groups).toHaveLength(1);
        expect(groups[0].examples.map(e=>e.text)).toEqual(['el agua','¡Agua!']);
        expect(groups[0].note).toBeNull();
        expect(wordHistory('es',recordScene(profile,'more',2,false))).toEqual(groups);
        expect(wordHistory('es',recordScene(profile,'more',2,true,true))[0].examples.at(-1).text).toBe('Más agua.');
    });
    it.each(['fr','es'])('uses each actual %s example and preserves the learner record',lang=>{
        const profile=exampleProfile(lang);
        const before=structuredClone(profile);
        const groups=wordHistory(lang,profile);
        expect(groups.map(g=>g.examples.map(e=>e.text))).toEqual(lang==='fr'?[
            ['Maman !','Là, maman !'],['le ballon','Je veux le ballon.','Il est où, mon ballon ?'],
            ['Pourquoi le cerf-volant monte ?','Je réparerai le cerf-volant avant de le prêter.','Lina a dit qu’elle réparerait le cerf-volant.']
        ]:[
            ['el agua','¡Agua!','Más agua.','Quiero agua.'],['la pelota','Quiero la pelota.','¿Dónde está mi pelota?'],
            ['¿Por qué sube el papalote?','Voy a arreglar el papalote antes de prestarlo.','Lina dijo que arreglaría el papalote.']
        ]);
        for(const group of groups) {
            expect(group.note).toBeTruthy();
            let previous=-1;
            for (const e of group.examples) {
                expect(e.stage+e.fraction).toBeGreaterThan(previous);
                expect(e.meaning).toBeTruthy();
                previous=e.stage+e.fraction;
            }
        }
        expect(profile).toEqual(before);
    });
});
