import { checkAnswer, spellingChanges } from '../learning/model';
import { checkGrammar } from '../data/grammarTips';

export function checkSentence(puzzle, typed, tiles) {
    const item = { answer: puzzle.targetFrench };
    const text = typed ?? tiles.map((t) => t.text).join(' ');
    // The tiles already have their accents, case and punctuation. Their
    // order is the task. With a keyboard allow ordinary typing variations.
    const verdict = typed == null ? (text === item.answer ? 'correct' : 'different') : checkAnswer(item, text);
    if (verdict === 'accent') return { verdict, changes: spellingChanges(item, text) };
    if (verdict === 'different')
        return { verdict, error: checkGrammar(text, { scenario: 'sentence_builder' })[0] };
    return { verdict };
}

// Don't spend a hint token if the learner needs to correct an earlier tile.
export function hintTile(puzzle, selected) {
    if (selected.some((word, i) => puzzle.tokens[i]?.text !== word.text)) return;
    const next = puzzle.tokens[selected.length];
    if (!next) return;
    return puzzle.scrambled.find((t) => t.text === next.text && !selected.includes(t));
}

export function newBuilderRound(deck, timed = false, now = 0) {
    return {
        deck,
        timed,
        deadline: now + 60000,
        remaining: 60000,
        phase: 'playing',
        index: 0,
        score: 0,
        first: 0
    };
}

// The clock uses a deadline, including when a background tab wakes up.
// Pause before reading a word. A late input must never extend the deadline.
export function builderRound(round, action) {
    const { type, now } = action;
    if (type === 'start') return newBuilderRound(action.deck, action.timed, now);
    if (round.phase === 'finished') return round;
    if (round.phase === 'paused')
        return type === 'resume' ? { ...round, phase: 'playing', deadline: now + round.remaining } : round;
    if (round.phase === 'correct') {
        if (type !== 'next') return round;
        const index = round.index + 1;
        return { ...round, index, phase: index === round.deck.length ? 'finished' : 'playing' };
    }
    const left = round.deadline - now;
    if (round.timed && left <= 0) return { ...round, phase: 'finished', remaining: 0 };
    if (round.timed && type === 'pause') return { ...round, remaining: left, phase: 'paused' };
    if (round.timed && type === 'tick' && Math.ceil(left / 1000) !== Math.ceil(round.remaining / 1000))
        return { ...round, remaining: left };
    if (type !== 'solve' || action.index !== round.index) return round;
    const score = round.score + 1;
    const first = round.first + Number(action.first);
    if (!round.timed) return { ...round, score, first, phase: 'correct' };
    return {
        ...round,
        score,
        first,
        deadline: round.deadline + 5000,
        remaining: left + 5000,
        index: action.deck ? 0 : round.index + 1,
        deck: action.deck ?? round.deck
    };
}
