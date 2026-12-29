import { useId, useLayoutEffect, useRef, useState } from 'react';
import { ArrowRight, Check, ChevronDown, MessageCircle, ShoppingBasket } from 'lucide-react';
import { orderAt, stalls } from './data/orders';
import { Line, Listen } from './Elements';
import { withExamples } from './lessonNotes';
import { stopExample } from './courseAudio';
import Explanation from '../pronunciation/Explanation';
import OrderPicture from './OrderPicture';
import './market-order.css';

function StallWord({entry}) {
    const [word,meaning,note]=entry;
    return <div className="stall-word">
        <div><strong><Line>{word}</Line></strong> <span>· {meaning}</span></div>
        <Listen text={word} compact/>
        <p>{note}</p>
    </div>;
}

function Messages({order,stall,phase,advance}) {
    const [heard,heardOnce]=useState(false);
    const [reading,showText]=useState(false);
    const [miss,setMiss]=useState('');
    const [failed,report]=useState(false);
    const update=phase===1;
    const wanted=update?order.selected:order.object;
    const line=update?order.update[0]:order.opening;
    const target=update?order.last:order.first;
    const transcript=useId();
    const hint=useId();
    function choose(object,detail,label) {
        stopExample();
        if(object===wanted && detail===target) return advance();
        const change=object===wanted?'Check the '+stall.detail+' again.':
            detail===target?'Check the '+stall.object+' again.':'Check both details again.';
        setMiss(label+'? '+change);
    }
    return <>
        <p>{update?stall.changed:stall.task}</p>
        {update&&<details className="stall-repeat">
            <summary>First message <ChevronDown size={17} aria-hidden="true"/></summary>
            <div><Line>{order.opening}</Line> <Listen text={order.opening} compact/></div>
        </details>}
        <div className="stall-audio">
            <Listen text={line} onPlay={()=>heardOnce(true)} unavailable={()=>report(true)}/>
            <Listen text={line} slow onPlay={()=>heardOnce(true)} unavailable={()=>report(true)}/>
            <button type="button" className="ll-link" aria-expanded={reading} aria-controls={transcript}
                onClick={()=>showText(!reading)}>{reading?'Hide message':'Read message'}</button>
        </div>
        {failed&&!reading&&!heard&&<p role="status">Audio unavailable. Open Read message to play with text.</p>}
        <div id={transcript} hidden={!reading} className="stall-quote">
            {reading&&<Line>{line}</Line>}
        </div>
        <p className="stall-hint" id={hint} role="status">{miss||(!heard&&!reading?'Listen or read to choose.':'Which one will you take?')}</p>
        <div className="stall-choices" role="group" aria-label="Pick an order" aria-describedby={hint}>
            {stall.items.flatMap((item,i)=>item.labels.map((label,j)=>
                <button key={label} type="button" disabled={!heard&&!reading} onClick={()=>choose(i,j,label)}>
                    <OrderPicture item={item.id} detail={j}/><span>{label}</span>
                </button>))}
        </div>
    </>;
}

function Counter({order,stall,lang,next}) {
    const [show,setShow]=useState(false);
    const answer=useId();
    return <>
        <div className="stall-bag">
            <OrderPicture item={order.item.id} detail={order.last}/>
            <strong>{order.label}</strong>
        </div>
        <p>{stall.prompt} Try it aloud before opening the example.</p>
        <button type="button" className="ll-btn secondary" aria-controls={answer} aria-expanded={show}
            onClick={()=>{stopExample();setShow(!show);}}>{show?'Hide example':'Show an example'}</button>
        <div id={answer} hidden={!show}>
            {show&&<div className="stall-answer">
                <strong><Line>{order.request}</Line></strong>
                <div className="stall-audio"><Listen text={order.request}/><Listen text={order.request} slow/></div>
                <p><Explanation item={withExamples(stall,'note')} field="note" lang={lang}/></p>
            </div>}
        </div>
        <details className="stall-repeat">
            <summary>Both messages <ChevronDown size={17} aria-hidden="true"/></summary>
            {[order.opening,order.update[0]].map((line,i)=><div key={line}>
                <div><Line>{line}</Line><p>{i===0?order.firstLabel+'.':order.update[1]}</p></div>
                <Listen compact text={line}/>
            </div>)}
        </details>
        <button type="button" onClick={next} className="ll-btn">Another order <ArrowRight size={18} aria-hidden="true"/></button>
    </>;
}

function Play({lang,stall}) {
    const [step,setStep]=useState(0);
    const [changeItem,change]=useState(()=>Math.random()<.5);
    const heading=useRef(null);
    const phase=step%3;
    const order=orderAt(lang,Math.floor(step/3),changeItem);
    function advance(){
        stopExample();
        if(phase===2) change(Math.random()<.5);
        setStep(step+1);
    }
    useLayoutEffect(()=>{
        heading.current.focus({preventScroll:true});
        heading.current.scrollIntoView({block:'start'});
    },[step]);
    return <>
        <div className="stall-step">
            {phase===2?<Check size={19} aria-hidden="true"/>:<MessageCircle size={18} aria-hidden="true"/>}
            <h3 ref={heading} tabIndex={-1}>{['A message from Lina','One change','At the counter'][phase]}</h3>
        </div>
        {phase===2?<Counter order={order} stall={stall} lang={lang} next={advance}/>:
            <Messages key={step} phase={phase} stall={stall} order={order} advance={advance}/>}
        <details className="stall-notes" key={'notes-'+step} open={phase===2}>
            <summary>What do the two dots do?<ChevronDown size={19} aria-hidden="true"/></summary>
            {[...stall.pair,stall.transfer].map(entry=><StallWord key={entry[0]} entry={entry}/>)}
        </details>
    </>;
}

export default function MarketOrder({lang}) {
    const [open,setOpen]=useState(false);
    const panel=useId();
    const stall=stalls[lang];
    return <section className="ll-panel stall" aria-label="Lina’s order">
        <div className="stall-title">
            <span><ShoppingBasket size={27} aria-hidden="true"/></span>
            <div><div className="ll-label">Listen for two details</div><h2>Lina’s order</h2></div>
        </div>
        <p>{stall.setting}</p>
        <button type="button" className={open?'ll-link':'ll-btn'} aria-expanded={open} aria-controls={panel}
            onClick={()=>{stopExample();setOpen(!open);}}>
            {open?'Close order':'Start order'} <ChevronDown size={18} aria-hidden="true"/>
        </button>
        <div id={panel}>{open&&<Play key={lang} lang={lang} stall={stall}/>}</div>
    </section>;
}
