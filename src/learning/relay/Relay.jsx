import { useState, useRef, useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowRight, Check, ChevronLeft, Headphones, MapPin, MessagesSquare, RotateCcw, Users, X } from 'lucide-react';
import { useLearner } from '../useLearner';
import { Line, Listen, LensSwitch } from '../Elements';
import { stopExample } from '../courseAudio';
import { useVoiceRecorder } from '../../hooks/useVoiceRecorder';
import RecordReply from '../components/RecordReply';
import Resident from '../town/Resident';
import { scenesFor } from './content';
import { deal, detailFor, step } from './round';
import { Solo, Pair } from './Conversation';
import SceneArt from './SceneArt';
import './relay.css';

function Title({scene}) {
    return <span className="ll-kicker"><MapPin size={16}/> {scene.level} · {scene.place}</span>;
}

function Menu({scene, scenes, start, heading}) {
    const {language}=useLearner();
    return <>
        <div className="ll-heading">
            <div>
                <div className="ll-kicker"><MessagesSquare size={18}/>{language.name} · Conversation</div>
                <h1 tabIndex={-1} ref={heading}>Festival relay</h1>
            </div>
            <Link to="/practice" className="ll-link"><ChevronLeft size={17}/>All activities</Link>
        </div>
        <div className="relay-cover">
            <div className="relay-ticket">
                <Title scene={scene}/>
                <h2>{scene.title}</h2>
                <p>{scene.setup}</p>
                <div className="relay-start">
                    <button type="button" className="ll-btn" onClick={()=>start('solo')}><Headphones size={20}/>Play solo</button>
                    <button type="button" className="ll-btn secondary" onClick={()=>start('pair')}><Users size={20}/>Play together</button>
                </div>
            </div>
            <div className="relay-postcard" aria-hidden="true">
                <div><SceneArt scene={scene}/></div>
                <span><Resident person={scene.person} portrait/></span>
            </div>
        </div>
        <div className="relay-info">
            <div><Headphones size={21}/><p><strong>On your own</strong> Listen or read. Ask about the missing detail, then choose the action that fits.</p></div>
            <div><Users size={21}/><p><strong>Two players, one screen</strong> Sit together. One person gets a private request. The other asks a question and acts on the reply.</p></div>
        </div>
        <h2>Choose a scene</h2>
        <div className="relay-gallery">
            {scenes.map(stop=><Link className="ll-panel relay-scene" key={stop.id} aria-current={stop.id===scene.id?'page':undefined}
                to={'/relay/'+stop.id}>
                <SceneArt scene={stop}/>
                <div>
                    <span className="ll-label">{stop.level} · {stop.place}</span>
                    <strong>{stop.title}</strong>
                </div>
                {stop.id===scene.id?<Check aria-label="Selected" size={19}/>:<ArrowRight size={19}/>}
            </Link>)}
        </div>
        <div className="ll-row relay-between">
            <p className="ll-subtle">Play any scene in either language. Your choice won’t change your level.</p>
            <Link className="ll-link" to="/evidence">How practice works <ArrowRight size={17}/></Link>
        </div>
    </>;
}

function Board({scene,round,send}) {
    const feedback=useRef(null);
    const error=round.mismatch.length>0;
    useEffect(()=>{
        if (error) feedback.current?.focus();
    },[round.mismatch,error]);
    return <>
        <div className="ll-row relay-between">
            <h2>{scene.action}</h2>
            <LensSwitch/>
        </div>
        {error?<div className="relay-repair" ref={feedback} tabIndex={-1} role="status">
            <strong>Check {round.mismatch.map(i=>scene.details[i].name.toLowerCase()).join(' and ')}.</strong>
            <p>{round.mode==='solo'?'Listen again or ask a follow-up question.':'Ask your partner to confirm the details.'} Then try another option.</p>
            <button type="button" className="ll-link" onClick={()=>send('check')}><RotateCcw size={17}/>Check a detail</button>
        </div>:<p className="ll-subtle">Choose the option that fits both details. Use Word sounds to inspect a label first.</p>}
        <div className="relay-grid">
            {round.actions.map((pair,index)=>{
                const labels=pair.map((v,i)=>scene.details[i].options[v].label);
                return <button className="ll-panel relay-action" type="button" key={pair.join('')} onClick={()=>send('choose',index)}>
                    <SceneArt scene={scene} pair={pair}/>
                    <span>
                        <strong><Line interactive={false}>{labels[0]}</Line></strong>
                        <Line interactive={false}>{labels[1]}</Line>
                    </span>
                    <ArrowRight size={18}/>
                </button>;
            })}
        </div>
        {!error&&<button type="button" className="ll-link" onClick={()=>send('check')}><RotateCcw size={17}/>Check a detail</button>}
    </>;
}

