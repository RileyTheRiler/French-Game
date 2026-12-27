import { calculateRetentionProbability } from './srs';
import { shuffle } from '../learning/model';
import { GRAMMAR_DRILLS } from '../data/grammar';
import { generateContextCloze } from '../data/contextClozeData';

// Start with the highest-priority words. One exercise type should not
// crowd out listening and retrieval just because all five words are new.
export function makeDailyMix(vocabulary, priority, speed, random = Math.random) {
    const words = priority.slice(0, 5);
    const pool = new Set(vocabulary.map((word) => word.english));
    const types = shuffle(['translate', 'listen', 'recall'], random);
    let contexts = 0;
    const queue = words.map((word) => {
        const overdue = calculateRetentionProbability(word.srs) < 0.7;
        if (overdue && contexts < 2) {
            const exercise = generateContextCloze(word, 2, random);
            if (exercise) {
                contexts++;
                return { type: 'cloze', word, exercise, answer: exercise.answer };
            }
        }
        const type = pool.size > 1 ? (types.shift() ?? 'recall') : 'recall';
        const distractors = shuffle(
            [...pool].filter((name) => name !== word.english),
            random
        ).slice(0, 3);
        return { type, word, answer: word.english, options: shuffle([word.english, ...distractors], random) };
    });
    const drill = GRAMMAR_DRILLS[Math.floor(random() * GRAMMAR_DRILLS.length)];
    queue.splice(2, 0, { type: 'grammar', drill, options: shuffle(drill.options, random), answer: drill.answer });
    if (speed && pool.size > 1) queue.push({ type: 'speed' });
    return queue;
}

// The shared vocabulary provider already credits every passing word. Only
// the round bonus is outstanding when the last challenge is settled.
export const startingTotals = { bonus: 0, wordCredit: 0, correct: 0, checked: 0, recalled: 0, practised: 0 };
export function tally(totals, turn, { correct, guided, matches }) {
    const next = { ...totals };
    if (turn.type === 'speed') {
        next.bonus += matches * 5;
        return next;
    }
    if (turn.type === 'recall' || guided) {
        next.practised++;
        if (correct && !guided) next.recalled++;
    } else {
        next.checked++;
        if (correct) next.correct++;
    }
    if (correct && !guided) {
        if (turn.word) next.wordCredit += 10;
        next.bonus += ['listen', 'translate'].includes(turn.type) ? 10 : 15;
    }
    return next;
}
