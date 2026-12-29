import { describe, it, expect } from 'vitest';
import { analyzeWord } from './analyze';
import { phraseTokens } from './tokenize';

describe('connected French in the course',()=>{
    it.each([
        ['dans','une','dɑ̃z'],['Sans','alcool','sɑ̃z'],['sans','y','sɑ̃z'],['sous','un','suz'],
        ['vingt-deux','heures','vɛ̃tdøz'],['plusieurs','arrêts','plyzjœʁz'],
        ['certains','habitants','sɛʁtɛ̃z'],['Quelles','alternatives','kɛlz'],
        ['aucun','intérêt','okœ̃n'],['bien','essayer','bjɛ̃n'],['tout','en','tut'],
        ['C’est','Alex','sɛt'],["C'est",'urgent','sɛt'],['son','intention','sɔ̃n']
    ])('shows the link heard in %s %s and preserves the original spelling',(word,next,ipa)=>{
        const reading=analyzeWord(word,'fr',next);
        expect(reading.ipa).toBe(ipa);
        expect(reading.link).toMatchObject({next,sound:ipa.at(-1)});
        expect(reading.parts.at(-1)).toMatchObject({link:true});
        expect(reading.parts.at(-1).sounds.at(-1)).toBe(ipa.at(-1));
        expect(reading.parts.map(p=>p.letters).join('')).toBe(word);
        expect(analyzeWord(word,'fr').ipa).toBe(ipa.slice(0,-1));
    });
    it('does not infer a link just because a neighbour starts with a vowel',()=>{
        for (const [word,next] of [['sous','le'],['dans','onze'],['sans','honte'],['bien','ici'],['tout','haut'],
            ['quelles','étaient'],['bon','est'],['dans','huit'],['deux','et'],['et','un']]) {
            expect(analyzeWord(word,'fr',next).link).toBeFalsy();
        }
        expect(phraseTokens('Sans, un instant.')[0].next).toBeUndefined();
    });
    it.each([['heures','œʁ'],['fruits','fʁɥi'],['lait','lɛ'],['française','fʁɑ̃sɛz'],['baguette','bagɛt']])(
        'never adds a sound to %s before et, even if the word has its own final consonant',(word,ipa)=>{
            const reading=analyzeWord(word,'fr','et');
            expect(reading.beforeEt).toBe(true);
            expect(reading.link).toBeFalsy();
            expect(reading.ipa).toBe(ipa);
            expect(analyzeWord(word,'fr').beforeEt).toBeFalsy();
        });
    it.each([['publierons','pybliʁɔ̃'],['vérifierons','veʁifiʁɔ̃'],['justifierait','ʒystifiʁɛ']])(
        'keeps the e visible when the model drops it in %s',(word,ipa)=>{
            const reading=analyzeWord(word,'fr');
            expect(reading.ipa).toBe(ipa);
            expect(reading.parts.find(p=>p.letters==='e').sounds).toEqual([]);
            expect(reading.notes.join(' ')).toMatch(/before r/);
        });
    it.each([['devrions','dəvʁijɔ̃'],['maintiendrions','mɛ̃tjɛ̃dʁijɔ̃']])(
        'maps two sounds to the i in the ending of %s',(word,ipa)=>{
            const reading=analyzeWord(word,'fr');
            expect(reading.ipa).toBe(ipa);
            expect(reading.parts.findLast(p=>p.letters==='i').sounds).toEqual(['i','j']);
            expect(reading.notes.join(' ')).toContain('/ij/');
        });
});
