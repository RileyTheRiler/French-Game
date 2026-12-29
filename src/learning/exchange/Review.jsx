import { ArrowRight, BookOpen, Check, HelpCircle, MapPin, RefreshCcw } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLearner } from '../useLearner';
import { Line, Listen } from '../Elements';
import { appointment, details, hours, places } from './lines';
import { matches, outcome } from './round';
import CorrectionPractice from '../picnic/CorrectionPractice';
import { Message } from './Prompt';

function Route({title,plan,goal}) {
    const result=outcome(plan,goal);
    const icons={same:Check,unclear:HelpCircle,different:MapPin};
    const labels={same:'Matches',unclear:'Unclear',different:'Different'};
    return <div className="bs-result">
        <h3>{title}</h3>
        {details.map(key=>{
            const kind=result[key];
            const Icon=icons[kind];
            const answer=key==='place'?places[plan.place]:hours[plan.time];
            return <div key={key} data-outcome={kind}>
                <Icon size={17} aria-hidden="true"/>
                <strong>{answer||(key==='place'?'Place':'Time')}</strong>
                <span>{labels[kind]}</span>
            </div>;
        })}
    </div>;
}

function HelpLine({title,record}) {
    const {plays,text,slow,meaning}=record;
    return <p><strong>{title}</strong> · {[plays===1?'1 play':plays+' plays',
        slow&&'slow audio',text&&'text opened',meaning&&'meaning opened'].filter(Boolean).join(' · ')}</p>;
}

export default function Review({state,again}){
    const {lang}=useLearner();
    const {first,final,card,help,methods,mode}=state;
    const {target}=card;
    const corrected=methods.length>1;
    const [text,meaning]=appointment(lang,target);
    const both=matches(final,target);
    const firstClear=matches(first,target);
    const who=mode==='pair'?'your partner':'Noa';
    const place=final.place===target.place;
    const time=final.time===target.time;
    const missing=place?'the time':time?'the place':'the place and time';
    const action=both?
        (firstClear?'The place and time came through on the first try.':'After the second message, both details came through.'):
        `Check ${missing} with ${who}. What would you say next?`;
    return <>
        <p>{action}</p>
        <div className="bs-message">
            <h3>Alex’s final plan · {places[target.place]} · {hours[target.time]}</h3>
            <div className="bs-row">
                <p className="bs-line"><Line>{text}</Line></p>
                <Listen compact text={text}/>
            </div>
            <p>{meaning}</p>
        </div>
        <Route title={corrected?'First try':'First and final choice'} plan={first} goal={target}/>
        {corrected&&<Route title="After clarification" plan={final} goal={target}/>}
        <details className="bs-replay">
            <summary>What changed?</summary>
            <Message part="first" card={card} review/>
            <Message part="update" card={card} review/>
            <p>{card.change==='place'?'Keep the original time. Only the place changed.':
                'Keep the original place. Only the time changed.'}</p>
        </details>
        <CorrectionPractice target={target} change={card.change} old={card.original[card.change]}/>
        <details className="bs-replay">
            <summary>How we played</summary>
            <p>{mode==='pair'?'One screen, two people':'Local character'} · {methods.map(m=>m==='aloud'?'spoken':'written').join(' then ')}</p>
            <HelpLine title="Original" record={help.first}/>
            <HelpLine title="Update" record={help.update}/>
            <p>{mode==='pair'?'The choices came from your listener. Ask what helped them understand.':
                'Noa recognises a small set of phrases and can miss a good message. Try the same exchange with a person.'}</p>
            <p>The result describes this collection. It leaves both practice levels and the story unchanged.</p>
        </details>
        <div className="bs-row">
            <button type="button" className="ll-btn" onClick={again}><RefreshCcw size={17}/>Another collection</button>
            <Link className="ll-link" to="/picnic/kite">The missing kite<ArrowRight size={16}/></Link>
        </div>
        <p>Ready to try without answer choices? Play <Link className="ll-link" to="/lantern-night">Lantern Night</Link> with a partner.</p>
        <p className="ll-subtle"><BookOpen size={16} aria-hidden="true"/> Next time, swap roles. Try a different place in your town.</p>
    </>;
}
