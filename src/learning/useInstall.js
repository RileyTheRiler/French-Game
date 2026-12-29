import { useEffect, useRef, useState } from 'react';

const messages = {
    pending: 'Choose in the browser window to continue.',
    accepted: 'Waiting for the browser to finish installing LingoLift.',
    failed: 'Unable to open or complete the browser prompt. Try the browser menu.',
    dismissed: 'Installation cancelled. You can try again later.'
};

function displayMode() {
    return window.matchMedia?.('(display-mode: standalone)');
}

// Keep the one-shot invitation above both sets of routes. Native prompts
// require a user gesture. Neither a route change nor a timer should open one.
export function useInstall() {
    const [phase, setPhase] = useState(() =>
        displayMode()?.matches || navigator.standalone === true ? 'installed' : 'idle');
    const [offline, setOffline] = useState(() => navigator.onLine === false);
    const invitation = useRef(null);
    const inFlight = useRef(null);
    const installed = phase === 'installed';

    useEffect(() => {
        const network = () => setOffline(navigator.onLine === false);
        window.addEventListener('online', network);
        window.addEventListener('offline', network);
        return () => {
            window.removeEventListener('online', network);
            window.removeEventListener('offline', network);
        };
    }, []);

    useEffect(() => {
        if (installed) return;
        const mode = displayMode();
        function offer(event) {
            event.preventDefault();
            invitation.current = event;
            if (!inFlight.current) setPhase('ready');
        }
        function done() {
            invitation.current = null;
            inFlight.current = null;
            setPhase('installed');
        }
        const standalone = event => { if (event.matches) done(); };
        window.addEventListener('beforeinstallprompt', offer);
        window.addEventListener('appinstalled', done);
        mode?.addEventListener?.('change', standalone);
        return () => {
            window.removeEventListener('beforeinstallprompt', offer);
            window.removeEventListener('appinstalled', done);
            mode?.removeEventListener?.('change', standalone);
        };
    }, [installed]);

    async function request() {
        const event = invitation.current;
        if (!event || inFlight.current) return;
        invitation.current = null;
        inFlight.current = event;
        setPhase('pending');
        let outcome = 'failed';
        try {
            const result = await event.prompt();
            const choice = result?.outcome ? result : await event.userChoice;
            if (['accepted', 'dismissed'].includes(choice?.outcome)) outcome = choice.outcome;
        } catch {
            // An expired prompt or a rejected userChoice still spends the offer.
        }
        // The browser can report installation or supply a fresh offer while
        // the old dialog is open. Acceptance alone does not confirm installation.
        if (inFlight.current !== event) return;
        inFlight.current = null;
        setPhase(invitation.current ? 'ready' : outcome);
    }

    return {
        install: phase === 'ready' ? request : null,
        installed,
        offline,
        waiting: phase === 'pending' || phase === 'accepted',
        message: messages[phase],
        showOffer: ['ready', 'pending', 'accepted', 'failed'].includes(phase)
    };
}
