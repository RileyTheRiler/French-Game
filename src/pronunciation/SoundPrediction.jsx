import { useId, useLayoutEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Sparkles, Volume2 } from 'lucide-react';
import { shuffle } from '../learning/model';
import { stopExample } from '../learning/courseAudio';
import { predictionItems } from './predictions';
import { analyzeWord } from './analyze';
import { canPreview } from './hover';

function Mark({item,lang}){
    return <span lang={lang}>{item.before}<b>{item.letters}</b>{item.after}</span>;
}

function Reading({item,lang}){
    return item.sound?<span className="ipa" lang={lang+'-fonipa'}>
        {item.sounds.map(s=>'/'+s+'/').join(' ')}
    </span>:<>silent</>;
}

// Show the whole word after a choice. The ordinary word panel can
// already contain this game, so keep the map inline instead of opening
// a second dialog. Only an explicit press plays the recording.
function CompareWords({lang,words,play}){
    const [selected,select]=useState(words[0]);
    const [preview,peek]=useState(null);
    const id=useId();
    const show=preview??selected;
    const reading=analyzeWord(show.word,lang);

    return <>
        <div className="sound-try-options" onPointerLeave={()=>peek(null)}>
            {words.map(model=><button type="button" key={model.word}
                aria-label={'Hear '+model.word} aria-controls={id}
                title="Play the word and see all its sounds"
                data-selected={show.word===model.word}
                onPointerMove={e=>{if(canPreview(e)) peek(model);}}
                onFocus={e=>{if(e.target.matches(':focus-visible')){peek(null);select(model);}}}
                onClick={()=>{peek(null);select(model);play(model.word);}}>
                <Volume2 size={16} aria-hidden="true"/><Mark item={model} lang={lang}/>
            </button>)}
        </div>
        <div className="sound-try-map" id={id} aria-live="polite" aria-atomic="true">
            <div><strong lang={lang}>{show.word}</strong>
                <span className="ipa" lang={lang+'-fonipa'}>/{reading.ipa}/</span>
            </div>
            <ul aria-label="Letters and sounds">
                {reading.parts.map((part,i)=><li key={i} data-match={part.letters.toLowerCase()===show.letters.toLowerCase()}
                    data-silent={!part.sound} data-stress={part.stress}>
                    <strong lang={lang}>{part.letters}</strong>
                    <span><Reading item={part} lang={lang}/></span>
                    {part.stress&&<span className="sr-only">stressed vowel</span>}
                </li>)}
            </ul>
            {reading.vowels?.pairs.some(pair=>pair.kind==='finalY') &&
                <small>The final <b lang="es">y</b> sounds like a short <b lang="es">i</b> in the same syllable.</small>}
        </div>
    </>;
}

function Question({lang,item,pattern,last,play,advance}){
    const [guess,pick]=useState(null);
    const [options]=useState(()=>shuffle(pattern.models));
    const {target,meaning,match}=item;
    const right=guess?.word===match.word;
    const box=useRef(null);
    const wordId=useId(),promptId=useId();
    useLayoutEffect(()=>{
        // Focus the prompt or the result after an explicit action. Merely
        // hovering a group or opening a comparison must not move focus.
        const view=box.current;
        view.focus({preventScroll:true});
        const panel=view.closest('.sound-popover');
        const room=Number.parseFloat(getComputedStyle(view).scrollMarginBottom)||0;
        const height=panel?.clientHeight ?? window.innerHeight-room;
        view.scrollIntoView({block:view.offsetHeight>height-24?'start':'nearest'});
    },[guess]);

    return <section ref={box} tabIndex={-1} className="sound-try"
        aria-label={guess?'Sound comparison':'Predict the sound'}
        aria-describedby={wordId+' '+promptId}>
        <div className="sound-try-word" id={wordId}><Mark item={target} lang={lang}/><span>{meaning}</span></div>
        {!guess?<><p id={promptId}>Say the word. Which example has the same sound for <b lang={lang}>{pattern.letters}</b>?
            {options.some(o=>!o.sound)&&' They can be silent.'}</p>
            <div className="sound-try-options">
                {options.map(o=><button type="button" key={o.word} lang={lang} aria-label={o.word}
                    onClick={()=>{stopExample();pick(o);}}>
                    <Mark item={o} lang={lang}/>
                </button>)}
            </div>
        </>:<>
            <p id={promptId}>
                {right?<strong><Check size={17} aria-hidden="true"/> That matches. </strong>:
                    <>In <Mark item={guess} lang={lang}/> the marked part is <Reading lang={lang} item={guess}/>. </>}
                In <Mark item={target} lang={lang}/> the marked part is <Reading lang={lang} item={target}/>, as in <Mark item={match} lang={lang}/>.
            </p>
            <CompareWords lang={lang} words={right?[target,match]:[target,match,guess]} play={play}/>
            <button type="button" className="sound-try-next" onClick={advance}>
                {last?'Finish':'Another word'} <ArrowRight size={16} aria-hidden="true"/>
            </button>
        </>}
    </section>;
}

export default function SoundPrediction({lang,source,nearby,pattern,play}){
    const [round,set]=useState(null);
    const trigger=useRef(null);
    const items=predictionItems(lang,source,nearby,pattern);
    if(!items.length) return null;

    function next(){
        stopExample();
        if(round.length===1){
            set(null);
            trigger.current.focus();
        } else set(round.slice(1));
    }

    return <div className="sound-try-box">
        <button type="button" className="sound-try-open" aria-expanded={!!round} ref={trigger}
            onClick={()=>{stopExample();set(round?null:shuffle(items));}}>
            <Sparkles size={17} aria-hidden="true"/>{round?'Close prediction':'Predict a sound'}
        </button>
        {round&&<Question key={round[0].target.word} lang={lang} item={round[0]} pattern={pattern}
            last={round.length===1} play={play} advance={next}/>}
        {round && source && <p className="sound-source">Original word <strong lang={lang}>{source}</strong></p>}
    </div>;
}
