import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, AudioLines, Check, Footprints, MailOpen, RotateCcw, Volume2 } from 'lucide-react';
import { markedReading, patternSets, spellingPattern } from '../pronunciation/spellingPatterns';
import SoundPrediction from '../pronunciation/SoundPrediction';
import { playExample, stopExample } from './courseAudio';
import { walks } from './data/soundWalks';
import { shuffle } from './model';
import { useLearner } from './useLearner';
import { Line } from './Elements';
import WalkScene from './WalkScene';
import './soundWalk.css';

function useWalkAudio(){
    const {lang}=useLearner();
    const [error,fail]=useState(false);
    function play(text){
        fail(false);
        playExample(text,lang,{rate:.92,onError:event=>{
            if (!['canceled','interrupted'].includes(event?.error)) fail(true);
        }});
    }
    return {play,notice:error&&<small role="status">No audio available. Select a word to see its sounds.</small>};
}

function Play({text}) {
    const {play,notice}=useWalkAudio();
    return <>
        <button type="button" className="ll-icon" aria-label={'Play '+text} onClick={()=>play(text)}>
            <Volume2 size={20}/>
        </button>
        {notice}
    </>;
}

function Marked({entry}) {
    const {lang}=useLearner();
    const {before,letters,after,word}=entry;
    return <button className="sound-word" type="button" data-pronounce={word}
        aria-label={word} aria-haspopup="dialog" lang={lang}>
        {before}<mark>{letters}</mark>{after}
    </button>;
}

function Sound({model}) {
    return model.sounds.length ?
        <span className="ipa">{model.sounds.map(s=>'/'+s+'/').join(' ')}</span> : 'silent';
}

function LineWithSound({text,meaning,children}) {
    return <div className="walk-line">
        <Play text={text}/>
        <div className="walk-quote">
            <strong><Line>{text}</Line></strong>
            {meaning && <p>{meaning}</p>}
        </div>
        {children}
    </div>;
}

// Bring the new action into reach after a reply. This also moves keyboard
// focus away from the answer that just became disabled.
function Response({title,children}) {
    const box=useRef(null);
    useEffect(()=>{
        const element=box.current;
        element.focus({preventScroll:true});
        element.scrollIntoView({block:element.clientHeight>window.innerHeight?'start':'nearest'});
    },[]);
    return <section tabIndex={-1} ref={box} className="walk-response" aria-label={title}>
        <h3><Check size={19}/>{title}</h3>
        {children}
    </section>;
}

function Answer({text,result,pick,label}) {
    return <button className="ll-btn secondary walk-pick" type="button"
        aria-label={label+' '+text} data-result={result} onClick={pick} disabled={!pick}>
        {result==='yes'?<Check size={16}/>:result==='retry'?<RotateCcw size={16}/>:null}
        {label}
    </button>;
}

function Sign({step,last,advance}) {
    const {lang}=useLearner();
    const [letters,word,meaning,prompt,line,translation]=step;
    const target=markedReading(word,lang,letters);
    const [options]=useState(()=>shuffle(spellingPattern(lang,target).models));
    const [picked,choose]=useState(null);
    const correct=picked?.sound===target.sound;
    const retry=useRef(null);
    useEffect(()=>{
        if (picked && !correct) retry.current.scrollIntoView({block:'nearest'});
    },[picked,correct]);
    return <>
        <div className="walk-lead">
            <p>{prompt}</p>
            <div className="walk-sign">
                <div><Marked entry={target}/><p>{meaning}</p></div>
                <Play text={word}/>
            </div>
        </div>
        <section className="walk-task">
            <h2>Match the sound</h2>
            <p>Say each word. Which <mark lang={lang}>{letters}</mark> sounds like the one in <Marked entry={target}/>?
                {options.some(model=>!model.sound) && ' It can be silent.'}</p>
            <div className="walk-options">
                {options.map(model=><div className="walk-line" key={model.word}>
                    <Play text={model.word}/>
                    <Marked entry={model}/>
                    <Answer label="Match" text={model.word} result={picked===model?(correct?'yes':'retry'):undefined}
                        pick={correct?undefined:()=>choose(model)}/>
                </div>)}
            </div>
            <div role="status" ref={retry}>
                {picked && !correct && <p className="walk-again">
                    In <Marked entry={picked}/> the marked part is <Sound model={picked}/>. In <Marked entry={target}/> the marked part is <Sound model={target}/>. Try another match.
                </p>}
            </div>
            {correct && <Response title="You found a match">
                <p><Marked entry={target}/> and <Marked entry={picked}/> both have {target.sound?<Sound model={target}/>:<>a silent <b lang={lang}>{letters}</b></>} here.</p>
                <p><b>Your turn.</b> {prompt}</p>
                <details className="walk-model">
                    <summary>Show a phrase</summary>
                    <LineWithSound text={line} meaning={translation}/>
                </details>
                <button className="ll-btn" type="button" onClick={advance}>
                    {last?'Open the message':'Next stop'}<ArrowRight size={17}/>
                </button>
            </Response>}
        </section>
    </>;
}

