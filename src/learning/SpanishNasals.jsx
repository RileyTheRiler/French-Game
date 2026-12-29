import { useLayoutEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { Line, Listen } from './Elements';
import { stopExample } from './courseAudio';
import './spanish-nasals.css';

function Model({ word }) {
    return <span className="nasal-model">
        <Listen text={word} compact accessibleName={'Hear '+word}/>
        <Line>{word}</Line>
    </span>;
}

// The letter guide already shows the cue for the current word. Give the
// learner a chance to predict a different word before opening its guide.
function Prediction() {
    const [choice, setChoice] = useState(null);
    const answer = useRef(null);
    const first = useRef(null);
    const repeat = useRef(false);
    useLayoutEffect(() => {
        if (choice) answer.current.focus();
        else if (repeat.current) first.current.focus();
    }, [choice]);

    function change(value) {
        stopExample();
        repeat.current = true;
        setChoice(value);
    }

    return <div className="nasal-task">
        {!choice ? <>
            <p>Say <strong lang="es">nunca</strong> (never). Which <b>n</b> feels more like the one in <Model word="cinco"/>?</p>
            <div className="nasal-pick">
                <button type="button" ref={first} onClick={()=>change('first')}>
                    <span lang="es" aria-hidden="true"><mark>n</mark>unca</span>First n
                </button>
                <button type="button" onClick={()=>change('second')}>
                    <span lang="es" aria-hidden="true">nu<mark>n</mark>ca</span>Second n
                </button>
            </div>
            <button className="ll-link" type="button" onClick={()=>change('skip')}>Compare without choosing</button>
        </> : <>
            <p ref={answer} tabIndex={-1} className="nasal-key">
                {choice==='first' && 'You chose the first n. '}
                {choice==='second' && 'You chose the second n. '}
                <strong>Listen for the second n</strong> just before /k/ in <span lang="es">nunca</span>.
            </p>
            <div className="nasal-audio">
                <Model word="noche"/><Model word="nunca"/><Model word="cinco"/>
            </div>
            <p>Both letters stand for /n/. Try these two tongue positions.</p>
            <ul>
                <li><span className="sr-only">First n in </span><b lang="es"><mark>n</mark>unca</b> · Touch the ridge behind your top teeth, as in <span lang="es">noche</span>.</li>
                <li><span className="sr-only">Second n in </span><b lang="es">nu<mark>n</mark>ca</b> · Before /k/, the back of your tongue can rise early. Listen for [ŋ], as in <span lang="es">cinco</span>.</li>
            </ul>
            <p>Tell someone one thing you never do. Can they say what it is?</p>
            <button className="ll-link" type="button" onClick={()=>change(null)}>
                <RotateCcw size={16} aria-hidden="true"/>Try again
            </button>
        </>}
    </div>;
}

export default function SpanishNasals() {
    const [open, setOpen] = useState(false);
    return <details className="ll-nasals" onToggle={event=>{
        setOpen(event.currentTarget.open);
        if (!event.currentTarget.open) stopExample();
    }}>
        <summary>Which n in <span lang="es">nunca</span>?</summary>
        {open && <Prediction/>}
    </details>;
}
