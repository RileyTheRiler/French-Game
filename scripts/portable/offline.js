// This build has no saved profile, remote lookup or device voice.
// The components share a single return destination.
import { createContext, useContext, createElement } from 'react';
import { ArrowLeft } from 'lucide-react';
import { banks, sources } from 'embedded-speech';
export const Learner = createContext(null);
export const useLearner = () => useContext(Learner);
export const useLocation = () => ({ pathname: useLearner().route });
export function Link({ to, className }) {
    const { home } = useLearner();
    if (to !== '/practice') throw new Error('Unavailable link ' + to);
    return createElement(
        'button',
        { type: 'button', onClick: home, className },
        createElement(ArrowLeft, { size: 16, 'aria-hidden': true }),
        'All games'
    );
}
export const manifest = async (lang, other) => banks[lang][other ? 1 : 0];
export const readClip = async (key, _, size) => {
    const samples = Uint8Array.from(atob(sources[key]), (c) => c.charCodeAt(0));
    if (samples.length !== size) throw Error('short clip');
    return new Blob([samples], { type: 'audio/mpeg' });
};
export const speak = () => false;
export const SPEECH_CACHE = '';
export const fromCache = () => null,
    obtain = () => null,
    fullDownload = () => null;
export const frenchLookup = async () => null;
