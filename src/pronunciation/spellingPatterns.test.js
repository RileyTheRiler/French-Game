import { describe, expect, it } from 'vitest';
import { soundExamples } from '../learning/data/patterns';
import { analyzeWord } from './analyze';
import { spellingPattern } from './spellingPatterns';

describe('one spelling across words',()=>{
    for(const [lang,letters,groups] of [
        ['fr','c',['k','s']], ['fr','e',['ə','ɛ','']], ['fr','g',['g','ʒ']],
        ['fr','ll',['l','j']], ['fr','ou',['u','w']], ['fr','s',['s','z','']],
        ['fr','t',['t','']], ['fr','x',['ks','gz','s','']],
        ['es','c',['k','s']], ['es','g',['g','x']], ['es','r',['r','ɾ']],
        ['es','x',['x','ks']], ['es','y',['ʝ','i']]
    ]) {
        it(lang+' · '+letters+' highlights the spelling for each expected reading',()=>{
            const pattern=spellingPattern(lang,{letters:letters.toUpperCase(),sound:groups[0]});
            expect(pattern.letters).toBe(letters);
            expect(pattern.models.map(m=>m.sound)).toEqual(groups);
            for (const model of pattern.models) {
                const {word,before,after,letters:marked}=model;
                expect(before+marked+after).toBe(word);
                expect(marked.toLowerCase()).toBe(letters);
                expect(model.sounds.join('')).toBe(model.sound);
                expect(analyzeWord(word,lang).source).not.toMatch(/estimate/i);
                expect(soundExamples[lang]).toContain(word);
                expect(spellingPattern(lang,model)).toEqual(pattern);
            }
        });
    }

    it('does not assign isolated readings to a French liaison or a different spelling',()=>{
        const liaison=analyzeWord('les','fr','amis').parts.at(-1);
        expect(liaison.link).toBeTruthy();
        expect(spellingPattern('fr',liaison)).toBeUndefined();
        expect(spellingPattern('fr',{separator:true,letters:'-'})).toBeUndefined();
        expect(spellingPattern('es',{letters:'rr',sound:'r'})).toBeUndefined();
        expect(spellingPattern('fr',{letters:'c',sound:''})).toBeUndefined();
    });
});
