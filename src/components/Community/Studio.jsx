import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, PencilLine, Save } from 'lucide-react';
import { writingHints, writingRules, wordCount } from '../../data/writingFeedback';
import { withExamples } from '../../learning/lessonNotes';
import Explanation from '../../pronunciation/Explanation';
import Words from '../../pronunciation/Words';
import { stopExample } from '../../learning/courseAudio';
import { SpokenForm } from '../FrenchForm';

export function Note({ children }) {
    return <Explanation lang="fr" item={withExamples({why:children})}/>;
}

export function Screen({ title, back, onBack, children, kicker }) {
    const heading=useRef(null);
    useEffect(()=>{
        const element=heading.current;
        element.closest('.studio-scroll')?.scrollTo(0,0);
        element.focus({preventScroll:true});
        return ()=>stopExample();
    },[title]);
    return <div className="studio" data-explicit-words="">
        <div className="st-row st-between">
            <button type="button" className="st-link" onClick={onBack}><ArrowLeft size={17}/>{back}</button>
            {kicker && <span className="st-label">{kicker}</span>}
        </div>
        <h3 ref={heading} tabIndex={-1}>{title}</h3>
        {children}
    </div>;
}

function Results({ text, revise, children, save, saveLabel, enough, remaining }) {
    const heading=useRef(null);
    const hints=writingHints(text);
    useEffect(()=>{
        heading.current.focus({preventScroll:true});
        heading.current.scrollIntoView({block:'nearest'});
    },[]);
    return <section className="st-results" aria-label="Draft review">
        <h4 tabIndex={-1} ref={heading}>{hints.length ? 'Take another look' : 'No patterns matched'}</h4>
        <p>These {writingRules.length} local checks cover a few French forms. They can miss errors or misunderstand your meaning.</p>
        {hints.map(item=><div key={item.start} className="st-card st-hint">
            <span className="st-quote" lang="fr">{item.original}</span>
            <p><Note>{item.cue}</Note></p>
            <div className="st-row">
                <button className="st-link" type="button" onClick={()=>revise(item)}><PencilLine size={16}/> Revise this phrase</button>
            </div>
            <details>
                <summary>Show a suggestion</summary>
                <p className="st-change"><ArrowRight size={17}/><Words>{item.suggestion}</Words></p>
                <p><Note>{item.reason}</Note></p>
                <SpokenForm text={item.model}/>
            </details>
        </div>)}
        {children}
        <div className="st-row">
            <button className="st-link" type="button" onClick={()=>revise()}><PencilLine size={16}/> Edit draft</button>
            {enough && <button className="st-btn" type="button" onClick={save}><Save size={16}/>{saveLabel}</button>}
        </div>
        {remaining>0 && <p className="st-info">Add {remaining} more {remaining===1?'word':'words'} to save a full response.</p>}
    </section>;
}

// Checking never saves a draft. The learner explicitly decides what to
// revise, compare or add to the existing collection history.
export function Draft({ initial='', prompt, label='Your French reply', saveLabel, onSave, children, disabled=false, examples }) {
    const input=useRef(null);
    const [text,setText]=useState(initial);
    const [checked,check]=useState(false);
    const count=wordCount(text);
    const remaining=Math.max(0,(prompt?.minWords ?? 1)-count);
    function edit(value) {
        stopExample();
        setText(value);
        check(false);
    }
    function revise(item) {
        stopExample();
        input.current.focus({preventScroll:true});
        if(item) input.current.setSelectionRange(item.start,item.end);
        input.current.scrollIntoView({block:'center'});
    }
    return <div className="st-draft">
        {examples && <details>
            <summary>Show possible replies</summary>
            {examples.map(example=><div key={example} className="st-example">
                <SpokenForm text={example}/>
                <button type="button" className="st-link" disabled={Boolean(text.trim())}
                    onClick={()=>{edit(example);revise();}}>Use as a starting point</button>
            </div>)}
            {text.trim() && <p className="st-info">To insert an example, first clear the draft. You can compare it with your own wording here.</p>}
        </details>}
        <label className="st-input">
            <span>{label}</span>
            <textarea lang="fr" ref={input} rows={prompt?6:3} value={text} onChange={event=>edit(event.target.value)}
                maxLength={Math.max(4000,initial.length)} spellCheck={false} autoCorrect="off"/>
        </label>
        <div className="st-row st-between">
            <p className="st-info">{count} {count===1?'word':'words'}{prompt && ' · Aim for '+prompt.minWords+'–'+prompt.maxWords}</p>
            {!checked && <button type="button" className="st-btn" disabled={!count || disabled}
                onClick={()=>check(true)}>Check draft <ArrowRight size={17}/></button>}
        </div>
        {checked && <Results text={text} revise={revise} enough={!remaining && !disabled} remaining={remaining}
            saveLabel={saveLabel} save={()=>{stopExample();onSave(text.trim());}}>
            {children}
        </Results>}
        <p className="st-info">Use fictional details. Checking stays on this device. Saving adds your text to this browser’s history in the French collection.</p>
    </div>;
}
