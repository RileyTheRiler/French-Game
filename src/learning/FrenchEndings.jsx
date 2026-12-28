import { useLayoutEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Ear, RotateCcw } from 'lucide-react';
import { analyzeWord } from '../pronunciation/analyze';
import { stopExample } from './courseAudio';
import { Line, Listen } from './Elements';
import { frenchEndings } from './data/frenchEndings';
import './french-endings.css';

function FinalSound({ group }) {
    return <span className="ending-sound"><b lang="fr">{group.letters}</b> <span className="ipa">/{group.sound}/</span></span>;
}

function Pair({ pair, next, last }) {
    const [heard, setHeard] = useState([false,false]);
    const [unavailable, setUnavailable] = useState(false);
    const [answer, setAnswer] = useState(null);
    const result = useRef(null);
    const shown = answer!==null;
    const endings = pair.words.map(([word])=>analyzeWord(word,'fr').parts.findLast(p=>p.sound));
    const [a,b] = endings.map(p=>p.sound);
    const same = a===b;
    const correct = same ? 'Same' : 'Different';
    useLayoutEffect(()=>{
        if (shown) result.current.focus();
    },[shown]);
    function played(index) {
        setHeard(prev=>prev.map((value,i)=>value || i===index));
        setUnavailable(false);
    }
    return <>
        <p className="ll-subtle">{shown
            ? 'Select a word to see which letters make each sound.'
            : 'Play both words. Listen for /j/ like the y in “yes” or /l/ like the l in “leaf”.'}</p>
        <div className="ending-duo">
            {pair.words.map(([word,meaning],i)=>
                <div key={word} role="group" aria-label={'Word '+(i+1)}>
                    <span className="ending-number">Word {i+1} {heard[i] && <><Check size={16} aria-hidden="true"/><span className="sr-only">Played</span></>}</span>
                    <Listen compact text={word} onPlay={()=>played(i)} unavailable={()=>setUnavailable(true)}/>
                    {shown && <>
                        <strong><Line>{word}</Line></strong>
                        <small>{meaning}</small>
                        <FinalSound group={endings[i]}/>
                    </>}
                </div>
            )}
        </div>
        {unavailable && <p className="ll-warning" role="status">Audio unavailable. {shown?'Compare the letters and sounds below each word.':'Choose Show words to compare the spellings and sounds.'}</p>}
        {shown ? <>
            <div className="ending-result" ref={result} tabIndex={-1} role="group" aria-labelledby="ending-answer" aria-describedby="ending-tip">
                <strong id="ending-answer">
                    {answer===correct ? 'Yes. ' : answer==='Show' ? '' : 'Listen again. '}
                    {same ? `Both end in /${a}/.` : `The first ends in /${a}/ and the second in /${b}/.`}
                </strong>
                <p id="ending-tip">{pair.tip}</p>
            </div>
            <details className="ending-context">
                <summary>Hear {pair.lines.length===2?'both in context':'an example'}</summary>
                {pair.lines.map(([line,english])=>
                    <div key={line}>
                        <Listen compact text={line} unavailable={()=>setUnavailable(true)}/>
                        <div><p><Line>{line}</Line></p><p className="ll-subtle">{english}</p></div>
                    </div>
                )}
            </details>
            <button type="button" className="ll-btn" onClick={next}>
                {last ? <>Play again <RotateCcw size={17}/></> : <>Next pair <ArrowRight size={17}/></>}
            </button>
        </> : <>
            <div className="ending-choices">
                {['Same','Different'].map(option=>
                    <button className="ll-btn secondary" type="button" key={option} disabled={!heard.every(Boolean)}
                        onClick={()=>setAnswer(option)}>{option}</button>
                )}
            </div>
            <button type="button" className="ll-link" onClick={()=>setAnswer('Show')}>Show words</button>
        </>}
    </>;
}

// Keep this comparison independent of placement and the learner's profile.
// Remounting Pair also clears playback state and closes the previous example.
export default function FrenchEndings() {
    const [index, setIndex] = useState(0);
    const title = useRef(null);
    const last = index===frenchEndings.length-1;
    function next() {
        stopExample();
        setIndex(last?0:index+1);
        title.current.focus();
    }
    return <section className="ll-panel ll-endings" aria-labelledby="ending-heading">
        <div className="ll-kicker" id="ending-count"><Ear size={18}/> Pair {index+1} of {frenchEndings.length}</div>
        <h2 tabIndex={-1} ref={title} id="ending-heading" aria-describedby="ending-count">Same last sound?</h2>
        <Pair pair={frenchEndings[index]} key={index} next={next} last={last}/>
    </section>;
}
