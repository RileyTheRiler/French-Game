import { StrictMode } from 'react';
import { act, cleanup, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import LibraryPreferencesProvider from './LibraryPreferencesProvider';
import { useLibrary } from './LibraryPreferencesContext';
import { A11yProvider } from './A11yProvider';
import { useA11y } from './A11yContext';
import { defaultLibrary, genres, libraryKey, readingLevels, validLibrary } from '../data/libraryPreferences';
import { libraryRecommendations, termKey } from '../utils/libraryRecommendations';
import { exportPayload, mergeState } from '../services/cloudSync';

const preferences = {
    ...defaultLibrary, readingLevel: 'A2', preferredGenres: ['travel'], onboardingComplete: true, updatedAt: 12
};

afterEach(() => {
    cleanup();
    vi.useRealTimers();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    localStorage.clear();
});

function load() {
    vi.useFakeTimers();
    vi.stubGlobal('matchMedia', () => Object.assign(new EventTarget(), { matches: false }));
    return renderHook(() => ({ ...useLibrary(), voice: useA11y() }), {
        wrapper: ({ children }) => <StrictMode><LibraryPreferencesProvider>
            <A11yProvider>{children}</A11yProvider>
        </LibraryPreferencesProvider></StrictMode>
    });
}

describe('French library preferences', () => {
    it('does not save drafts or initial defaults, debounces edits and flushes once on page hide', () => {
        const save = vi.spyOn(Storage.prototype, 'setItem');
        const { result, unmount } = load();
        expect(result.current.isNewReader).toBe(true);
        expect(result.current.voice.thinkTime).toBe('patient');
        act(() => vi.advanceTimersByTime(600));
        expect(save).not.toHaveBeenCalled();
        act(() => result.current.updateLibrary(preferences));
        act(() => vi.advanceTimersByTime(580));
        act(() => result.current.updateLibrary({ readingLevel: 'B1' }));
        act(() => vi.advanceTimersByTime(599));
        expect(save).not.toHaveBeenCalled();
        act(() => vi.advanceTimersByTime(1));
        expect(save).toHaveBeenCalledOnce();
        expect(result.current.voice.thinkTime).toBe('conversational');
        act(() => result.current.voice.setThinkTime('patient'));
        act(() => result.current.updateLibrary({ readingLevel: 'B2+' }));
        expect(result.current.voice.thinkTime).toBe('patient');
        expect(result.current.voice.speechRate).toBe(1.05);
        act(() => window.dispatchEvent(new Event('pagehide')));
        expect(save).toHaveBeenCalledTimes(2);
        expect(JSON.parse(localStorage.getItem(libraryKey))).toMatchObject({
            readingLevel: 'B2+', thinkTimeOverride: 'patient', preferredGenres: ['travel']
        });
        act(() => result.current.voice.setThinkTime(null));
        expect(result.current.voice.thinkTime).toBe('native');
        unmount();
        expect(save).toHaveBeenCalledTimes(3);
        expect(JSON.parse(localStorage.getItem(libraryKey)).thinkTimeOverride).toBeNull();
    });

    it('performs no writes on cross-tab refresh and protects a concurrent draft', () => {
        localStorage.setItem('frenchApp_progress', '{"xp":54}');
        const { result } = load();
        expect(result.current.isNewReader).toBe(false);
        const update = value => {
            localStorage.setItem(libraryKey, JSON.stringify(value));
            act(() => window.dispatchEvent(new StorageEvent('storage', { key: libraryKey })));
        };
        update(preferences);
        expect(result.current.libraryPreferences).toEqual(preferences);
        act(() => result.current.updateLibrary({ readingLevel: 'A1' }));
        const other = { ...preferences, readingLevel: 'B1', updatedAt: Date.now() + 1 };
        update(other);
        act(() => vi.advanceTimersByTime(600));
        expect(result.current.temporary).toBe(true);
        expect(result.current.libraryPreferences.readingLevel).toBe('A1');
        expect(JSON.parse(localStorage.getItem(libraryKey))).toEqual(other);
    });

    it('leaves unreadable data untouched and still lets the learner choose', () => {
        localStorage.setItem(libraryKey, 'bad');
        const { result, unmount } = load();
        act(() => result.current.updateLibrary(preferences));
        act(() => vi.advanceTimersByTime(600));
        expect(result.current.temporary).toBe(true);
        expect(result.current.libraryPreferences.readingLevel).toBe('A2');
        unmount();
        expect(localStorage.getItem(libraryKey)).toBe('bad');
    });

    it('keeps preferences independent of game progress in old and new copies', () => {
        const old = exportPayload({ xp: 10 }, []);
        expect(old).not.toHaveProperty('libraryPreferences');
        const recent = exportPayload({ xp: 20 }, [], [], preferences);
        expect(mergeState(recent, old).libraryPreferences).toEqual(preferences);
        expect(mergeState(old, recent).libraryPreferences).toEqual(preferences);
        const next = { ...old, progress: { xp: 98, updatedAt: 200 }, libraryPreferences: defaultLibrary };
        expect(mergeState(next, recent)).toMatchObject({ progress: { xp: 98 }, libraryPreferences: preferences });
        expect(mergeState(recent, next).libraryPreferences).toEqual(preferences);
    });

    it('rejects unknown codes, duplicate genres, false completions and broken timestamps', () => {
        for (const patch of [{ readingLevel: 'C2' }, { readingLevel: null }, { onboardingComplete: 1 },
            { preferredGenres: ['cafe', 'cafe'] }, { preferredGenres: ['hack'] }, { preferredGenres: 'travel' },
            { updatedAt: -2 }, { updatedAt: Infinity }, { thinkTimeOverride: 'fast' }]) {
            expect(validLibrary({ ...preferences, ...patch })).toBe(false);
        }
        expect(validLibrary(defaultLibrary)).toBe(true);
    });

    it('offers useful samples for every comfort and theme without seeding review attempts', () => {
        expect(libraryRecommendations(defaultLibrary)).toEqual([]);
        for (const { id: readingLevel } of readingLevels) {
            for (const { id } of genres) {
                const choices = libraryRecommendations({ ...preferences, readingLevel, preferredGenres: [id] });
                expect(choices).toHaveLength(3);
                expect(new Set(choices.map(entry => entry.french)).size).toBe(3);
                expect(choices.every(entry => entry.english && entry.status === 'new' && entry.genre === id)).toBe(true);
            }
            const mixed = libraryRecommendations({ ...preferences, readingLevel, preferredGenres: [] });
            expect(mixed.map(item => item.genre)).toEqual(genres.map(item => item.id));
        }
        const existing = Object.freeze([
            Object.freeze({ french: 'le panier', nextReview: 305 }),
            Object.freeze({ french: 'LA RECETTE', nextReview: 123 })
        ]);
        expect(libraryRecommendations(preferences, existing, 230).map(card => card.french)).toEqual(['la recette', 'le quai']);
        expect(termKey('  S’installer ')).toBe("s'installer");
    });
});
