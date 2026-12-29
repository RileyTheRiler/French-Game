import { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Check, ChevronLeft, Image, List, RefreshCw, ScanEye, Sticker } from 'lucide-react';
import { useLearner } from '../useLearner';
import { LensSwitch, Line, Listen } from '../Elements';
import { stopExample } from '../courseAudio';
import { Prop } from '../world/Props';
import { newBook, openBook, turn } from './book';
import { capitalise, clarify, direction, echo, objectLabel, opposite, placeLabel, places, question } from './lines';
import { Clue, Reply, Speech } from './Conversation';
import { Garden } from './Garden';
import '../session.css';
import './stickers.css';

function Poster({picture,showAll,attempt,choose,compare,caption,words,setWords}) {
    const [original,setOriginal]=useState(false);
    const different=compare&&!original;
    const {items,thing}=picture;
    const occupied=items[attempt];
    const describe=place=>'The '+objectLabel[items[place]]+' is '+placeLabel[place]+'.';
    const description=different?
        `Lina placed the ${objectLabel[thing]} ${placeLabel[attempt]}, next to the ${objectLabel[occupied]}.${places.filter(p=>p!==picture.place&&p!==attempt).map(p=>' '+describe(p)).join('')}`:
        showAll?places.map(describe).join(' '):attempt?
            `You put the ${objectLabel[thing]} ${placeLabel[attempt]}.`:'A garden with a bench and a tree. Lina has the picture with the stickers.';
    return <div className="sb-paper">
        <Garden picture={picture} attempt={original?undefined:attempt} showAll={showAll}
            choose={choose} description={description}/>
        <div className="sb-caption">
            <span><Image size={17}/> {original?'Your picture':caption}</span>
            {compare && <button type="button" className="ll-link" onClick={()=>setOriginal(!original)}>
                <ScanEye size={17}/> {original?'See Lina’s page':'See your picture'}
            </button>}
            <button type="button" className="ll-link" aria-expanded={words} onClick={()=>setWords(!words)}>
                <List size={17}/> {words?'Hide text':'Text view'}
            </button>
        </div>
        {words && <div className="sb-text">
            {showAll && !different?<ul>{places.map(place=><li key={place}>
                The {objectLabel[items[place]]} is <strong>{placeLabel[place]}</strong>.
            </li>)}</ul>:<p>{description}</p>}
            {choose && <div role="group" aria-label="Choose a location in words">
                {places.map((place,i)=><button type="button" key={place} className="ll-btn secondary"
                    onClick={()=>choose(place)}>{i+1} · {capitalise(placeLabel[place])}</button>)}
            </div>}
        </div>}
    </div>;
}

function HelpLina({state,send}) {
    const {lang}=useLearner();
    const {book:{first},attempt,clarify:prompt}=state;
    const {thing}=first;
    const sticker=objectLabel[thing];
    const specific=prompt==='tree'||prompt==='bench';
    const line=specific?clarify(lang,prompt):attempt?echo(lang,attempt):question(lang,thing,true);
    return <>
        <p>{!attempt&&!prompt?<><span className="sb-intro">Only you can see this picture. </span>Tell Lina where her sticker goes.</>:
            prompt? specific ? `Lina needs one more detail about the ${sticker}.`:
                `Lina couldn’t follow that. Try a short direction for the ${sticker}.`:
                `That’s where the ${objectLabel[first.items[attempt]]} goes. Check your picture and tell Lina where to move the ${sticker}.`}</p>
        <Speech key={line.text} line={line}/>
        <Reply item={thing} feedback={attempt||prompt} onSend={send}/>
    </>;
}

function AskLina({state,send}) {
    const {lang}=useLearner();
    const {book:{second},other,clarify:prompt}=state;
    const {items,thing}=second;
    const place=places.find(p=>items[p]===other);
    return <>
        {other && <>
            <p>That’s a question about the {objectLabel[other]}. Here’s Lina’s answer.</p>
            <Speech key={other} line={direction(lang,other,place)}/>
        </>}
        <div className="sb-inhand">
            <Prop name={thing}/>
            <p>{other?'Now ask about your sticker.':prompt?'Lina needs a question about this sticker.':
                'Lina has a different picture. Every sticker has moved.'}</p>
        </div>
        <p>Ask where the <strong>{objectLabel[thing]}</strong> is.</p>
        <Reply item={thing} asking feedback={prompt} onSend={send}/>
    </>;
}

function FindSpot({state,go,find}) {
    const {lang}=useLearner();
    const [read,setRead]=useState(false);
    const {book:{second},attempt,phase}=state;
    const {thing,place}=second;
    const clue=direction(lang,thing,place);
    return <>
        <p>Listen or read to find out where to put the <strong>{objectLabel[thing]}</strong>.</p>
        <Clue line={clue} show={read}
            onHear={()=>{if(phase==='clue') go({type:'hear'});}}
            onRead={()=>{setRead(!read); if(phase==='clue') go({type:'read'});}}/>
        {attempt && <div className="sb-try">
            <p>You put the {objectLabel[thing]} {placeLabel[attempt]}. Try another spot.</p>
            <div className="sb-example"><Line>{echo(lang,attempt).text}</Line><Listen compact text={echo(lang,attempt).text}/></div>
        </div>}
        {phase==='place' && <>
            <p className="sb-tip"><Sticker size={19}/> Pick a number in your picture or choose a place in Text view.</p>
            <button className="ll-btn secondary sb-to-page" type="button" onClick={find}>Go to numbered spots</button>
        </>}
    </>;
}

