import { describe, expect, it } from 'vitest';
import { firstWords, playroomWords } from '../data/first';
import { checkAnswer, normalize } from '../spelling/forms';
import { growthLines, growthScene } from './content';
import { scenes, stageScenes, turnsPerScene } from './steps';
import { frenchScenes } from './french';
import { spanishScenes } from './spanish';

for (const [lang,book] of Object.entries({fr:frenchScenes,es:spanishScenes})) {
    describe(lang+' · Growing up',()=>{
        it('introduces familiar objects in each language and retains all eight pictures',()=>{
            const order=playroomWords(lang).map(item=>item.object);
            expect(order.slice(0,5)).toEqual(['ball','milk','water',lang==='fr'?'book':'apple','cat']);
            expect(order.sort()).toEqual(firstWords(lang).map(item=>item.object).sort());
        });
        it('offers the complete story and handles unknown links',()=>{
            expect(Object.keys(book)).toEqual(scenes.map(({id})=>id));
            expect(growthScene(lang,'unknown')).toBeUndefined();
            expect(growthScene('other','where')).toBeUndefined();
        });

        const recordings=new Set(growthLines(lang));
        const props=firstWords(lang).map(word=>word.object);
        for (const {id} of scenes) {
            it(id+' gives a listening cue, a choice, a reconstruction and a fresh use',()=>{
                const {turns,focus,setting,speaker,close}=growthScene(lang,id);
                expect(turns).toHaveLength(turnsPerScene);
                expect(turns.map(t=>t.kind)).toEqual(['listen','reply','build','build']);
                expect(new Set(turns.map(t=>t.prompt)).size).toBe(turnsPerScene);
                for (const text of [setting,speaker,focus,...close]) expect(text.trim()).toBeTruthy();
                expect(recordings.has(close[0])).toBe(true);
                for (const turn of turns) {
                    const {kind,answer,options,parts,also,meaning}=turn;
                    expect(meaning.length).toBeGreaterThan(0);
                    expect(new Set(options.map(normalize)).size).toBe(options.length);
                    expect(options.length).toBeGreaterThan(1);
                    for (const option of options) {
                        if (turn.pictures) expect(props).toContain(option);
                        if (kind!=='listen') expect(recordings.has(option)).toBe(true);
                    }
                    expect(recordings.has(turn.text ?? answer)).toBe(true);
                    if (kind==='build') {
                        expect(options.length).toBeGreaterThan(parts.length);
                        expect(checkAnswer(turn,parts.join(' '))).toBe('correct');
                        expect(options.slice(0,parts.length)).toEqual(parts);
                        for (const variant of also) expect(checkAnswer(turn,variant)).toBe('correct');
                        for (const incorrect of options.slice(parts.length)) {
                            expect(checkAnswer(turn,incorrect)).toBe('different');
                        }
                    } else {
                        expect(options).toHaveLength(3);
                        expect(options).toContain(answer);
                    }
                }
                expect(turns[2].answer).not.toBe(turns[3].answer);
            });
        }
        it('begins with familiar pictures and one-word then two-word expression',()=>{
            for (const {id,index} of stageScenes[1]) {
                const [cue,...spoken]=growthScene(lang,id).turns;
                expect(!!cue.pictures).toBe(index<3);
                if(index<2) for(const {answer} of spoken) {
                    expect(normalize(answer).split(' ')).toHaveLength(index+1);
                }
            }
        });
    });
}

it('supports characteristic requests and different ways to report the past',()=>{
    const line=(lang,id)=>growthScene(lang,id).turns[2];
    expect(line('fr','my-turn').parts).toEqual(['je','veux','le ballon']);
    expect(line('es','my-turn').parts).toEqual(['quiero','la pelota']);
    expect(checkAnswer(line('es','my-turn'),'Yo quiero la pelota')).toBe('correct');
    expect(checkAnswer(line('es','yesterday'),'Corri y luego me cai')).toBe('accent');
    expect(checkAnswer(line('fr','yesterday'),"j'ai couru et puis j'ai glissé")).toBe('correct');
});
