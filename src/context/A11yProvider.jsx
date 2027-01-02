import { useLibrary } from './LibraryPreferencesContext';
import { readingProfile } from '../data/libraryPreferences';
import { useState, useCallback, useEffect, useRef, useMemo } from 'react';
import { A11yContext } from './A11yContext';

export const A11yProvider = ({ children }) => {
    const [announcement, setAnnouncement] = useState('');
    const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const [highContrast, setHighContrast] = useState(() => window.matchMedia('(prefers-contrast: more)').matches);

    // Detect reduced motion preference
    useEffect(() => {
        const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

        const handleChange = (e) => setPrefersReducedMotion(e.matches);
        mediaQuery.addEventListener('change', handleChange);

        return () => mediaQuery.removeEventListener('change', handleChange);
    }, []);

    // Detect high contrast preference
    useEffect(() => {
        const mediaQuery = window.matchMedia('(prefers-contrast: more)');

        const handleChange = (e) => setHighContrast(e.matches);
        mediaQuery.addEventListener('change', handleChange);

        return () => mediaQuery.removeEventListener('change', handleChange);
    }, []);

    useEffect(() => {
        document.body.classList.toggle('high-contrast', highContrast);
        return () => document.body.classList.remove('high-contrast');
    }, [highContrast]);

    const timers = useRef([]);
    useEffect(() => () => timers.current.forEach(clearTimeout), []);

    /**
     * Announce a message to screen readers
     * @param {string} message - The message to announce
     * @param {string} priority - 'polite' or 'assertive'
     */
    const announce = useCallback((message, priority = 'polite') => {
        // Clear before a repeat. A timer for the previous message must
        // neither speak over the new one nor clear it early.
        timers.current.forEach(clearTimeout);
        setAnnouncement('');
        timers.current = [
            setTimeout(() => setAnnouncement({ message, priority }), 100),
            setTimeout(() => setAnnouncement(''), 1000)
        ];
    }, []);

    const { libraryPreferences, updateLibrary } = useLibrary();
    const profile = readingProfile(libraryPreferences);
    const thinkTime = libraryPreferences.thinkTimeOverride ?? profile.pace;
    const setThinkTime = useCallback(thinkTimeOverride => updateLibrary({ thinkTimeOverride }), [updateLibrary]);
    const value = useMemo(() => ({
        announce, prefersReducedMotion, highContrast, setHighContrast,
        thinkTime, setThinkTime, speechRate: profile.rate
    }), [announce, prefersReducedMotion, highContrast, thinkTime, setThinkTime, profile.rate]);

    return (
        <A11yContext.Provider value={value}>
            {children}

            {/* Live regions for screen reader announcements */}
            <div
                role="status"
                aria-live="polite"
                aria-atomic="true"
                className="sr-only"
            >
                {announcement?.priority === 'polite' ? announcement.message : ''}
            </div>
            <div
                role="alert"
                aria-live="assertive"
                aria-atomic="true"
                className="sr-only"
            >
                {announcement?.priority === 'assertive' ? announcement.message : ''}
            </div>
        </A11yContext.Provider>
    );
};

export default A11yProvider;