function AskExample({thing}) {
    const {lang}=useLearner();
    const simple=question(lang,thing);
    return <details className="sb-compare sb-question">
        <summary>How to ask <BookOpen size={17}/></summary>
        <p>{simple.meaning}</p>
        {(lang==='fr'?[simple,question(lang,thing,true)]:[simple]).map(({text})=>
            <div className="sb-example" key={text}>
                <div><Line>{text}</Line></div><Listen compact text={text}/><Listen compact slow text={text}/>
            </div>)}
        {lang==='fr'?<p>With a friend, you can put <Line>où</Line> after the verb. <Line>{thing==='apple'?'Elle':'Il'}</Line> points to the {objectLabel[thing]}.</p>:
            <p>Use <Line>dónde</Line> to ask “where” and <Line>está</Line> to ask about the location of one thing. Listen to where the stress falls in each word.</p>}
    </details>;
}

function Matches({picture,next,finished}) {
    const {lang}=useLearner();
    const {thing,place}=picture;
    const noun=objectLabel[thing];
    const line=direction(lang,thing,place);
    const other=direction(lang,thing,opposite[place],true);
    return <>
        <p>{finished?`You found the spot for the ${noun}. Both pages are ready!`:
            `Lina put the ${noun} ${placeLabel[place]}. Her page matches your picture.`}</p>
        <Speech line={line} open/>
        {finished&&<AskExample thing={thing}/>}
        <button className="ll-btn" type="button" onClick={next}>
            {finished?<><RefreshCw size={17}/> New pictures</>:<>Swap roles <ArrowRight size={18}/></>}
        </button>
        <details className="sb-compare">
            <summary>Compare the two positions <BookOpen size={17}/></summary>
            <p>What if the {noun} were {placeLabel[opposite[place]]}? Try saying it, then listen.</p>
            {lang==='es'&& (place==='behind'||place==='front')&&<p>Before <Line>árbol</Line>, <Line>de</Line> and <Line>el</Line> join to make <Line>del</Line>.</p>}
            {[place,opposite[place]].map((p,i)=>{
                const {text,meaning}=i?other:direction(lang,thing,place,true);
                return <div key={p} className="sb-example">
                    <div><Line>{text}</Line><p className="sb-meaning">{meaning}</p></div>
                    <Listen compact text={text}/><Listen compact slow text={text}/>
                </div>;
            })}
        </details>
    </>;
}

export default function StickerBook() {
    const {lang}=useLearner();
    const [state,setState]=useState(()=>openBook(newBook()));
    const [words,setWords]=useState(false);
    const {book,phase,attempt}=state;
    const left=['tell','matched'].includes(phase);
    const picture=left?book.first:book.second;
    const correct=phase==='matched'||phase==='done';
    const misplaced=phase==='tell' && !!attempt;
    const group=useRef(null);
    const heading=useRef(null);
    const previous=useRef(state);
    const title={
        tell:state.clarify?'One more clue':misplaced?'Move the sticker':'Help Lina',
        matched:'A perfect match!', ask:'Your turn', clue:'Lina’s reply',
        place:attempt?'Look again':'Place your sticker', done:'Book complete!'
    }[phase];
    function go(event) {
        if(event.type!=='hear') stopExample();
        const next=turn(state,lang,event);
        setState(next);
        return next;
    }
    function restart() {
        stopExample();
        setState(openBook(newBook(Math.random,book)));
    }
    function find() {
        const pin=group.current?.querySelector('.sb-pin');
        pin?.focus({preventScroll:true});
        pin?.scrollIntoView({block:'center'});
    }
    useLayoutEffect(()=>{
        if(previous.current===state) return;
        const prior=previous.current;
        previous.current=state;
        // Keep playback and caption controls in place while the pins appear.
        if(prior.phase==='clue' && phase==='place') return;
        heading.current?.focus({preventScroll:true});
        group.current?.scrollIntoView({block:'start'});
    },[state,phase]);

    return <div className="sb-book">
        <div className="sb-head">
            <div className="sb-nav">
                <Link className="ll-link" to="/practice"><ChevronLeft size={17}/> Practice</Link>
                <LensSwitch/>
            </div>
            <div className="sb-title">
                <h1>Lina’s sticker book</h1>
                <span className="sb-page"><BookOpen size={17}/> Page {left?1:2} of 2</span>
            </div>
        </div>
        <div className="sb-spread" ref={group}>
            <Poster key={phase==='tell'?(attempt||'first'):left?'matched':'second'}
                words={words} setWords={setWords} picture={picture} showAll={left||correct} compare={misplaced} attempt={attempt}
                choose={phase==='place'?place=>go({type:'place',place}):undefined}
                caption={correct?'Page complete':misplaced?'Lina’s page':left?'Your picture':'Your page'}/>
            <section className="sb-turn ll-panel" aria-labelledby="sb-title" data-intro={phase==='tell'&&!attempt&&!state.clarify}>
                <h2 ref={heading} tabIndex={-1} id="sb-title">
                    {correct&&<Check size={24}/>} {title}
                </h2>
                {phase==='tell' && <HelpLina state={state} send={input=>go({type:'send',input})}/>}
                {phase==='ask' && <AskLina state={state} send={input=>go({type:'send',input})}/>}
                {(phase==='place'||phase==='clue') && <FindSpot state={state} go={go} find={find}/>}
                {correct && <Matches picture={picture} finished={!left} next={left?()=>go({type:'next'}):restart}/>}
            </section>
        </div>
        <div className="sb-foot">
            <p>Free practice · Play at any age. Your replies stay on this page.</p>
            <Link to="/grow" className="ll-link">Growth journal <ArrowRight size={16}/></Link>
        </div>
    </div>;
}
