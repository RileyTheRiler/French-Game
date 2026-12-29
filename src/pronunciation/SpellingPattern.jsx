import SoundPrediction from './SoundPrediction';
import { useId, useLayoutEffect, useRef, useState } from 'react';
import { ChevronDown, Volume2 } from 'lucide-react';
import { numberPattern, spellingPattern } from './spellingPatterns';

// Keep the tiles still during previews. Only a deliberate expansion
// should bring more of the comparison into view.
function reveal(currentTarget) {
    const panel=currentTarget.closest('.sound-popover');
    if (!panel) {
        currentTarget.scrollIntoView({block:'nearest',inline:'nearest'});
        return;
    }
    const bounds=panel.getBoundingClientRect();
    const list=currentTarget.getBoundingClientRect();
    // Make room for the last row, or start at the summary if the list
    // is taller than the entire panel at the reader’s chosen text size.
    const room=list.top-bounds.top-10;
    const below=list.bottom-bounds.bottom+10;
    panel.scrollTop+=Math.max(0,Math.min(room,below));
}

function Examples({lang,pattern,play,source,nearby}) {
    const id=useId();
    const [expanded,toggle]=useState(false);
    const group=useRef(null);
    useLayoutEffect(()=>{
        if (expanded && group.current) reveal(group.current);
    },[expanded]);
    const {letters,models,note,number}=pattern;
    return <div ref={group} className="sound-study">
    <details className={number?'sound-number':'sound-pattern'} onToggle={e=>toggle(e.currentTarget.open)}>
        <summary>
            {number ? <span>Hear <b lang="fr">{number}</b> three ways</span> :
                <span>Compare <b lang={lang}>{letters}</b> across words</span>}
            <ChevronDown size={17} aria-hidden="true"/>
        </summary>
        <div className="sound-pattern-body">
            {models.map(({word,before,letters:marked,after,sounds},i)=>
                <button key={word} type="button" lang={lang} aria-label={word}
                    aria-describedby={id+i} onClick={()=>play(word)}>
                    <Volume2 size={16} aria-hidden="true"/>
                    <span>{before}<b>{marked}</b>{after}</span>
                    <span id={id+i} className="ipa" lang={sounds.length?lang+'-fonipa':'en'}>
                        {sounds.length?sounds.map(sound=>'/'+sound+'/').join(' '):'silent'}
                    </span>
                </button>
            )}
            <p>{note}</p>
        </div>
    </details>
    {expanded && !number && <SoundPrediction lang={lang} source={source} nearby={nearby} pattern={pattern} play={play}/>}
    </div>;
}

export default function SpellingPattern({lang,part,play,source,nearby}) {
    const ending=numberPattern(lang,source,part);
    const across=spellingPattern(lang,part);
    return <>
        {ending && <Examples pattern={ending} lang={lang} play={play}/>}
        {across && <Examples pattern={across} lang={lang} play={play} source={source} nearby={nearby}/>}
    </>;
}
