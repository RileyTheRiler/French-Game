import { useRef, useState } from 'react';
import { ArrowRight, ChevronDown, MessageCircle, Send } from 'lucide-react';
import { Line, Listen } from '../Elements';
import { useLearner } from '../useLearner';
import Resident from '../town/Resident';
import { reveal } from '../world/playroomView';
import { sites, times } from './meeting';
import { dialogue, planLine } from './lines';

export function Note({who,entry,audioFirst=false}) {
    const {lang}=useLearner();
    const [open,read]=useState(!audioFirst);
    const [text,meaning]=typeof entry==='string'?dialogue(lang)[entry]:entry;
    return <div className="kt-note" role="group" aria-label={who+'’s message'}>
        <div className="kt-speaker">
            <strong>{who!=='You'&&<Resident portrait person={{index:who==='Sam'?6:5}}/>}{who}</strong>
            <Listen compact text={text}/><Listen compact slow text={text}/>
            {audioFirst && <button type="button" className="ll-link" aria-expanded={open}
                onClick={()=>read(!open)}>{open?'Hide text':'Read message'}</button>}
        </div>
        {open&&<>
            <p className="kt-text"><Line>{text}</Line></p>
            <details><summary>Meaning <ChevronDown size={16}/></summary><p>{meaning}</p></details>
        </>}
    </div>;
}

function Example({entry,label,send}) {
    const [text]=entry;
    return <div className="kt-example">
        <div><Line>{text}</Line> <Listen compact text={text}/></div>
        <button type="button" className="ll-btn secondary" onClick={()=>send(text)}>
            {label} <ArrowRight size={15}/>
        </button>
    </div>;
}

export function Questions() {
    const {lang}=useLearner();
    const [last,ask]=useState(null);
    const words=dialogue(lang);
    const box=useRef(null);
    function show(id) {
        ask(id);
        requestAnimationFrame(()=>reveal(box.current));
    }
    return <details className="kt-questions">
        <summary>Ask Sam about the trip <ChevronDown size={18}/></summary>
        <div className="kt-ask">
            <Example entry={words.where} label="Ask where" send={()=>show('stops')}/>
            <Example entry={words.time} label="Ask when" send={()=>show('hours')}/>
        </div>
        <div ref={box} role="status">{last && <Note key={last} who="Sam" entry={last}/>}</div>
    </details>;
}

function Models({send}) {
    const {lang}=useLearner();
    return <details className="kt-models">
        <summary><MessageCircle size={18}/> Use a short message <ChevronDown size={18}/></summary>
        <p>Choose a place or a time. Say the phrase before sending it.</p>
        <div className="kt-ask">
            {[...sites,...times].map((key,i)=>
                <Example key={key} label={['Send bakery','Send market','Send 16:00','Send 17:00'][i]}
                    entry={planLine(lang,i<2?{place:key}:{time:key})} send={send}/>)}
        </div>
    </details>;
}

export function Compose({state,act}) {
    const {lang,language}=useLearner();
    const [draft,type]=useState('');
    const input=useRef(null);
    const first=state.phase==='invite';
    const who=first?'Sam':'Lina';
    const heard=first?state.plan:state.answer;
    const partial=heard.place||heard.time;
    function send(text) {
        const after=act({type:'write',lang,draft:text});
        if(after.reply!=='clarify') type('');
        else requestAnimationFrame(()=>{
            if(!input.current) return;
            input.current.focus({preventScroll:true});
            reveal(input.current,input.current.closest('form'),input.current);
        });
    }
    return <div className="kt-compose">
        {partial && <p className="kt-kept" tabIndex={-1}>
            {who} heard <strong><Line>{planLine(lang,heard)[0]}</Line></strong>
        </p>}
        {state.reply && <div role="status">
            <Note key={state.reply} who={who} entry={state.reply}/>
        </div>}
        <form onSubmit={e=>{e.preventDefault(); if(draft.trim()) send(draft)}}>
            {state.reply==='clarify' && <p className="kt-unclear" id="kt-unclear">
                I couldn’t follow that message. Try a single place or time. Other wording may be fine.
            </p>}
            <label htmlFor="kt-letter">Message to {who} in {language.name}</label>
            <p id="kt-tip">{partial?'Add or correct one detail, or say both again.':
                'Try both details together or send one at a time.'}</p>
            <input type="text" lang={lang} id="kt-letter" autoComplete="off" maxLength={180}
                ref={input} aria-describedby={state.reply==='clarify'?'kt-tip kt-unclear':'kt-tip'}
                value={draft} onChange={e=>type(e.target.value)}/>
            <button className="ll-btn" type="submit" disabled={!draft.trim()}>
                <Send size={18} aria-hidden="true"/> Send to {who}
            </button>
        </form>
        <Models send={send}/>
    </div>;
}