function Message({story,again,other}) {
    const {message,steps}=story;
    const {question,reply,hint,meaning,turn,from,ending,transfer}=message;
    const [options]=useState(()=>shuffle([reply,message.other]));
    const [shown,reveal]=useState(false);
    const [choice,pick]=useState('');
    const sent=choice===reply;
    const hintRef=useRef(null);
    useEffect(()=>{
        if (choice && !sent) hintRef.current.scrollIntoView({block:'nearest'});
    },[choice,sent]);
    return <>
        <div className="walk-lead">
            <div className="walk-sender"><MailOpen size={19}/>{from}</div>
            <LineWithSound text={question}/>
            <details><summary>What does it mean?</summary><p>{meaning}</p></details>
        </div>
        <section className="walk-task">
            <h2>A message for you</h2>
            <p>Say your answer first. Which reply fits what happened on the walk?</p>
            <div className="walk-options">
                <button className="ll-btn secondary" type="button" aria-expanded={shown} onClick={()=>reveal(!shown)} disabled={sent}>
                    {shown?'Hide replies':'Show replies'}
                </button>
                {shown && options.map(text=><LineWithSound key={text} text={text}>
                    <Answer label="Send" text={text} pick={sent?undefined:()=>pick(text)}
                        result={choice===text?(sent?'yes':'retry'):undefined}/>
                </LineWithSound>)}
            </div>
            <div role="status" ref={hintRef}>
                {choice && !sent && <p className="walk-again">{hint} Try again.</p>}
            </div>
            {!sent && <details className="walk-model">
                <summary>Look back at the clue</summary>
                <LineWithSound text={steps[turn][4]} meaning={steps[turn][5]}/>
            </details>}
            {sent && <Response title="Message delivered">
                <p>{ending}</p>
                <p><b>Try a change.</b> {transfer}</p>
                <details className="walk-model">
                    <summary>Check one answer</summary>
                    <LineWithSound text={message.other} meaning={message.change}/>
                </details>
                <div className="ll-row">
                    <button className="ll-btn" type="button" onClick={other}>Other walk <ArrowRight size={17}/></button>
                    <button className="ll-link" type="button" onClick={again}><RotateCcw size={16}/> Replay</button>
                </div>
            </Response>}
        </section>
    </>;
}

// Keep the current clue mounted while the learner checks a different
// spelling. Opening or covering this guide never changes a choice.
function SoundKey({initial,close}) {
    const {lang,language}=useLearner();
    const [letters,select]=useState(initial);
    const [covered,cover]=useState(false);
    const bank=patternSets[lang];
    const model=markedReading(bank[letters].words[0],lang,letters);
    const pattern=spellingPattern(lang,model);
    const {models,note}=pattern;
    const {play,notice}=useWalkAudio();
    // Leave both stories' clue words for the walk itself.
    const clues=walks[lang].flatMap(story=>story.steps.map(([,word])=>({word})));
    const title=useRef(null);
    useEffect(()=>{
        title.current.focus({preventScroll:true});
        title.current.scrollIntoView({block:'start'});
    },[]);
    return <section className="walk-key">
        <div className="walk-top">
            <h1 tabIndex={-1} ref={title}>One spelling, several sounds</h1>
            <button type="button" className="ll-btn" onClick={close}><ArrowLeft size={17}/> Back to the walk</button>
        </div>
        <p>Say the marked part of each word. Use the speaker to listen. Select a word to explore all its sounds.</p>
        <div className="walk-spellings" role="group" aria-label={language.name+' spellings'}>
            {Object.keys(bank).map(key=><button type="button" key={key} lang={lang} className="ll-btn secondary"
                aria-pressed={letters===key} onClick={()=>{stopExample();select(key);}}>{key}</button>)}
        </div>
        <div className="ll-panel">
            <div className="walk-top">
                <h2 aria-live="polite">Listen for <b lang={lang}>{letters}</b></h2>
                <button type="button" className="ll-link" onClick={()=>{stopExample();cover(!covered);}}>
                    {covered?'Show sound key':'Cover sound key'}
                </button>
            </div>
            <div className="walk-recordings" key={letters}>
                {models.map(m=><div className="walk-line" key={m.word}>
                    <Play text={m.word}/><Marked entry={m}/>
                    {!covered && <span className="walk-reading"><Sound model={m}/></span>}
                </div>)}
            </div>
            <p>{covered?'Try it yourself, then show the sound key to compare.':note}</p>
            {!covered && <SoundPrediction key={'try-'+letters} source="" nearby={clues} lang={lang}
                pattern={pattern} play={play}/>}
            {notice}
        </div>
    </section>;
}

