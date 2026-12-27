import { useEffect, useRef, useState } from 'react';
import { Check, Eye, Mic, Square, Undo2 } from 'lucide-react';
import { useVoiceRecorder } from '../../hooks/useVoiceRecorder';
import { Line, Listen } from '../Elements';
import { shuffle } from '../model';
import { stopExample } from '../courseAudio';

export function Rehearse({ events, prompt, meaning }) {
    const { clip, start, stop, error, status, recording, reset } = useVoiceRecorder();
    const heading = useRef(null);
    useEffect(() => { heading.current?.focus(); }, []);
    const [model, setModel] = useState(false);
    const busy = status === 'requesting' || status === 'saving';
    return <>
        <h2 tabIndex={-1} ref={heading}>{prompt ? 'Your turn' : 'Tell it your way'}</h2>
        <p>{prompt || 'Try it aloud. Where did you start, what did you choose and what happened because of it?'}</p>
        <div className="ll-row">
            {recording ? <button type="button" className="ll-btn ll-stop" onClick={stop}><Square size={17}/> Stop recording</button> :
                busy ? <button type="button" className="ll-btn secondary" onClick={reset}>Cancel recording</button> :
                    <button type="button" className="ll-btn" onClick={() => { stopExample(); start(); }}>
                        <Mic size={18}/>{clip ? 'Record again' : prompt ? 'Record a response' : 'Record retelling'}</button>}
            <button type="button" className="ll-btn secondary" aria-expanded={model} disabled={recording || busy}
                onClick={() => setModel(!model)}>{model ? 'Hide example' : 'Compare with an example'}</button>
        </div>
        <p className="ll-subtle" role="status">{error || (recording ? 'Recording for up to 30 seconds…' :
            busy ? 'Waiting for the microphone…' : prompt ? 'Optional and ungraded. Audio stays on this device until you leave the scene.' : 'Optional and ungraded. Audio stays on this device until you leave the chapter.')}</p>
        {clip && <audio aria-label={prompt ? 'Your response' : 'Your retelling'} src={clip} controls/>}
        {model && <ol className="story-model">{events.map(line =>
            <li key={line}><Line>{line}</Line><Listen text={line} compact/></li>)}</ol>}
        {model && meaning && <p className="ll-subtle">{meaning}</p>}
    </>;
}

export default function Retell({ events }) {
    const [order] = useState(() => {
        const options = shuffle([0,1,2]);
        return options[0]===0 && options[1]===1 ? [2,0,1] : options;
    });
    const options = useRef(null);
    const [chosen, setChosen] = useState([]);
    const [wrong, setWrong] = useState(false);
    const [skip, setSkip] = useState(false);
    function pick(index) {
        if (chosen.length!==index) return setWrong(true);
        if (chosen.length < 2) {
            const indexToFocus = order.find(i => i > index);
            options.current.querySelector('[data-event="'+indexToFocus+'"]')?.focus({ preventScroll:true });
        }
        setWrong(false);
        setChosen([...chosen,index]);
    }
    if (skip || chosen.length===3) return <div className="story-retell">
        {chosen.length===3 && <span className="ll-kicker" role="status"><Check size={18}/> Events in order</span>}
        <Rehearse events={events}/>
    </div>;
    return <div className="story-retell">
        <h2>What happened {chosen.length ? 'next' : 'first'}?</h2>
        <p className="ll-subtle">Put your three moments in order, then retell the story aloud.</p>
        <div ref={options} className="ll-options">
            {order.map(index => <button key={index} data-event={index} type="button" className="ll-choice" disabled={chosen.includes(index)}
                onClick={() => pick(index)}><b aria-hidden="true">{chosen.includes(index) ? index+1 : '·'}</b>
                <Line interactive={false}>{events[index]}</Line>
                {chosen.includes(index) && <Check aria-label="Placed" size={17}/>}
            </button>)}
        </div>
        <p role="status" className="ll-subtle">{wrong ? 'That happens later. Look for an earlier moment.' :
            chosen.length + ' of 3 events in order'}</p>
        <div className="ll-row ll-spread">
            <button type="button" className="ll-link" disabled={!chosen.length}
                onClick={() => { setChosen(chosen.slice(0,-1)); setWrong(false); }}><Undo2 size={16}/> Undo</button>
            <button className="ll-link" type="button" onClick={() => setSkip(true)}><Eye size={16}/> Go to retelling</button>
        </div>
    </div>;
}
