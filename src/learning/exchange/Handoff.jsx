import { useRef, useState } from 'react';
import { ArrowRight, Check, EyeOff, MessageCircle, Send, UserRound, Users, Volume2 } from 'lucide-react';
import { Line, Listen } from '../Elements';
import { useLearner } from '../useLearner';
import { reveal } from '../world/playroomView';
import { askAgain, hours, places } from './lines';
import { question } from './round';
import { Plan } from './Square';
import { Replay } from './Prompt';

const handovers={
    pass:['Listener','Pass the device to your listener. Alex’s two messages are hidden.','I’m the listener'],
    return:['Speaker','Give the device back to the person who got Alex’s messages.','I’m the speaker'],
    together:['Together','Bring both players back. Compare the first choice with the last one.','See what happened']
};

export function Cover({phase,act}){
    const [who,step,label]=handovers[phase];
    return <div className="bs-cover">
        <EyeOff size={35} aria-hidden="true"/>
        <strong>{who}</strong>
        <p>{step}</p>
        <button type="button" className="ll-btn" onClick={()=>act({type:'next'})}>{label}<ArrowRight size={18}/></button>
    </div>;
}

function Question({plan,pair}){
    const {lang}=useLearner();
    const ask=question(plan);
    if(!ask) return null;
    const [text,meaning]=askAgain(lang,ask);
    return <div className="bs-message">
        <span className="bs-who">{pair?'A question your partner can try':'Noa asks'}</span>
        <div className="bs-row"><MessageCircle size={19}/><p className="bs-line"><Line>{text}</Line></p><Listen compact text={text}/></div>
        <p>{meaning}</p>
    </div>;
}

export function Write({state,act,assist}){
    const {lang,language}=useLearner();
    const [text,type]=useState('');
    const [spoken,choose]=useState(false);
    const [rejected,problem]=useState(false);
    const input=useRef(null);
    const pair=state.mode==='pair';
    const repair=state.phase==='repair';
    const ready=spoken||Boolean(text.trim());
    const label=spoken?'Pass to listener':pair?'Hide and pass':'Send to Noa';
    function submit(e){
        e.preventDefault();
        if(!ready) return;
        const result=act({type:'say',text,lang,spoken});
        if(!result.unread||result.phase!=='repair')return;
        problem(true);
        input.current.focus({preventScroll:true});
        reveal(input.current,input.current,input.current);
    }
    return <>
        {repair&&<Plan plan={state.first} title={pair?'Your partner understood':'Noa understood'}/>}
        <p>{repair?'Say just the detail that needs changing, or try the full message again.':
            `Tell ${pair?'your partner':'Noa'} in ${language.name} where to collect the book and when. ${pair?'Your partner missed both messages.':'Noa missed both messages.'}${pair?'':' A place and a time are enough.'}`}</p>
        {pair&&<div className="bs-row" role="group" aria-label="How to give the message">
            <button type="button" className="ll-btn secondary" aria-pressed={!spoken} onClick={()=>choose(false)}>
                <MessageCircle size={17}/>Write it</button>
            <button type="button" className="ll-btn secondary" aria-pressed={spoken} onClick={()=>choose(true)}>
                <Volume2 size={17}/>Say it aloud</button>
        </div>}
        <form onSubmit={submit} className="bs-stack" autoComplete="off">
            {spoken?<p className="bs-note">Pass the device first. When the listener is ready, say your message to them. No microphone is used.</p>:
                <div>
                    <label htmlFor="bs-text" className="bs-label">{repair?'Your correction':'Your message'} in {language.name}</label>
                    <textarea id="bs-text" className="bs-field" ref={input} value={text}
                        onChange={e=>{type(e.target.value);problem(false);}} maxLength={180} lang={lang} rows={2}
                        autoComplete="off" autoCorrect="off" spellCheck={false} aria-describedby="bs-help"/>
                    <p className="ll-subtle" id="bs-help">Use the story details. {pair?'Your partner reads this on the same screen.':'Noa can follow a limited set of phrases.'}</p>
                </div>}
            {rejected&&<p role="status" className="bs-note">Noa couldn’t work out the new detail. Try a shorter message, or keep the first plan to see an example. Other wordings can work with a person.</p>}
            <div className="bs-row">
                <button type="submit" className="ll-btn" disabled={!ready}>{label} {pair?<Users size={18}/>:<Send size={17}/>}</button>
                {repair&&<button type="button" className="ll-link" onClick={()=>act({type:'keep'})}>Keep first plan</button>}
            </div>
        </form>
        <Replay state={state} assist={assist}/>
    </>;
}

function Options({title,items,pick,change}){
    return <fieldset>
        <legend>{title}</legend>
        <div className="bs-options">
            {[...Object.entries(items),[null,'Not sure']].map(([value,label])=>
                <label key={value??'none'} data-checked={value===pick}>
                    <input type="radio" name={title} checked={value===pick} onChange={()=>change(value)}/>
                    {label}
                </label>)}
        </div>
    </fieldset>;
}

export function Listener({state,act}){
    const [pick,set]=useState(()=>state.first??{});
    const {lang}=useLearner();
    const again=Boolean(state.first);
    const ready=pick.time!==undefined&&pick.place!==undefined;
    return <form className="bs-stack" onSubmit={e=>{e.preventDefault();if(ready) act({type:'mark',pick});}}>
        {state.pending?<div className="bs-message" data-private-reading="">
            <span className="ll-label">Message for you</span>
            <p className="bs-line" lang={lang}><Line>{state.pending}</Line></p>
        </div>:<p>Ask the speaker to give you the message aloud now.</p>}
        <p>{again?'Your first choices are marked. Change only what you understood differently.':
            'Where and when will you meet Alex? Mark what you understood before asking a question.'} Choose <strong>Not sure</strong> for a detail you missed.</p>
        <Options title="Where?" items={places} pick={pick.place} change={place=>set({...pick,place})}/>
        <Options title="When?" items={hours} pick={pick.time} change={time=>set({...pick,time})}/>
        <div className="bs-row">
            <button className="ll-btn" type="submit" disabled={!ready}>{again?'Set final plan':'Set first plan'}<Check size={18}/></button>
        </div>
    </form>;
}

export function ReadBack({state,act}){
    const pair=state.mode==='pair';
    const unclear=question(state.first);
    return <>
        <Plan plan={state.first} title={pair?'Your partner understood':'Noa understood'}/>
        <Question plan={state.first} pair={pair}/>
        <p>{pair?
            'Is this where and when you meant to send your partner? Ask what they heard before deciding.':
            unclear==='both'?'Noa couldn’t follow that message. A real listener might. Try the place and time without extra words.':
                'Is this where and when you want Noa to go?'}</p>
        <div className="bs-row">
            <button className={unclear?'ll-btn':'ll-btn secondary'} type="button" onClick={()=>act({type:'correct'})}>
                <UserRound size={18}/>{unclear?'Help the listener':'Correct a detail'}</button>
            <button className={unclear?'ll-link':'ll-btn'} type="button" onClick={()=>act({type:'keep'})}>
                {unclear?'Compare anyway':'Keep this plan'}<ArrowRight size={17}/></button>
        </div>
    </>;
}
