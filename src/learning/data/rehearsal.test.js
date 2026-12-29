// @vitest-environment node
import {it,expect} from 'vitest';
import {readFileSync} from 'node:fs';
import {callAt,rehearsalLines,rehearsal,reserve} from './rehearsal.js';
import {analyzeWord} from '../../pronunciation/analyze.js';
import {phraseTokens} from '../../pronunciation/tokenize.js';

for(const lang of ['fr','es']){
    it(lang+' · every round can be resolved, with clarification required on the shared messages',()=>{
        for (const [index,call] of rehearsal[lang].calls.entries()){
            const one=callAt(lang,index,1),two=callAt(lang,index,2);
            expect(one.message===two.message).toBe(Boolean(call.shared));
            expect(one.note).not.toBe(two.note);
            expect(one.reply).not.toBe(two.reply);
            for(const entry of [one,two]){
                for(const choice of [1,2]){
                    const result=choice===entry.people?'ready':'listen';
                    expect(reserve(entry,true,choice)).toBe(result);
                    expect(reserve(entry,false,choice)).toBe(call.shared?'clarify':result);
                }
            }
        }
        expect(()=>callAt(lang,4,1)).toThrow();
        expect(()=>callAt(lang,0,0)).toThrow();
    });

    it(lang+' · the full note, each selectable word and linked group all have a recording',()=>{
        const {clips}=JSON.parse(readFileSync(new URL('./'+lang+'-speech.json',import.meta.url)));
        const recorded=text=>expect(Object.hasOwn(clips,text.toLowerCase()),text).toBe(true);
        for (const line of rehearsalLines(lang)){
            recorded(line);
            for(const {word,next,phrase} of phraseTokens(line)){
                const reading=analyzeWord(word,lang,next,phrase);
                expect(reading.approximate,word).toBe(false);
                recorded(word);
                if(reading.link || reading.muted || reading.beforeEt || reading.beforeSucre) recorded(word+' '+next);
            }
        }
    });
}

it('the French shared notes differ in writing and have identical broad readings',()=>{
    const sounds=line=>phraseTokens(line).map(({word,next})=>analyzeWord(word,'fr',next).ipa).join(' ');
    for(const [index,item] of rehearsal.fr.calls.entries()){
        const one=sounds(item.notes[0]),two=sounds(item.notes[1]);
        if(item.shared) {
            expect(one).toBe(two);
            expect(callAt('fr',index,1).message).toBe(callAt('fr',index,2).message);
        } else {
            expect(two).toMatch(/^ɛlz a/);
            expect(one).toMatch(/^ɛl a/);
        }
    }
});

it('the Spanish rehearsal time alone has no count and the other verbs keep a plural n',()=>{
    for (const [i,item] of rehearsal.es.calls.entries()){
        if(i===1) expect(item.shared).toBe('El ensayo es a mediodía.');
        else expect(item.shared).toBeUndefined();
        const [first,second]=item.words;
        expect(second).toBe(first+'n');
    }
});
