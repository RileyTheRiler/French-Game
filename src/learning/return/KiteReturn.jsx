import { useLayoutEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Check, ChevronDown, RefreshCcw, Trees } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLearner } from '../useLearner';
import { LensSwitch } from '../Elements';
import { stopExample } from '../courseAudio';
import { reveal } from '../world/playroomView';
import { begin, next } from './meeting';
import { planLine, changeKey } from './lines';
import CorrectionPractice from '../picnic/CorrectionPractice';
import TownTrip from './TownTrip';
import { Compose, Note, Questions } from './Messages';
import './kite.css';

const prompts={
    invite:'Choose a meeting',
    confirm:'Check Sam’s plan',
    news:'Sam changes one detail',
    relay:'Tell Lina where and when',
    check:'Check Lina’s plan',
    done:'The kite is back!'
};

function Finish({state,again}) {
    const {lang}=useLearner();
    const garden=state.answer.place==='bakery';
    return <>
        <Note who="Lina" entry={garden?'garden':'display'}/>
        <div className="kt-recall">
            <p>Tell a friend the first plan and what changed. Can they say where and when Lina got the kite?</p>
            <details>
                <summary>Compare the plans <ChevronDown size={18}/></summary>
                <Note who="Sam" entry={planLine(lang,state.plan)}/>
                <Note who="Lina" entry={planLine(lang,state.answer)}/>
                <p>{state.change==='place'?'The place changed. The time stayed the same.':
                    'The time changed. They kept the same place.'}</p>
            </details>
        </div>
        <CorrectionPractice target={state.answer} change={state.change} old={state.plan[state.change]}/>
        <div className="kt-actions">
            <button type="button" className="ll-btn" onClick={again}><RefreshCcw size={18}/>Try another change</button>
            <Link to="/book-exchange" className="ll-link"><BookOpen size={18}/> Try the book exchange</Link>
            <Link to="/garden" className="ll-link"><Trees size={18}/> Visit the garden</Link>
        </div>
    </>;
}

function Exchange({state,act,again}) {
    const {lang}=useLearner();
    const {phase,reply,conflict}=state;
    switch(phase) {
    case 'invite':
        return <>
            {!reply && !state.plan.place && <>
                <Note who="Sam" entry={state.origin}/>
                <Note who="Sam" entry="offer"/>
                <p>Pick the bakery garden or the market, at four or five this afternoon. Either place works at either time.</p>
            </>}
            <Questions/>
            <Compose state={state} act={act}/>
        </>;
    case 'confirm':
    case 'check': {
        const sam=phase==='confirm';
        const person=sam?'Sam':'Lina';
        return <>
            <p>{person} put this in the calendar. Is this what you meant?</p>
            <Note who={person} entry={planLine(lang,sam?state.plan:state.answer)}/>
            <div className="kt-actions">
                <button type="button" className="ll-btn" onClick={()=>act({type:'send'})}>
                    <Check size={20}/>{sam?'Make this plan':'Compare with Sam'}
                </button>
                <button type="button" className="ll-btn secondary"
                    onClick={()=>act({type:'change'})}>Change a detail</button>
            </div>
        </>;
    }
    case 'news':
        return <>
            <p>Listen or read. What changed? Remember the other detail from your first message.</p>
            <Note who="Sam" entry={changeKey(state)} audioFirst/>
            <details>
                <summary>Revisit your first message <ChevronDown size={16}/></summary>
                <Note who="You" entry={planLine(lang,state.plan)}/>
            </details>
            <p>Lina can collect the kite for you. She hasn’t seen either message.</p>
            <button type="button" className="ll-btn" onClick={()=>act({type:'relay'})}>
                Message Lina <ArrowRight size={18}/>
            </button>
        </>;
    case 'relay':
        return <>
            {!reply && <Note who="Lina" entry={conflict?conflict==='place'?'checkPlace':'checkTime':'collect'}/>}
            <details>
                <summary>Reopen Sam’s messages <ChevronDown size={16}/></summary>
                <Note who="Sam" entry={planLine(lang,state.plan)}/>
                <Note who="Sam" entry={changeKey(state)}/>
            </details>
            <Compose state={state} act={act}/>
        </>;
    case 'done':
        return <Finish state={state} again={again}/>;
    }
}

function Visit() {
    const {profile,language}=useLearner();
    const [state,set]=useState(()=>begin(profile.picnic));
    const before=useRef(state);
    const title=useRef(null);
    const panel=useRef(null);
    useLayoutEffect(()=>{
        if(state===before.current) return;
        const moved=state.phase!==before.current.phase;
        before.current=state;
        if(!moved && state.reply==='clarify') return;
        // Keep focus and the visible response together, including when
        // the virtual keyboard and large text leave a small reading area.
        const kept=!moved && state.reply && panel.current.querySelector('.kt-kept');
        const focus=kept || title.current;
        focus.focus({preventScroll:true});
        reveal(focus,kept || panel.current,kept?panel.current.querySelector('.kt-compose .kt-note'):focus);
    },[state]);

    function act(event) {
        stopExample();
        const after=next(state,event);
        set(after);
        return after;
    }
    function again() {
        stopExample();
        set(begin(profile.picnic,state.change==='place'?'time':'place'));
    }

    const step=['invite','confirm'].includes(state.phase)?1:state.phase==='news'?2:3;
    const titleText=state.phase==='relay' && state.conflict?
        state.conflict==='place'?'Two different places':'Two different times':prompts[state.phase];
    return <div className="kt-page">
        <div className="ll-heading kt-heading">
            <div>
                <Link className="ll-link" to="/picnic"><ArrowLeft size={16}/> Lina’s picnic</Link>
                <h1>The missing kite</h1>
            </div>
            <LensSwitch/>
        </div>
        <div className="kt-layout" ref={panel} data-phase={state.phase}>
            <TownTrip state={state}/>
            <section className="ll-panel kt-card" aria-labelledby="kt-title">
                <span className="ll-label">{language.city} · {step} of 3</span>
                <h2 id="kt-title" tabIndex={-1} ref={title}>{titleText}</h2>
                <Exchange key={state.phase} state={state} act={act} again={again}/>
            </section>
        </div>
        <div className="kt-footer">
            <Link className="ll-link" to="/"><ArrowLeft size={16}/> My world</Link>
            <p>Play for the family at any story age. Your messages stay in this scene.</p>
        </div>
    </div>;
}

export default function KiteReturn() {
    const {lang}=useLearner();
    return <Visit key={lang}/>;
}
