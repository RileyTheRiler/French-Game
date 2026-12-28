import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { analyzeWord, wordPattern } from '../pronunciation/analyze';
import { frenchEndings } from './data/frenchEndings';

const { clips }=JSON.parse(readFileSync('src/learning/data/fr-speech.json'));
const target=[
    ['soleil','il','j','bouteille','ill','j'],
    ['fille','ll','j','ville','ll','l'],
    ['fil','l','l','détail','il','j'],
    ['travail','il','j','travaille','ill','j'],
    ['feuille','ill','j','accueil','il','j'],
    ['tranquille','ll','l','famille','ll','j']
];
describe('French endings',()=>{
    it.each(target)('%s and its partner use the recorded models and the correct final letters',(...expected)=>{
        const pair=frenchEndings.find(p=>p.words[0][0]===expected[0]);
        expect(pair.words.flatMap(([word,meaning])=>{
            expect(meaning.length).toBeGreaterThan(0);
            expect(clips[word],word).toBeDefined();
            const r=analyzeWord(word,'fr');
            expect(r.approximate).toBe(false);
            expect(r.parts.map(x=>x.letters).join('')).toBe(word);
            const {letters,sound}=r.parts.findLast(x=>x.sound);
            expect(r.ipa.at(-1)).toBe(sound);
            return [word,letters,sound];
        })).toEqual(expected);
        expect(pair.lines.length).toBeGreaterThan(0);
        for (const [line,meaning] of pair.lines) {
            expect(meaning.length).toBeGreaterThan(0);
            expect(clips[line.toLowerCase()],line).toBeDefined();
            const words=line.toLowerCase().match(wordPattern);
            expect(pair.words.some(([word])=>words.includes(word))).toBe(true);
            for (const word of words) {
                expect(clips[word],word).toBeDefined();
                expect(analyzeWord(word,'fr').approximate,word).toBe(false);
            }
        }
    });
    it('sets work in two different contexts with identical isolated sounds',()=>{
        expect(frenchEndings).toHaveLength(target.length);
        const pair=frenchEndings.find(p=>p.words[0][0]==='travail');
        expect(pair.lines).toHaveLength(2);
        expect(pair.words.map(([w])=>analyzeWord(w,'fr').ipa)).toEqual(['tʁavaj','tʁavaj']);
        for(const [i,[word]] of pair.words.entries()) expect(pair.lines[i][0].match(wordPattern)).toContain(word);
    });
});
