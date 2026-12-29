import { expect, it } from 'vitest';
import { initialProfile, place, record, recordScene } from '../model';
import { characterAt, turnsPerScene, stageScenes } from './steps';
import { previewAt, previewIndex, moves } from './moves';
import { previewLine, previewLines } from './preview';
import { phraseTokens } from '../../pronunciation/tokenize';
import { analyzeWord } from '../../pronunciation/analyze';

it('can look ahead or back across all 21 moments without writing any part of a profile',()=>{
    const p=initialProfile();
    const snapshot=structuredClone(p);
    expect(previewIndex(p)).toBe(0);
    expect(moves.map((_,n)=>previewAt(p,n).status)).toEqual(['Your story now',...Array(20).fill('Look ahead')]);
    expect([0,1,2,3,4,5,6].map(stage=>previewIndex(p,stage))).toEqual([0,3,9,12,15,17,19]);
    expect(p).toEqual(snapshot);
    const teen=place(p,'B1',[]);
    expect(previewIndex(teen)).toBe(12);
    expect(previewAt(teen,8).status).toBe('Earlier in life');
    expect(previewAt(teen,12)).toMatchObject({id:'plans',stage:3,status:'Your story now'});
    expect(previewAt(teen,13).status).toBe('Look ahead');
    expect(teen.growing).toBeUndefined();
});

it('returns to the same pose and age after each picture and every story turn',()=>{
    let p=initialProfile();
    function check() {
        const {fraction,stage,age,action}=characterAt(p);
        const i=previewIndex(p);
        expect(previewAt(p,i)).toMatchObject({fraction,stage,age,action,status:'Your story now'});
    }
    check();
    for(const id of ['book','cat','milk','ball','bear']) {
        p=record(p,{id,kind:'point',level:'First words',skill:'vocabulary'},{correct:true});
        check();
    }
    for(const [stage,band] of ['','A1','A2','B1','B2','C1','C2'].entries()) {
        if(!stage) continue;
        p=place(p,band,[]);
        check();
        for (const scene of stageScenes[stage]) for (let n=0;n<turnsPerScene;n++) {
            p=recordScene(p,scene.id,n,true);
            check();
        }
    }
});

for(const lang of ['fr','es']) {
    it(lang+' · every model highlights words it actually contains, with a complete sound analysis',()=>{
        const lines=previewLines(lang);
        expect(lines).toHaveLength(21);
        expect(new Set(lines).size).toBe(lines.length);
        for(const {id} of moves) {
            const {text,meaning,focus,note,task}=previewLine(lang,id);
            expect([text,meaning,note,task].every(t=>typeof t==='string' && t.length>1)).toBe(true);
            const tokens=phraseTokens(text);
            const words=tokens.map(t=>t.word.toLowerCase());
            expect(focus.length).toBeGreaterThan(0);
            expect(words,text).toEqual(expect.arrayContaining(focus));
            for(const {word,next,phrase} of tokens) {
                const reading=analyzeWord(word,lang,next,phrase);
                expect(reading?.parts?.length,word).toBeGreaterThan(0);
                expect(reading.approximate,word).toBeFalsy();
            }
        }
    });
}
it('follows one toy from recognising it, to wanting it and then to asking about it',()=>{
    const lines=lang=>['reach','my-turn','where'].map(id=>previewLine(lang,id).text);
    expect(lines('fr')).toEqual(['Tu vois le ballon ?','Je veux le ballon.','Il est où, mon ballon ?']);
    expect(lines('es')).toEqual(['¿Ves la pelota?','Quiero la pelota.','¿Dónde está mi pelota?']);
});
