import { useEffect, useRef } from 'react';
import { ArrowRight, EyeOff, Headphones, MessageCircleQuestion, MessagesSquare, RotateCcw, Users } from 'lucide-react';
import { Line, Listen } from '../Elements';
import { stopExample } from '../courseAudio';
import { useLearner } from '../useLearner';
import Resident from '../town/Resident';
import { detailFor } from './round';

function Phrase({text,meaning}) {
    return <div className="relay-line relay-between">
        <div>
            <p><Line>{text}</Line></p>
            {meaning&&<details><summary>Meaning</summary><p className="ll-subtle">{meaning}</p></details>}
        </div>
        <Listen compact text={text}/>
    </div>;
}

function Questions({scene,round,send}) {
    function ask(i) {
        stopExample();
        send('ask',i);
    }
    const pair=round.mode==='pair';
    return <section className="relay-stack">
        <h2>{pair?'Ask your partner':'What else do you need to know?'}</h2>
        <p>{pair?'Say a question aloud. You can also use your own words.':'Say a question aloud, then ask for the reply. Try to find out what the first message left out.'}</p>
        <div className="relay-questions">
            {round.questions.map(i=>{
                const detail=scene.details[i];
                return <div className="ll-panel relay-question" key={i}>
                    <Phrase text={detail.question} meaning={detail.meaning}/>
                    <button className="ll-btn secondary" type="button" onClick={()=>ask(i)}>
                        {pair?'Use this question':'Ask'} <ArrowRight size={17}/>
                    </button>
                </div>;
            })}
        </div>
        {pair&&<button className="ll-btn" type="button" onClick={()=>ask('own')}>
            <MessagesSquare size={18}/>Ask in my own words
        </button>}
    </section>;
}

function Clue({scene,round,send,index,reply}) {
    const {line}=detailFor(scene,round,index);
    const shown=round.shown[index];
    const heading=useRef(null);
    const unavailable=()=>send('read',index);
    const mark=()=>send('heard',index);
    useEffect(()=>{
        if (reply) {
            heading.current.focus({preventScroll:true});
            heading.current.closest('.relay-message').scrollIntoView({block:'center'});
        }
    },[reply]);
    return <div className="relay-message">
        <div className="ll-row">
            <div className="relay-face"><Resident person={scene.person} portrait/></div>
            <div>
                <span className="ll-label">{scene.person.name}</span>
                <h3 ref={heading} tabIndex={-1}>{reply?'The reply':'The first detail'}</h3>
            </div>
        </div>
        <div className="ll-row">
            <Listen text={line} onPlay={mark} unavailable={unavailable}/>
            <Listen compact slow text={line} onPlay={mark} unavailable={unavailable}/>
            <button type="button" className="ll-link" aria-expanded={shown}
                onClick={()=>send(shown?'hide':'read',index)}>{shown?'Hide text':'Show text'}</button>
        </div>
        {shown&&<p className="relay-transcript" aria-live="polite"><Line>{line}</Line></p>}
    </div>;
}

export function Solo({scene,round,send}) {
    const {first,asked,received}=round;
    const complete=received.every(Boolean);
    const repeat=asked===first;
    const repeated=useRef(null);
    useEffect(()=>{
        if (repeat) repeated.current?.focus();
    },[repeat]);
    return <>
        <div className="ll-panel relay-stack">
            <div>
                <div className="ll-kicker"><Headphones size={17}/>Solo · {scene.action}</div>
                <p>{scene.setup}</p>
            </div>
            <Clue scene={scene} round={round} send={send} index={first}/>
            {asked!==null&&<div className="relay-said">
                <div className="ll-label">You asked</div>
                <Phrase text={scene.details[asked].question} meaning={scene.details[asked].meaning}/>
            </div>}
            {repeat?<div className="relay-repair" tabIndex={-1} ref={repeated} role="status">
                <strong>That confirms the first detail.</strong>
                <p>Listen to it again above or ask the other question to complete the request.</p>
            </div>:asked!==null&&<Clue scene={scene} round={round} send={send} index={asked} reply/>}
        </div>
        {complete?<button className="ll-btn" type="button" onClick={()=>send('choices')}>
            {scene.action} <ArrowRight size={18}/>
        </button>:received[first]&&asked!==1-first?<Questions scene={scene} round={round} send={send}/>:
            <p className="ll-subtle" role="status">Listen or show the text to continue.</p>}
    </>;
}

export function Pair({scene,round,send}) {
    const {language}=useLearner();
    const {first,screen,asked}=round;
    const returning=asked!==null;
    if(screen==='toSpeaker'||screen==='toListener') {
        const role=screen==='toListener'?'listener':'speaker';
        return <section className="ll-panel relay-stack relay-pass">
            <div className="relay-pass-icon"><Users size={44}/></div>
            <h2>Pass to the {role}</h2>
            <p>Private details are covered. Hand over the device or turn the screen around.</p>
            <button type="button" className="ll-btn" onClick={()=>send('uncover')}>I’m the {role} <ArrowRight size={17}/></button>
        </section>;
    }
    if(screen==='speaker') {
        return <section className="ll-panel relay-stack">
            <div className="ll-kicker"><EyeOff size={17}/>Speaker · Keep this private</div>
            <h2>{scene.task}</h2>
            <p>{returning?'Check the details. Cover the card before answering your partner in '+language.name+'.':
                'Remember both details. Give just the first one in '+language.name+'. Wait for a question before giving the other.'}</p>
            {[first,1-first].map((i,n)=>{
                const option=detailFor(scene,round,i);
                return <div className="relay-instruction" key={i}>
                    <span className="ll-label">{n?'When they ask':'Say first'}</span>
                    <p>{option.goal}</p>
                    <details>
                        <summary>Show an example</summary>
                        <Phrase text={option.line}/>
                    </details>
                </div>;
            })}
            <button type="button" className="ll-btn" onClick={()=>send('cover')}><EyeOff size={18}/>Cover and pass</button>
        </section>;
    }
    return <div className="relay-stack">
        <div className="ll-kicker"><MessageCircleQuestion size={18}/>Listener · {scene.action}</div>
        {screen==='ask'?<>
            <p>{scene.setup}</p>
            <Questions scene={scene} round={round} send={send}/>
        </>:<section className="ll-panel relay-stack">
            <h2>Listen to your partner</h2>
            {asked!=='own'&&<Phrase text={scene.details[asked].question} meaning={scene.details[asked].meaning}/>}
            <p>Repeat the two details back in {language.name}. If one is missing, ask again before you choose.</p>
            <button className="ll-btn" type="button" onClick={()=>send('choices')}>I have both details <ArrowRight size={17}/></button>
            <button className="ll-btn secondary" type="button" onClick={()=>send('check')}>
                <RotateCcw size={17}/>Ask again
            </button>
        </section>}
        <button className="ll-link" type="button" onClick={()=>send('cover')}><Users size={18}/>Pass back to speaker</button>
    </div>;
}
