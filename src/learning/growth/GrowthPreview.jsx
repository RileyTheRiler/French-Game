import { useLayoutEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronDown, ExternalLink, Eye, EyeOff, Play, RotateCcw } from 'lucide-react';
import Words from '../../pronunciation/Words';
import { useLearner } from '../useLearner';
import { Listen } from '../Elements';
import { stopExample } from '../courseAudio';
import { reveal } from '../world/playroomView';
import { moves, previewIndex } from './moves';
import { ageNote } from './ageNotes';
import { previewLine } from './preview';
import Movement from './Movement';
import './growing.css';
import './preview.css';

function Still({move,lang,line,covered,flip}) {
    const [run,setRun]=useState(0);
    const play=()=>setRun(n=>n+1);
    const family=move.stage===0;
    const replay=run>0;
    const Icon=covered?Eye:EyeOff;
    return <div className="age-frame">
        <div className="age-picture">
            <Movement move={move} lang={lang} run={run}/>
            <div className="age-caption">
                <strong>{move.action}</strong>
                <button type="button" className="ll-link" onClick={play}>
                    {replay?<RotateCcw size={16}/>:<Play size={16}/>}
                    {replay?'Replay move':'Watch move'}
                </button>
            </div>
        </div>
        <div className="age-speech">
            <div className="age-voice">
                <span className="ll-label">{family?'Your family says':'Your character says'}</span>
                <span className="age-sound">
                    <Listen compact text={line.text} onPlay={play}/>
                    <Listen compact slow text={line.text} onPlay={play}/>
                </span>
            </div>
            <p className="age-task">{line.task}</p>
            <button type="button" className="ll-link age-cover" aria-expanded={!covered} onClick={flip}>
                <Icon size={17}/>{covered?'Show the words':'Hide the words'}
            </button>
            {!covered && <div className="age-answer">
                <p className="age-model">
                    <Words lang={lang} wordState={word=>line.focus.includes(word.toLowerCase())?'pattern':undefined}>
                        {line.text}
                    </Words>
                </p>
                <p className="age-meaning">{line.meaning}</p>
                <p className="age-note">{line.note}</p>
            </div>}
        </div>
    </div>;
}

function AgeNote({lang,id}) {
    const {source,finding,limit}=ageNote(lang,id);
    return <details className="age-source">
        <summary>Why this age? <ChevronDown size={17}/></summary>
        {source && <p className="ll-label">Wordbank · {source}</p>}
        <p>{finding}</p>
        <p>{limit}</p>
        <a className="ll-link" target="_blank" rel="noreferrer"
            href="https://github.com/RileyTheRiler/French-Game/blob/main/docs/GROWTH.md#why-this-age">
            Data and story choices <ExternalLink size={16}/>
        </a>
    </details>;
}

export default function GrowthPreview({index,move,change}) {
    const {lang,profile}=useLearner();
    const [covered,setCovered]=useState(false);
    const slider=useRef(null);
    const controlUsed=useRef(null);
    const box=useRef(null);
    const current=previewIndex(profile);
    const line=previewLine(lang,move.id);
    const total=moves.length;
    const title=move.stage===0?move.action:move.title;
    const label=move.age+' · '+title;
    // An explicit preview is always reversible. The range, speech and
    // actions read the current profile but never enter another story.
    useLayoutEffect(()=>{
        const control=slider.current;
        const card=box.current;
        control.focus({preventScroll:true});
        reveal(control,card,card.querySelector('.age-scrub'));
        return ()=>stopExample();
    },[]);
    // The chapter title can wrap onto a new line. A fixed phone menu can
    // then cover the slider, even though the slider still has focus.
    useLayoutEffect(()=>{
        const control=controlUsed.current;
        controlUsed.current=null;
        if(!control) return;
        control.focus({preventScroll:true});
        const nearby=control.classList.contains('age-cover')
            ?box.current.querySelector('.age-model')
            :null;
        reveal(control,control,nearby??control);
    },[index,covered]);
    function jump(next,control) {
        if(next<0 || next>=total || next===index) return;
        controlUsed.current=control;
        change(next);
    }
    function flip(e) {
        stopExample();
        controlUsed.current=e.currentTarget;
        setCovered(v=>!v);
    }
    return <section className="age-card" ref={box} aria-label="Story preview">
        <div className="age-top">
            <div aria-live="polite" aria-atomic="true">
                <span className="ll-label">{move.status} · {index+1} of {total}</span>
                <h3>{label}</h3>
            </div>
            <button type="button" className="ll-link" aria-disabled={current===index} onClick={e=>jump(current,e.currentTarget)}>
                <RotateCcw size={17}/>Back to now
            </button>
        </div>
        <div className="age-scrub">
            <button className="ll-icon" type="button" aria-label="Earlier moment"
                aria-disabled={index===0} onClick={e=>jump(index-1,e.currentTarget)}><ArrowLeft size={19}/></button>
            <div className="age-track">
                <input type="range" min={1} max={total} step={1} value={index+1} ref={slider}
                    aria-label="Story moment" aria-valuetext={label+', '+(index+1)+' of '+total}
                    aria-describedby="age-note" onChange={e=>jump(Number(e.target.value)-1,e.currentTarget)}/>
                <div className="age-labels" aria-hidden="true"><span>Baby</span><span>Mentor</span></div>
            </div>
            <button className="ll-icon" type="button" aria-label="Later moment"
                aria-disabled={index===total-1} onClick={e=>jump(index+1,e.currentTarget)}><ArrowRight size={19}/></button>
        </div>
        <Still move={move} lang={lang} line={line} key={move.id} covered={covered} flip={flip}/>
        <AgeNote key={'source-'+move.id} lang={lang} id={move.id}/>
        <p id="age-note" className="ll-subtle">These are moments in a fictional life. Previewing them leaves your story and practice level unchanged.</p>
    </section>;
}
