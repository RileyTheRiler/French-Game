import { describe, it, expect } from 'vitest';
import { builderRound, newBuilderRound, checkSentence, hintTile } from './builderRound';
import { sentenceRound, sentences } from './ExerciseGenerator';
import { checkGrammar } from '../data/grammarTips';

describe('sentence feedback', () => {
    it('accepts normal punctuation and apostrophes without ignoring a missing accent', () => {
        for (const sentence of sentences) {
            const puzzle = { targetFrench: sentence.french };
            const draft =
                sentence.french
                    .replaceAll("'", '’')
                    .toUpperCase()
                    .replace(/[.?!,]/g, '') + '   ';
            expect(checkSentence(puzzle, draft).verdict).toBe('correct');
            expect(checkGrammar(sentence.french)).toHaveLength(0);
        }
        const result = checkSentence({ targetFrench: 'Où est la gare ?' }, 'ou est la gare');
        expect(result).toMatchObject({ verdict: 'accent', changes: [{ word: 'où', from: 'u', to: 'ù' }] });
    });
    it('requires tile order and only spends hints after a matching prefix, including punctuation', () => {
        const deck = sentenceRound('builder', 3, 30);
        for (const puzzle of deck) {
            expect(checkSentence(puzzle, null, puzzle.scrambled).verdict).toBe('different');
            expect(checkSentence(puzzle, null, puzzle.tokens).verdict).toBe('correct');
            const built = [];
            for (const word of puzzle.tokens) {
                const next = hintTile(puzzle, built);
                expect(next.text).toBe(word.text);
                built.push(next);
            }
            expect(hintTile(puzzle, built)).toBeUndefined();
            expect(hintTile(puzzle, [puzzle.tokens[1]])).toBeUndefined();
        }
    });
    it.each([
        ['la café', 'le café'],
        ['une billet', 'un billet'],
        ['un salade', 'une salade'],
        ['la école', 'l’école'],
        ['le hôtel', 'l’hôtel'],
        ['la homme', 'l’homme'],
        ['je suis 1 an', "J'ai 1 an"],
        ['je suis 24 ans', "J'ai 24 ans"]
    ])('offers a grammatical replacement for %s', (input, repair) => {
        const [error] = checkGrammar(input);
        expect(error.expected).toBe(repair);
        expect(error.miniLesson.examples[0].correct).toBe(repair);
        expect(checkGrammar(repair)).toEqual([]);
    });
    it('allows infinitive negation and avoids claiming that a variation is ungrammatical', () => {
        expect(checkGrammar('Je préfère ne pas parler.')).toHaveLength(0);
        expect(checkSentence({ targetFrench: 'Où est le musée ?' }, 'Le musée est où ?')).toEqual({
            verdict: 'different',
            error: undefined
        });
    });
});

describe('sentence rounds', () => {
    const deck = sentenceRound('builder');
    const step = (round, type, now = 0, fields = {}) =>
        builderRound(round, { index: round.index, first: true, type, now, ...fields });
    it('keeps feedback until the learner advances and scores each independent solution once', () => {
        let round = newBuilderRound(deck);
        for (let i = 0; i < deck.length; i++) {
            round = step(round, 'solve', 80000, { first: i !== 0 });
            expect(round).toMatchObject({ phase: 'correct', score: i + 1, first: i, index: i });
            for (const event of ['solve', 'pause', 'tick']) expect(step(round, event)).toBe(round);
            round = step(round, 'next');
        }
        expect(round.phase).toBe('finished');
        expect(step(round, 'next')).toBe(round);
        expect(step(round, 'start', 120000, { deck, timed: true })).toMatchObject({
            deadline: 180000,
            score: 0,
            phase: 'playing'
        });
    });
    it('preserves time during inspection and disallows a late answer even if the timer callback has not run', () => {
        let round = newBuilderRound(deck, true, 100);
        round = step(round, 'pause', 2100);
        expect(round.remaining).toBe(58000);
        expect(step(round, 'solve', 123400)).toBe(round);
        round = step(round, 'resume', 112100);
        round = step(round, 'solve', 112900);
        expect(round).toMatchObject({ deadline: 175100, remaining: 62200, score: 1, index: 1 });
        expect(step(round, 'solve', 113100, { index: 0 })).toBe(round);
        expect(step(round, 'solve', 175100)).toMatchObject({ score: 1, phase: 'finished', remaining: 0 });
    });
    it('refills after five timed turns without resetting the clock', () => {
        const second = sentenceRound('builder');
        let round = newBuilderRound(deck, true, 0);
        for (let i = 0; i < deck.length; i++)
            round = step(round, 'solve', i * 2000, { deck: i === 4 ? second : null });
        expect(round).toMatchObject({ index: 0, score: 5, deadline: 85000, deck: second });
        expect(step(round, 'tick', 90000).phase).toBe('finished');
    });
});
