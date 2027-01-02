import { validDecks, validVocabulary } from '../utils/legacyStorage';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLibrary } from './LibraryPreferencesContext';
import { validLibrary } from '../data/libraryPreferences';
import { SyncContext } from './SyncContext';
import { useAuth } from './AuthContext';
import { useProgress } from './ProgressContext';
import { useVocabulary } from './VocabularyContext';
import { exportPayload, loadRemoteState, mergeState, saveRemoteState } from '../services/cloudSync';

export const SyncProvider = ({ children }) => {
    const { user } = useAuth();
    const { libraryPreferences, updateLibrary, hydrateLibrary } = useLibrary();
    const { stats, validateProgress, hydrateProgress } = useProgress();
    const { vocabulary, hydrateVocabulary, customDecks, hydrateDecks } = useVocabulary();

    const [syncing, setSyncing] = useState(false);
    const [lastSyncedAt, setLastSyncedAt] = useState(null);
    const [status, setStatus] = useState('idle');
    const busy = useRef(false);

    const localSnapshot = useMemo(() => ({
        progress: stats,
        vocabulary,
        libraryPreferences,
        updatedAt: stats?.updatedAt || 0
    }), [stats, vocabulary, libraryPreferences]);

    const performSync = useCallback(async () => {
        if (!user) return;

        // Skip sync if offline
        if (!navigator.onLine) {
            setStatus('offline');
            return;
        }

        if (busy.current) return;
        busy.current = true;
        setSyncing(true);
        setStatus('syncing');
        try {
            const remote = await loadRemoteState(user.id);
            if (remote.progress != null) validateProgress(remote.progress);
            if (remote.vocabulary != null && !validVocabulary(remote.vocabulary)) throw new Error('Unreadable local copy');
            if (remote.libraryPreferences !== undefined && !validLibrary(remote.libraryPreferences)) {
                throw new Error('Unreadable library preferences');
            }
            const merged = mergeState(localSnapshot, remote);
            await saveRemoteState(user.id, merged);
            if (JSON.stringify(merged.progress) !== JSON.stringify(localSnapshot.progress)) {
                hydrateProgress(merged.progress);
            }
            if (JSON.stringify(merged.vocabulary) !== JSON.stringify(localSnapshot.vocabulary)) {
                hydrateVocabulary(merged.vocabulary);
            }
            if (merged.libraryPreferences) hydrateLibrary(merged.libraryPreferences);
            setLastSyncedAt(new Date());
            setStatus('up_to_date');
        } catch (err) {
            setStatus(`Local copy unavailable (${err.message})`);
        } finally {
            busy.current = false;
            setSyncing(false);
        }
    }, [user, localSnapshot, validateProgress, hydrateProgress, hydrateVocabulary, hydrateLibrary]);

    // Handle Online/Offline events
    useEffect(() => {
        const handleOnline = () => { performSync(); };
        const handleOffline = () => setStatus('offline');

        window.addEventListener('online', handleOnline);
        window.addEventListener('offline', handleOffline);
        return () => {
            window.removeEventListener('online', handleOnline);
            window.removeEventListener('offline', handleOffline);
        };
    }, [performSync]);

    useEffect(() => {
        if (user && navigator.onLine) {
            // Only changes to the learner or actual data schedule a write.
            const debounce = setTimeout(performSync, 600);
            return () => clearTimeout(debounce);
        }
        return undefined;
    }, [user, localSnapshot, performSync]);

    const exportData = useCallback(() => {
        const payload = exportPayload(stats, vocabulary, customDecks, libraryPreferences);
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'lingolift-french-collection.json';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    }, [stats, vocabulary, customDecks, libraryPreferences]);

    const importData = useCallback(async (file) => {
        if (file.size > 10 * 1024 * 1024) throw new Error('Please choose a collection backup under 10 MB.');
        const parsed = JSON.parse(await file.text());
        if (parsed?.version !== 1 || !Number.isFinite(parsed.progress?.xp) ||
            (parsed.libraryPreferences !== undefined && !validLibrary(parsed.libraryPreferences)) ||
            !validVocabulary(parsed.vocabulary) || (parsed.decks !== undefined && !validDecks(parsed.decks))) {
            throw new Error('Choose a French collection backup.');
        }
        // Check all fields before applying any part of a backup.
        const nextStats = validateProgress(parsed.progress);
        const now = Date.now();
        const nextWords = parsed.vocabulary.map(word => {
            const next = { ...word, updatedAt: now };
            // Avoid requesting third-party URLs from a learner-supplied file.
            if (next.audioUrl && (typeof next.audioUrl !== 'string' ||
                new URL(next.audioUrl, window.location.href).origin !== window.location.origin)) delete next.audioUrl;
            return next;
        });
        if (!window.confirm('Replace this French collection’s progress and vocabulary with your backup?' +
            (parsed.decks ? ' Study decks will also be restored.' : ' Existing decks will be kept.') +
            (parsed.libraryPreferences ? ' Reading preferences will also be restored.' : ''))) return;
        hydrateProgress({ ...nextStats, updatedAt: now });
        hydrateVocabulary(nextWords);
        if (parsed.decks) hydrateDecks(parsed.decks);
        if (parsed.libraryPreferences) updateLibrary(parsed.libraryPreferences);
        setStatus('imported');
    }, [validateProgress, hydrateProgress, hydrateVocabulary, hydrateDecks, updateLibrary]);

    const value = useMemo(() => ({
        syncing, lastSyncedAt, status, performSync, exportData, importData,
        libraryPreferences, updateLibrary
    }), [syncing, lastSyncedAt, status, performSync, exportData, importData, libraryPreferences, updateLibrary]);
    return (
        <SyncContext.Provider value={value}>
            {children}
        </SyncContext.Provider>
    );
};
