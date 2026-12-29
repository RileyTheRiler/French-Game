import { useRef, useState } from 'react';
import { ArrowRight, ChevronDown, MessageCircle } from 'lucide-react';
import { Line, Listen } from '../Elements';
import { useLearner } from '../useLearner';
import AccentKeys from '../components/AccentKeys';
import { stopExample } from '../courseAudio';
import Resident from '../town/Resident';
import { askFor, tellLina } from './messages';

export function Message({text,meaning,by,listenFirst=false}) {
    const [open,read]=useState(!listenFirst);
    return <div className="gd-speech" role="group" aria-label={by}>
        <div className="gd-sender">
            {by==='Lina' && <Resident portrait person={{index:5}}/>}
            <strong>{by}</strong>
            <Listen compact text={text}/>
            <Listen compact slow text={text}/>
            {listenFirst && <button type="button" className="ll-link" aria-expanded={open}
                onClick={()=>read(!open)}>{open?'Hide text':'Read message'}</button>}
        </div>
        {open && <>
            <strong className="gd-utterance"><Line>{text}</Line></strong>
            {meaning && <details><summary>Meaning <ChevronDown size={15}/></summary><p>{meaning}</p></details>}
        </>}
    </div>;
}

function Model({text,label,send}) {
    return <div className="gd-model">
        <div><strong><Line>{text}</Line></strong><Listen compact text={text}/></div>
        <button className="ll-btn secondary" type="button" onClick={send}>{label}<ArrowRight size={16}/></button>
    </div>;
}

function Examples({asking,words,game,send}) {
    const [visible,set]=useState(false);
    const ask=()=>send({type:'ask',guided:true});
    return <div className="gd-examples">
        <button className="ll-link" type="button" onClick={()=>set(!visible)} aria-expanded={visible}>
            <MessageCircle size={19}/>{visible?'Hide examples':asking?'Use an example':'Show short messages'}
        </button>
        {visible && (asking?<>
            <Model text={words.ask} label="Ask in one word" send={ask}/>
            <Model text={words.question(game.target)} label="Ask about the object" send={ask}/>
        </>:<>
            <p>Choose one message. Lina will look where you tell her.</p>
            {game.options.map((place,i)=><Model key={place} text={words.tell(place)}
                label={'Send message '+(i+1)} send={()=>send({type:'tell',place})}/>)}
        </>)}
    </div>;
}

export function AccentFeedback({words}) {
    return <>Check the accents. Compare with <strong><Line>{words}</Line></strong>.</>;
}

export function SaySomething({game,send,words}) {
    const {lang,language}=useLearner();
    const asking=game.phase==='ask';
    const [draft,write]=useState('');
    const [error,feedback]=useState('');
    const input=useRef(null);
    const id=asking?game.target:game.selected;
    const notes={
        empty:asking?'Try a question, or ask with an example.':'Name a place, or choose a short message.',
        other:'This round is about the '+words.name(id)+'. Try again with that object.',
        unknown:asking?'Mum didn’t catch that. Try just the word for “where”, or see two examples.':
            'Lina is waiting. Try a short phrase with one place, or choose a message.'
    };
    function edit(text) {
        write(text);
        feedback('');
    }
    function insert(char) {
        const node=input.current;
        node.setRangeText(char,node.selectionStart,node.selectionEnd,'end');
        edit(node.value);
        node.focus();
    }
    function submit(event) {
        event.preventDefault();
        stopExample();
        const result=asking?askFor(lang,id,draft):tellLina(lang,id,draft);
        if (result.status==='asked' || result.status==='named') {
            send({type:'ask',guided:result.status==='named'});
        } else if (result.place) {
            feedback('');
            send({type:'tell',place:result.place,correction:result.correction});
        } else {
            feedback(result.correction?<AccentFeedback words={result.correction}/>:notes[result.status]);
            input.current.focus();
        }
    }
    return <div className="gd-write">
        <p>{asking?'Try asking where the '+words.name(id)+' is. Even one word can work.':
            'Say where you put it. A short phrase will do.'} You can speak first, then type or choose an example.</p>
        <form onSubmit={submit}>
            <label>{asking?'Your question':'Your message'} in {language.name}
                <input ref={input} lang={lang} value={draft} onChange={event=>edit(event.target.value)}
                    autoComplete="off" autoCorrect="off" spellCheck="false" maxLength={180}/>
            </label>
            <details className="gd-accents"><summary>Accents <ChevronDown size={16}/></summary>
                <AccentKeys spaced lang={lang} insert={insert}/>
            </details>
            <p role="status">{error}</p>
            <button className="ll-btn" type="submit">{asking?'Ask Mum':'Tell Lina'}<ArrowRight size={18}/></button>
        </form>
        <Examples asking={asking} words={words} game={game} send={send}/>
        <small>Only a few phrasings work here. No microphone or score. Your words stay in this game.</small>
    </div>;
}
