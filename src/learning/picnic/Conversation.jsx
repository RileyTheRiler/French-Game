import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, ChevronDown, PencilLine, RotateCcw, Send } from 'lucide-react';
import { useLearner } from '../useLearner';
import { Line, Listen } from '../Elements';
import Resident from '../town/Resident';
import { lines } from './lines';
import CorrectionPractice from './CorrectionPractice';
import { slots } from './plans';

export function Speech({id,english,who}) {
    const {lang}=useLearner();
    const [text,meaning]=lines[lang][id];
    return <div className="pc-speech" key={id} role="group" aria-label={who||'Example'}>
        {who && <div className="pc-byline"><Resident portrait person={{index:who==='Lina'?5:6}}/>{who}</div>}
        <p><Line>{text}</Line></p>
        {english && <p className="pc-gloss">{meaning}</p>}
        <div className="pc-controls">
            <Listen compact text={text}/><Listen compact slow text={text}/>
        </div>
    </div>;
}

function Response({id,english,choose}) {
    const {lang}=useLearner();
    const [text,meaning]=lines[lang][id];
    return <div className="pc-choice">
        <button type="button" className="ll-btn secondary" onClick={()=>choose(id)}>
            <span><Line interactive={false}>{text}</Line>
                {english && <small>{meaning}</small>}</span>
            <ArrowRight size={17} aria-hidden="true"/>
        </button>
        <Listen compact text={text}/>
    </div>;
}

export function Questions({round,english,act}) {
    const {asked}=round;
    const more=['guests','bus'].filter(k=>!asked.includes(k));
    return <>
        {!asked.length && <Speech id="opening" who="Lina" english={english}/>}
        {asked.map(k=><Speech key={k} id={k+'Reply'} who="Lina" english={english}/>)}
        {more.length>0 && <div className="pc-responses">
            <p className="ll-subtle">{asked.length?'You can ask one more question.':'Ask Lina about the group or the last bus.'}</p>
            {more.map(id=><Response key={id} id={id} english={english} choose={key=>act({type:'ask',key})}/>)}
        </div>}
        {asked.length>0 && <button className="ll-btn" type="button" onClick={()=>act({type:'write'})}>
            Write to Lina <ArrowRight size={18}/></button>}
    </>;
}

export function Confirm({place,act,english}) {
    return <>
        <Speech id={place+'Confirm'} english={english} who="Lina"/>
        <div className="pc-responses">
            <p className="ll-subtle">Is this the plan you meant? You can change it before anyone travels.</p>
            {['yes','change'].map(id=><Response key={id} id={id} english={english}
                choose={type=>act({type})}/>)}
        </div>
    </>;
}

function Details({plan}) {
    return <div className="pc-heard">
        <strong>Lina understood</strong>
        <span>{slots[plan.place]?.label || 'Place?'}</span>
        <span>{plan.time ? plan.time==='four'?'16:00':'17:00' : 'Time?'}</span>
    </div>;
}

function ReplyBank({add,space,replace}) {
    const {lang}=useLearner();
    return <details className="pc-bank">
        <summary><PencilLine size={17}/> Build with phrases <ChevronDown size={16}/></summary>
        <p className="ll-subtle">{replace?
            'Choose a phrase to replace your last try, or edit the message above.':
            'Add a phrase, edit it if you like, then send. Either order works.'}</p>
        {['library','market','four','five'].map(id=>{
            const [text,meaning]=lines[lang][id];
            return <div className="pc-piece" key={id}>
                <button type="button" className="ll-btn secondary" disabled={text.length>space} onClick={()=>add(text)}>
                    <span><Line interactive={false}>{text}</Line><small>{meaning}</small></span>
                </button>
                <Listen compact text={text}/>
            </div>;
        })}
    </details>;
}

export function WriteMessage({round,act,english}) {
    const {lang,language}=useLearner();
    const [draft,setDraft]=useState('');
    const [replace,setReplace]=useState(false);
    function edit(value) {
        setReplace(false);
        setDraft(value);
    }
    const {phase,reply,plan}=round;
    const repair=phase==='repair';
    const name=repair?'Sam':'Lina';
    const time=repair && slots[plan.place].needed==='time';
    const known=!repair && Boolean(plan.time || plan.place);
    function add(text) {
        const part=text.replace(/\.$/u,'');
        const current=replace?'':draft.trim();
        edit(current?current+' '+part.charAt(0).toLowerCase()+part.slice(1):part);
    }
    function send(event) {
        event.preventDefault();
        if(!draft.trim()) return;
        const result=act({type:'send',draft,lang});
        if(['clarify','check'].includes(result.reply)) setReplace(true);
        else edit('');
    }
    const prompt=repair?time?'Correct the time for Sam.':'Correct the place for Sam.':
        reply==='mismatch'?'Check the two available slots. Change one detail or send a new plan.':
            known?'Send the missing detail or change the plan.':'Tell Lina where and when to meet. You can send one detail at a time.';
    return <>
        {repair && <Speech id={plan.place+'Problem'} english={english} who="Sam"/>}
        {known && <Details plan={plan}/>}
        {reply && <Speech id={reply} english={english} who={name}/>}
        {reply==='clarify' && <p className="pc-clarify">
            I couldn’t match that wording. {repair?(time?'Try just the correct time.':'Try just the correct place.'):
                'Try a place or a time on its own.'} You can also build a reply below.
        </p>}
        {reply==='check' && <p className="pc-clarify">Check the confirmed plan, then try that detail again.</p>}
        <form className="pc-compose" onSubmit={send} autoComplete="off">
            <p id="pc-prompt">{prompt}</p>
            <label htmlFor="pc-message">Your message in {language.name}</label>
            <input id="pc-message" type="text" lang={lang} value={draft} maxLength={180} spellCheck={false}
                aria-describedby="pc-prompt" onChange={event=>edit(event.target.value)}/>
            <div className="pc-send">
                <button type="submit" className="ll-btn" disabled={!draft.trim() || draft.length>180}>
                    <Send size={16}/> Send to {name}
                </button>
                {known && <button type="button" className="ll-link" onClick={()=>{edit('');act({type:'reset'});}}>
                    <RotateCcw size={15}/> Clear plan</button>}
            </div>
        </form>
        <ReplyBank add={add} replace={replace} space={replace ? 180 : 180-draft.trim().length}/>
    </>;
}

export function Debrief({plan,english,act}) {
    const {lang}=useLearner();
    const cue=lang==='fr'?'Listen for how the first word changes. Compare ':'Which part changes with the place? Compare ';
    return <>
        <Speech id={plan.place+'End'} english={english} who="Sam"/>
        <div className="pc-recall">
            <span className="ll-label"><Check size={17}/> Your plan worked</span>
            <p>Say the place and time together. Then check the model.</p>
            <details>
                <summary>Hear the full plan <ChevronDown size={16}/></summary>
                <Speech id={plan.place+'Plan'} english/>
                <p className="ll-subtle">{cue}<Line>{lines[lang].library[0].slice(0,-1)}</Line> and{' '}
                    <Line>{lines[lang].market[0]}</Line></p>
            </details>
        </div>
        <CorrectionPractice target={plan} change={slots[plan.place].needed} old={plan.place==='library'?'five':'library'}/>
        <Link className="ll-btn" to="/picnic/kite">Sam found your kite <ArrowRight size={17}/></Link>
        <button type="button" className="ll-btn secondary" onClick={()=>act({type:'again'})}>
            <RotateCcw size={17}/> Try the other plan</button>
    </>;
}