function Outcome({scene, round, next, start}) {
    const voice=useVoiceRecorder();
    const busy=['saving','requesting','recording'].includes(voice.status);
    return <>
        <div className="relay-success">
            <SceneArt scene={scene} pair={round.target}/>
            <div>
                <div className="ll-kicker"><Check size={18}/>Both details match</div>
                <h2>Request delivered</h2>
                <p>{scene.outcome}</p>
            </div>
        </div>
        <section className="ll-panel relay-stack">
            <h2>Pass it on</h2>
            <p>{scene.reflect}</p>
            <RecordReply voice={voice} busy={busy}/>
            <details>
                <summary>Compare with the original request</summary>
                {[round.first,1-round.first].map(i=>{
                    const option=detailFor(scene,round,i);
                    return <div key={i} className="relay-line relay-between">
                        <div>
                            <div className="ll-label">{scene.details[i].name}</div>
                            <p><Line>{option.line}</Line></p>
                            <p className="ll-subtle">{option.goal}</p>
                        </div>
                        <Listen compact text={option.line} disabled={busy}/>
                    </div>;
                })}
            </details>
        </section>
        <p className="ll-subtle">This checks the action you chose. Your speech is ungraded and the round doesn’t affect progress.</p>
        <div className="ll-row relay-between">
            <button className="ll-btn secondary" type="button" disabled={busy} onClick={()=>start(round.mode)}>
                <RotateCcw size={17}/>{round.mode==='pair'?'Swap roles':'New request'}
            </button>
            {busy?null:next?<Link className="ll-btn" to={'/relay/'+next.id}>Next scene <ArrowRight size={17}/></Link>:
                <Link className="ll-btn" to="/story">Explore the story <ArrowRight size={17}/></Link>}
        </div>
        <Link className="ll-link" to={'/messages/'+scene.mission}>Write a festival message <ArrowRight size={17}/></Link>
    </>;
}

export default function Relay() {
    const {lang,profile}=useLearner();
    const {id}=useParams();
    const scenes=scenesFor(lang);
    const scene=scenes.find(item=>id?item.id===id:item.level===profile.level);
    const [round,setRound]=useState(null);
    const title=useRef(null);
    const screen=round?.screen;
    useEffect(()=>{
        if(title.current && (screen || document.activeElement===document.body)) {
            title.current.focus({preventScroll:true});
            window.scrollTo(0,0);
        }
        return ()=>stopExample();
    },[screen]);
    if(!scene) return <Navigate to="/relay/picnic" replace/>;

    function start(mode) {
        setRound(deal(mode,round));
    }
    function send(type,index) {
        setRound(current=>current?step(current,{type,index}):current);
    }
    if(!round) return <div className="relay relay-menu">
        <Menu scene={scene} scenes={scenes} start={start} heading={title}/>
    </div>;
    return <div className="relay relay-game">
        <div className="relay-between ll-row">
            <div><Title scene={scene}/><h1 ref={title} tabIndex={-1}>{scene.title}</h1></div>
            <button className="ll-link" type="button" onClick={()=>setRound(null)}><X size={17}/>Exit round</button>
        </div>
        {screen==='choices'?<Board scene={scene} round={round} send={send}/>:
            screen==='finish'?<Outcome scene={scene} round={round} next={scenes[scenes.indexOf(scene)+1]} start={start}/>:
            round.mode==='solo'?<Solo scene={scene} round={round} send={send}/>:
            <Pair scene={scene} round={round} send={send}/>}
    </div>;
}
