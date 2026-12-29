import {useId,useLayoutEffect,useRef,useState} from 'react';
import {Link} from 'react-router-dom';
import {ArrowLeft,ArrowRight,Check,MapPinned,RotateCcw} from 'lucide-react';
import {useLearner} from './useLearner';
import {GuestAudio,Heard} from './GuestAudio';
import {stopExample} from './courseAudio';
import {dealTrips,travelDesk} from './data/travel';
import Valley,{TripIcon} from './TravelArt';
import './rehearsal.css';
import './travel.css';

function Request({desk,note,confirm}) {
    const [ready,unlock]=useState(false);
    const [failed,report]=useState(false);
    const [hint,setHint]=useState('');
    function choose(plan) {
        stopExample();
        if(plan.icon===note.icon) confirm();
        else setHint(desk.hint);
    }
    return <>
        <GuestAudio text={note.text} ready={()=>unlock(true)} failed={()=>report(true)}/>
        <p role="status" className="cast-hint">{hint || (ready?desk.task:failed?
            'Audio unavailable. Open Read message to continue.':'Listen or read before choosing.')}</p>
        <div className="cast-amount" role="group" aria-label={desk.task}>
            {desk.plans.map(plan=><button type="button" key={plan.icon} disabled={!ready} onClick={()=>choose(plan)}>
                <TripIcon icon={plan.icon}/>{plan.action}
            </button>)}
        </div>
    </>;
}

function Confirmation({desk,note,last,next}) {
    const [open,show]=useState(false);
    const id=useId();
    return <>
        <div className="cast-confirm"><Check size={18}/><strong>{note.reason}</strong></div>
        <p>Tell {note.guest} what you’ll do. Try it aloud before checking a reply.</p>
        <button type="button" aria-controls={id} aria-expanded={open} className="ll-link"
            onClick={()=>show(!open)}>{open?'Hide reply':'Show a reply'}</button>
        <div hidden={!open} id={id} className="cast-transcript trip-response">{open&&<>
            <Heard text={note.reply}/>
            <p>{note.meaning}</p>
        </>}</div>
        <details className="cast-compare">
            <summary>Compare the sounds</summary>
            <Heard text={note.text}/>
            <div className="cast-words">{desk.words.map(word=><Heard text={word} key={word}/>)}</div>
            <p>{desk.compare}</p>
        </details>
        <button type="button" className="ll-btn" onClick={next}>
            {last?'Check the plans':'Next guest'} <ArrowRight size={17}/>
        </button>
    </>;
}

// The guest can also be the speaker. The model stays folded until the
// learner wants it, and speaking never depends on a microphone.
function HandOver({notes,lang,restart}) {
    const prompt=lang==='fr'?
        'Imagine you already have your bike. Ask Sam to book your train ticket, then tell him what you already have.':
        'Imagine you’re leaving the campsite. Ask Sam to drive you to a marketing meeting, then say where you’re leaving from.';
    const model=notes.find(n=>n.icon===(lang==='fr'?'train':'meeting') && n.text.startsWith(n.ask));
    return <>
        <p>Sam has the plans for all four guests.</p>
        <ul className="trip-list">
            {notes.map(note=><li key={note.guest}>
                <TripIcon icon={note.icon}/><strong>{note.guest}</strong><span>{note.label}</span>
            </li>)}
        </ul>
        <h3>Switch roles</h3>
        <p>{prompt}</p>
        <details className="cast-compare">
            <summary>Show a request</summary>
            <Heard text={model.text}/>
        </details>
        <div className="cast-row">
            <button type="button" className="ll-btn" onClick={restart}><RotateCcw size={18}/>Play again</button>
            <Link className="ll-link" to="/sounds/rehearsal">Backstage passes</Link>
        </div>
    </>;
}

export default function Travel() {
    const {lang,language}=useLearner();
    const desk=travelDesk[lang];
    const [notes,deal]=useState(()=>dealTrips(lang));
    const [index,move]=useState(0);
    const [accepted,confirm]=useState(false);
    const heading=useRef(null);
    const shifted=useRef(false);
    const note=notes[index];
    useLayoutEffect(()=>{
        if (!shifted.current) return;
        heading.current.focus({preventScroll:true});
        heading.current.scrollIntoView({block:'nearest',inline:'nearest'});
    },[index,accepted]);

    function advance() {
        shifted.current=true;
        stopExample();
        if (!note) {
            deal(dealTrips(lang));
            move(0);
        } else if (accepted) move(index+1);
        confirm(Boolean(note && !accepted));
    }
    return <div className="cast-page trip-page">
        <div className="cast-top">
            <Link className="ll-link" to="/sounds"><ArrowLeft size={17}/>Letters &amp; sounds</Link>
            <span><MapPinned size={17}/>{language.name} · {note?'Guest '+(index+1)+' of '+notes.length:'All guests'}</span>
        </div>
        <div className="cast-desk">
            <section className="cast-event">
                <Valley lang={lang}/>
                <div className="cast-event-text">
                    <div className="ll-kicker">Festival weekend</div>
                    <h1>Travel desk</h1>
                    <p>Lina reads four messages from festival guests. {lang==='fr'?
                        'Each guest needs a bike or a train ticket. Book only what’s missing.':
                        'Each guest needs a ride. Find out where to drop them off.'}</p>
                </div>
            </section>
            <section className="ll-panel cast-card">
                <h2 ref={heading} tabIndex={-1}>{!note?'Plans for Sam':accepted?'Reply to '+note.guest:note.guest+'’s message'}</h2>
                {!note?<HandOver notes={notes} lang={lang} restart={advance}/>:
                    accepted?<Confirmation desk={desk} note={note} last={index===notes.length-1} next={advance}/>:
                    <Request desk={desk} note={note} confirm={advance}/>}
            </section>
        </div>
    </div>;
}
