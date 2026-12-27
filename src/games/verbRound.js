import { checkAnswer } from '../learning/model';

const minute = 60_000;

export function checkForm({ answer, correctAnswer, phrase, sentence }, input) {
    return checkAnswer(
        {
            answer: answer || correctAnswer,
            also: [phrase, sentence].filter(Boolean)
        },
        input
    );
}

export function verbRound(round, action) {
    const { type, now } = action;
    if (type === 'start') {
        return {
            deck: action.deck,
            timed: action.timed,
            phase: 'writing',
            history: [],
            index: 0,
            seconds: 60,
            deadline: now + minute
        };
    }
    if (type === 'menu') return null;
    if (!round || round.phase === 'finished') return round;
    if (type === 'finish') return { ...round, phase: 'finished' };
    if (round.phase === 'paused') {
        return type === 'resume' ? { ...round, phase: 'writing', deadline: now + round.left } : round;
    }
    // Use a deadline so delayed browser ticks can't renew an expired question.
    const left = round.deadline - now;
    if (round.timed && left <= 0) return { ...round, phase: 'finished', seconds: 0 };
    if (type === 'pause' && round.timed) return { ...round, phase: 'paused', left };
    if (type === 'tick') {
        const seconds = Math.ceil(left / 1000);
        return !round.timed || seconds === round.seconds ? round : { ...round, seconds };
    }
    if (action.index !== round.index) return round;
    const index = round.index + 1;
    if (type === 'next' && round.phase === 'feedback') {
        return index === round.deck.length
            ? { ...round, phase: 'finished' }
            : { ...round, phase: 'writing', index };
    }
    if (type !== 'answer' || round.phase !== 'writing') return round;
    const value = action.input.trim();
    if (!value && !action.pass) return round;
    const card = round.deck[round.index];
    const verdict = action.pass ? 'skipped' : checkForm(card, value);
    const history = [...round.history, { card, value, verdict }];
    if (!round.timed) return { ...round, phase: 'feedback', history };
    const time = Math.min(minute, left + (verdict === 'correct' ? 2000 : 0));
    return {
        ...round,
        index: index % round.deck.length,
        history,
        deadline: now + time,
        seconds: Math.ceil(time / 1000)
    };
}
