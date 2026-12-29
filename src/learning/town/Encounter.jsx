import { useEffect, useRef, useState } from 'react';
import { Check, ChevronRight, CircleHelp, Keyboard, Languages, MessageCircleMore, Mic,
    RotateCcw, Send, Square, Turtle, Volume2 } from 'lucide-react';
import Explanation from '../../pronunciation/Explanation';
import Words from '../../pronunciation/Words';
import { useTranscript } from '../../hooks/useTranscript';
import { playExample, stopExample } from '../courseAudio';
import { applyReply, beginDialogue, matchReply } from '../dialogue';
import { languages } from '../model';
import Resident from './Resident';
import './town.css';

function Reply({ scene, node, lang, choose, play, listening, dictate, compose, setCompose, draft, setDraft, problem }) {
    const [unmatched, setUnmatched] = useState(false);
    const [hints, setHints] = useState(false);
    const input = useRef(null);
    const showReplies = !compose || hints || unmatched;
    const edit = text => {
        setDraft(text);
        setUnmatched(false);
    };
    function send(event) {
        event.preventDefault();
        if (listening || !draft.trim()) return;
        const match = matchReply(lang, scene.id, node, draft);
        if (match) choose(match);
        else {
            setUnmatched(true);
            input.current?.focus();
        }
    }
    return <div className="town-replies">
        <div className="ll-row ll-spread town-turn">
            <h2>Your turn</h2>
            <button type="button" className="ll-link" disabled={listening} data-lens-control
                onClick={() => { setCompose(!compose); setHints(false); setUnmatched(false); }}>
                {compose ? <><MessageCircleMore size={18}/> Choose a reply</> : <><Keyboard size={19}/> Try your own words</>}
            </button>
        </div>
        {compose && <form onSubmit={send} className="town-compose">
            <label className="town-draft">
                <span>Reply in {languages[lang].name}</span>
                <textarea ref={input} lang={lang} name="reply" rows={2} maxLength={320} value={draft} spellCheck="false"
                    autoComplete="off" autoCapitalize="sentences" disabled={listening} onChange={e=>edit(e.target.value)}
                    onKeyDown={event=>{
                        if(event.key==='Enter' && !event.shiftKey && !event.nativeEvent.isComposing) send(event);
                    }}/>
            </label>
            {dictate && <p className="ll-subtle">Optional dictation may send audio to your browser’s speech service. Check the words before sending.</p>}
            {problem && <p role="status" className="town-note">{problem} You can still type or choose a reply.</p>}
            <div className="ll-row town-tools">
                {!unmatched && <button type="button" data-lens-control className="ll-link"
                    aria-expanded={hints} onClick={()=>setHints(!hints)}><CircleHelp size={17}/>{hints?'Hide replies':'Show replies'}</button>}
                {dictate && <button type="button" data-lens-control className="ll-btn secondary" onClick={()=>{
                    setUnmatched(false);
                    dictate();
                }}>{listening ? <><Square size={16}/> Stop</> : <><Mic size={17}/> Dictate</>}</button>}
                <button type="submit" data-lens-control className="ll-btn" disabled={!draft.trim()||listening}><Send size={16}/> Send</button>
            </div>
            {listening && <p role="status">Listening…</p>}
            {unmatched && <p role="status" className="town-note">I couldn’t match that wording to this scene. Edit it or choose the closest reply below.</p>}
        </form>}
        {showReplies && <div className="town-choices" role="group" aria-label="Possible replies">
            {node.choices.map((choice,i)=><div className="town-option" key={choice.text}>
                <button type="button" className="town-choice" disabled={listening} onClick={()=>choose(choice)}>
                    <Words interactive={false} lang={lang}>{choice.text}</Words>
                    <ChevronRight size={18}/>
                </button>
                <button type="button" data-lens-control className="ll-icon" aria-label={'Listen to reply '+(i+1)}
                    disabled={listening} onClick={()=>play(choice.text)}>
                    <Volume2 size={19}/><span className="town-play-label">Listen</span>
                </button>
            </div>)}
        </div>}
    </div>;
}

function Recap({ scene, lang, state, play }) {
    const lines = state.history.flatMap(({node,choice})=>[node.line,choice.text]);
    lines.push(scene.nodes[state.key].line);
    return <details className="town-recap">
        <summary>Review the conversation</summary>
        <ol>{lines.map((line,i)=><li key={i}>
            <div>
                <strong>{i%2 ? 'You · model reply' : scene.name}</strong>
                <p><Words lang={lang}>{line}</Words></p>
            </div>
            <button type="button" className="ll-icon" data-lens-control aria-label={'Listen to line '+(i+1)}
                onClick={()=>play(line)}><Volume2 size={19}/></button>
        </li>)}</ol>
    </details>;
}

