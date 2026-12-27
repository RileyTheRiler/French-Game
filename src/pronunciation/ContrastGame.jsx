import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Ear, Headphones, Mic, RotateCcw, Turtle, Volume2 } from 'lucide-react';
import { contrasts, contrastPrompt } from '../learning/data/contrasts';
import { normalize, shuffle } from '../learning/model';
import { playExample, stopExample } from '../learning/courseAudio';
import { useTranscript } from '../hooks/useTranscript';
import { useVoiceRecorder } from '../hooks/useVoiceRecorder';
import { contrastReading, makePairs } from './pairs';
import Words from './Words';
import './pairs.css';

function OralCheck({ target, lang }) {
    const { recording, clip, status, start, stop, reset, error } = useVoiceRecorder();
    const [heard,setHeard] = useState('');
    const { listening, supported, start:dictate, cancel, problem } = useTranscript(lang,setHeard);
    const pending = status==='requesting'||status==='saving';
    const success = heard && normalize(heard)===normalize(target);
    return <div className="contrast-oral">
        <h3>Say <Words lang={lang}>{target}</Words> aloud</h3>
        <p>Record a short take on this device and compare it with the word above. Leaving the pair deletes your recording.</p>
        <div className="ll-row">
            <button type="button" disabled={listening} className="ll-btn secondary"
                onClick={pending ? reset : recording ? stop : start}>
                <Mic size={18}/>{pending ? 'Cancel recording' : recording ? 'Stop recording' : clip ? 'Record again' : 'Record myself'}
            </button>
            {clip && <audio aria-label="Your pronunciation" controls src={clip}/>}
        </div>
        <span role="status">{error || (recording ? 'Recording for up to 30 seconds…' : '')}</span>
        {supported && <details>
            <summary>Optional browser dictation</summary>
            <p>The browser may send speech to its recognition service. The transcript is only a word check.</p>
            <button type="button" disabled={recording||pending} className="ll-link" onClick={listening?cancel:()=>{
                setHeard('');
                dictate();
            }}>{listening ? 'Cancel dictation' : 'Check what the browser hears'}</button>
            <p role="status">{problem || (listening ? 'Listening…' : heard && <>
                {success?'The words match.':'Try listening again.'} The browser heard “<Words lang={lang}>{heard}</Words>”.
            </>)}</p>
        </details>}
    </div>;
}

function ComparedWord({ item, target, group, lang, play }) {
    const {word,meaning}=item;
    const {ipa,before,focus,after}=contrastReading(word,group,lang);
    return <div className="contrast-example" data-target={target}>
        <div className="ll-row ll-spread">
            <button type="button" aria-haspopup="dialog" className="sound-word" lang={lang} data-pronounce={word}>
                {before}<mark>{focus}</mark>{after}
            </button>
            <button type="button" className="ll-icon" aria-label={'Play '+word} onClick={()=>play(word)}><Volume2 size={18}/></button>
        </div>
        <span className="ipa">/{ipa}/</span>
        <span>{meaning}</span>
        {target && <small><Check size={15}/> Model</small>}
    </div>;
}

