import { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
    ArrowRight, ArrowRightLeft, BookOpen, Check, ChevronLeft, Eye, EyeOff, MessageCircle,
    Moon, RotateCcw, Sticker, Sun, Users
} from 'lucide-react';
import { useLearner } from '../useLearner';
import { Line, Listen } from '../Elements';
import { stopExample } from '../courseAudio';
import { Prop } from '../world/Props';
import { Garden } from './Garden';
import Poster from './Poster';
import { direction, echo, nouns, objectLabel, objects, placeLabel, question } from './lines';
import { partnerGame, playerPage, takeTurn } from './together.js';
import '../session.css';
import './stickers.css';
import './together.css';

function Role({name}) {
    const Icon=name==='Sun'?Sun:Moon;
    return <span className="pt-role" data-player={name}><Icon size={18} aria-hidden/>{name}</span>;
}

function Cover({complete}) {
    return <div className="sb-paper pt-cover" aria-hidden="true">
        <Garden picture={{}} description="" />
        <div className="pt-scraps">{objects.map(item=>
            <span key={item}><Prop name={item}/></span>)}</div>
        <div className="pt-label">{complete?'Four pages together':'Lina’s sticker book'}</div>
    </div>;
}

function Handoff({asking,giving}) {
    return <div className="pt-private">
        <div className="pt-back" aria-hidden="true"><EyeOff/></div>
        <p><Role name={asking}/><ArrowRight aria-label="to" size={19}/><Role name={giving}/></p>
    </div>;
}

function Example({line}) {
    return <div className="pt-sample">
        <div className="pt-model"><Line>{line.text}</Line></div>
        <p>{line.meaning}</p>
        <div className="pt-voices"><Listen text={line.text}/><Listen slow text={line.text}/></div>
    </div>;
}

function Hint({label,line}) {
    const [open,setOpen]=useState(false);
    return <div className="pt-hint">
        <button type="button" className="ll-link" aria-expanded={open} onClick={()=>{
            if(open) stopExample();
            setOpen(!open);
        }}><MessageCircle size={17}/>{open?'Hide example':label}</button>
        {open && <Example line={line}/>}
    </div>;
}

function Action({onClick,secondary,children}) {
    return <button type="button" className={'ll-btn'+(secondary?' secondary':'')} onClick={onClick}>
        {children}
    </button>;
}

function Welcome({start}) {
    const {language}=useLearner();
    return <>
        <p>Lina wants two friends to finish her garden album. Share one screen and talk to each other in {language.name}.</p>
        <ol className="pt-team">
            <li><Role name="Sun"/><span>Ask about a sticker. Look away while Moon checks the picture.</span></li>
            <li><Role name="Moon"/><span>Give a clue. Hide your picture and let Sun place the sticker.</span></li>
        </ol>
        <p>Swap roles on every page. You can speak, sign or write to each other.</p>
        <Action onClick={start}>Start with Sun <ArrowRight size={19}/></Action>
    </>;
}

function Round({view,send,last,focusSpots}) {
    const {lang,language}=useLearner();
    const {asking,giving,thing,phase,picture,attempt,askedAgain,missed}=view;
    const item=objectLabel[thing];
    const asker=question(lang,thing);
    const next=()=>send('next');
    const help=()=>send('again');
    const reveal=<button type="button" className="ll-link pt-skip" onClick={()=>send('compare')}>See the original</button>;
    if(phase==='ask') return <>
        <p>Ask {giving} where the <strong>{item}</strong> is. Try your own words in {language.name}.</p>
        <div className="pt-noun"><Line>{nouns[lang][thing]}</Line></div>
        <Hint label="How to ask" line={asker}/>
        <Action onClick={()=>send('pass')}>Pass to {giving} <ArrowRight size={18}/></Action>
    </>;
    if(phase==='pass') return <>
        <p><strong>{asking}, look away.</strong> Only {giving} can see where the {item} goes.</p>
        <Action onClick={()=>send('open')}><Eye size={18}/> {giving}, open your picture</Action>
    </>;
    if(phase==='show') return <>
        <p>{attempt && <>{asking} tried <strong>{placeLabel[attempt]}</strong>. </>}
            Tell {asking} {askedAgain?'again ':''}where the <strong>{item}</strong> goes. Keep this picture to yourself.</p>
        <Hint label="Help with my clue" line={direction(lang,thing,picture.place,askedAgain)}/>
        <Action onClick={()=>send('hide')}><EyeOff size={18}/> Hide and pass to {asking}</Action>
    </>;
    if(phase==='listen') return <>
        <div className="sb-inhand"><Prop name={thing}/><p>Put the <strong>{item}</strong> where {giving} said. Pick a spot in the picture or use <strong>Text view</strong>.</p></div>
        <Action onClick={focusSpots}>Go to numbered spots <Sticker size={18}/></Action>
        <Action secondary onClick={help}>Ask for another clue <MessageCircle size={18}/></Action>
        <button type="button" className="ll-link pt-skip" onClick={()=>send('compare')}>Compare without guessing</button>
    </>;
    if(phase==='confirm') return <>
        <p>You put the <strong>{item}</strong> {placeLabel[attempt]}. Check what you heard with {giving}.</p>
        <Hint label="How to check" line={echo(lang,attempt)}/>
        <Action onClick={()=>send('check')}>Check together <Check size={19}/></Action>
        <div className="pt-revise">
            <button type="button" className="ll-link" onClick={()=>send('change')}>Move sticker</button>
            <button type="button" className="ll-link" onClick={help}>Ask again</button>
        </div>
    </>;
    if(phase==='miss') return <>
        <p>{giving} saw the {item} somewhere else. Tell {giving} where you looked, then ask for more detail.</p>
        <Example line={echo(lang,attempt)}/>
        <Action onClick={help}>Ask for another clue <MessageCircle size={18}/></Action>
        {reveal}
    </>;
    return <>
        <p>{phase==='compare'&&attempt && <>You chose <strong>{placeLabel[attempt]}</strong>. </>}
            {phase==='match' && (missed?'You worked it out together. ':'Your pictures agree. ')}
            The {item} is <strong>{placeLabel[picture.place]}</strong>.</p>
        <Example line={direction(lang,thing,picture.place)}/>
        <Action onClick={next}>{last?<>See the album <BookOpen size={18}/></>:<>Swap roles <ArrowRightLeft size={18}/></>}</Action>
    </>;
}