function Turn({ scene, state, lang, choose, restart, auto, toggleAuto, classic, exit, compose, setCompose }) {
    const node = scene.nodes[state.key];
    const previous = state.history.at(-1);
    const [translated, setTranslated] = useState(false);
    const autoAtStart = useRef(auto);
    const [draft, setDraft] = useState('');
    const [failed, setFailed] = useState(false);
    const [speaking, setSpeaking] = useState(false);
    const line = useRef(null);
    const { supported, listening, start, cancel, problem } = useTranscript(lang, setDraft);

    function play(text, rate=.92) {
        setFailed(false);
        playExample(text, lang, {
            rate, onStart:()=>setSpeaking(text===node.line), onStop:()=>setSpeaking(false),
            onError:()=>setFailed(true)
        });
    }

    useEffect(()=>{
        const target = line.current;
        if(previous) {
            target.focus({preventScroll:true});
            const bounds = target.getBoundingClientRect();
            if(bounds.top<50 || bounds.bottom>window.innerHeight) target.scrollIntoView({block:'center'});
        }
        return () => stopExample();
    },[previous]);

    // Only play a new line automatically after the learner opted in.
    useEffect(()=>{
        if(!autoAtStart.current || !previous) return;
        playExample(node.line,lang,{
            onStart:()=>setSpeaking(true), onStop:()=>setSpeaking(false), onError:()=>setFailed(true)
        });
    },[node.line,lang,previous]);

    return <>
        <div className="town-scene">
            <div className="town-figure"><Resident person={scene} talking={speaking} wave={!previous}/></div>
            <div className="town-bubble" tabIndex={-1} ref={line} role="group" aria-label={scene.name+' says'}>
                <div className="town-byline">
                    <div className="town-portrait"><Resident person={scene} portrait talking={speaking}/></div>
                    <div><strong><Words lang={lang}>{scene.name}</Words></strong><span> · {scene.role}</span></div>
                </div>
                <p className="town-line"><Words lang={lang}>{node.line}</Words></p>
                {translated && <p className="town-gloss">{node.meaning}</p>}
                <div className="ll-row town-tools">
                    <button type="button" className="ll-btn" data-lens-control disabled={listening}
                        onClick={()=>play(node.line)}><Volume2 size={17}/> Listen</button>
                    <button type="button" className="ll-btn secondary" data-lens-control disabled={listening}
                        aria-label="Listen slowly" onClick={()=>play(node.line,.62)}><Turtle size={18}/> Slowly</button>
                    <button type="button" className="ll-link" data-lens-control aria-expanded={translated}
                        onClick={()=>setTranslated(!translated)}><Languages size={17}/>{translated?'Hide meaning':'Meaning'}</button>
                </div>
            </div>
        </div>
        <div className="town-body">
            {failed && <p className="town-note" role="status">Audio unavailable. You can keep playing with the text.</p>}
            {previous && <div className="town-previous">
                <span>Your reply · model</span> <Words lang={lang}>{previous.choice.text}</Words>
            </div>}
            {previous?.choice.note && <p className="town-note"><Explanation item={previous.choice} lang={lang} field="note"/></p>}
            {node.done ? <div className="town-ending">
                <h2>{node.success ? <><Check size={25}/>{classic?'Call complete':'Conversation complete'}</> : 'You left before ordering'}</h2>
                <Recap scene={scene} state={state} lang={lang} play={play}/>
                <div className="ll-row">
                    <button type="button" className="ll-btn" data-lens-control onClick={restart}><RotateCcw size={18}/> Try again</button>
                    {exit}
                </div>
            </div> : <>
                <Reply scene={scene} node={node} lang={lang} choose={choose} play={play} listening={listening}
                    dictate={supported ? listening ? cancel : start : null} problem={problem}
                    compose={compose} setCompose={setCompose} draft={draft} setDraft={setDraft}/>
                <label className="town-auto" data-lens-control>
                    <input type="checkbox" checked={auto} onChange={toggleAuto} disabled={listening}/>
                    Play new lines automatically
                </label>
            </>}
        </div>
    </>;
}

export default function Encounter({ scene, lang, onComplete, classic=false, exit }) {
    const [state,setState] = useState(beginDialogue);
    const [auto,setAuto] = useState(false);
    const [compose, setCompose] = useState(scene.place>=3 || classic);
    const awarded = useRef(false);
    const top = useRef(null);
    function choose(choice) {
        const next = applyReply(scene,state,choice);
        const node = scene.nodes[next.key];
        if(node.done && node.success && !awarded.current) {
            awarded.current=true;
            onComplete?.();
        }
        setState(next);
    }
    function restart() {
        setAuto(false);
        setState(beginDialogue());
        top.current?.focus();
    }
    return <article className="town-game">
        <header className="town-title" ref={top} tabIndex={-1}>
            <div className="ll-kicker"><MessageCircleMore size={17}/>{scene.level} · {classic?'Practice call':'Town conversation'}</div>
            <h1>{scene.title}</h1>
            <p>{scene.goal}</p>
        </header>
        <div className="town-card ll-panel">
            <Turn key={state.key} scene={scene} state={state} lang={lang} choose={choose} restart={restart}
                compose={compose} setCompose={setCompose} classic={classic} exit={exit} auto={auto}
                toggleAuto={()=>{ if(auto) stopExample(); setAuto(!auto); }}/>
        </div>
    </article>;
}
