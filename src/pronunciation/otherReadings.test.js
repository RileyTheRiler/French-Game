import { describe, expect, it } from 'vitest';
import { numberPattern } from './spellingPatterns';
import { analyzeWord } from './analyze';
import { phraseTokens } from './tokenize';
import primary from '../learning/data/fr-speech.json';
import secondary from '../learning/data/fr-contrasts.json';

describe('French endings in context',()=>{
    it.each([
        ['six','heures','siz','/sis/','/si/'],
        ['six','pommes','si','/sis/','/siz/'],
        ['SIX',undefined,'sis','/siz/','/si/'],
        ['dix','minutes','di','/dis/','/diz/'],
        ['dix','ans','diz','/dis/','/di/'],
        ['Dix',undefined,'dis','/diz/','/di/']
    ])('gives the two other ways to say %s before %s',(word,next,current,count,other)=>{
        const {ipa,notes}=analyzeWord(word,'fr',next);
        const hint=notes.join(' ');
        expect(ipa).toBe(current);
        expect(hint).not.toContain('/'+current+'/');
        expect(hint).toContain(count);
        expect(hint).toContain(other);
        expect(hint).toMatch(/count|vowel|consonant/);
    });
    it.each([
        ['neuf','heures','nœv','nœf'],['huit','jours','ɥi','ɥit'],
        ['tout','en','tut','tu'],['plus','agréable','plyz','ply'],
        ['dix-neuf','ans','nœv','nœf'],['quatre-vingt-dix','ans','diz','dis'],
        ['dix-huit','personnes','ɥi','ɥit'],['quatre-vingt‐dix','minutes','di','dis']
    ])('uses the actual final component of %s before %s',(word,next,current,base)=>{
        const {ipa,notes}=analyzeWord(word,'fr',next);
        expect(ipa.endsWith(current)).toBe(true);
        expect(notes.join(' ')).not.toContain('/'+current+'/');
        expect(notes.join(' ')).toContain('/'+base+'/');
    });
    it('distinguishes a pronounced final s and a liaison from the silent ending',()=>{
        const reading=analyzeWord('plus','fr',undefined,'En plus');
        expect(reading.ipa).toBe('plys');
        expect(reading.notes.join(' ')).toContain('/plyz/');
        expect(reading.notes.join(' ')).toContain('/ply/');
        expect(reading.notes.join(' ')).not.toContain('/plys/');
    });
    it('keeps the compass reading out of the contraction',()=>{
        expect(analyzeWord('est','fr').notes.join(' ')).toContain('east');
        for (const w of ["c'est",'c’est','s’est','n’est']) {
            expect(analyzeWord(w,'fr','une').notes.join(' ')).not.toContain('/ɛst/');
        }
    });
    it('never suggests the same final component as an alternative in the recorded phrases',()=>{
        const touched=new Set();
        for(const text of [...Object.keys(primary.clips),...Object.keys(secondary.clips)]){
            for(const {word,next,phrase} of phraseTokens(text)){
                const {parts,notes,muted,link}=analyzeWord(word,'fr',next,phrase);
                if(!muted&&!link&&!phrase)continue;
                const last=parts.slice(parts.findLastIndex(p=>p.separator)+1).map(p=>p.sound).join('');
                touched.add(word+' '+last);
                for(const note of notes)if(/Other readings|may also|can also|When counting|With a vowel|Before a consonant/.test(note)){
                    expect(note,text).not.toContain('/'+last+'/');
                }
            }
        }
        expect(touched).toContain('six siz');
        expect(touched).toContain('dix-neuf nœv');
        expect(touched).toContain('plus plys');
    });
});

describe('the same spelling in three recordings',()=>{
    it.each([
        ['SIX','six heures','six pommes'],
        ['dix','dix heures','dix minutes']
    ])('lets the learner switch contexts from any x in %s',(word,clock,group)=>{
        for(const next of [undefined,'heures',group.split(' ')[1]]) {
            const selected=analyzeWord(word,'fr',next).parts.at(-1);
            const {models}=numberPattern('fr',word,selected);
            expect(models.map(m=>m.word)).toEqual([word.toLowerCase(),clock,group]);
            expect(models.map(m=>m.sounds)).toEqual([['s'],['z'],[]]);
            for(const {word:text,before,letters,after} of models){
                expect(letters).toBe('x');
                expect(before+letters+after).toBe(text);
                expect(primary.clips[text]).toBeDefined();
            }
        }
    });
    it('leaves other x spellings and other letters alone',()=>{
        const {parts}=analyzeWord('six','fr');
        expect(numberPattern('fr','six',parts[0])).toBeUndefined();
        expect(numberPattern('fr','quatre-vingt-dix',parts[2])).toBeUndefined();
        expect(numberPattern('fr','prix',parts[2])).toBeUndefined();
        expect(numberPattern('es','six',parts[2])).toBeUndefined();
    });
});
