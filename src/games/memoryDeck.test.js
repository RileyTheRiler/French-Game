import { describe, it, expect } from 'vitest';
import { vocabularyList } from '../data/vocabulary';
import { memoryDeck, newBoard, flipCard } from './memoryDeck';

describe('Memory Match', () => {
    it('builds both board sizes with an unambiguous partner for every card', () => {
        for (const size of [6, 8]) {
            const deck = memoryDeck(vocabularyList, size);
            expect(deck).toHaveLength(size * 2);
            for (const card of deck) {
                const other = deck.filter((c) => c !== card && c.pair === card.pair);
                expect(other).toHaveLength(1);
                expect(other[0].lang).not.toEqual(card.lang);
            }
        }
    });
    it('keeps weak items and handles repeated translations and spellings in a custom deck', () => {
        const deck = memoryDeck([
            { french: 'bonjour', english: 'hello', priorityScore: 3 },
            { french: ' Bonjour ', english: 'good morning', priorityScore: 1 },
            { french: 'salut', english: 'Hello', priorityScore: 1 },
            { french: '', english: 'bad data' },
            { french: 'où', english: 'where' }
        ]);
        expect(deck.map((card) => card.text).sort()).toEqual(['bonjour', 'hello', 'où', 'where']);
    });
    it('ignores duplicate flips, input during a mismatch and cards already paired', () => {
        const first = newBoard([{ pair: 0 }, { pair: 0 }, { pair: 1 }, { pair: 1 }]);
        const open = flipCard(first, 0);
        expect(flipCard(open, 0)).toBe(open);
        const miss = flipCard(open, 3);
        expect(miss.turns).toBe(1);
        expect(miss.open).toEqual([0, 3]);
        expect(flipCard(miss, 1)).toBe(miss);
        const correct = flipCard(open, 1);
        expect(correct.matches).toEqual([0]);
        expect(flipCard(correct, 1)).toBe(correct);
        const won = flipCard(flipCard(correct, 3), 2);
        expect(won.matches).toEqual([0, 1]);
        expect(won.turns).toBe(2);
    });
});
