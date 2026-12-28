import { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Check, ChevronLeft, MapPin, RotateCcw, Store } from 'lucide-react';
import { useLearner } from '../useLearner';
import { LensSwitch } from '../Elements';
import { stopExample } from '../courseAudio';
import { Confirm, Debrief, Questions, Speech, WriteMessage } from './Conversation';
import Illustration from './Illustration';
import { rememberPlan, slots } from './plans';
import { begin, nextRound } from './round';
import './picnic.css';

function Options({round,english}) {
    const {plan,phase,asked}=round;
    const visited=['meet','repair','done'].includes(phase);
    const place=visited && plan.place;
    const info=place?slots[place]:null;
    return <aside className="pc-info" aria-label="Picnic details">
        <Illustration place={place}/>
        <div className="pc-description">
            <h2>{place?info.label+' · '+info.clock:'The park is rained out'}</h2>
            <p>{!place?'Lina has the food. Find a new place and time to meet.':
                phase==='done'?place==='market'?'Everyone made it home after the picnic.':'The food reached all six friends.':
                    place==='market'?'All six friends made it. One needs a lift home.':'Four friends are here. Two more are waiting for food.'}</p>
            {!place && <div className="pc-slots">
                {Object.entries(slots).map(([id,row])=>{
                    const Icon=id==='library'?BookOpen:Store;
                    return <div key={id}><Icon size={20} aria-hidden="true"/><div>
                        <strong>{row.label}</strong><span>{row.clock} · {row.seats} seats</span>
                    </div></div>;
                })}
            </div>}
            {asked.length>0 && ['write','confirm'].includes(phase) && <details className="pc-memory">
                <summary>What Lina said</summary>
                {asked.map(k=><Speech key={k} id={k+'Reply'} english={english}/>)}
            </details>}
        </div>
    </aside>;
}

function turnHeading({phase,asked,plan,reply}) {
    if(reply==='mismatch') return 'That slot is taken';
    if(reply==='clarify') return 'Try another wording';
    if(reply==='askTime' || reply==='askPlace') {
        return (phase==='repair'?'Sam':'Lina')+' needs the '+(reply==='askTime'?'time':'place');
    }
    switch(phase) {
    case 'ask': return asked.length?'Lina replied':'Ask Lina a question';
    case 'write': return 'Make a plan';
    case 'confirm': return 'Check what Lina heard';
    case 'meet': return plan.place==='library'?'Two extra portions':'A lift for a friend';
    case 'repair': return 'Help Sam find you';
    case 'done': return 'One last message';
    }
}

export default function Picnic() {
    const {profile,update,language}=useLearner();
    const [round,setRound]=useState(()=>begin(profile.picnic));
    const [english,setEnglish]=useState(false);
    const turn=useRef(null);
    const previous=useRef(round);
    const {phase,plan}=round;

    useLayoutEffect(()=>{
        if(previous.current===round) return;
        const old=previous.current.phase;
        previous.current=round;
        const el=turn.current;
        el.focus({preventScroll:true});
        // Keep the new setting or the two booking times in view on a phone.
        const panel=old!==round.phase && ['write','repair','meet','done','ask'].includes(round.phase);
        const focus=panel?el.closest('.pc-grid'):el;
        const bounds=focus.getBoundingClientRect();
        if(bounds.top<0 || bounds.top>window.innerHeight*.55) focus.scrollIntoView({block:'start'});
    },[round]);

    function act(event) {
        stopExample();
        const next=nextRound(round,event);
        if(next.phase==='meet' && phase==='confirm') {
            update(p=>rememberPlan(p,plan.place));
        } else if(next.phase==='done' && phase==='repair') {
            update(p=>rememberPlan(p,plan.place,true));
        }
        setRound(next);
        return next;
    }

    const step=phase==='ask'?1:['write','confirm'].includes(phase)?2:3;
    return <div className="pc-page">
        <div className="pc-head">
            <div className="pc-title">
                <Link to="/" aria-label="Back to my world" className="ll-link"><ChevronLeft size={18}/><span>My world</span></Link>
                <h1>Lina’s picnic</h1>
            </div>
            <div className="pc-tools">
                <button type="button" className="ll-btn secondary" aria-pressed={english} onClick={()=>setEnglish(v=>!v)}>
                    {english && <Check size={16}/>} English help</button>
                <LensSwitch/>
            </div>
        </div>
        <div className="pc-grid" data-phase={phase}>
            <Options round={round} english={english}/>
            <section className="pc-chat ll-panel" aria-label="Conversation">
                <div className="pc-status">
                    <span className="ll-label"><MapPin size={16}/>{language.city} · {step} of 3</span>
                    <div aria-hidden="true">{[1,2,3].map(i=><i key={i} className={i<=step?'active':''}/>)}</div>
                </div>
                <h2 tabIndex={-1} ref={turn}>{turnHeading(round)}</h2>
                {phase==='ask' && <Questions {...{round,english,act}}/>}
                {phase==='confirm' && <Confirm place={plan.place} {...{act,english}}/>}
                {(phase==='write' || phase==='repair') && <WriteMessage {...{round,english,act}}/>}
                {phase==='meet' && <>
                    <Speech id={plan.place+'Outcome'} who="Lina" english={english}/>
                    <button className="ll-btn" type="button" onClick={()=>act({type:'open'})}>
                        Read Sam’s message <ArrowRight size={17}/></button>
                </>}
                {phase==='done' && <Debrief {...{plan,english,act}}/>}
                <p className="ll-subtle pc-privacy">Local role-play. Only the confirmed plan and outcome are saved.</p>
            </section>
        </div>
        <div className="pc-foot">
            <Link to="/" className="ll-link"><ChevronLeft size={17}/> My world</Link>
            {phase!=='ask' && phase!=='done' && <button className="ll-link" type="button" onClick={()=>act({type:'again'})}>
                <RotateCcw size={16}/> Start over</button>}
            <Link to="/relay/picnic" className="ll-link">Play the café relay <ArrowRight size={16}/></Link>
        </div>
    </div>;
}
