import { describe, it, expect, vi } from 'vitest';
import { sentences, generateCloze, generateSentenceBuilder, generateErrorSpotting } from './ExerciseGenerator';
import { corrections } from '../data/frenchPhrases';

describe('French practice material', () => {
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