function Pair({ lang, group, question, advance, last, index }) {
    const { target, choices } = question;
    const [picked,setPicked] = useState(null);
    const [played,setPlayed] = useState(false);
    const [error,setError] = useState(false);
    const [speak,setSpeak] = useState(false);
    const heading = useRef(null);
    const answer = useRef(null);
    const chosen = picked !== null;

    useEffect(()=>{
        if(index) heading.current?.focus();
        return () => stopExample();
    },[index]);

    useEffect(()=>{
        if (chosen) answer.current?.focus();
    },[chosen]);

    function play(word,slow=false) {
        setError(false);
        playExample(contrastPrompt(group,word),lang,{
            rate:slow ? .62 : .92, onStart:()=>setPlayed(true), onError:()=>setError(true)
        });
    }

    return <>
        <h2 ref={heading} tabIndex={-1}>Which word do you hear?</h2>
        {group.cue && <p className="ll-subtle">Listen for the word after <Words lang={lang}>{group.cue}</Words> (“{group.cueMeaning}”).</p>}
        <div className="contrast-players ll-row">
            <button type="button" className="ll-btn" onClick={()=>play(target.word)}>
                <Headphones size={20}/>{played?'Hear again':'Hear the word'}
            </button>
            <button type="button" className="ll-btn secondary" onClick={()=>play(target.word,true)}>
                <Turtle size={20}/> Slowly
            </button>
        </div>
        {error && <p className="ll-warning" role="status">Audio is unavailable. Check your sound settings, or compare the spellings below.</p>}
        {!chosen ? <>
            <div className="contrast-choices">
                {choices.map(item=><button key={item.word} type="button" disabled={!played} className="contrast-option"
                    onClick={()=>{stopExample();setPicked(item);}}>
                    <strong><Words lang={lang} interactive={false}>{item.word}</Words></strong>
                    <span>{item.meaning}</span>
                </button>)}
            </div>
            <button type="button" className="ll-link" onClick={()=>setPicked(false)}>Compare without answering</button>
        </> : <>
            <p className="contrast-answer" role="status" tabIndex={-1} ref={answer}>
                {picked===false?'Listen to both words.':picked===target?'You got it!':'Listen for the difference.'}
                {' '}The model was <Words lang={lang}>{target.word}</Words>.
            </p>
            <div className="contrast-choices">
                {choices.map(item=><ComparedWord key={item.word} item={item} target={item===target} lang={lang}
                    play={play} group={group}/>)}
            </div>
            <p className="contrast-tip">{group.description}</p>
            {speak ? <OralCheck lang={lang} target={target.word}/> :
                <button type="button" className="ll-link" onClick={()=>setSpeak(true)}><Mic size={17}/> Practise saying it</button>}
            <button type="button" className="ll-btn" onClick={()=>advance(picked===target)}>
                {last?'Finish round':'Next pair'} <ArrowRight size={18}/>
            </button>
        </>}
    </>;
}

function Round({ lang, group, restart, onComplete }) {
    const [items] = useState(()=>group?makePairs(group).map(question=>({group,question})):
        shuffle(contrasts[lang]).slice(0,5).map(g=>({group:g,question:makePairs(g)[0]})));
    const [results,setResults] = useState([]);
    const i=results.length;
    const finished=i===items.length;
    const locked = useRef(false);
    const summary = useRef(null);
    useEffect(()=>{if(finished) summary.current?.focus();},[finished]);

    function advance(correct) {
        if(locked.current) return;
        const updated=[...results,correct];
        if(updated.length===items.length) {
            locked.current=true;
            onComplete?.(updated.filter(Boolean).length);
        }
        setResults(updated);
    }
    return <div className="contrast-round">
        {finished ? <>
            <h2 ref={summary} tabIndex={-1}>Round complete</h2>
            <p>You identified {results.filter(Boolean).length} of {items.length} model words. Try the sounds in a new order.</p>
            <button type="button" className="ll-btn" onClick={restart}><RotateCcw size={18}/> Play again</button>
        </> : <>
            <div className="ll-row ll-spread">
                <span className="ll-kicker"><Ear size={18}/>{items[i].group.title}</span>
                <strong>{i+1} / {items.length}</strong>
            </div>
            <progress aria-label="Pairs explored" max={items.length} value={i}/>
            <Pair key={i} lang={lang} group={items[i].group} index={i} question={items[i].question} advance={advance} last={i===items.length-1}/>
        </>}
    </div>;
}

export default function ContrastGame({ lang, initial='', onComplete }) {
    const [selection,select] = useState(initial);
    const [version,restart] = useState(0);
    const group=contrasts[lang].find(item=>item.id===selection);
    return <section className="contrast-game ll-panel" aria-label="Sound contrasts">
        <label>Sound pattern
            <select value={group?.id??''} onChange={e=>select(e.target.value)}>
                <option value="">Mixed pairs</option>
                {contrasts[lang].map(option=><option key={option.id} value={option.id}>
                    {option.title}{option.sounds.length?' · /'+option.sounds.join('/ and /')+'/':''}
                </option>)}
            </select>
        </label>
        <Round key={lang+selection+version} group={group} lang={lang} onComplete={onComplete}
            restart={()=>restart(v=>v+1)}/>
    </section>;
}