function Scene({view,send,words,setWords}) {
    const {asking,giving,thing,phase,attempt,picture}=view;
    if(phase==='intro'||phase==='done') return <Cover complete={phase==='done'}/>;
    if(phase==='pass') return <Handoff asking={asking} giving={giving}/>;
    if(phase==='ask') return <div className="pt-card" aria-hidden="true">
        <div><Prop name={thing}/></div><span>Where’s the {objectLabel[thing]}?</span>
    </div>;
    const caption=phase==='show'?'Private · '+giving:picture?'Original picture':attempt?'Your placement':'Your page';
    return <Poster key={phase} caption={caption} words={words} setWords={setWords}
        owner={giving} picture={picture||{thing,items:{}}} showAll={!!picture}
        attempt={picture?.place||attempt} choose={phase==='listen'?place=>send('choose',place):undefined}/>;
}

function Album({records,restart}) {
    return <>
        <p>Tell your partner about a clue that helped. Can you find another way to say it?</p>
        <ul className="pt-records">
            {records.map(({thing,askedAgain,matched,missed})=><li key={thing}>
                <Prop name={thing}/><span><strong>{objectLabel[thing]}</strong>
                    {!matched?'Compared the pictures':missed?'Moved after a mix-up':askedAgain?'Used another clue':'Found the spot'}</span>
            </li>)}
        </ul>
        <Action onClick={restart}><RotateCcw size={18}/> New pictures</Action>
    </>;
}

export default function Together() {
    const [state,setState]=useState(()=>partnerGame());
    const [words,setWords]=useState(false);
    const heading=useRef(null);
    const spread=useRef(null);
    const previous=useRef(state);
    const view=playerPage(state);
    const {phase,asking,giving}=view;
    const showCount=phase!=='intro' && phase!=='done';
    const speaker=['show','pass'].includes(phase)?giving:
        ['ask','listen','confirm','miss'].includes(phase)?asking:null;
    const title={
        intro:'Choose your roles',ask:'Ask a question',pass:'Your turn',show:'Give a clue',
        listen:'Place your sticker',confirm:'Is this the spot?',miss:'Try another clue',
        match:'Same spot!',compare:'Take a look',done:'The album is ready!'
    }[phase];

    function send(type,place) {
        stopExample();
        setState(s=>takeTurn(s,{type,place}));
    }
    function focusSpots() {
        const spot=spread.current?.querySelector('.sb-pin');
        spot?.focus({preventScroll:true});
        spot?.scrollIntoView({block:'center'});
    }
    function restart() {
        stopExample();
        setState(takeTurn(partnerGame(),{type:'start'}));
    }
    useLayoutEffect(()=>{
        if(previous.current===state) return;
        previous.current=state;
        heading.current?.focus({preventScroll:true});
        spread.current?.scrollIntoView({block:'start'});
    },[state]);
    return <div className="sb-book pt-book">
        <div className="sb-head">
            <div className="sb-nav"><Link className="ll-link" to="/stickers"><ChevronLeft size={17}/> Lina’s sticker book</Link></div>
            <div className="sb-title">
                <h1>Play together</h1>
                <span className="sb-page">{showCount?<><Sticker size={17}/> Page {state.index+1} of {state.pages.length}</>:<><Users size={18}/> Two players</>}</span>
            </div>
        </div>
        <div className="sb-spread" ref={spread} data-turn={phase}>
            <Scene view={view} send={send} words={words} setWords={setWords}/>
            <section className="sb-turn ll-panel" aria-labelledby="pt-heading">
                <h2 id="pt-heading" ref={heading} tabIndex={-1}>
                    {speaker && <Role name={speaker}/>} {title}
                </h2>
                {phase==='intro'?<Welcome start={()=>send('start')}/>:phase==='done'?
                    <Album records={state.history} restart={restart}/>:
                    <Round key={phase} view={view} send={send} focusSpots={focusSpots} last={state.index===state.pages.length-1}/>}
            </section>
        </div>
        <div className="sb-foot">
            <p>No microphone or score. Play at any age.</p>
            <Link to="/stickers" className="ll-link">Play with Lina <ArrowRight size={16}/></Link>
        </div>
    </div>;
}
