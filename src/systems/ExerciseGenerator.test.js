import { describe, it, expect, vi } from 'vitest';
import { DRILL_CATEGORIES, GRAMMAR_DRILLS, GRAMMAR_TIPS, grammarExamples } from '../data/grammar';
import { sentenceRound, sentences, generateCloze, generateSentenceBuilder, generateErrorSpotting } from './ExerciseGenerator';
import { corrections } from '../data/frenchPhrases';

describe('French practice material', () => {
    it('keeps five distinct, playable prompts in every short round', () => {
        for(const mode of ['builder','cloze','error_spotting']) for (const level of [1,2,3]) {
            const items=sentenceRound(mode,level);
            expect(items).toHaveLength(5);
            expect(new Set(items.map(item=>item.id || item.translation)).size).toBe(5);
        }
        for (const sentence of sentences) {
            expect(sentences.filter(other=>other.english===sentence.english)).toHaveLength(1);
        }
    });
    it('links all grammar prompts to one answer, a rule and a spoken model', () => {
        expect(GRAMMAR_DRILLS).toHaveLength(22);
        expect(new Set(GRAMMAR_DRILLS.map(d=>d.id))).toEqual(new Set(Object.keys(grammarExamples)));
        for (const d of GRAMMAR_DRILLS) {
            expect(DRILL_CATEGORIES[d.category]).toBeDefined();
            expect(GRAMMAR_TIPS.find(t=>t.id===d.tip)?.content.length).toBeGreaterThan(30);
            expect(d.options).toContain(d.answer);
            expect(new Set(d.options).size).toBe(d.options.length);
            const [french, english, rule] = grammarExamples[d.id];
            expect(english.length).toBeGreaterThan(4);
            expect(rule.length).toBeGreaterThan(14);
            if (d.prompt.includes('___')) {
                const terms=d.answer.split('...');
                expect(d.prompt.split(' (')[0].replace(/___/g,()=>terms.shift())).toBe(french);
                expect(terms).toHaveLength(0);
            }
        }
    });
    it('resolves every slot and retains all original scenarios', () => {
        expect(new Set(sentences.map(s => s.id)).size).toBe(30);
        for (const sentence of sentences) {
            expect(sentence.french + sentence.english).not.toMatch(/undefined|[{}]|\bau le\b|\bà le\b/);
            expect(sentence.english.length).toBeGreaterThan(5);
        }
        expect(sentences.map(s => s.french)).toContain('Je vais au marché.');
    });
    it('round-trips every cloze and tile queue', () => {
        const random = vi.spyOn(Math, 'random');
        try {
            for (let n = 0; n < sentences.length; n++) {
                random.mockReturnValue(n / sentences.length);
                const cloze = generateCloze(3);
                expect(cloze.options).toHaveLength(3);
                expect(new Set(cloze.options).size).toBe(3);
                expect(cloze.options).toContain(cloze.answer);
                expect(sentences).toContainEqual(expect.objectContaining({
                    french: cloze.question.replace('_____', cloze.answer), english: cloze.translation
                }));
                const puzzle = generateSentenceBuilder(3);
                expect(puzzle.tokens.map(t => t.text).join(' ')).toBe(puzzle.targetFrench);
                expect(puzzle.tokens.every(token => /\p{L}/u.test(token.text))).toBe(true);
                expect(puzzle.scrambled).not.toEqual(puzzle.tokens);
                expect(new Set(puzzle.scrambled)).toEqual(new Set(puzzle.tokens));
            }
        } finally { random.mockRestore(); }
    });
    it('uses a single, tappable error even for a one-letter correction', () => {
        const random = vi.spyOn(Math, 'random');
        try {
            corrections.forEach(([sentence, , target, correction], i) => {
                random.mockReturnValue((i + 0.5) / corrections.length);
                const puzzle = generateErrorSpotting();
                expect(sentence.split(/[\s.,!?]+/).filter(t => t === target)).toHaveLength(1);
                expect(puzzle.correctSentence.split(/[\s.,!?]+/)).toContain(correction);
                expect(puzzle.correctSentence).not.toContain('Là banque');
            });
        } finally { random.mockRestore(); }
    });
});
