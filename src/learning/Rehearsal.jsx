import {useId,useLayoutEffect,useRef,useState} from 'react';
import {Link} from 'react-router-dom';
import {ArrowLeft,ArrowRight,Check,MessageCircle,PencilLine,RotateCcw,Send,Ticket} from 'lucide-react';
import {useLearner} from './useLearner';
import {Line,Listen} from './Elements';
import {stopExample} from './courseAudio';
import {callAt,rehearsal,reserve} from './data/rehearsal';
import Stage,{Passes} from './Stage';
import './rehearsal.css';

const quantity=n=>n===1?'One pass':'Two passes';
const headings={message:'A voice note from Lina',question:'Check with Lina',reply:'Lina replies',
    note:'Leave a note for Sam',done:'On the rehearsal list'};

function Heard({text}) {
    return <div className="cast-phrase"><strong><Line>{text}</Line></strong>
        <Listen compact text={text}/></div>;
}

function Incoming({call,lang,reply,advance}) {
    const id=useId();
    const [heard,setHeard]=useState(false);
    const [open,show]=useState(false);
    const [tried,setTried]=useState(false);
    const [failed,report]=useState(false);
    const [hint,setHint]=useState('');
    const message=reply?call.reply:call.message;
    const canPick=heard || tried;
    const ambiguous=!reply && lang==='fr' && call.shared;
    function choose(n) {
        stopExample();
        const result=reserve(call,reply,n);
        if (result==='ready') return advance('note');
        if (result==='clarify') {
            setHint(lang==='fr'?
                'Both spellings sound the same. Ask Lina before setting aside any passes.':
                'You know the time. Ask Lina how many sisters are coming.');
        } else {
            setHint(quantity(n)+'? Listen again or read the message. '+(reply?
                'Look for the number in her answer.':'You can also ask Lina.'));
        }
    }
    return <>
        <div className="cast-audio">
            <Listen text={message} onPlay={()=>setHeard(true)} unavailable={()=>report(true)}/>
            <Listen text={message} slow onPlay={()=>setHeard(true)} unavailable={()=>report(true)}/>
            <button type="button" className="ll-link" aria-expanded={open} aria-controls={id}
                onClick={()=>{show(!open);setTried(true);}}>
                {open?'Hide message':'Read message'}
            </button>
        </div>
        <div id={id} className="cast-transcript" hidden={!open}>
            {open&&(ambiguous ? <>
                <p>Either spelling fits what you hear.</p>
                <strong><Line>{call.notes[0]}</Line></strong>
                <span>or</span>
                <strong><Line>{call.notes[1]}</Line></strong>
            </> : <strong><Line>{message}</Line></strong>)}
        </div>
        <p className="cast-hint" role="status">{hint||(canPick?'How many passes will you set aside?':failed?
            'Audio unavailable. Open Read message to continue.':'Listen or read before choosing.')}</p>
        <div role="group" aria-label="Reserve passes" className="cast-amount">
            {[1,2].map(n=><button type="button" key={n} disabled={!canPick} onClick={()=>choose(n)}>
                <Passes people={n}/>{quantity(n)}
            </button>)}
        </div>
        {!reply&&<button type="button" className="ll-btn secondary cast-ask" disabled={!canPick}
            onClick={()=>advance('question')}><MessageCircle size={19}/>Ask how many</button>}
    </>;
}

function Question({call,advance}) {
    const id=useId();
    const [open,show]=useState(false);
    return <>
        <p>Ask if one sister or both are coming. Try it aloud before you open an example.</p>
        <button type="button" className="ll-link" aria-expanded={open} aria-controls={id}
            onClick={()=>show(!open)}>{open?'Hide question':'Show a question'}</button>
        <div id={id} hidden={!open}>{open&&<Heard text={call.ask}/>}</div>
        <p className="ll-subtle">Lina will answer the question in the story. No microphone needed.</p>
        <div className="cast-row">
            <button type="button" className="ll-btn" onClick={()=>advance('reply')}><Send size={17}/>Ask Lina</button>
            <button type="button" className="ll-link" onClick={()=>advance('message')}>Hear the message again</button>
        </div>
    </>;
}

