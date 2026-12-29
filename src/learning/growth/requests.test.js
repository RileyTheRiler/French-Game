import { describe, it, expect } from 'vitest';
import { firstWords } from '../data/first';
import { phraseTokens } from '../../pronunciation/tokenize';
import { analyzeWord } from '../../pronunciation/analyze';
import { familyRequest, requestLines, wantVerb } from './requests';
import early from './firstReports.json';
import later from './laterReports.json';
import french from '../data/fr-speech.json';
import spanish from '../data/es-speech.json';

describe.each(['fr','es'])('%s · asking for something at home',lang=>{
    const {clips}=lang==='fr'?french:spanish;

    it('offers a recorded line in each picture context, leaving the response initially open',()=>{
        const prompts=new Set();
        expect(new Set(requestLines(lang)).size).toBe(9);
        expect(clips[wantVerb[lang]]).toBeDefined();
        expect(analyzeWord(wantVerb[lang],lang).ipa).toBe(lang==='fr'?'vulwaʁ':'keˈɾeɾ');
        for (const {object} of firstWords(lang)){
            const {prompt,line,meaning}=familyRequest(lang,object);
            const noun=early[lang].items[object].word;
            prompts.add(prompt);
            expect(prompt).not.toContain(line);
            expect(line).toMatch(lang==='fr'?/^Je veux /:/^Quiero /);
            expect(meaning).toMatch(/^I want /);
            expect(line.toLowerCase().endsWith(noun+'.'),line).toBe(true);
            expect(clips[line.toLowerCase()]).toBeDefined();
            for(const {word,next,phrase} of phraseTokens(line.toLowerCase())){
                expect(clips[word],line+' · '+word).toBeDefined();
                expect(analyzeWord(word,lang,next,phrase),word).toMatchObject({approximate:false});
            }
        }
        expect(prompts.size).toBe(8);
    });

    it('counts both production flags on a single response, never more than either item alone',()=>{
        const {want,items,reports}=later[lang];
        expect(want.word).toBe(wantVerb[lang]);
        for (const record of Object.values(items)) {
            expect(Object.keys(record.withVerb)).toEqual(Object.keys(reports));
            for(const age of Object.keys(reports)){
                const n=record.withVerb[age], a=record.said[age], b=want.said[age];
                expect(Number.isInteger(n)).toBe(true);
                expect(n).toBeGreaterThanOrEqual(Math.max(0,a+b-reports[age]));
                expect(n).toBeLessThanOrEqual(Math.min(a,b));
            }
        }
        expect(items.ball.withVerb).toEqual(lang==='fr'?
            {18:1,24:35,30:35}:{18:11,24:51,30:167});
    });
});

it('keeps the articles and mass nouns in the intended variety',()=>{
    expect(familyRequest('fr','water').line).toBe('Je veux de l’eau.');
    expect(familyRequest('fr','milk').line).toBe('Je veux du lait.');
    expect(familyRequest('fr','bear').line).toBe('Je veux le nounours.');
    expect(familyRequest('es','water').line).toBe('Quiero agua.');
    expect(familyRequest('es','milk').line).toBe('Quiero leche.');
    expect(familyRequest('es','ball').line).toBe('Quiero la pelota.');
});
