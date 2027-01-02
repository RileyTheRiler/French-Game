import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Mic, RotateCcw, Square, Volume2 } from 'lucide-react';
import { useA11y } from '../../context/A11yContext';
import { playExample, stopExample } from '../../learning/courseAudio';
import { useTranscript } from '../../hooks/useTranscript';
import Words from '../../pronunciation/Words';
import './guided.css';

function SpokenLine({ text, audioLabel, disabled = false }) {
    const { speechRate } = useA11y();
    const [active, setActive] = useState(false);
    const [error, setError] = useState(false);
    const Icon = active ? Square : Volume2;
    function play() {
        if (active) return stopExample();
        setError(false);
        stopExample();
        setActive(true);
        const clear = () => setActive(false);
        playExample(text, 'fr', {
            rate: speechRate, onStop: clear, onEnd: clear, onError: () => { clear(); setError(true); }
        });
    }
    return <div className="guided-spoken">
        <button type="button" className="book-hear" onClick={play} disabled={disabled}
            aria-label={active ? 'Stop audio' : audioLabel} data-lens-control="">
            <Icon size={19} aria-hidden="true"/>
        </button>
        <p lang="fr"><Words>{text}</Words></p>
        {error && <small role="status">No audio available. Try a French device voice or reconnect.</small>}
    </div>;
}

export default function GuidedExchange({ turns }) {
    const [step, setStep] = useState(0);
    const [response, setResponse] = useState('');
    const [compare, setCompare] = useState(false);
    const [help, setHelp] = useState(false);
    const turn = turns[step];
    const heading = useRef(null);
    const model = useRef(null);
    const changing = useRef(false);
    const { listening, supported, start, cancel, problem } = useTranscript('fr',
        text => setResponse(previous => [previous.trim(), text].filter(Boolean).join(' ').slice(0, 500)));

    useEffect(() => () => stopExample(), []);
    useEffect(() => {
        if (changing.current) {
            (compare ? model : heading).current?.focus();
            changing.current = false;
        }
    }, [step, compare]);

    function next() {
        cancel();
        stopExample();
        changing.current = true;
        setHelp(false);
        setCompare(false);
        setResponse('');
        setStep(previous => (previous + 1) % turns.length);
    }

    return <section className="guided-exchange" aria-label="Guided conversation">
        <h2 tabIndex={-1} ref={heading}>Question {step + 1} of {turns.length}</h2>
        <SpokenLine key={turn.question} text={turn.question} audioLabel="Hear the question" disabled={listening}/>
        <button type="button" className="lib-link" aria-expanded={help} onClick={() => setHelp(current => !current)}>
            {help ? 'Hide English' : 'Show English'}
        </button>
        {help && <p className="book-note">{turn.help}</p>}
        <label className="guided-write">
            Your reply in French
            <textarea maxLength={500} lang="fr" value={response} readOnly={listening}
                onChange={event => setResponse(event.target.value)} rows={3}/>
        </label>
        {supported && <>
            <p className="book-note">Dictation can send speech to your browser’s voice service. Check the words before comparing.</p>
            {problem && <p role="status">{problem}</p>}
        </>}
        <div className="book-bar">
            {supported && <button className="lib-link" type="button" onClick={listening ? cancel : start}>
                <Mic size={17} aria-hidden="true"/>{listening ? 'Stop dictation' : 'Dictate a reply'}
            </button>}
            {!compare && <button className="lib-primary" type="button" disabled={listening}
                onClick={() => { changing.current = true; setCompare(true); }}>
                {response.trim() ? 'Compare replies' : 'See an example'}<ArrowRight size={17} aria-hidden="true"/>
            </button>}
        </div>
        {compare && <div className="guided-model">
            <h3 ref={model} tabIndex={-1}>One possible reply</h3>
            <SpokenLine text={turn.example} audioLabel="Hear the example reply" disabled={listening}/>
            <p className="book-note">{turn.meaning}</p>
            <p>Which words would you keep? Try saying your version aloud.</p>
            <div className="book-bar">
                <button className="lib-link" type="button" onClick={() => { stopExample(); changing.current = true; setCompare(false); }}>Hide example</button>
                <button className="lib-primary" type="button" onClick={next}>
                    {step + 1 === turns.length ? <><RotateCcw size={17} aria-hidden="true"/>Try again</> :
                        <>Next question<ArrowRight size={17} aria-hidden="true"/></>}
                </button>
            </div>
        </div>}
    </section>;
}
