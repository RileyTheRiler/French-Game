import { describe, expect, it } from 'vitest';
import { buildPracticeQueue } from './practiceQueue';
import { getInitialState, sortByReviewPriority, wordReviewStatus } from './srs';
import { addReviewWord, readingTerm, reviewIndex, reviewState } from './reviewWords';

const entry = { french: 'tasse', english: 'cup', chapterId: 'tasse-bleue', context: 'La tasse est vide.' };
const at = new Date('2020-01-02T12:00:00Z').valueOf();

describe('reading and conversation share one review action', () => {
    it('schedules a new term immediately with no attempted recall or reward', () => {
        const original = Object.freeze([{ id: 1, french: 'chien', english: 'dog' }]);
        const next = addReviewWord(original, entry, at, 'first');
        const result = next.at(-1);
        expect(result).toMatchObject({
            id: 'first', french: entry.french, english: entry.english, studyContext: entry.context,
            nextReview: at, srs: { ...getInitialState(), dueDate: at }, lastPracticed: 0,
            lastSeen: at, reviewHistory: [], successStreak: 0, lapses: 0
        });
        expect(wordReviewStatus(result, at)).toBe('due');
        expect(sortByReviewPriority(next, at)[0]).toBe(result);
        expect(buildPracticeQueue(next, 'dailyMix', 2)[0]).toBe(result);
        expect(addReviewWord(next, { ...entry, french: ' TASSE ' }, at + 1, 'second')).toBe(next);
    });

    it('finds a noun with its article and keeps the original gender and example', () => {
        const card = { id: 'legacy', french: 'la tasse', english: 'the cup', pos: 'noun', gender: 'f',
            example: { french: 'Je prends la tasse.' }, srs: getInitialState() };
        const list = addReviewWord([card], entry, at, 'unused');
        expect(list).toHaveLength(1);
        expect(list[0]).toMatchObject({ ...card, srs: { ...card.srs, dueDate: at } });
        const find = reviewIndex(list);
        expect(find('tasse')).toBe(list[0]);
        expect(find('la')).toBeUndefined();
        expect(find('tasses')).toBeUndefined();
        expect(find('tassé')).toBeUndefined();
    });

    it('normalizes apostrophes but saves lexical chunks together', () => {
        const phrase = readingTerm('il', 'il y a · there is');
        expect(phrase).toEqual({ french: 'il y a', english: 'there is' });
        const list = addReviewWord([], { french: 's’installer', english: 'to settle in' }, at, 'term');
        const find = reviewIndex(list);
        expect(find("S'INSTALLER")).toBe(list[0]);
        expect(find('installer')).toBeUndefined();
    });

    it.each([
        ['active', { nextReview: at + 700 }],
        [undefined, { nextReview: at - 50, snoozeUntil: at + 200 }],
        ['due', { nextReview: at - 60, reviewHistory: [{ grade: 4, timestamp: at - 80 }] }],
        ['due', { nextReview: 0, lastPracticed: at - 100, srs: { repetition: 2 } }]
    ])('preserves %s state, due date, snoozes and practice history', (status, data) => {
        const card = Object.freeze({ ...entry, ...data, id: 'old' });
        const queue = Object.freeze([card]);
        expect(reviewState(card, at)).toBe(status);
        expect(addReviewWord(queue, { ...entry, english: 'replacement' }, at, 'new')).toBe(queue);
    });
});
