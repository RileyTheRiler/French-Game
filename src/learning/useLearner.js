import { stopExample } from './courseAudio';
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { activeKey, activeLanguage, loadProfile, profileKey, validProfile } from './storage';
import { courses } from './course';
import { languages } from './model';

export const Learner = createContext(null);
export const useLearner = () => useContext(Learner);

// The course and save key change together. A late callback from an activity
// cannot put French evidence into Spanish, even during a language switch.
export function useLearningState() {
    const [lang, setLang] = useState(activeLanguage);
    const [saves, setSaves] = useState(() => ({ fr: loadProfile('fr'), es: loadProfile('es') }));
    const current = useRef(saves);
    const [inspect, setInspect] = useState(false);
    const toggle = useCallback(() => setInspect(active => !active), []);

    const publish = useCallback((language, entry) => {
        current.current = { ...current.current, [language]: entry };
        setSaves(current.current);
    }, []);

    const update = useCallback(change => {
        const previous = current.current[lang];
        const profile = change(previous.profile);
        if (profile === previous.profile) return profile;
        if (!validProfile(profile)) throw new Error('Invalid learning record');
        const entry = { ...previous, profile };
        if (!previous.blocked) {
            try {
                localStorage.setItem(profileKey(lang), JSON.stringify(profile));
                delete entry.error;
            } catch {
                entry.error = 'Progress is temporary. This browser could not save your changes.';
            }
        }
        publish(lang, entry);
        return profile;
    }, [lang, publish]);

    useEffect(() => {
        function sync(event) {
            for (const key of Object.keys(languages)) {
                if (event.key === profileKey(key) && !current.current[key].error) publish(key, loadProfile(key));
            }
        }
        window.addEventListener('storage', sync);
        return () => window.removeEventListener('storage', sync);
    }, [publish]);

    function changeLanguage(next) {
        if (next === lang || !Object.hasOwn(languages, next)) return;
        try { localStorage.setItem(activeKey, next); } catch { /* session only */ }
        stopExample();
        setLang(next);
    }

    return { lang, language: languages[lang], changeLanguage, course: courses[lang],
        ...saves[lang], update, inspect, toggle };
}
