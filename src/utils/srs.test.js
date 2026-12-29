import { describe, it, expect } from 'vitest';
import {
    calculateNextReview,
    getInitialState,
    normalizeGrade,
    isPassingGrade,
    INITIAL_EF,
    calculateConceptNextReview,
    getWeakConcepts,
    wordReviewStatus,
    getAdaptiveLearningRate,
    holdSuccessfulReview,
    sortByReviewPriority
} from './srs';

describe('SRS Logic', () => {
    describe('getInitialState', () => {
        it('returns correct default values', () => {
            const state = getInitialState();
            expect(state).toEqual({
                interval: 0,
                repetition: 0,
                ef: INITIAL_EF,
                dueDate: 0,
            });
        });
    });

    it('uses the same passing boundary for named, numeric and boolean reviews', () => {
        for (const grade of [3, 'hard', 'GOOD', 'easy', true]) expect(isPassingGrade(grade)).toBe(true);
        for (const grade of [2, 'again', 'forgot', false, 'unknown']) expect(isPassingGrade(grade)).toBe(false);
    });

    describe('normalizeGrade', () => {
        it('handles numeric grades', () => {
            expect(normalizeGrade(5)).toBe(5);
            expect(normalizeGrade(0)).toBe(0);
            expect(normalizeGrade(6)).toBe(5); // clamped
        });

        it('handles boolean grades', () => {
            expect(normalizeGrade(true)).toBe(4);
            expect(normalizeGrade(false)).toBe(1);
        });

        it('handles string grades', () => {
            expect(normalizeGrade('EASY')).toBe(5);
            expect(normalizeGrade('good')).toBe(4);
            expect(normalizeGrade('hard')).toBe(3);
            expect(normalizeGrade('fail')).toBe(1);
        });
    });

    describe('calculateNextReview', () => {
        it('schedules first review correctly for correct answer', () => {
            const initial = getInitialState();
            const next = calculateNextReview(initial, 4);

            expect(next.interval).toBe(1);
            expect(next.repetition).toBe(1);
            expect(next.dueDate).toBeGreaterThan(Date.now());
        });

        it('schedules second review correctly', () => {
            const prev = { interval: 1, repetition: 1, ef: 2.5 };
            const next = calculateNextReview(prev, 4);

            expect(next.interval).toBe(6);
            expect(next.repetition).toBe(2);
        });

        it('resets progress on failure', () => {
            const prev = { interval: 10, repetition: 3, ef: 2.5 };
            const next = calculateNextReview(prev, 1); // fail

            expect(next.interval).toBe(1);
            expect(next.repetition).toBe(0);
        });

        it('updates Ease Factor (EF) correctly', () => {
            const prev = { interval: 1, repetition: 1, ef: 2.5 };
            // Grade 5 increases EF
            const nextPerfect = calculateNextReview(prev, 5);
            expect(nextPerfect.ef).toBeGreaterThan(2.5);

            // Grade 3 lowers EF
            const nextHard = calculateNextReview(prev, 3);
            expect(nextHard.ef).toBeLessThan(2.5);
        });

        it('does not drop EF below 1.3', () => {
            const prev = { interval: 1, repetition: 1, ef: 1.3 };
            const next = calculateNextReview(prev, 0);
            expect(next.ef).toBe(1.3);
        });
    });

    describe('observed reviews', () => {
        const now = 1800000000000;
        const day = 86400000;
        it('distinguishes unseen, scheduled and due words even with older saves',()=>{
            expect(wordReviewStatus({lastSeen:now},now)).toBe('new');
            expect(wordReviewStatus({reviewHistory:[{correct:true}]},now)).toBe('due');
            expect(wordReviewStatus({lastPracticed:now-day},now)).toBe('due');
            expect(wordReviewStatus({srs:{dueDate:now}},now)).toBe('due');
            expect(wordReviewStatus({srs:{dueDate:now+1}},now)).toBe('later');
            expect(wordReviewStatus({nextReview:now+1,srs:{dueDate:0}},now)).toBe('later');
            expect(wordReviewStatus({nextReview:now-1,snoozeUntil:now+1},now)).toBe('later');
        });
        it('sorts by due time even if a recent word had a shorter interval',()=>{
            const deck = [
                {id:'later',nextReview:now+1},
                {id:'new',srs:getInitialState()},
                {id:'short',srs:{dueDate:now-day,ef:1.4,interval:1}},
                {id:'old',srs:{dueDate:now-2*day,ef:2.5,interval:29}},
                {id:'tied',nextReview:now-2*day}
            ];
            expect(sortByReviewPriority(deck,now).map(w=>w.id)).toEqual(['old','tied','short','new','later']);
        });
        it('does not lengthen an interval just because someone types faster',()=>{
            const state={interval:10,repetition:3,ef:2.5};
            expect(calculateNextReview(state,4,{now,responseTimeMs:1000}))
                .toEqual(calculateNextReview(state,4,{now,responseTimeMs:16000}));
        });
        it('keeps the existing grammar steps and ignores early retries for scheduling',()=>{
            let state=calculateConceptNextReview(null,4,{now});
            expect(state).toMatchObject({interval:1,attempts:1,correct:1,dueDate:now+day});
            state=calculateConceptNextReview(state,4,{now:now+200});
            expect(state).toMatchObject({interval:1,repetition:1,attempts:2,correct:2,dueDate:now+day});
            for(const interval of [3,7]) {
                state=calculateConceptNextReview(state,4,{now:state.dueDate+day});
                expect(state.interval).toBe(interval);
            }
            expect(state).not.toHaveProperty('masteryLevel');
        });
        it('uses recorded misses and due dates instead of any old mastery bonus',()=>{
            const data = {
                a:{attempts:4, correct:4, masteryLevel:0,dueDate:now+1},
                b:{attempts:5, correct:2, masteryLevel:99,dueDate:now+1},
                c:{attempts:8, correct:7, masteryLevel:80,dueDate:now},
                d:{attempts:1, correct:0, masteryLevel:0,dueDate:now-1}
            };
            expect(getWeakConcepts(data,now).map(c=>c.conceptId)).toEqual(['c','b']);
            expect(calculateConceptNextReview(data.b,1,{now})).toMatchObject({masteryLevel:99,attempts:6,correct:2});
        });
    });

    describe('getAdaptiveLearningRate', () => {
        it('returns 1.0 for new words with little history', () => {
            const newWord = { reviewHistory: [] };
            expect(getAdaptiveLearningRate(newWord)).toBe(1.0);
        });

        it('increases rate for words with good history', () => {
            const goodWord = {
                reviewHistory: [
                    { correct: true },
                    { correct: true },
                    { correct: true },
                    { correct: true },
                    { correct: true }
                ],
                lapses: 0,
                successStreak: 6
            };
            const rate = getAdaptiveLearningRate(goodWord);
            expect(rate).toBeGreaterThanOrEqual(1.0);
        });

        it('decreases rate for words with lapses', () => {
            const strugglingWord = {
                reviewHistory: [
                    { correct: false },
                    { correct: true },
                    { correct: false },
                    { correct: false },
                    { correct: true }
                ],
                lapses: 5,
                successStreak: 0
            };
            const rate = getAdaptiveLearningRate(strugglingWord);
            expect(rate).toBeLessThan(1.0);
        });
    });

    describe('sortByReviewPriority', () => {
        it('sorts overdue words before future words', () => {
            const words = [
                { id: 'future', srs: { interval: 7, dueDate: Date.now() + 3 * 24 * 60 * 60 * 1000, ef: 2.5 } },
                { id: 'overdue', srs: { interval: 1, dueDate: Date.now() - 24 * 60 * 60 * 1000, ef: 2.5 } }
            ];
            const sorted = sortByReviewPriority(words);
            expect(sorted[0].id).toBe('overdue');
        });

        it('reviews studied items before brand new cards, preserving priority among new words',()=>{
            const fresh = { id:'new', srs:{ dueDate:0 } };
            const stale = { id:'late', srs:{ dueDate:Date.now()-60000, interval:6, ef:2.4 } };
            const later = { id:'later', srs:{ dueDate:Date.now()+60000 } };
            const deck=[fresh,later,stale,{id:'new too'}];
            expect(sortByReviewPriority(deck).map(w=>w.id)).toEqual(['late','new','new too','later']);
            expect(deck[0]).toBe(fresh);
        });

        it('handles words without SRS state', () => {
            const words = [
                { id: 'no-srs' },
                { id: 'with-srs', srs: { interval: 0, dueDate: 0, ef: 2.5 } }
            ];
            // Should not throw
            expect(() => sortByReviewPriority(words)).not.toThrow();
        });
    });
});

describe('early vocabulary practice', () => {
    const day = 86400000;
    const state = { interval: 6, repetition: 2, ef: 2.5, dueDate: 7*day };
    it('holds a future reminder and does not advance when the last opportunity was less than a day ago',()=>{
        expect(holdSuccessfulReview(state,day,day+5)).toEqual(state);
        expect(holdSuccessfulReview(state,7*day-1,7*day)).toEqual({...state,dueDate:8*day});
        expect(holdSuccessfulReview(state,6*day,7*day)).toBeNull();
        expect(holdSuccessfulReview(getInitialState(),undefined,day)).toBeNull();
    });
    it('does not use a streak or optional early successes to boost the next review',()=>{
        const history = Array(4).fill({correct:false});
        const early = Array(7).fill({correct:true,early:true});
        expect(getAdaptiveLearningRate({reviewHistory:[...early,...history],successStreak:7}))
            .toBe(getAdaptiveLearningRate({reviewHistory:history,successStreak:0}));
    });
});
