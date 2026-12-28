import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, ChevronDown, Mic, RotateCcw, Square } from 'lucide-react';
import { shuffle } from '../model';
import { stopExample } from '../courseAudio';
import { useLearner } from '../useLearner';
import { Line, Listen } from '../Elements';
import { ModelLine, StepTitle } from '../lessons/Shared';
import { useVoiceRecorder } from '../../hooks/useVoiceRecorder';

function Inbox({ job, rows, meeting }) {
    return <section className="ll-panel wk-paper" aria-label={meeting ? 'Conversation so far' : 'Email draft'}>
        <p className="ll-label">{meeting ? 'Conversation' : 'Email draft'}</p>
        {!meeting && <><p className="ll-subtle">To · {job.recipient}</p><ModelLine text={job.subject}/></>}
        {!rows.length && <p className="ll-subtle">{meeting ? 'After each turn, your exchange appears here.' : 'Add a greeting to start your draft.'}</p>}
        {rows.map((entry,i) => <div key={i}>
            {meeting && <ModelLine text={job.meeting[i].line}/>}
            <div className={meeting ? 'wk-sent' : undefined}><ModelLine text={entry.text}/></div>
        </div>)}
        {meeting && rows.length === job.meeting.length && <ModelLine text={job.reply}/>}
    </section>;
}

function RecordReply({ voice, busy }) {
    const { recording, clip, start, stop, reset, error } = voice;
    return <div className="wk-voice">
        <div className="ll-row">
            {recording ?
                <button className="ll-btn ll-stop" type="button" onClick={stop}><Square size={16}/> Stop</button> :
                busy ? <button className="ll-btn secondary" type="button" onClick={reset}>Cancel recording</button> :
                    <button className="ll-btn secondary" type="button" onClick={start}><Mic size={17}/>{clip ? 'Record again' : 'Record a reply'}</button>}
            {clip && <button className="ll-link" type="button" onClick={reset}>Discard recording</button>}
        </div>
        <p className="ll-subtle" role="status">{error || (recording ? 'Recording for up to 30 seconds…' :
            busy ? 'Waiting for the microphone…' : clip ? 'Listen to your turn. Compare the details and tone with a reply below.' :
                'Recording is optional and stays on this device until you leave this turn.')}</p>
        {clip && <audio src={clip} aria-label="Your recorded reply" controls onPlay={stopExample}/>}
    </div>;
}

function Turn({ row, step, count, meeting, speaker, choose }) {
    const { inspect } = useLearner();
    const [opened, open] = useState(!meeting);
    const [options] = useState(() => shuffle(row.choices));
    const [choice, setChoice] = useState(null);
    const [retry, setRetry] = useState(false);
    const voice = useVoiceRecorder();
    const busy = ['saving','requesting','recording'].includes(voice.status);
    const area = useRef(null);
    const note = useRef(null);

    useEffect(() => {
        if (choice) {
            note.current.focus({preventScroll:true});
            note.current.scrollIntoView({block:'nearest'});
        } else if (opened && (meeting || retry)) {
            const first = area.current.querySelector('.wk-options .ll-choice');
            first.focus({preventScroll:true});
            first.scrollIntoView({block:'nearest'});
        }
    },[choice,opened,meeting,retry]);

    function respond(option) {
        stopExample();
        setChoice(option);
    }

    return <section className="ll-panel gl-page wk-turn" ref={area}
        onClickCapture={event => {
            if (event.target.closest('button')) area.current.querySelector('audio')?.pause();
        }}>
        <p className="ll-label">{meeting ? 'Meeting' : 'Email'} · {step + 1} of {count}</p>
        <StepTitle>{meeting ? 'Your turn' : row.label}</StepTitle>
        {meeting && <div className="wk-prompt">
            {speaker}
            <p><Line>{row.line}</Line></p>
            <div className="ll-row">
                <Listen text={row.line} disabled={busy}/>
                <Listen text={row.line} slow disabled={busy}/>
            </div>
            <details><summary>Translation <ChevronDown size={16}/></summary><p>{row.label}</p></details>
        </div>}
        <p className="wk-purpose">{row.purpose}</p>
        {meeting && <RecordReply voice={voice} busy={busy}/>}
        {!opened ? <>
            <p>Say your reply before looking at the options.</p>
            <button type="button" className="ll-btn" disabled={busy} onClick={() => open(true)}>Show replies <ArrowRight size={17}/></button>
        </> : choice ? <div className="wk-feedback" data-fits={choice.fits}>
            <h3 ref={note} tabIndex="-1">{choice.fits ? 'That fits the brief' : 'Check the request'}</h3>
            <ModelLine text={choice.text}/>
            <p>{choice.feedback}</p>
            {choice.fits ?
                <button className="ll-btn" type="button" disabled={busy} onClick={() => choose(choice.text,!retry)}>
                    {meeting ? step + 1 === count ? 'See the outcome' : 'Next turn' : 'Add to draft'} <ArrowRight size={17}/>
                </button> :
                <button type="button" className="ll-btn" onClick={() => {
                    stopExample();
                    setRetry(true);
                    setChoice(null);
                }}><RotateCcw size={17}/> Try again</button>}
        </div> : <>
            {inspect && <p role="status">Turn off Word sounds to choose a reply.</p>}
            <div className="wk-options">
                {options.map(({text},i) => <div key={text}>
                    <button type="button" className="ll-choice" onClick={() => respond(options[i])} disabled={busy}>
                        <span><Line interactive={false}>{text}</Line></span>
                    </button>
                    <Listen compact text={text} disabled={busy}/>
                </div>)}
            </div>
        </>}
    </section>;
}

