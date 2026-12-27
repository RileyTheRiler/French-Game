import { describe, expect, it } from 'vitest';
import { SURVIVAL_SCENARIOS, calculateScore } from '../../data/survivalScenarios';
import { survivalRound, HINT_COST } from './survivalRound';

const start = (index = 0, timed = true) =>
    survivalRound(null, { type: 'start', scenario: SURVIVAL_SCENARIOS[index], timed });
const hint = (round) => survivalRound(round, { type: 'hint', turn: round.turn });
const choose = (round, index) => survivalRound(round, { type: 'choose', index, turn: round.turn });
const tick = (round, seconds) => survivalRound(round, { type: 'tick', seconds });

describe('survival challenges', () => {
    for (const [index, scenario] of SURVIVAL_SCENARIOS.entries()) {
        it('offers a way to finish from every scene in ' + scenario.id, () => {
            const ids = new Set(scenario.stages.map((s) => s.id));
            expect(ids.size).toBe(scenario.stages.length);
            const visited = new Set();
            const reachable = [scenario.stages[0]];
            while (reachable.length) {
                const here = reachable.shift();
                if (visited.has(here.id)) continue;
                visited.add(here.id);
                if (here.isEnd) {
                    expect(here.message).toBeTruthy();
                    continue;
                }
                expect(here.hint.length).toBeGreaterThan(5);
                for (const [i, option] of here.options.entries()) {
                    const next = scenario.stages.find((s) => s.id === option.nextStage);
                    expect(next).toBeDefined();
                    reachable.push(next);
                    const after = choose({ ...start(index), stage: here }, i);
                    if (next.isEnd) expect(after.result.message).toBe(next.message);
                    else expect(after.stage).toBe(next);
                    if (!option.isCorrect) {
                        expect(after.remaining).toBe(scenario.timeLimit - option.timePenalty);
                        if (next === here) expect(after.feedback).toContain(option.feedback);
                    }
                }
                let round = { ...start(index), stage: here };
                for (let i = 0; i < ids.size && !round.result; i++) {
                    const best = round.stage.options.findIndex((o) => o.isCorrect);
                    expect(best, round.stage.id).toBeGreaterThanOrEqual(0);
                    round = choose(round, best);
                }
                expect(round.result?.success, here.id).toBe(true);
            }
            expect(visited).toEqual(ids);
        });
    }
    it('ends immediately when any action spends the last time, before awarding credit', () => {
        const round = start();
        for (const expired of [
            tick(round, 200),
            hint(tick(round, round.remaining - HINT_COST)),
            choose(tick(round, round.remaining - 5), 1)
        ]) {
            expect(expired.remaining).toBe(0);
            expect(expired.result).toEqual({ success: false, reason: 'timeout' });
            expect(choose(expired, 0)).toBe(expired);
            expect(hint(expired)).toBe(expired);
            expect(tick(expired, 1)).toBe(expired);
        }
    });
    it('limits repeated hints, stale responses and duplicate rewards', () => {
        const first = hint(start());
        expect(first.remaining).toBe(first.scenario.timeLimit - HINT_COST);
        expect(hint(first)).toBe(first);
        const second = choose(first, 0);
        expect(survivalRound(second, { type: 'choose', turn: first.turn, index: 0 })).toBe(second);
        const third = choose(hint(second), 0);
        expect(hint(third)).toBe(third);
        const win = choose(third, 0);
        expect(win.result.score).toBe(calculateScore(win.scenario, win.remaining, 2));
        expect(choose(win, 0)).toBe(win);
        expect(tick(win, win.remaining)).toBe(win);
        expect(survivalRound(win, { type: 'menu' })).toBeNull();
    });
    it('shows the correction for a repeat turn and retains its purchased hint', () => {
        const rude = hint(choose(start(), 1));
        const repeat = choose(rude, 0);
        expect(repeat.showHint).toBe(true);
        expect(repeat.feedback).toContain(rude.stage.options[0].feedback);
        expect(choose(repeat, 1).feedback).toBe('');
    });
    it('lets learners recover without time pressure or a speed bonus', () => {
        const first = choose(start(0, false), 1);
        expect(tick(first, 500)).toBe(first);
        expect(first.feedback).not.toContain('seconds');
        const win = choose(choose(first, 1), 0);
        expect(win.result.score).toBe(first.scenario.xpReward);
        expect(win.remaining).toBe(0);
    });
    it('gives an explicit consequence for skipping the historical ticket check', () => {
        const seats = choose(start(5), 0);
        const valid = choose(seats, 1);
        const fine = choose(choose(choose(seats, 0), 0), 0);
        expect(valid.result.message).toContain('valide');
        expect(fine.result.message).toContain('amende');
        expect(fine.result.score).toBeLessThan(valid.result.score);
    });
});
