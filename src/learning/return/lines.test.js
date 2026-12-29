import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { analyzeWord } from '../../pronunciation/analyze';
import { phraseTokens } from '../../pronunciation/tokenize';
import { begin, dropoff, sites, times } from './meeting';
import { changeKey, dialogue, handoffLines, planLine } from './lines';

const promises={
    fr:{toBakery:['boulangerie','même heure'],toMarket:['marché','même heure'],
        toFour:['quatre heures','même endroit'],toFive:['cinq heures','même endroit']},
    es:{toBakery:['panadería','misma hora'],toMarket:['mercado','misma hora'],
        toFour:['cuatro','mismo lugar'],toFive:['cinco','mismo lugar']}
};

for(const lang of ['fr','es']) {
    it(lang+' · announces exactly one change and includes all the readable plans',()=>{
        const lines=handoffLines(lang);
        const messages=dialogue(lang);
        const keys={bakery:'toBakery',market:'toMarket',four:'toFour',five:'toFive'};
        for(const place of sites) for(const time of times) for(const change of ['place','time']) {
            const plan={time,place};
            const state={...begin(null,change),plan};
            const goal=dropoff(state);
            expect(changeKey(state)).toBe(keys[goal[change]]);
            const [note]=messages[changeKey(state)];
            for(const detail of promises[lang][changeKey(state)]) expect(note).toContain(detail);
            expect(lines).toContain(planLine(lang,goal)[0]);
        }
    });
    it(lang+' · keeps every recorded phrase, selected word and linked pronunciation available',()=>{
        const {clips}=JSON.parse(readFileSync('src/learning/data/'+lang+'-speech.json'));
        for(const line of handoffLines(lang)) {
            expect(clips[line.toLowerCase()],line).toBeDefined();
            for(const {word,next,phrase} of phraseTokens(line)) {
                const reading=analyzeWord(word,lang,next,phrase);
                expect(reading.parts.map(p=>p.letters).join('').toLowerCase()).toBe(word.toLowerCase());
                expect(reading.approximate,word).toBeFalsy();
                expect(clips[word.toLowerCase()],word).toBeDefined();
                if(reading.link||reading.muted||reading.beforeEt||reading.beforeSucre) {
                    const pair=(word+' '+next).toLowerCase();
                    expect(clips[pair],pair).toBeDefined();
                }
            }
        }
    });
}

it('shows the two different adjective endings and a linking x in the French pickup',()=>{
    expect(analyzeWord('différents','fr').ipa).toBe('difeʁɑ̃');
    expect(analyzeWord('différentes','fr').ipa).toBe('difeʁɑ̃t');
    expect(analyzeWord('retrouvé','fr').ipa).toBe('ʁətʁuve');
    for(const next of ['adresses','horaires']) expect(analyzeWord('deux','fr',next).parts.at(-1).sound).toBe('z');
    for(const word of ['passes','vais']) expect(analyzeWord(word,'fr','où').link).toBeFalsy();
});
