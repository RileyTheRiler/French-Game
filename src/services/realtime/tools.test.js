import { describe, it, expect, vi } from 'vitest';
import { sceneTools } from './tools';
import { conversationScene } from '../../data/voiceScenes';
import { completeVoiceScene } from '../../utils/shopRewards';
import { mergeProgress } from '../cloudSync';

const scene = conversationScene({ id: 'bakery', name: 'Luc', role: 'Baker' });
const card = { term: 'croissant', translation: 'model supplied', context: 'Je voudrais un croissant, merci.' };
const objective = { sceneId: 'bakery', rewardCoins: 10 };
const word = 'flag_vocabulary_gap';
const goal = 'complete_scene_objective';

function calls() {
    const scheduleWord = vi.fn();
    const finishVoiceScene = vi.fn();
    const invoke = sceneTools(scene, { scheduleWord, finishVoiceScene });
    return { scheduleWord, finishVoiceScene, invoke };
}

describe('bounded voice tools', () => {
    it('prefers the curated meaning, handles variants and keeps real new words', () => {
        const { invoke, scheduleWord } = calls();
        expect(invoke(word, card)).toEqual({ ok: true, term: 'un croissant' });
        expect(invoke(word, { ...card, term: 'Un croissant' })).toEqual({ ok: true, duplicate: true });
        expect(scheduleWord).toHaveBeenCalledOnce();
        expect(scheduleWord).toHaveBeenCalledWith(expect.objectContaining({
            french: 'un croissant', english: 'a croissant', voiceExample: true, context: card.context
        }));
        expect(invoke(word, {
            term: 'à emporter', translation: 'to go', context: 'Je vais prendre ça à emporter.'
        })).toEqual({ ok: true, term: 'à emporter' });
    });

    it.each([
        [word, null], [word, {}], [word, { ...card, term: ['bad'] }],
        [word, { ...card, translation: 'a'.repeat(141) }], [word, { ...card, term: '<script>bad' }],
        [word, { ...card, context: 'My number is 5555555555' }], [word, { ...card, context: 'contact@example.org' }],
        [word, { ...card, term: '=SUM(A)' }], [word, { ...card, extra: true }],
        [goal, { ...objective, sceneId: 'pharmacy' }], [goal, { ...objective, rewardCoins: 50000 }],
        [goal, { ...objective, rewardCoins: '10' }], [goal, { ...objective, xp: 100 }], ['invite', {}]
    ])('ignores malformed or unrelated tools %#', (name, args) => {
        const { invoke, scheduleWord, finishVoiceScene } = calls();
        expect(invoke(name, args).ok).toBe(false);
        expect(scheduleWord).not.toHaveBeenCalled();
        expect(finishVoiceScene).not.toHaveBeenCalled();
    });

    it('prevents one session from flooding the review queue', () => {
        const { invoke, scheduleWord } = calls();
        for (const term of 'abcdefghijklmnop') invoke(word, { ...card, term });
        expect(scheduleWord).toHaveBeenCalledTimes(12);
    });

    it('accepts a specific task at most once per connection', () => {
        const { invoke, finishVoiceScene } = calls();
        expect(invoke(goal, objective).ok).toBe(true);
        expect(invoke(goal, objective).duplicate).toBe(true);
        expect(finishVoiceScene).toHaveBeenCalledExactlyOnceWith('bakery');
    });
});

describe('shop rewards and progress', () => {
    const now = 1767431111222;
    const day = new Date(now).toDateString();
    it.each([[10, 10], [100, 5], [250, 1]])('keeps the existing coin limits at %s and leaves proficiency alone', (previous, credit) => {
        const initial = { xp: 17, coins: 50, dailyStats: { [day]: { coinsEarned: previous } } };
        const next = completeVoiceScene(initial, 'market-paris', now);
        expect(next).toMatchObject({
            xp: 17, coins: 50 + credit, dailyStats: { [day]: { coinsEarned: previous + credit } },
            voiceObjectives: { 'market-paris': { coins: credit, completedAt: now } }
        });
        expect(completeVoiceScene(next, 'market-paris', now + 86400000)).toBe(next);
    });

    it('retains both sets of objectives and chapter checks on merge without adding currency again', () => {
        const remote = { updatedAt: 4, coins: 20, voiceObjectives: { bakery: { coins: 10 } }, libraryChapters: { a: true } };
        const local = { updatedAt: 8, coins: 31, voiceObjectives: { pharmacy: { coins: 1 } }, libraryChapters: { b: true } };
        expect(mergeProgress(local, remote)).toMatchObject({
            coins: 31, voiceObjectives: { bakery: { coins: 10 }, pharmacy: { coins: 1 } }, libraryChapters: { a: true, b: true }
        });
    });
});
