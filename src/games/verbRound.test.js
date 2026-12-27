import { describe, expect, it } from 'vitest';
import { PRONOUNS, VERB_DATA, TENSES, verbChallenges } from '../data/verbData';
import {
    ADJECTIVES,
    DRILL_TYPES,
    agreementExamples,
    generateDrillSession,
    generateConjugationExercise
} from '../data/patternDrillsData';
import { checkForm, verbRound } from './verbRound';

describe('French forms', () => {
    it('models every person in all six verbs and three tenses', () => {
        expect(verbChallenges).toHaveLength(108);
        const keys = new Set();
        for (const card of verbChallenges) {
            const { verb, tense, pronoun, phrase, answer, sentence } = card;
            keys.add(verb.infinitive + tense.id + pronoun);
            expect(answer).toEqual(verb.conjugations[tense.id][pronoun]);
            expect(sentence).not.toMatch(/Je [aeéiou]|J’ |undefined/);
            expect(checkForm(card, answer)).toBe('correct');
            expect(checkForm(card, phrase.replace('’', "'"))).toBe('correct');
            expect(checkForm(card, sentence)).toBe('correct');
            expect(checkForm(card, 'x' + answer)).toBe('different');
        }
        expect(keys.size).toBe(108);
        expect(verbChallenges.map((c) => c.sentence)).toEqual(
            expect.arrayContaining([
                'J’étais souvent en retard.',
                'Il va au marché.',
                'Vous faites du vélo.',
                'J’irai au cinéma ce soir.'
            ])
        );
    });
    it('allows a valid subject, keeps diacritics and rejects a mismatched subject', () => {
        const etes = verbChallenges.find((card) => card.answer === 'êtes');
        expect(checkForm(etes, '  Vous êtes! ')).toBe('correct');
        expect(checkForm(etes, 'e\u0302tes')).toBe('correct');
        expect(checkForm(etes, 'etes')).toBe('accent');
        expect(checkForm(etes, 'ils êtes')).toBe('different');
        expect(checkForm(verbChallenges[0], 'je aime')).toBe('different');
    });
    it('makes all model cells visible, including the elided subject', () => {
        for (const { infinitive } of VERB_DATA)
            for (const { id } of TENSES) {
                const { cells } = generateConjugationExercise(infinitive, id, 2);
                expect(cells.filter((cell) => cell.isBlank)).toHaveLength(2);
                expect(cells.map((cell) => cell.pronoun)).toEqual(PRONOUNS);
                for (const cell of cells) {
                    expect(cell.phrase).toBeTruthy();
                    expect(cell.phrase.endsWith(cell.correctAnswer)).toBe(true);
                    expect(checkForm(cell, cell.phrase)).toBe('correct');
                }
            }
        expect(generateConjugationExercise('avoir', 'present', 1).cells[0].phrase).toBe('j’ai');
        expect(generateConjugationExercise('avoir', 'passe_compose')).toBeNull();
    });
    it('teaches adjective position and uses bel, vieil and nouvel before homme', () => {
        expect(agreementExamples).toHaveLength(33);
        expect(new Set(agreementExamples.map((item) => item.adjective.masculine)).size).toBe(ADJECTIVES.length);
        expect(agreementExamples.map((item) => item.phrase)).toEqual(
            expect.arrayContaining([
                'le bel homme',
                'le vieil homme',
                'le nouvel homme',
                'le jeune homme',
                'la jolie maison',
                'la voiture française',
                'la dernière table',
                'l’homme américain',
                'le premier livre'
            ])
        );
        for (const item of agreementExamples) {
            expect(item.options.filter((x) => x === item.correctAnswer)).toHaveLength(1);
            expect(new Set(item.options).size).toBe(item.options.length);
            expect(item.phrase.split(' ')).toContain(item.correctAnswer);
        }
    });
    it('provides three distinct options even when several subjects share a form', () => {
        const deck = generateDrillSession(12, 25, DRILL_TYPES.PATTERN_COMPLETION);
        const seen = new Set();
        for (const exercise of deck) {
            seen.add(exercise.verb + exercise.targetPronoun);
            expect(exercise.options).toHaveLength(3);
            expect(new Set(exercise.options).size).toBe(3);
            expect(exercise.options).toContain(exercise.correctAnswer);
            expect(exercise.pattern.filter((row) => row.isHidden)).toHaveLength(1);
        }
        expect(seen.size).toBe(12);
    });
    it('cycles through grammar skills and scales blank count with the existing difficulty setting', () => {
        const exercises = generateDrillSession(12, 100);
        expect(new Set(exercises.slice(0, 3).map((item) => item.type)).size).toBe(3);
        expect(exercises.filter((item) => item.cells).every((item) => item.totalBlanks === 6)).toBe(true);
        expect(generateDrillSession(1, 0, DRILL_TYPES.CONJUGATION_TABLE)[0].totalBlanks).toBe(1);
    });
});

const deck = verbChallenges.slice(0, 2);
const start = (timed) => verbRound(null, { type: 'start', deck, now: 0, timed });
const answer = (round, input, now = 0) => verbRound(round, { type: 'answer', input, index: round.index, now });

describe('Conjugation Blitz', () => {
    it('checks the deadline before awarding time and caps a correct bonus at one minute', () => {
        let state = answer(start(true), 'aime', 1000);
        expect(state.deadline).toBe(61000);
        state = answer(state, 'aimes', 3500);
        expect(state.deadline).toBe(63000);
        state = answer(state, 'aime', 63000);
        expect(state.phase).toBe('finished');
        expect(state.history).toHaveLength(2);
        expect(verbRound(state, { type: 'tick', now: 65000 })).toBe(state);
    });
    it('preserves the remaining time while reviewing sounds or pausing', () => {
        const pause = verbRound(start(true), { type: 'pause', now: 1234 });
        expect(pause.left).toBe(58766);
        expect(answer(pause, 'aime', 99999)).toBe(pause);
        const play = verbRound(pause, { type: 'resume', now: 100000 });
        expect(play.deadline).toBe(158766);
        expect(verbRound(play, { type: 'tick', now: 158766 }).seconds).toBe(0);
    });
    it('leaves an untimed correction visible, ignores stale submissions and finishes after the last review', () => {
        const initial = start(false);
        expect(answer(initial, '  ')).toBe(initial);
        const feedback = answer(initial, 'aimé', 80000);
        expect(feedback.history[0].verdict).toBe('accent');
        expect(answer(feedback, 'aime')).toBe(feedback);
        const second = verbRound(feedback, { type: 'next', index: 0 });
        expect(verbRound(second, { type: 'answer', index: 0, input: 'aime' })).toBe(second);
        const passed = verbRound(second, { type: 'answer', index: 1, input: '', pass: true });
        expect(passed.history[1].verdict).toBe('skipped');
        expect(verbRound(passed, { type: 'next', index: 1 }).phase).toBe('finished');
    });
});
