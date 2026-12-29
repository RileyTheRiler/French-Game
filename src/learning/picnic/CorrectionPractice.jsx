import { useId, useLayoutEffect, useRef, useState } from 'react';
import { Pin, Check, ChevronDown, Minus, Speech } from 'lucide-react';
import { useLearner } from '../useLearner';
import { Line, Listen } from '../Elements';
import { stopExample } from '../courseAudio';
import { reveal } from '../world/playroomView';
import { correctionPair } from './corrections';
import './corrections.css';

const labels={
    library:'Library',market:'Market',bakery:'Bakery',station:'Train station',park:'Park',
    two:'14:00',three:'15:00',four:'16:00',five:'17:00'
};

function Detail({kind,value}) {
    const [Icon,action]=kind==='keep'?[Pin,'Keep']:kind==='use'?[Check,'Use']:[Minus,'Rule out'];
    return <div data-detail={kind}>
        <dt><Icon size={16} aria-hidden="true"/>{action}</dt>
        <dd>{labels[value]}</dd>
    </div>;
}

// Rehearse the intended message, even if the listener went elsewhere.
// Only authored facts and recordings are used. No draft, mic or score.
function Rehearse({target,change,old}) {
    const {language,lang}=useLearner();
    const [reverse,swap]=useState(false);
    const [shown,show]=useState(false);
    const prompt=useRef(null);
    const example=useRef(null);
    const panel=useRef(null);
    const id=useId();
    const keep=target[change==='place'?'time':'place'];
    const fresh=target[change];
    const text=correctionPair(lang,target,change,old)[Number(reverse)];

    useLayoutEffect(()=>{
        const first=shown?example.current:prompt.current;
        first.focus({preventScroll:true});
        reveal(first,panel.current,panel.current);
    },[shown,reverse]);

    return <div className="fix-plan" ref={panel} role="group" aria-label="Practise the correction">
        <p ref={prompt} tabIndex={-1}>Tell a friend the plan in {language.name}.
            {' '}Start with the {change==='place'?'time':'place'}. {reverse?
                <>Rule out the <strong>wrong {change}</strong>, then give the right one.</>:
                <>Give the <strong>right {change}</strong>, then rule out the other one.</>}</p>
        <dl>
            <Detail kind="keep" value={keep}/>
            {reverse&&<Detail kind="reject" value={old}/>}
            <Detail kind="use" value={fresh}/>
            {!reverse&&<Detail kind="reject" value={old}/>}
        </dl>
        <div id={id} hidden={!shown}>
            {shown&&<>
                <p className="fix-model" ref={example} tabIndex={-1}><Line>{text}</Line></p>
                <div className="fix-audio">
                    <Listen compact text={text}/>
                    <Listen compact slow text={text}/>
                </div>
                <p className="ll-subtle">Use <strong><Line>{lang==='fr'?'pas':'no'}</Line></strong> to rule out the wrong {change}.
                    {reverse&&<> Use <strong><Line>{lang==='fr'?'mais':'sino'}</Line></strong> to give the right one.</>}</p>
            </>}
        </div>
        <div className="fix-actions">
            <button type="button" className="ll-btn secondary" aria-expanded={shown} aria-controls={id}
                onClick={()=>{stopExample();show(!shown);}}>{shown?'Cover example':'Show an example'}</button>
            <button type="button" className="ll-link" onClick={()=>{
                stopExample();show(false);swap(!reverse);
            }}>Try the other order</button>
        </div>
    </div>;
}

export default function CorrectionPractice(props) {
    const [open,setOpen]=useState(false);
    const id=useId();
    return <div className="fix-wrap">
        <button type="button" className="ll-btn secondary fix-toggle" aria-expanded={open} aria-controls={id}
            onClick={()=>{stopExample();setOpen(!open);}}>
            <Speech size={19} aria-hidden="true"/> Say what changed <ChevronDown size={18} aria-hidden="true"/>
        </button>
        <div id={id} hidden={!open}>{open&&<Rehearse {...props}/>}</div>
    </div>;
}
