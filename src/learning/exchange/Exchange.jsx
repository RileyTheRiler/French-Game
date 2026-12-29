import { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, BookOpen } from 'lucide-react';
import { LensSwitch } from '../Elements';
import { useLearner } from '../useLearner';
import { stopExample } from '../courseAudio';
import { reveal } from '../world/playroomView';
import { begin, deal, matches, step } from './round';
import Square from './Square';
import { Introduction, Prompt } from './Prompt';
import { Cover, Listener, ReadBack, Write } from './Handoff';
import Review from './Review';
import './exchange.css';

const titles={
    start:'Can a friend collect it?',
    first:'A message from Alex',
    update:'A change of plan',
    write:'Tell a friend',
    pass:'Time to switch',
    listen:'Your turn to listen',
    return:'Back to the speaker',
    check:'Check the plan',
    repair:'Clarify the message',
    together:'Compare the plans'
};
const cover=['pass','return','together'];

function Page({state,act,assist,again}){
    const {phase}=state;
    if(phase==='start') return <Introduction act={act}/>;
    if(cover.includes(phase)) return <Cover phase={phase} act={act}/>;
    if(phase==='first'||phase==='update') return <Prompt state={state} act={act} assist={assist}/>;
    if(phase==='write'||phase==='repair') return <Write state={state} act={act} assist={assist}/>;
    if(phase==='listen') return <Listener state={state} act={act}/>;
    if(phase==='check') return <ReadBack state={state} act={act}/>;
    return <Review state={state} again={again}/>;
}

function Round(){
    const {language}=useLearner();
    const [state,set]=useState(()=>begin());
    const {phase,first,final,card}=state;
    const title=useRef(null);
    const page=useRef(null);
    const previous=useRef(phase);
    useLayoutEffect(()=>{
        if(previous.current===phase) return;
        previous.current=phase;
        const focus=title.current;
        focus.focus({preventScroll:true});
        reveal(focus,page.current,focus);
    },[phase]);
    useLayoutEffect(()=>()=>stopExample(),[]);
    function assist(event){
        // A playback may begin after its screen was closed. Do not credit
        // it to the next message or interrupt the sound that just started.
        set(current=>current.phase===phase&&current.card===card?step(current,event):current);
    }
    function act(event){
        stopExample();
        const updated=step(state,event);
        set(updated);
        return updated;
    }
    function again(){
        stopExample();
        set(begin(deal(card)));
    }
    const hide=cover.includes(phase);
    const name=phase==='done'?
        matches(final,card.target)?'The book made it!':'A missed collection':titles[phase];
    const plan=phase==='done'?final:['check','repair'].includes(phase)?first:null;
    return <div className="bs-page">
        <div className="ll-heading bs-heading">
            <div>
                <Link className="ll-link" to="/practice"><ArrowLeft size={16}/>Practice</Link>
                <h1>The book exchange</h1>
            </div>
            <LensSwitch/>
        </div>
        <div className="bs-layout" data-phase={phase} ref={page}>
            {!hide&&<Square plan={plan}/>}
            <section className="bs-card ll-panel" aria-labelledby="bs-title">
                <span className="ll-label"><BookOpen size={17}/>{language.city} · {state.mode==='pair'?'Two players':state.mode==='solo'?'Solo':'Book club'}</span>
                <h2 id="bs-title" ref={title} tabIndex={-1}>{name}</h2>
                <Page state={state} act={act} assist={assist} again={again} key={phase}/>
            </section>
        </div>
        <p className="ll-subtle bs-footer">Messages stay in this round. Leaving or changing language starts a new one.</p>
    </div>;
}

export default function Exchange(){
    const {lang}=useLearner();
    return <Round key={lang}/>;
}
