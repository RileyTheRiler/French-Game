import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fillMissing, legacySlot, saveWarning, validDecks, validVocabulary } from './legacyStorage';
import { exportPayload, mergeState } from '../services/cloudSync';

describe('French collection saves', () => {
    beforeEach(() => localStorage.clear());
    it('fills nested older fields while retaining custom entries and zeroes', () => {
        expect(fillMissing({ xp: 30, goals: { weekly: 3, sessions: [] } }, { xp: 0, goals: { weekly: 6 }, custom: 'old' }))
            .toEqual({ xp: 0, goals: { weekly: 6, sessions: [] }, custom: 'old' });
        expect(() => fillMissing({ goals: { sessions: [] } }, { goals: { sessions: {} } })).toThrow();
    });

    it.each(['broken', 'null', '[]', '{"xp":"bad"}'])('protects unreadable data %s', raw => {
        localStorage.setItem('slot', raw);
        const slot = legacySlot('slot', { xp: 0 });
        expect(slot.initial).toEqual({ xp: 0 });
        const notify = vi.fn();
        window.addEventListener(saveWarning, notify, { once: true });
        expect(slot.save({ xp: 20 })).toBe(false);
        expect(notify).toHaveBeenCalledOnce();
        expect(localStorage.getItem('slot')).toEqual(raw);
    });

    it('prevents a stale tab from replacing newer progress', () => {
        const first = legacySlot('slot', { xp: 0 });
        const stale = legacySlot('slot', { xp: 0 });
        expect(first.save({ xp: 20 })).toBe(true);
        expect(stale.save({ xp: 5 })).toBe(false);
        expect(legacySlot('slot', {}).initial.xp).toBe(20);
    });

    it('recognizes original word IDs and refuses invalid decks', () => {
        expect(validVocabulary([{ id: 123, french: 'la pomme', english: 'apple' }])).toBe(true);
        expect(validVocabulary([null])).toBe(false);
        expect(validDecks([{ id: 'original', name: 'Food', wordIds: [123] }])).toBe(true);
        expect(validDecks([{ name: 'Food', wordIds: '123' }])).toBe(false);
    });

    it('keeps snapshots stable when syncing twice with no changes', () => {
        const original = { progress: { xp: 25, updatedAt: 12, streak: 0, inventory: {} }, vocabulary: [], updatedAt: 12 };
        const merged = mergeState(original, { progress: null, vocabulary: null, updatedAt: 0 });
        expect(merged).toEqual(original);
        expect(mergeState(original, merged)).toEqual(original);
        expect(exportPayload(original.progress, [], [{ name: 'Fruit', wordIds: [] }]).decks).toHaveLength(1);
    });
});
