import { useMemo, useState, useSyncExternalStore } from 'react';
import { defaultLibrary, libraryKey, validLibrary } from '../data/libraryPreferences';
import { legacySlot } from '../utils/legacyStorage';
import { LibraryPreferencesContext } from './LibraryPreferencesContext';

function firstFrenchVisit() {
    try {
        return ['lingolift.v1.fr', 'frenchApp_progress', 'frenchApp_vocab', 'frenchApp_user']
            .every(key => localStorage.getItem(key) === null);
    } catch {
        return true;
    }
}

function createStore() {
    const read = () => legacySlot(libraryKey, defaultLibrary, { validate: validLibrary });
    let slot = read();
    let snapshot = { libraryPreferences: slot.initial, isNewReader: firstFrenchVisit(), temporary: false };
    const subscribers = new Set();
    let pending;
    const publish = patch => {
        snapshot = { ...snapshot, ...patch };
        subscribers.forEach(fn => fn());
    };
    function flush() {
        if (pending === undefined) return;
        clearTimeout(pending);
        pending = undefined;
        const saved = slot.save(snapshot.libraryPreferences);
        if (!saved && !snapshot.temporary) publish({ temporary: true });
    }
    function commit(value) {
        if (!validLibrary(value)) throw new Error('Invalid French reading preferences');
        clearTimeout(pending);
        pending = setTimeout(flush, 600);
        publish({ libraryPreferences: value });
    }
    function updateLibrary(changes) {
        const previous = snapshot.libraryPreferences;
        commit({ ...previous, ...changes, updatedAt: Math.max(Date.now(), previous.updatedAt + 1) });
    }
    function hydrateLibrary(incoming) {
        if (incoming.updatedAt > snapshot.libraryPreferences.updatedAt) {
            commit({ ...defaultLibrary, ...incoming });
        }
    }
    function changed(event) {
        if (event.key !== libraryKey || pending !== undefined) return;
        const next = read();
        // Never replace a draft with a corrupt or older cross-tab copy.
        if (next.initial.updatedAt > snapshot.libraryPreferences.updatedAt) {
            slot = next;
            publish({ libraryPreferences: next.initial, temporary: false });
        }
    }
    function visibility() {
        if (document.visibilityState === 'hidden') flush();
    }
    function subscribe(callback) {
        subscribers.add(callback);
        window.addEventListener('pagehide', flush);
        document.addEventListener('visibilitychange', visibility);
        window.addEventListener('storage', changed);
        return () => {
            subscribers.delete(callback);
            if (subscribers.size) return;
            window.removeEventListener('pagehide', flush);
            document.removeEventListener('visibilitychange', visibility);
            window.removeEventListener('storage', changed);
            flush();
        };
    }
    return { subscribe, snapshot: () => snapshot, updateLibrary, hydrateLibrary };
}

// SyncProvider already consumes VocabularyContext. Feeding both from here
// keeps the shared preference independent of the French collection lifecycle.
export default function LibraryPreferencesProvider({ children }) {
    const [store] = useState(createStore);
    const snapshot = useSyncExternalStore(store.subscribe, store.snapshot);
    const value = useMemo(() => ({
        ...snapshot, updateLibrary: store.updateLibrary, hydrateLibrary: store.hydrateLibrary
    }), [snapshot, store]);
    return <LibraryPreferencesContext.Provider value={value}>{children}</LibraryPreferencesContext.Provider>;
}
