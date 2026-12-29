import { useLayoutEffect, useRef, useState } from 'react';
import { ArrowRight, Eye } from 'lucide-react';
import { compareRecall } from './passage';
import Words from '../../pronunciation/Words';
import AccentKeys from '../components/AccentKeys';
import ReadAloud from './ReadAloud';
import { stopExample } from '../courseAudio';

const hints={
    empty:'Type a word or reveal the original.',
    marks:'Check the accent marks or the cedilla and try again.',
    other:'The page used a different spelling or word. Try again, or compare with the original.'
};

export default function RecallWord({ word, lang, local, finish }) {
    const input=useRef(null);
    const [draft,write]=useState('');
    const [result,report]=useState('');
    const [letter,show]=useState(false);
    const done=result==='same' || result==='reveal';
    const outcome=useRef(null);
    useLayoutEffect(()=>{
        if (done) outcome.current?.focus();
    },[done]);
    function edit(value) {
        report('');
        write(value);
    }
    function insert(char) {
        const node=input.current;
        const {selectionStart:start,selectionEnd:end}=node;
        node.setRangeText(char,start,end,'end');
        edit(node.value);
        node.focus();
    }
    function compare(event) {
        event.preventDefault();
        const feedback=compareRecall(draft,word);
        stopExample();
        report(feedback);
        if (feedback!=='same') input.current.focus();
    }
    return <div className="rp-side">
        <h2>What’s missing?</h2>
        {done?<div className="rp-result">
            <p role="status" ref={outcome} tabIndex={-1}>{result==='same'?'That’s the word on the page.':'Here’s the original word.'}</p>
            <strong className="rp-answer"><Words lang={lang}>{word}</Words></strong>
            {draft && result==='reveal' && <p>You wrote <b lang={lang}>{draft}</b></p>}
            <ReadAloud word text={word} lang={lang} local={local}/>
            <p>Say the line again. Can you use this word to change one detail?</p>
            <button type="button" className="ll-btn" onClick={finish}>Back to the page <ArrowRight size={17}/></button>
        </div>:<>
            <form onSubmit={compare}>
                <label>Your word
                    <input lang={lang} ref={input} spellCheck="false" autoComplete="off" autoCorrect="off"
                        value={draft} onChange={event=>edit(event.target.value)}/>
                </label>
                <AccentKeys spaced lang={lang} insert={insert}/>
                <p role="status">{hints[result]}</p>
                <div className="rp-actions">
                    <button type="submit" className="ll-btn">Check word</button>
                    <button type="button" className="ll-link" onClick={()=>{stopExample();report('reveal');}}>
                        <Eye size={18}/>Reveal word
                    </button>
                </div>
            </form>
            <div className="rp-clue">
                <button type="button" className="ll-link" onClick={()=>show(!letter)} aria-expanded={letter}>
                    {letter?'Hide first letter':'Show first letter'}
                </button>
                {letter && <strong lang={lang}>{word[0]}</strong>}
                <ReadAloud lang={lang} text={word} word local={local}/>
            </div>
            <p className="rp-note">This checks the word used on the page. Several answers may make sense. No score is saved.</p>
            <button type="button" className="ll-link" onClick={finish}>Cancel practice</button>
        </>}
    </div>;
}
