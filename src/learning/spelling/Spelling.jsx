import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, Lightbulb, PenLine, RotateCcw } from 'lucide-react';
import { useLearner } from '../useLearner';
import { useVoiceRecorder } from '../../hooks/useVoiceRecorder';
import { stopExample } from '../courseAudio';
import { LensSwitch, Line, Listen } from '../Elements';
import { ResponseField } from '../components/Input';
import RecordReply from '../components/RecordReply';
import SpellingNote from '../components/SpellingNote';
import { notes } from './notes';
import { names, spellingPatterns } from './patterns';
import { checkAnswer, normalize } from './forms';
import Stamp from './Stamp';
import '../session.css';
import './spelling.css';

function Index({ book }) {
    const { course, profile, lang, language }=useLearner();
    const patterns=spellingPatterns(course,profile);
    const order=entry=>patterns.find(row=>row.key===entry.focus)?.cards??0;
    return <div className="sp-index">
        <Link to="/practice" className="ll-link"><ChevronLeft size={17}/> Practice</Link>
        <div className="ll-heading">
            <div>
                <span className="ll-kicker"><PenLine size={18}/>{language.name} · Festival notes</span>
                <h1>Spelling in context</h1>
                <p>Four short messages, one scene. Fill in the missing words and pass the news on in your own words.</p>
            </div>
        </div>
        {patterns.length>0&&<div className="sp-guidance">
            <Lightbulb size={22}/>
            <p>Try the suggested scenes first. <Link to="/progress">Your progress</Link> shows which words brought them up.</p>
        </div>}
        <div className="sp-menu">
            {[...book].sort((a,b)=>order(b)-order(a)).map(note=>
                <Link to={'/spelling/'+note.id} className="ll-panel" key={note.id}>
                    <Stamp scene={note.scene}/>
                    <div>
                        <span className="ll-kicker">{order(note)>0?'Suggested · ':''}{names[lang][note.focus]}</span>
                        <h2>{note.title}</h2>
                        <p>{note.goal}</p>
                    </div>
                    <ChevronRight className="sp-chevron"/>
                </Link>)}
        </div>
        <p className="ll-subtle">Use a clue, compare spellings or try a spoken reply. These scenes leave your progress and review dates unchanged.</p>
    </div>;
}

function Blank({turn}) {
    return <p className="sp-line">
        <Line>{turn.before}</Line><span className="sp-blank"><span>missing word</span></span><Line>{turn.after}</Line>
    </p>;
}

function Turn({turn,advance,last,index}) {
    const [clue,showClue]=useState(false);
    const [retry,setRetry]=useState(false);
    const [result,setResult]=useState(null);
    const prompt=useRef(null);
    const feedback=useRef(null);
    useEffect(()=>{
        if(index) prompt.current?.focus();
        return ()=>stopExample();
    },[index]);
    useEffect(()=>{
        if(result) feedback.current?.focus();
    },[result]);

    function submit(input) {
        const match=input?checkAnswer(turn,input):null;
        if(match&&match!=='correct'&&!retry) {
            setRetry(true);
            showClue(true);
            prompt.current?.focus();
            return;
        }
        const kind=match!=='correct'?'model':retry?'revised':clue?'clue':'first';
        setResult({item:turn,input,match,kind});
    }
    const label=result?.kind==='model'?'Compare with the model':
        result?.kind==='revised'?'That revision fits':'That spelling fits';
    return <div className="sp-task">
        {result?<h2 className="sp-prompt" ref={feedback} tabIndex={-1}>{label}</h2>:
            <h2 className="sp-prompt" ref={prompt} tabIndex={-1}>{retry?'Try the word again':'Fill in one word'}</h2>}
        <div className="sp-paper">
            {result?<p className="sp-line"><Line>{turn.text}</Line></p>:<Blank turn={turn}/>}
            <p className="sp-meaning">{turn.meaning}</p>
        </div>
        {result?<div className="sp-answer">
            <div className="ll-row"><Listen text={turn.text}/><Listen text={turn.text} slow/></div>
            <SpellingNote response={result}/>
            <div className="sp-detail">
                <div className="ll-row">
                    <Line>{turn.answer}</Line>
                    {turn.other&&<><span>{' and '}</span><Line>{turn.other}</Line></>}
                </div>
                <p>{turn.why}</p>
                {result.input&&result.match==='different'&&<p>Another word may also fit. This scene practises the model spelling.</p>}
            </div>
            <button type="button" className="ll-btn" onClick={()=>advance(result.kind)}>
                {last?'Pass it on':'Next message'} <ArrowRight size={18}/>
            </button>
        </div>:<>
            {clue&&<div className="sp-clue" role="status">
                <p>Use these letters in order. Add any marks the word needs.</p>
                <span>{normalize(turn.answer).normalize('NFD').replace(/\p{M}/gu,'').toUpperCase()}</span>
                {retry&&<p>{turn.why}</p>}
            </div>}
            <ResponseField item={turn} submit={submit}/>
            <div className="ll-row">
                {!clue&&<button type="button" className="ll-link" onClick={()=>showClue(true)}><Lightbulb size={17}/> Show letters</button>}
                <button type="button" className="ll-link" onClick={()=>submit(null)}>Show model</button>
            </div>
        </>}
    </div>;
}

