import { calculateScore } from '../../data/survivalScenarios';

export const HINT_COST = 15;
export const HINT_LIMIT = 2;

function spend(round, seconds) {
    if (!round.timed) return round;
    const remaining = Math.max(0, round.remaining - seconds);
    if (remaining) return { ...round, remaining };
    return { ...round, remaining, result: { success: false, reason: 'timeout' } };
}

// All three ways of running down the clock share the same terminal state.
// The reducer has no side effects, even during React's double render.
export function survivalRound(round, action) {
    if (action.type === 'menu') return null;
    if (action.type === 'start') {
        const { scenario, timed } = action;
        return {
            scenario,
            timed,
            stage: scenario.stages[0],
            remaining: timed ? scenario.timeLimit : 0,
            turn: 1,
            hints: 0,
            showHint: false,
            feedback: '',
            result: null
        };
    }
    if (!round || round.result) return round;
    if (action.type === 'tick') return spend(round, action.seconds);
    // Ignore a second interaction queued against a scene that is already over.
    if (action.turn !== round.turn) return round;
    if (action.type === 'hint') {
        if (round.showHint || round.hints >= HINT_LIMIT) return round;
        return spend({ ...round, hints: round.hints + 1, showHint: true }, HINT_COST);
    }
    if (action.type !== 'choose') return round;
    const option = round.stage.options[action.index];
    if (!option) return round;
    const next = round.scenario.stages.find((s) => s.id === option.nextStage);
    if (!next) return round;
    const cost = option.isCorrect ? 0 : option.timePenalty || 0;
    const updated = spend(round, cost);
    if (updated.result) return updated;
    if (next.isEnd) {
        const score = next.success ? calculateScore(round.scenario, updated.remaining, round.hints) : 0;
        return { ...updated, result: { success: next.success, message: next.message, score } };
    }
    const feedback = option.isCorrect
        ? ''
        : [
              option.feedback || 'See how the situation changes. You can still recover.',
              round.timed && cost ? `${cost} seconds lost.` : ''
          ]
              .join(' ')
              .trim();
    return {
        ...updated,
        stage: next,
        turn: round.turn + 1,
        feedback,
        showHint: next === round.stage && round.showHint
    };
}
