import { describe, expect, it } from 'vitest';
import { chapterDeck, cluesFor } from './day';
import { SCENARIOS, stops, pierreLines, pierreModels } from './scenarios';
import { normalize } from '../../learning/spelling/forms';
import { checkSentence } from '../../systems/builderRound';
import { phraseTokens } from '../../pronunciation/tokenize';
import { analyzeWord } from '../../pronunciation/analyze';
import voice from '../../learning/data/fr-speech.json';
import alternate from '../../learning/data/fr-contrasts.json';

const original = [
    "Je voudrais un café s'il vous plaît", "Comment ça va aujourd'hui ?", 'Où est la bibliothèque ?',
    "Je m'appelle Pierre", 'Il fait beau ce matin', 'Je ne comprends pas', 'Est-ce que tu parles français ?',
    "L'addition s'il vous plaît", 'Je préfère le thé au café', 'Je vais au marché demain',
    'Je suis très content', 'Combien ça coûte ?', 'Je suis vraiment désolé', 'Quelle heure est-il ?',
    "J'ai deux frères et une sœur"
];

describe('A day with Pierre', () => {
    it('keeps each earlier scenario once with the original wording', () => {
        expect(SCENARIOS.map(t=>t.id)).toEqual(original.map((_,i)=>i+1));
        expect(SCENARIOS.map(t=>normalize(t.targetSentence))).toEqual(original.map(normalize));
        expect(new Set(pierreModels()).size).toBe(18);
        expect(new Set(pierreLines()).size).toBe(33);
    });

    for(const stop of stops) {
        it(stop.place + ' works by keyboard or by tiles including punctuation', () => {
            const deck=chapterDeck(stop);
            expect(deck).toHaveLength(5);
            for(const puzzle of deck) {
                const {turn,tokens,scrambled} = puzzle;
                expect(tokens.map(t=>t.text).join(' ')).toBe(turn.targetSentence);
                expect(scrambled).not.toEqual(tokens);
                expect(new Set(scrambled)).toEqual(new Set(tokens));
                expect(checkSentence(puzzle,original[turn.id-1]).verdict).toBe('correct');
                expect(checkSentence(puzzle,null,tokens).verdict).toBe('correct');
                expect(checkSentence(puzzle,null,scrambled).verdict).toBe('different');
            }
        });
        it(stop.place + ' has a recoverable clue and another way to use the language',()=>{
            const { answer, options, model } = stop.recall;
            expect(options.filter(item=>item===answer)).toHaveLength(1);
            expect(new Set(options).size).toBe(3);
            for (const turn of cluesFor(stop)) {
                expect(turn.reply.length).toBeGreaterThan(10);
                expect(turn.meaning.length).toBeGreaterThan(10);
            }
            expect(stop.turns.map(turn=>turn.targetSentence)).not.toContain(model);
        });
    }

    it('provides all model answers twice and the guide and linked words in the main voice',()=>{
        for(const line of pierreLines()) {
            const key=line.toLowerCase();
            expect(voice.clips[key],key).toBeDefined();
            if(pierreModels().includes(line))expect(alternate.clips[key],key).toBeDefined();
            for(const {word,next,phrase} of phraseTokens(line)) {
                const result=analyzeWord(word,'fr',next,phrase);
                expect(result.approximate,word).toBe(false);
                const reading = result.link ? word+' '+next : word;
                expect(voice.clips[reading.toLowerCase()],reading).toBeDefined();
            }
        }
    });

    it.each([
        ['On','avait','ɔ̃n'], ['dix','heures','diz'], ['deux','euros','døz'], ['trois','euros','tʁwaz'],
        ['Allons','à','alɔ̃z'], ['nous','attendent','nuz'], ['attendent','à','atɑ̃d'],
        ['frères','et','fʁɛʁ'], ['parles','anglais','paʁl'], ['rendez-vous','à','ʁɑ̃devu']
    ])('shows the letters heard in %s %s',(word,next,ipa)=>{
        expect(analyzeWord(word,'fr',next).ipa).toBe(ipa);
    });
});