function Outcome({ job, meeting, rows, legacy }) {
    const { course } = useLearner();
    const changes = rows.filter(row => !row.direct).length;
    return <section className="ll-panel gl-page wk-complete">
        <p className="ll-kicker"><Check size={18}/>{meeting ? 'Meeting complete' : 'Draft complete'}</p>
        <StepTitle>{meeting ? 'What happens next?' : 'Your email is ready'}</StepTitle>
        {meeting ? <>
            <ModelLine text={job.reply}/>
            <p>{job.outcome}</p>
        </> : <p>Read the finished draft aloud. Could the recipient act on your request? This is a simulation. Nothing has been sent.</p>}
        <p className="ll-subtle">{rows.length - changes} of {rows.length} {meeting ? 'replies' : 'lines'} fit the brief on the first choice.
            {meeting ? ' This counts the options you chose. Your speech is ungraded.' : ' You can review each line in the draft.'}</p>
        {!meeting ? <Link to={'?case='+job.id+'&task=meeting'} className="ll-btn">Start the meeting <ArrowRight size={18}/></Link> :
            !legacy && <Link className="ll-btn" to={'/mission/'+job.mission}>
                {course.units.find(unit => unit.id === job.mission).title} <ArrowRight size={18}/>
            </Link>}
        <Link to="?" className="ll-link">Other assignments <ArrowRight size={17}/></Link>
    </section>;
}

export default function Decisions({ job, meeting, reward, legacy, speaker }) {
    const [rows,setRows] = useState([]);
    const current = meeting ? job.meeting : job.email;
    const complete = rows.length === current.length;
    const rewarded = useRef(false);

    function choose(text,direct) {
        stopExample();
        const draft = [...rows,{text,direct}];
        setRows(draft);
        if (!rewarded.current && draft.length === current.length) {
            rewarded.current = true;
            reward?.(meeting ? draft.filter(row => row.direct).length * 10 : 50);
        }
    }

    return <div className="wk-layout">
        <div className="wk-brief"><strong>Your brief</strong><p>{job.situation}</p></div>
        {complete ? <Outcome job={job} rows={rows} meeting={meeting} legacy={legacy}/> :
            <Turn key={rows.length} row={current[rows.length]} step={rows.length} count={current.length}
                speaker={speaker} meeting={meeting} choose={choose}/>}
        <Inbox job={job} rows={rows} meeting={meeting}/>
    </div>;
}
