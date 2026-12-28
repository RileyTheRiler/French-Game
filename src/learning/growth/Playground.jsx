import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Check, ChevronLeft, Ear, Footprints, Play, RotateCcw } from 'lucide-react';
import { useLearner } from '../useLearner';
import { Line, Listen } from '../Elements';
import { playExample, stopExample } from '../courseAudio';
import { shuffle } from '../model';
import { characterAt } from './steps';
import { accessibleMoves, lineFor, moves } from './moves';
import { NextStop } from './Journal';
import Movement from './Movement';
import './moves.css';

function Model({text,meaning,move,onStart}) {
    return <div className="mp-line">
        <p className="ll-label">{move.stage===0?'Your family says':'Your character says'}</p>
        <p className="mp-utterance"><Line>{text}</Line></p>
        <p>{meaning}</p>
        <div className="ll-row"><Listen text={text} compact onPlay={onStart}/><Listen compact slow text={text} onPlay={onStart}/></div>
    </div>;
}

function makeRound(available,previous) {
    const target=shuffle(available.filter(m=>m.id!==previous))[0];
    const other=shuffle(available.filter(m=>m.id!==target.id)).slice(0,2);
    return {target,choices:shuffle([target,...other])};
}

function ListenGame({lang,available,leave}) {
    const [{target,choices},setRound]=useState(()=>makeRound(available));
    const [text,meaning]=lineFor(target.id,lang);
    const [heard,setHeard]=useState(false);
    const [read,setRead]=useState(false);
    const [guess,setGuess]=useState('');
    const [run,setRun]=useState(0);
    const correct=guess===target.id;
    function next() {
        stopExample();
        setRound(makeRound(available,target.id));
        setRun(0);
        setGuess('');
        setRead(false);
        setHeard(false);
    }
    function answer(id) {
        setGuess(id);
        if(id===target.id) setRun(1);
    }
    return <div className="ll-panel mp-game">
        <div className="ll-row ll-spread">
            <h2>{correct?'That’s it!':'What did you hear?'}</h2>
            <button type="button" className="ll-link" onClick={leave}>Back to moves</button>
        </div>
        {correct?<div className="mp-layout">
            <div className="mp-foreground">
                <Movement move={target} run={run} lang={lang}/>
                <div className="mp-caption"><Check size={18}/>{target.age} · {target.action}</div>
            </div>
            <div className="mp-response">
                <Model text={text} meaning={meaning} move={target} onStart={()=>setRun(r=>r+1)}/>
                <button type="button" className="ll-btn" onClick={next}>Another line <ArrowRight size={17}/></button>
            </div>
        </div>:<>
            <p>Pick the meaning that fits the line. The action will follow.</p>
            <div className="ll-row">
                <Listen key={target.id} text={text} onPlay={()=>setHeard(true)} unavailable={()=>setRead(true)}/>
                <Listen compact slow text={text} onPlay={()=>setHeard(true)} unavailable={()=>setRead(true)}/>
                {!read && <button type="button" className="ll-link" onClick={()=>setRead(true)}>
                    <BookOpen size={16}/> Read instead
                </button>}
            </div>
            {read && <p className="mp-utterance"><Line>{text}</Line></p>}
            {(read || heard) && <div className="ll-options" role="group" aria-label="Possible meanings">
                {choices.map((move,i)=><button type="button" className="ll-choice" key={move.id} data-retry={guess===move.id}
                    onClick={()=>answer(move.id)}><b aria-hidden="true">{'ABC'[i]}</b><span>{lineFor(move.id,lang)[1]}</span>
                </button>)}
            </div>}
            {guess && <p className="kite-retry" key={guess} role="alert">That line means something else. Listen again or read along.</p>}
        </>}
    </div>;
}

function Demonstration({move,lang}) {
    const [text,meaning]=lineFor(move.id,lang);
    const [run,setRun]=useState(0);
    const [silent,setSilent]=useState(false);
    const start=()=>setRun(r=>r+1);
    function tryMove(){
        start();
        setSilent(false);
        playExample(text,lang,{onError:e=>{
            if(!['canceled','interrupted'].includes(e?.error)) setSilent(true);
        }});
    }
    return <div className="mp-layout">
        <div className="mp-foreground">
            <Movement lang={lang} move={move} run={run}/>
            <div className="mp-caption">
                <span className="ll-label">{move.age}</span>
                <button type="button" className="ll-btn" onClick={tryMove}>
                    {run?<RotateCcw size={17}/>:<Play size={17}/>}{move.action}
                </button>
            </div>
        </div>
        <div className="mp-response">
            <Model text={text} meaning={meaning} move={move} onStart={start}/>
            {silent && <p role="status" className="ll-subtle">Audio is unavailable. Follow the line above.</p>}
            <p className="ll-subtle">{move.stage===0?'A baby can act on what they hear. A grown-up models these first lines.':
                'Try the action again. Can you say the line along with your character?'}</p>
        </div>
    </div>;
}

export default function Playground() {
    const {profile,lang}=useLearner();
    const [chosen,setChosen]=useState('');
    const [game,setGame]=useState(false);
    const available=accessibleMoves(profile);
    const latest=available.at(-1);
    const move=available.find(m=>m.id===chosen) ?? latest;
    const replay=move.id!==latest.id;
    const next=moves[available.length];
    const moment=replay ? move : {...move,fraction:characterAt(profile).fraction};
    return <>
        <div className="ll-heading">
            <div>
                <div className="ll-kicker"><Footprints size={17}/> {available.length} of {moves.length} moves open</div>
                <h1>Play in the park</h1>
            </div>
            {!game && available.length>=3 && <button type="button" className="ll-btn secondary" onClick={()=>{stopExample();setGame(true);}}>
                <Ear size={18}/> Listen and choose
            </button>}
        </div>
        {game && available.length>=3 ? <ListenGame lang={lang} available={available}
            leave={()=>{stopExample();setGame(false);}}/>:
            <div className="mp-panel ll-panel">
                <div className="mp-select">
                    <label htmlFor="move">{replay?'Earlier move':'Current move'}</label>
                    <select id="move" value={move.id} onChange={e=>{stopExample();setChosen(e.target.value);}}>
                        {available.map(m=><option key={m.id} value={m.id}>{m.action} · {m.age}</option>)}
                    </select>
                    {replay && <button type="button" className="ll-link" onClick={()=>{stopExample();setChosen('');}}>Back to now</button>}
                </div>
                <Demonstration key={moment.id} move={moment} lang={lang}/>
            </div>}
        <div className="mp-next">
            <div>
                {next && <h2>Next move · {next.action}</h2>}
                <p className="ll-subtle">{available.length<3?'Find objects in the playroom to open more moves. Listen and choose opens after the third move.':
                    'Moves replay moments in the story. You can try as often as you like without changing your character or practice level.'}</p>
            </div>
            <NextStop/>
        </div>
        <Link className="ll-link" to="/"><ChevronLeft size={17}/> My world</Link>
    </>;
}
