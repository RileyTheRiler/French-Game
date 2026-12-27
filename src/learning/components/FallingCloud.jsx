import { useEffect, useRef, useState } from 'react';
import { CloudSun, Pause, Play, TimerOff } from 'lucide-react';

// A timeout stops the clock and allows another try. Reading or typing speed
// should never become an unobserved vocabulary error.
export default function FallingCloud({ item, untimed, slowDown, onLand }) {
    const [paused, setPaused] = useState(false);
    const [elapsed, setElapsed] = useState(0);
    const elapsedRef = useRef(0);
    const limit = (11 + item.answer.length * 0.65) * 1000;
    const landed = elapsed >= limit;
    useEffect(() => {
        if (untimed || paused || landed) return;
        let last = performance.now();
        const id = setInterval(() => {
            const now = performance.now();
            const delta = now - last;
            last = now;
            if (document.hidden || document.querySelector('.sound-popover')) return;
            elapsedRef.current += Math.min(delta, 250);
            setElapsed(elapsedRef.current);
            if (elapsedRef.current >= limit) {
                clearInterval(id);
                onLand();
            }
        }, 60);
        return () => clearInterval(id);
    }, [limit, landed, paused, onLand, untimed]);

    return <div className="ll-falling">
        <div className="ll-row ll-spread">
            <strong>{untimed ? 'Relaxed mode' : landed ? 'Landed · Finish with support' :
                Math.ceil((limit-elapsed)/1000)+'s left'}</strong>
            {!untimed && !landed && <div className="ll-row">
                <button type="button" className="ll-link" onClick={() => setPaused(!paused)}>
                    {paused ? <Play size={17}/> : <Pause size={17}/>}{paused ? 'Resume' : 'Pause'}</button>
                <button type="button" className="ll-link" onClick={slowDown}><TimerOff size={17}/> Untimed</button>
            </div>}
        </div>
        <div className="ll-sky">
            <div style={{ top:(untimed ? 48 : 18 + 63*Math.min(elapsed/limit,1))+'%' }}>
                <CloudSun size={24}/>{item.meaning}
            </div>
        </div>
    </div>;
}
