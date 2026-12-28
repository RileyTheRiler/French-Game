import { expect,it } from 'vitest';
import { recognitionItems,recognitionResult } from './recognition';
import { vocabularyList } from './vocabulary';
import { meaningChoices } from './meaningChoices';
import { preferenceActivities } from './preferenceActivities';
import { normalize } from '../learning/model';
import speech from '../learning/data/fr-speech.json';

it('samples nine distinct French words and topics even with a constant random source',()=>{
    for (const sample of [0,.23,.5,.75,.99999]) {
        const questions=recognitionItems(()=>sample);
        expect(questions).toHaveLength(9);
        expect(new Set(questions.map(q=>q.word.id)).size).toBe(9);
        expect(new Set(questions.map(q=>q.word.category)).size).toBe(9);
        for (const {word,options} of questions) {
            expect(options).toContain(word.english);
            expect(new Set(options.map(normalize)).size).toBe(4);
            for (const option of options) {
                expect(vocabularyList.find(w=>w.english===option).category).toBe(word.category);
            }
        }
    }
});

it('every possible target has a different meaning within its topic, an example and both clips',()=>{
    for(const word of vocabularyList) {
        const others=vocabularyList.filter(other=>other.category===word.category&&other.id!==word.id);
        expect(others.length).toBeGreaterThanOrEqual(3);
        expect(others.some(other=>normalize(other.english)===normalize(word.english))).toBe(false);
        expect(word.example.english).toBeTruthy();
        expect(speech.clips[word.french.toLowerCase()]).toBeDefined();
        expect(speech.clips[word.example.french.toLowerCase()]).toBeDefined();
    }
});

it('keeps passes and other choices separate from matches, and suggests an uncertain item before one recognised',()=>{
    const items=recognitionItems(()=>0);
    const answers=items.map(({word})=>word.english);
    answers[1]=items[1].options.find(option=>option!==items[1].word.english);
    answers[4]=null;
    const {summary,priority}=recognitionResult(items,answers);
    expect(summary).toMatchObject({matched:7,unsure:1,totalQuestions:9,accuracy:78});
    expect(priority.slice(0,2)).toEqual([items[4].word,items[1].word]);
    expect(new Set(priority.map(w=>w.id)).size).toBe(9);
    expect(Object.values(summary).every(n=>Number.isFinite(n))).toBe(true);
});

it('keeps historical reward limits even when none or all of the nine answers matched',()=>{
    const items=recognitionItems(()=>.25);
    const all=recognitionResult(items,items.map(q=>q.word.english));
    const none=recognitionResult(items,items.map(()=>null));
    expect(all.summary).toEqual({matched:9,unsure:0,totalQuestions:9,accuracy:100,xpAward:1080});
    expect(none.summary).toEqual({matched:0,unsure:9,totalQuestions:9,accuracy:0,xpAward:270});
});

it('offers four distinct meanings for all 137 words, keeping competing senses out of the same question',()=>{
    for(const word of vocabularyList) {
        const pool=vocabularyList.filter(w=>w.category===word.category);
        const choices=meaningChoices(word,pool,4,()=>.83);
        expect(new Set(choices.map(normalize)).size).toBe(4);
        expect(choices).toContain(word.english);
    }
    for (const pair of [['excuse me','sorry'],['the fish','fish'],['the café','coffee']]) {
        const words=pair.map(label=>vocabularyList.find(w=>w.english===label));
        for(const word of words) expect(meaningChoices(word,words)).toEqual([word.english]);
    }
});

it('can offer every topic including emotions, with no bias toward a higher score',()=>{
    const seen=new Set();
    for(let i=0;i<100;i++) {
        const questions=recognitionItems(()=>i/100);
        for (const {word} of questions) seen.add(word.category);
        expect(questions.reduce((sum,row)=>sum+row.reward,0)).toEqual(1080);
    }
    expect(seen).toEqual(new Set(vocabularyList.map(w=>w.category)));
});

it('uses four direct activity requests, leaving practice frequency out of the suggestions',()=>{
    const fields=['preferAudio','preferStructured','preferPressure','preferGrammar'];
    const requests=value=>Object.fromEntries(fields.map(key=>[key,value]));
    for(const value of [true,false]) {
        const links=preferenceActivities(requests(value));
        expect(links.map(a=>a.field)).toEqual(fields);
        expect(links.map(a=>a.to)).toEqual(value?
            ['/listen-repeat-lab','/learn/grammar','/game/falling-words','/game/grammar']:
            ['/french?studio=writing','/neighborhood','/reading-room','/study-session']);
        expect(preferenceActivities({...requests(value),preferDaily:true})).toEqual(links);
    }
});

it('does not fill in missing preferences or treat a string as a preference',()=>{
    expect(preferenceActivities()).toEqual([]);
    expect(preferenceActivities({preferPressure:'no',preferDaily:true})).toEqual([]);
    expect(preferenceActivities({preferAudio:false})).toEqual([
        {field:'preferAudio',to:'/french?studio=writing',title:'French writing room',reason:'Reading and writing'}
    ]);
});
