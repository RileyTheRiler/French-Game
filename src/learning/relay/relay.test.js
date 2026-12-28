import { expect, it } from 'vitest';
import { relayLines, scenesFor } from './content';
import { deal, detailFor, step } from './round';
import { courses } from '../course';
import { levels } from '../model';
import { analyzeWord } from '../../pronunciation/analyze';
import { phraseTokens } from '../../pronunciation/tokenize';
import { festival } from '../messages/festival';
import fr from '../data/fr-speech.json';
import es from '../data/es-speech.json';

for (const lang of ['fr','es']) {
    const scenes=scenesFor(lang);
    it(lang+' has a scenario, two independent details and four possible actions in every chapter',()=>{
        expect(scenes.map(s=>s.level)).toEqual(levels);
        expect(new Set(scenes.map(s=>s.id)).size).toBe(scenes.length);
        for (const scene of scenes) {
            expect(scene.person.name).toBeTruthy();
            expect(scene.details).toHaveLength(2);
            expect(festival[scene.mission]).toBeDefined();
            expect(courses[lang].units.find(unit=>unit.id===scene.mission)?.level).toBe(scene.level);
            for (const detail of scene.details) {
                expect(detail.question).toMatch(/\?$/);
                expect(detail.meaning).toMatch(/\?$/);
                expect(detail.options).toHaveLength(2);
                for(const key of ['goal','line','label']) {
                    expect(detail.options[0][key]).toBeTruthy();
                    expect(detail.options[1][key]).toBeTruthy();
                    expect(detail.options[0][key]).not.toBe(detail.options[1][key]);
                }
            }
        }
    });
    it(lang+' questions, actions, requests and individual words have recordings and spelling matches',()=>{
        const {clips}=lang==='fr'?fr:es;
        const lines=relayLines(lang);
        expect(lines.length).toBe(60);
        for (const text of lines) {
            expect(clips[text.toLowerCase()],text).toBeDefined();
            for(const {word,next} of phraseTokens(text.toLowerCase())) {
                const analysis=analyzeWord(word,lang,next);
                expect(analysis.approximate,word).toBeFalsy();
                expect(clips[word],word).toBeDefined();
                if (analysis.link || analysis.muted) expect(clips[word+' '+next],word+' '+next).toBeDefined();
            }
        }
    });
}

it('keeps the silent x, linking consonants and regional Spanish sounds in the examples',()=>{
    for (const [word,next,ipa] of [
        ['six','places','si'],['grand','écran','gʁɑ̃t'],['bien','accordé','bjɛ̃n'],
        ['prêts','à','pʁɛz'],['faut','une','fot'],['doit-on','entendre','dwatɔ̃n'],
        ['suffirait',null,'syfiʁɛ'],['chaises','en','ʃɛz']
    ]) expect(analyzeWord(word,'fr',next).ipa,word).toBe(ipa);
    expect(analyzeWord('sándwiches','es').ipa).toBe('ˈsandwit͡ʃes');
    expect(analyzeWord('quince','es').ipa).toBe('ˈkinse');
});

const send=(round,type,index)=>step(round,{type,index});
function example(mode,target,first) {
    const sequence=[(target+0.1)/4,first?0.9:0.1];
    return deal(mode,null,()=>sequence.shift()??0.6);
}

it('asks for missing information before unlocking the board, whichever detail comes first',()=>{
    for(let id=0;id<4;id++) for (const i of [0,1]) {
        const round=example('solo',id,i);
        expect(round.first).toBe(i);
        expect(round.actions.filter(a=>a[i]===round.target[i])).toHaveLength(2);
        expect(send(round,'ask',i)).toBe(round);
        expect(send(round,'read',1-i)).toBe(round);
        const first=send(round,'heard',i);
        const repeat=send(first,'ask',i);
        expect(send(repeat,'choices')).toBe(repeat);
        const question=send(repeat,'ask',1-i);
        expect(send(question,'choices')).toBe(question);
        const reply=send(question,'read',1-i);
        expect(reply.shown[1-i]).toBe(true);
        const concealed=send(reply,'hide',1-i);
        expect(concealed.shown[1-i]).toBe(false);
        expect(concealed.received[1-i]).toBe(true);
        const board=send(concealed,'choices');
        expect(board.screen).toBe('choices');
        expect(send(board,'check').screen).toBe('listen');
        for(const [index,action] of board.actions.entries()) {
            const result=send(board,'choose',index);
            const mismatch=[0,1].filter(j=>action[j]!==board.target[j]);
            expect(result.mismatch).toEqual(mismatch);
            expect(result.screen).toBe(mismatch.length?'choices':'finish');
            if(mismatch.length) {
                expect(send(result,'choose',board.actions.indexOf(board.target)).screen).toBe('finish');
            }
        }
    }
});

it('keeps the speaker card behind a cover screen in both directions and supports original questions',()=>{
    const initial=example('pair',2,1);
    expect(send(initial,'choices')).toBe(initial);
    const cover=send(initial,'cover');
    expect(cover.screen).toBe('toListener');
    const listener=send(cover,'uncover');
    expect(listener.screen).toBe('ask');
    expect(send(listener,'choices')).toBe(listener);
    for(const i of [0,1,'own']) {
        const asked=send(listener,'ask',i);
        const hidden=send(asked,'cover');
        expect(hidden.screen).toBe('toSpeaker');
        const speaker=send(hidden,'uncover');
        expect(speaker.screen).toBe('speaker');
        expect(speaker.asked).toBe(i);
        const returned=send(send(speaker,'cover'),'uncover');
        expect(returned).toEqual(asked);
        const board=send(returned,'choices');
        expect(board.screen).toBe('choices');
        expect(send(board,'check').screen).toBe('ask');
        expect(send(board,'choose',board.actions.indexOf(board.target)).screen).toBe('finish');
    }
});

it('changes at least one requested detail in the next round and keeps the model and action consistent',()=>{
    for (const lang of ['fr','es']) for (const scene of scenesFor(lang)) for(let id=0;id<4;id++) {
        const round=example('pair',id,0);
        const next=deal('pair',round,()=>0.5);
        expect(next.target).not.toEqual(round.target);
        expect(detailFor(scene,round,0)).toEqual(scene.details[0].options[Math.floor(id/2)]);
        expect(detailFor(scene,round,1)).toEqual(scene.details[1].options[id%2]);
    }
});
