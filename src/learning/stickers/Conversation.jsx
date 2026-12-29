import { useRef, useState } from 'react';
import { ChevronDown, Languages, MessageSquarePlus, Send } from 'lucide-react';
import { AccentButtons } from '../components/Input';
import { Line, Listen } from '../Elements';
import { useLearner } from '../useLearner';
import Resident from '../town/Resident';
import { direction, objects, places, question } from './lines';

export function Speech({line,who='Lina',open=false}) {
    const {text,meaning}=line;
    return <div className="sb-speech" role="group" aria-label={who}>
        <div className="sb-byline">
            {who==='Lina' && <Resident portrait person={{index:5}}/>}
            <span>{who}</span>
            <Listen compact text={text}/><Listen compact slow text={text}/>
        </div>
        <p className="sb-line"><Line>{text}</Line></p>
        {open?<p className="sb-meaning">{meaning}</p>:
            <details><summary>Meaning <ChevronDown size={15}/></summary><p>{meaning}</p></details>}
    </div>;
}

function Phrases({asking,thing,insert}) {
    const {lang}=useLearner();
    const lines=asking ? objects.map(item=>question(lang,item)):
        places.map(place=>direction(lang,thing,place,true));
    const [show,setShow]=useState(false);
    return <div className="sb-phrases" role="group" aria-label="Phrases">
        <p>Pick a line to put in your reply. You can edit it before you send.</p>
        {lines.map(({text,meaning})=><div className="sb-option" key={text}>
            <button type="button" onClick={()=>insert(text)}>
                <Line interactive={false}>{text}</Line>
                {show&&<span className="sb-meaning">{meaning}</span>}
            </button>
            <Listen compact text={text}/>
        </div>)}
        <button type="button" className="ll-link" aria-pressed={show} onClick={()=>setShow(!show)}>
            {show?'Hide meanings':'Show meanings'}
        </button>
    </div>;
}

export function Reply({item,asking,feedback,onSend}) {
    const {lang,language}=useLearner();
    const [draft,set]=useState('');
    const [panel,toggle]=useState();
    const input=useRef(null);
    function choose(text) {
        toggle();
        set(text);
        input.current.focus();
    }
    function insert(letter) {
        const {selectionStart:start,selectionEnd:end}=input.current;
        if(draft.length-(end-start)>=160) return;
        set(draft.slice(0,start)+letter+draft.slice(end));
        input.current.focus();
        requestAnimationFrame(()=>input.current?.setSelectionRange(start+1,start+1));
    }
    function submit(event) {
        event.preventDefault();
        if(!draft.trim()) return;
        toggle();
        const response=onSend(draft.trim());
        if(!response.clarify) set('');
        input.current?.blur();
    }
    return <form className="ll-response sb-reply" onSubmit={submit}>
        <label htmlFor="sb-reply">
            {asking?'Ask Lina in ':feedback?'Try again in ':'Reply in '}{language.name}
        </label>
        <div className="ll-answer-line">
            <input id="sb-reply" ref={input} value={draft} maxLength={160} lang={lang}
                autoComplete="off" spellCheck={false} autoCapitalize="off" autoCorrect="off"
                enterKeyHint="send" onChange={e=>set(e.target.value)}/>
            <button className="ll-btn" type="submit" disabled={!draft.trim()}>
                Send <Send size={16} aria-hidden="true"/>
            </button>
        </div>
        <div className="sb-tools">
            <button className="ll-link" type="button" aria-expanded={panel==='phrases'}
                onClick={()=>toggle(panel==='phrases'?undefined:'phrases')}>
                <MessageSquarePlus size={17}/> {panel==='phrases'?'Hide phrases':'Choose a phrase'}</button>
            <button className="ll-link" type="button" aria-expanded={panel==='letters'}
                onClick={()=>toggle(panel==='letters'?undefined:'letters')}><Languages size={17}/> Accents</button>
        </div>
        {panel==='letters' && <AccentButtons insert={insert}/>}
        {panel==='phrases' && <Phrases asking={asking} thing={item} insert={choose}/>}
    </form>;
}

export function Clue({line,show,onHear,onRead}) {
    const [failed,setFailed]=useState(false);
    function heard() {
        setFailed(false);
        onHear();
    }
    return <div className="sb-speech" role="group" aria-label="Lina’s clue">
        <div className="sb-byline">
            <Resident portrait person={{index:5}}/><span>Lina</span>
            <Listen text={line.text} onPlay={heard} unavailable={()=>setFailed(true)}/>
            <Listen compact slow text={line.text} onPlay={heard} unavailable={()=>setFailed(true)}/>
        </div>
        {failed && <p role="status" className="sb-audio-failed">Can’t play this clue here. You can read it below.</p>}
        <button className="ll-link" type="button" aria-expanded={show} onClick={onRead}>
            {show?'Hide clue':'Read clue'} <ChevronDown size={16}/>
        </button>
        {show && <>
            <p className="sb-line"><Line>{line.text}</Line></p>
            <details><summary>Meaning <ChevronDown size={15}/></summary><p>{line.meaning}</p></details>
        </>}
    </div>;
}
