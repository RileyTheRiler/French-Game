import { useRef, useState } from 'react';
import { ArrowRight, RotateCcw, Undo2 } from 'lucide-react';
import { shuffle } from '../model';
import { articleCue } from '../recallCue';
import { sentenceWords } from '../course';
import { useLearner } from '../useLearner';
import { Line } from '../Elements';

const accents = {
    fr: 'éèêëàâçîïôùûüœ’',
    es: 'áéíóúñü¿¡'
};

export function AccentButtons({ insert }) {
    const { lang } = useLearner();
    return <div className="ll-accents" data-language={lang} role="group" aria-label="Accented characters">
        {[...accents[lang]].map(letter => <button type="button" lang={lang} key={letter}
            onPointerDown={e => e.preventDefault()} onClick={() => insert(letter)}>{letter}</button>)}
    </div>;
}

export function ResponseField({ item, submit }) {
    const { lang, language } = useLearner();
    const [input, setInput] = useState('');
    const field = useRef(null);
    const long = item.kind==='fix' || item.kind==='everyday';
    const vocabulary = item.kind==='recall' && !!item.meaning;
    const article = vocabulary && articleCue(item.answer);
    function insert(char) {
        const element = field.current;
        const start = element.selectionStart;
        const end = element.selectionEnd;
        setInput(input.slice(0,start) + char + input.slice(end));
        element.focus();
        requestAnimationFrame(() => element.setSelectionRange(start+1, start+1));
    }
    return <form className="ll-response" onSubmit={event => { event.preventDefault(); if (input.trim()) submit(input); }}>
        <label htmlFor="response">{long ? 'Write the sentence' : 'Your answer'} in {language.name}{article ? ' · Include the article for “'+article+'”' : ''}</label>
        <div className="ll-answer-line">
            <input id="response" ref={field} maxLength={320} autoComplete="off" autoCapitalize="off" autoCorrect="off"
                spellCheck={false} lang={lang} enterKeyHint="done" value={input} onChange={e => setInput(e.target.value)} />
            <button type="submit" className="ll-btn" disabled={!input.trim()}>Check <ArrowRight size={18}/></button>
        </div>
        <AccentButtons insert={insert}/>
        {vocabulary && <div className="ll-compare-word">
            <span>Trying a different translation?</span>
            <button type="button" className="ll-link" disabled={!input.trim()} onClick={()=>submit(input,'compare')}>
                Compare without scoring
            </button>
        </div>}
    </form>;
}

export function Options({ options, target = false, submit }) {
    const [choices] = useState(() => shuffle(options));
    return <div className="ll-options">
        {choices.map((option,i) => <button className="ll-choice" key={option} type="button" data-answer={i}
            onClick={() => submit(option)}>
            <b aria-hidden="true">{'ABCD'[i]}</b>
            <span>{target ? <Line interactive={false}>{option}</Line> : option}</span>
            <ArrowRight size={17} aria-hidden="true"/>
        </button>)}
    </div>;
}

function scrambled(item) {
    const tokens = (item.parts ? item.options : sentenceWords(item.answer)).map((word, i) => ({ word, i }));
    const result = shuffle(tokens);
    if (result.length>1 && result.every(({word},j) => tokens[j].word===word)) result.push(result.shift());
    return result;
}

export function SentenceTiles({ item, submit }) {
    const [tiles] = useState(() => scrambled(item));
    const required=item.parts?.length ?? tiles.length;
    const [chosen, setChosen] = useState([]);
    return <div className="ll-tiles">
        <div className="ll-built" role="group" aria-label="Your sentence">
            {chosen.length===0 && <span>{item.parts ? (required===1?'Choose one word.':'Choose '+required+' pieces in order.') :
                'Choose words below to build the sentence.'}</span>}
            {chosen.map(tile => <button key={tile.i} type="button" onClick={() => setChosen(chosen.filter(t => t!==tile))}
                aria-label={'Remove ' + tile.word}><Line interactive={false}>{tile.word}</Line></button>)}
        </div>
        <div className="ll-pool" role="group" aria-label="Available words">
            {tiles.map(tile => <button type="button" key={tile.i} disabled={chosen.includes(tile) || chosen.length>=required}
                onClick={() => setChosen([...chosen,tile])}><Line interactive={false}>{tile.word}</Line></button>)}
        </div>
        <div className="ll-row ll-spread">
            <div className="ll-row">
                <button type="button" className="ll-link" disabled={!chosen.length} onClick={() => setChosen(chosen.slice(0,-1))}><Undo2 size={17}/> Undo</button>
                <button type="button" className="ll-link" disabled={!chosen.length} onClick={() => setChosen([])}><RotateCcw size={17}/> Clear</button>
            </div>
            <button type="button" className="ll-btn" disabled={chosen.length!==required}
                onClick={() => submit(chosen.map(t => t.word).join(' '))}>Check <ArrowRight size={18}/></button>
        </div>
    </div>;
}