export default function SoundWalk({returnLink=true}) {
    const {lang}=useLearner();
    const routes=walks[lang];
    const [index,select]=useState(0);
    const [positions,move]=useState(()=>routes.map(()=>0));
    const story=routes[index];
    const pos=positions[index],total=story.steps.length;
    const current=story.steps[pos];
    const [showKey,openKey]=useState(false);
    const keyButton=useRef(null);
    const heading=useRef(null);
    const navigating=useRef(false);
    function go(i,step=positions[i]) {
        if (i===index && pos===step) return;
        navigating.current=true;
        stopExample();
        move(positions.map((p,j)=>i===j?step:p));
        select(i);
    }
    useEffect(()=>{
        if (navigating.current && !showKey) {
            navigating.current=false;
            heading.current.focus({preventScroll:true});
            heading.current.scrollIntoView({block:'start'});
        }
    },[index,pos,showKey]);
    function closeKey() {
        stopExample();
        openKey(false);
        requestAnimationFrame(()=>{
            keyButton.current?.focus({preventScroll:true});
            keyButton.current?.scrollIntoView({block:'start'});
        });
    }
    return <div className="walk" data-explicit-words="" aria-label="Sound walk" role="region">
        {showKey && <SoundKey initial={current?.[0]??'x'} close={closeKey}/>}
        <div hidden={showKey}>
            <div className="walk-top">
                <button className="ll-link" type="button" ref={keyButton} onClick={()=>{stopExample();openKey(true);}}>
                    <AudioLines size={17}/> Sound key
                </button>
                <label><span className="sr-only">Story</span>
                    <select value={index} onChange={event=>go(Number(event.target.value))}>
                        {routes.map(({id,title},i)=><option value={i} key={id}>{title}</option>)}
                    </select>
                </label>
            </div>
            <div className="walk-board ll-panel" data-story={story.id} key={story.id+pos}>
                <div className="walk-place">
                    <WalkScene story={story.id}/>
                    <div className="ll-kicker"><Footprints size={17}/> {story.place}
                        <span className="walk-step">{current?'Stop '+(pos+1)+' of '+total:'Final message'}</span>
                    </div>
                    <h1 tabIndex={-1} ref={heading}>{story.title}
                        <span className="sr-only"> {current?'Stop '+(pos+1)+' of '+total:'Final message'}</span>
                    </h1>
                    <div className="walk-track" aria-hidden="true">
                        {story.steps.map(([letters],i)=><span key={letters} data-past={i<pos} data-here={i===pos}>{letters}</span>)}
                    </div>
                </div>
                {current?<Sign step={current} last={pos===total-1} advance={()=>go(index,pos+1)}/>:
                    <Message story={story} again={()=>go(index,0)} other={()=>go(1-index,0)}/>}
            </div>
            {returnLink && <Link className="ll-link walk-home" to="/sounds"><ArrowLeft size={17}/> Letters &amp; sounds</Link>}
        </div>
        <p className="walk-help">Select a word for its sounds. The speaker plays the whole word or phrase. These walks use synthetic voices. Playing leaves your level and journal unchanged.</p>
    </div>;
}
