import { expect, it } from 'vitest';
import { makeDailyMix, startingTotals, tally } from './dailyMix';
import { vocabularyList } from '../data/vocabulary';
const words = vocabularyList.slice(0, 5);

it('uses all five review formats once, even for a beginner with a new deck', () => {
    const deck = makeDailyMix(vocabularyList, words, true, () => 0.3);
    expect(deck.map((card) => card.type).sort()).toEqual([
        'cloze',
        'cloze',
        'grammar',
        'listen',
        'recall',
        'speed',
        'translate'
    ]);
    expect(deck.map((card) => card.word).filter(Boolean)).toEqual(words);
    for (const turn of deck) {
        const options = turn.options || turn.exercise?.options;
        if (!options) continue;
        expect(new Set(options).size).toBe(options.length);
        expect(options).toContain(turn.answer);
    }
});

it('keeps small decks playable without duplicates or an empty timed game', () => {
    const personal = [{ id: 'only', french: 'la tarte', english: 'the pie' }];
    expect(makeDailyMix(personal, personal, true).map((card) => card.type)).toEqual(['recall', 'grammar']);
    expect(makeDailyMix([], [], true).map((card) => card.type)).toEqual(['grammar']);
    const deck = makeDailyMix(words, words, false);
    expect(deck.map((card) => card.type)).not.toContain('speed');
});

it('credits a final recall or timed turn once and keeps guided answers outside checked totals', () => {
    const correct = { correct: true };
    const word = words[0];
    const earned = tally(startingTotals, { type: 'translate', word }, correct);
    const withHint = tally(earned, { type: 'listen', word }, { ...correct, guided: true });
    expect(withHint).toEqual({ ...earned, practised: 1 });
    const recall = tally(withHint, { type: 'recall', word }, correct);
    expect(recall).toEqual({ checked: 1, correct: 1, practised: 2, recalled: 1, bonus: 25, wordCredit: 20 });
    expect(tally(recall, { type: 'speed' }, { matches: 3 })).toEqual({ ...recall, bonus: 40 });
    expect(tally(recall, { type: 'grammar' }, { correct: false })).toEqual({ ...recall, checked: 2 });
    expect(startingTotals.bonus).toBe(0);
});