function Transcript({messages,busy=false}) {
    return <details className="sp-history">
        <summary>{messages.length===4?'Read the four messages':'Read earlier messages'}</summary>
        {messages.map(turn=><div key={turn.text} className="sp-message">
            <Line>{turn.text}</Line><Listen compact disabled={busy} text={turn.text}/>
        </div>)}
    </details>;
}

function Ending({note,results,restart}) {
    const voice=useVoiceRecorder();
    const busy=['saving','requesting','recording'].includes(voice.status);
    const title=useRef(null);
    useEffect(()=>{title.current?.focus();},[]);
    return <div className="sp-ending">
        <h2 tabIndex={-1} ref={title}>Pass it on</h2>
        <p>{note.reply}</p>
        <RecordReply voice={voice} busy={busy} playback="Listen back. Could a friend act on your message? Check the details below."/>
        <Transcript messages={note.turns} busy={busy}/>
        <dl>{[['first','Matched on the first try'],['clue','Matched with letters'],['revised','Matched after a revision'],['model','Compared with the model']].map(([key,text])=>
            <div key={key}><dt>{text}</dt><dd>{results.filter(result=>result===key).length}</dd></div>)}</dl>
        <p className="ll-subtle">These counts describe this scene only. Your spoken reply is for you to review.</p>
        <div className="ll-row">
            <Link to="/spelling" className="ll-btn">Choose a scene <ArrowRight size={17}/></Link>
            <button type="button" className="ll-btn secondary" onClick={restart}><RotateCcw size={17}/> Try again</button>
        </div>
    </div>;
}

export default function Spelling() {
    const {lang,language}=useLearner();
    const {id}=useParams();
    const [results,setResults]=useState([]);
    const book=notes[lang];
    const note=book.find(entry=>entry.id===id);
    if(!note) return <Index book={book}/>;
    const index=results.length;
    return <div className="sp-page">
        <div className="ll-row ll-spread">
            <Link to="/spelling" className="ll-link"><ChevronLeft size={17}/> All scenes</Link><LensSwitch/>
        </div>
        <div className="sp-header">
            <div>
                <span className="ll-kicker">{language.name} · Spelling</span>
                <h1>{note.title}</h1>
                <p>{note.goal}</p>
            </div>
            <Stamp scene={note.scene}/>
        </div>
        <section className="ll-panel sp-scene">
            {index===note.turns.length?<Ending note={note} results={results} restart={()=>setResults([])}/>:<>
                <div className="sp-steps">
                    <span className="ll-kicker">Message {index+1} of {note.turns.length}</span>
                    <progress aria-label="Messages completed" value={index} max={note.turns.length}/>
                </div>
                <Turn key={index} turn={note.turns[index]} index={index} last={index===note.turns.length-1}
                    advance={kind=>setResults([...results,kind])}/>
                {index>0&&<Transcript messages={note.turns.slice(0,index)}/>}
            </>}
        </section>
    </div>;
}
