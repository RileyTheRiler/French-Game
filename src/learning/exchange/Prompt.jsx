import { useState } from 'react';
import { ArrowRight, Eye, EyeOff, Headphones, UserRound, Users } from 'lucide-react';
import { Line, Listen } from '../Elements';
import { useLearner } from '../useLearner';
import { appointment, updateLine } from './lines';

export function Introduction({act}) {
    return <>
        <p>Alex has a book for you. Two messages arrive, and the plan changes. Can a friend collect the book on your behalf?</p>
        <div className="bs-choice">
            <button type="button" onClick={()=>act({type:'start',mode:'solo'})}>
                <UserRound/><span><strong>Play solo</strong>Write to Noa, a character who can follow short messages.</span><ArrowRight/>
            </button>
            <button type="button" onClick={()=>act({type:'start',mode:'pair'})}>
                <Users/><span><strong>Play together</strong>Share this screen. Write a message or speak directly to your partner.</span><ArrowRight/>
            </button>
        </div>
        <p className="ll-subtle">Your listener should miss both messages from Alex. If you play together, use headphones or read quietly while your partner looks away.</p>
    </>;
}

export function Message({part,card,assist,review=false}) {
    const {lang}=useLearner();
    const [open,show]=useState(false);
    const [meaning,translate]=useState(false);
    const first=part==='first';
    const [line,gloss]=first?appointment(lang,card.original):updateLine(lang,card);
    function record(kind){assist?.({type:'help',part,kind});}
    function read(){
        if(!open) record('text');
        show(!open);
    }
    function explain(){
        if(!meaning) record('meaning');
        translate(!meaning);
    }
    const Icon=open?EyeOff:Eye;
    return <div className="bs-message" role="group" aria-label={first?'Original message':'Updated message'}>
        <div className="bs-who"><Headphones size={18}/>Alex · {first?'First message':'Change of plan'}</div>
        <div className="bs-row">
            <Listen text={line} onPlay={()=>record('play')}/>
            <Listen text={line} slow compact onPlay={()=>record('slow')}/>
            {!review&&<button type="button" className="ll-link" aria-expanded={open} onClick={read}>
                <Icon size={18}/>{open?'Hide message':'Read message'}
            </button>}
        </div>
        {(review||open)&&<div>
            <p className="bs-line"><Line>{line}</Line></p>
            {review?<p>{gloss}</p>:<>
                <button type="button" className="ll-link" aria-expanded={meaning} onClick={explain}>{meaning?'Hide meaning':'Meaning'}</button>
                {meaning&&<p>{gloss}</p>}
            </>}
        </div>}
    </div>;
}

export function Replay({state,assist}) {
    return <details className="bs-replay">
        <summary>Check Alex’s messages</summary>
        <Message card={state.card} part="first" assist={assist}/>
        <Message card={state.card} part="update" assist={assist}/>
    </details>;
}

export function Prompt({state,act,assist}) {
    const {phase,card,help}=state;
    const first=phase==='first';
    const ready=help[phase].plays>0||help[phase].text;
    return <>
        {first&&state.mode==='pair'&&<strong>Speaker only · Keep both messages private.</strong>}
        <p>{first?'Listen or read. Where will you meet Alex this afternoon, and at what time?':
            'Alex changes one detail. Listen for what changed and remember the other detail.'}</p>
        <Message card={card} part={phase} assist={assist}/>
        {!first&&<details className="bs-replay">
            <summary>Check the first message</summary>
            <Message card={card} part="first" assist={assist}/>
        </details>}
        <div className="bs-row">
            <button className="ll-btn" type="button" disabled={!ready} onClick={()=>act({type:'next'})}>
                {first?'Next message':'Pass on the plan'} <ArrowRight size={18}/>
            </button>
        </div>
        {!ready&&<p className="ll-subtle">Choose Listen or Read message to continue.</p>}
    </>;
}
