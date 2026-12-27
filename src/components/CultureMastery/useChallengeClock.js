import { useEffect, useRef, useState } from 'react';
import { hasActiveExample } from '../../learning/courseAudio';

function shouldPause() {
    return document.hidden || hasActiveExample() || Boolean(document.querySelector('.sound-popover'));
}

export default function useChallengeClock(running, dispatch) {
    const [paused, setPaused] = useState(false);
    const flush = useRef(null);
    useEffect(() => {
        if (!running) return;
        let previous = performance.now();
        let wasPaused = shouldPause();
        let elapsed = 0;
        function sample() {
            const now = performance.now();
            const pause = shouldPause();
            if (!pause && !wasPaused) elapsed += now - previous;
            previous = now;
            wasPaused = pause;
            setPaused(pause);
            const seconds = Math.floor(elapsed / 1000);
            if (seconds > 0) {
                elapsed -= seconds * 1000;
                dispatch({ type: 'tick', seconds });
            }
        }
        // Preserve fractional seconds across scene changes. Flush before an
        // answer as a late timer callback should not grant extra playing time.
        flush.current = sample;
        const timer = setInterval(sample, 200);
        document.addEventListener('visibilitychange', sample);
        return () => {
            flush.current = null;
            clearInterval(timer);
            document.removeEventListener('visibilitychange', sample);
        };
    }, [running, dispatch]);

    return { paused: running && paused, flush: () => flush.current?.() };
}
