import { expect,it } from 'vitest';
import { GRAMMAR_DRILLS,grammarExamples } from './grammar';
import { vocabularyList as deck } from './vocabulary';
import { focusSummary,focusTurns,sprintResult } from './focus';
import { makeSpeedQuestion } from '../utils/practiceQueue';
import { makeDailyMix } from '../utils/dailyMix';
import { getDifficultyConfig } from '../components/ui/DifficultyDial';
import { normalize } from '../learning/model';

it('selects ten distinct complete grammar items and keeps the existing data intact',()=>{
    const initial=JSON.stringify(GRAMMAR_DRILLS);
    for(const seed of [0,.5,.75,.99999]) {
        const turns=focusTurns('grammarHour',[],[],4,()=>seed);
        expect(new Set(turns.map(t=>t.drill.id)).size).toBe(10);
        for(const turn of turns) {
            expect(turn.options.filter(o=>o===turn.answer)).toHaveLength(1);
            expect(grammarExamples[turn.drill.id].every(x=>x.length>1)).toBe(true);
        }
    }
    expect(JSON.stringify(GRAMMAR_DRILLS)).toBe(initial);
});

it('offers more options with a higher difficulty setting, still respecting small decks and snoozed targets',()=>{
    const choices=[0,25,50,75,100].map(d=>getDifficultyConfig(d).numOptions);
    expect(choices).toEqual([2,3,4,4,4]);
    const priority=[{...deck[0],snoozeUntil:45},...deck.slice(1)];
    for(const size of choices) {
        const turns=focusTurns('listeningLab',deck,priority,size,()=>.75,20);
        expect(turns).toHaveLength(12);
        expect(new Set(turns.map(t=>t.word.id))).toEqual(new Set(deck.slice(1,13).map(w=>w.id)));
        for (const {options,answer} of turns) {
            expect(new Set(options.map(normalize)).size).toBe(size);
            expect(options).toContain(answer);
        }
    }
    expect(focusTurns('listeningLab',deck.slice(0,2),deck.slice(0,2),4)[0].options).toHaveLength(2);
});

it('does not present a one-choice game or two interchangeable glosses',()=>{
    for (const pool of [[],[deck[0]],deck.slice(6,8),deck.filter(w=>/poisson/.test(w.french))]) {
        expect(makeSpeedQuestion(pool)).toBeNull();
        expect(focusTurns('listeningLab',pool,pool,4)).toHaveLength(0);
        const mix=makeDailyMix(pool,pool,true);
        expect(mix.every(turn=>!['listen','translate','speed'].includes(turn.type))).toBe(true);
    }
    const question=makeSpeedQuestion(deck,'b1',()=>0);
    expect(question.currentWord.id).not.toBe('b1');
    expect(question.options).toContain(question.currentWord.english);
});

it('gives no credit for guided listening and retains both guided words and misses for revision',()=>{
    const turns=focusTurns('listeningLab',deck,deck,4);
    const responses=turns.map((turn,i)=>({turn,correct:i!==1,guided:i===4}));
    expect(focusSummary(responses)).toEqual({matches:10,checked:11,guided:1,revisit:[turns[1],turns[4]],bonus:100});
});

it('retains a single example for a repeated sprint miss without losing the choice count',()=>{
    const answers=[false,false,true].map(correct=>({word:deck[0],correct}));
    expect(sprintResult(answers,true)).toEqual({matches:1,checked:3,untimed:true,bonus:5,revisit:[{word:deck[0]}]});
    expect(sprintResult([])).toEqual({matches:0,checked:0,untimed:false,bonus:0,revisit:[]});
});