function Note({call,advance}) {
    const [miss,retry]=useState(false);
    return <>
        <div className="cast-confirm"><Passes people={call.people}/><strong>{quantity(call.people)} reserved</strong></div>
        <p>Tell Sam who to expect. Then pick the written note for the desk. Tap any word to check its sounds.</p>
        <p className="cast-hint" role="status">{miss?'That note is for a different number of people. Compare the two verbs.':''}</p>
        <div className="cast-versions">
            {call.order.map(n=><div key={n} className="cast-note" role="group" aria-label={call.notes[n-1]}>
                <Heard text={call.notes[n-1]}/>
                <button type="button" className="ll-btn secondary" onClick={()=>{
                    stopExample();
                    if (call.people===n) advance('done');
                    else retry(true);
                }}><PencilLine size={17}/>Leave this note</button>
            </div>)}
        </div>
    </>;
}

function Finished({call,last,advance}) {
    return <>
        <div className="cast-confirm"><Check size={19}/><strong>{quantity(call.people)}. Sam has your note.</strong></div>
        <Heard text={call.note}/>
        <p>{call.clue}</p>
        <details className="cast-compare">
            <summary>Compare the sounds</summary>
            {call.example&&<>
                <Heard text={call.example}/>
                <p className="ll-subtle">{call.meaning}</p>
            </>}
            <div className="cast-words">{call.words.map(word=><Heard text={word} key={word}/>)}</div>
            <p>{call.aside}</p>
            <div className="cast-lines">{call.notes.map((text,i)=><div key={text}>
                <small>{quantity(i+1)}</small><Heard text={text}/>
            </div>)}</div>
        </details>
        <div className="cast-row">
            <button type="button" className="ll-btn" onClick={()=>advance('next')}>
                {last?<><RotateCcw size={18}/>Play again</>:<>Next message<ArrowRight size={18}/></>}
            </button>
            {last&&<Link className="ll-link" to="/sounds/walk">Take a sound walk</Link>}
        </div>
    </>;
}

function newCall(lang,index) {
    const call=callAt(lang,index,Math.random()<.5?1:2);
    return {...call,order:Math.random()<.5?[1,2]:[2,1]};
}

export default function Rehearsal() {
    const {lang,language}=useLearner();
    const [call,select]=useState(()=>newCall(lang,0));
    const [step,setStep]=useState('message');
    const heading=useRef(null);
    const total=rehearsal[lang].calls.length;
    const last=call.index+1===total;
    const shifted=useRef(false);
    useLayoutEffect(()=>{
        if (!shifted.current) return;
        heading.current.focus({preventScroll:true});
        heading.current.scrollIntoView({block:'nearest',inline:'nearest'});
    },[step,call.index]);
    function advance(next) {
        stopExample();
        shifted.current=true;
        if (next==='next') {
            select(newCall(lang,last?0:call.index+1));
            setStep('message');
        } else setStep(next);
    }
    return <div className="cast-page">
        <div className="cast-top">
            <Link className="ll-link" to="/sounds"><ArrowLeft size={17}/>Letters &amp; sounds</Link>
            <span><Ticket size={17}/>{language.name} · {call.index+1} of {total}</span>
        </div>
        <div className="cast-desk">
            <section className="cast-event">
                <Stage symbol={call.symbol}/>
                <div className="cast-event-text">
                    <div className="ll-kicker">Backstage passes</div>
                    <h1>{call.event}</h1>
                    <p>Is Lina bringing one sister or both? Set aside a pass for each sister. Ask Lina if you need more information.</p>
                </div>
            </section>
            <section className="ll-panel cast-card" data-step={step}>
                <h2 tabIndex={-1} ref={heading}>{headings[step]}</h2>
                {step==='message'|| step==='reply' ?
                    <Incoming key={step} reply={step==='reply'} call={call} lang={lang} advance={advance}/>:
                    step==='question'?<Question call={call} advance={advance}/>:
                    step==='note'?<Note call={call} advance={advance}/>:
                    <Finished call={call} advance={advance} last={last}/>}
            </section>
        </div>
    </div>;
}
