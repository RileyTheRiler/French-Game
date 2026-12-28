import { describe, expect, it } from 'vitest';
import { riverStops } from './spanishVowels';
import { analyzeWord } from '../../pronunciation/analyze';
import { phraseTokens } from '../../pronunciation/tokenize';
import { manifest } from '../speechPacks';

describe('vowels on the river trip',()=>{
    const targets = {
        vía:['ˈbia','í'], viaje:['ˈbjaxe','a'],
        río:['ˈrio','í'], barrio:['ˈbarjo','a'],
        día:['ˈdia','í'], diez:['djes','e']
    };
    it('matches stressed vowels and glides to the written syllables',()=>{
        expect(riverStops.flatMap(stop=>stop.pair.map(item=>item.word))).toEqual(Object.keys(targets));
        for(const {pair} of riverStops) {
            for(const [i,{word,syllables}] of pair.entries()) {
                const {ipa,parts}=analyzeWord(word,'es');
                expect(syllables.replaceAll('·','')).toBe(word);
                expect(syllables.split('·')).toHaveLength(word==='diez'?1:2);
                expect(ipa).toBe(targets[word][0]);
                expect(parts.filter(p=>p.stress).map(p=>p.letters)).toEqual([targets[word][1]]);
                expect(parts.find(p=>p.letters===(i?'i':'í'))?.sound).toBe(i?'j':'i');
                expect(parts.map(p=>p.letters).join('')).toBe(word);
            }
        }
    });
    it('includes both words in a recorded exchange with a reading for every word',async()=>{
        const {clips}=await manifest('es');
        for(const {lines,pair} of riverStops) {
            const words=new Set();
            for(const [text,meaning] of lines) {
                expect(meaning.length).toBeGreaterThan(0);
                expect(clips[text.toLowerCase()],text).toBeDefined();
                for(const {word} of phraseTokens(text.toLowerCase())) {
                    words.add(word);
                    expect(clips[word],word).toBeDefined();
                    expect(analyzeWord(word,'es').parts.map(p=>p.letters).join('')).toBe(word);
                }
            }
            for(const {word} of pair) expect(words.has(word),word).toBe(true);
        }
    });
});
