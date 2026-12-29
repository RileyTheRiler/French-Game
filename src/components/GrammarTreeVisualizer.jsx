import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Network } from 'lucide-react';
import { SENTENCE_BLUEPRINTS } from '../data/sentenceBlueprints';
import { stopExample } from '../learning/courseAudio';
import Words from '../pronunciation/Words';
import FrenchAudioButton from './FrenchAudioButton';
import './GrammarTreeVisualizer.css';

// Mark only the French fragments in an English explanation for the word inspector.
function Note({ children }) {
    return children.split(/‹([^›]+)›/u).map((text, i) => i % 2
        ? <strong key={i}><Words>{text}</Words></strong>
        : text);
}

function Tree({ structure }) {
    // Keep the same reading order when the branches turn into a vertical tree.
    return <section className="bp-tree" aria-label="Sentence structure">
        <h3>{structure.label}</h3>
        <ol role="list" className="bp-branches">
            {structure.children.map(group => (
                <li key={group.type} className="bp-group" data-tone={group.color}>
                    <h4>{group.label}</h4>
                    <ol role="list" aria-label={group.label}>
                        {group.children.map((part, index) => (
                            <li className="bp-piece" key={index} data-tone={part.color}>
                                <span className="bp-tag">{part.label}</span>
                                <strong><Words>{part.text}</Words></strong>
                                {part.note && <span className="bp-detail"><Note>{part.note}</Note></span>}
                            </li>
                        ))}
                    </ol>
                </li>
            ))}
        </ol>
    </section>;
}

function Model({ example, headingRef }) {
    return <div className="bp-model">
        <div className="bp-line">
            <h2 ref={headingRef} tabIndex="-1" lang="fr"><Words>{example.sentence}</Words></h2>
            <FrenchAudioButton text={example.sentence} label="Listen to the sentence" />
        </div>
        <p>{example.translation}</p>
    </div>;
}

function focusLine(element) {
    element.focus({preventScroll:true});
    element.scrollIntoView({block:'start'});
}

function TryChange({ change, headingRef, onBack }) {
    const [show, setShow] = useState(false);
    const answer = useRef(null);
    const prompt = useRef(null);
    useLayoutEffect(() => {
        if (show) focusLine(answer.current);
    }, [show]);

    return <section className="bp-try" aria-labelledby="bp-turn">
        <h2 id="bp-turn" tabIndex="-1" ref={headingRef}>{change.title}</h2>
        <p>{change.prompt}</p>
        <details>
            <summary>Word help</summary>
            {change.hints.map(([word, meaning]) => <p key={word}><strong><Words>{word}</Words></strong> · {meaning}</p>)}
        </details>
        <label htmlFor="bp-draft">Say your line, or write it here</label>
        <textarea ref={prompt} id="bp-draft" lang="fr" rows={2} autoComplete="off" spellCheck={false}
            aria-describedby="bp-private" />
        <p id="bp-private">Your draft clears when you leave this turn. There’s no score.</p>
        {!show && <button type="button" className="bp-act" onClick={() => setShow(true)}>Show an example</button>}
        {show && <>
            <Model example={change} headingRef={answer} />
            <p className="bp-note">{change.check} You may have found another way to say it.</p>
            <button className="bp-link" type="button" onClick={() => {
                stopExample();
                setShow(false);
                focusLine(prompt.current);
            }}>Cover the example and edit</button>
        </>}
        <button type="button" className="bp-link" onClick={onBack}>
            <ArrowLeft aria-hidden="true" size={18} /> Back to the tree
        </button>
    </section>;
}

export default function GrammarTreeVisualizer() {
    const [view,setView] = useState({item:SENTENCE_BLUEPRINTS[0],trying:false});
    const {item,trying} = view;
    const heading = useRef(null);
    const selected = useRef(null);
    const move = useRef(false);
    useLayoutEffect(() => {
        if (move.current) {
            move.current=false;
            focusLine(heading.current);
        }
    },[view]);
    useEffect(() => () => stopExample(),[]);

    function open(next, practice = false) {
        stopExample();
        move.current=true;
        setView({item:next, trying:practice});
    }

    return <main id="main-content" tabIndex="-1" className="bp-lab" data-explicit-words="">
        <header>
            <h1><Network aria-hidden="true" /> Sentence Architects</h1>
            {!trying && <p>Choose a line to see how it fits together. Select a French word for its sounds.</p>}
        </header>
        {!trying && <div className="bp-picker" role="group" aria-label="Blueprints">
            {SENTENCE_BLUEPRINTS.map((choice,i) => (
                <button type="button" key={choice.id} ref={item===choice ? selected : null}
                    aria-pressed={item===choice}
                    aria-labelledby={choice.id+'-phrase'} aria-describedby={choice.id+'-meaning'}
                    onClick={() => open(choice)}>
                    <span className="bp-count">{i+1} · {choice.level}</span>
                    <strong lang="fr" id={choice.id+'-phrase'}><Words interactive={false}>{choice.sentence}</Words></strong>
                    <span id={choice.id+'-meaning'}>{choice.translation}</span>
                </button>
            ))}
        </div>}
        {trying ? <TryChange change={item.change} headingRef={heading} onBack={() => open(item)} /> :
            <article key={item.id} className="bp-study">
                <Model example={item} headingRef={heading} />
                <Tree structure={item.structure} />
                <p className="bp-note"><Note>{item.explanation}</Note></p>
                <div className="bp-actions">
                    <button type="button" className="bp-act" onClick={() => open(item,true)}>
                        Try a new line <ArrowRight aria-hidden="true" size={18}/>
                    </button>
                    <button type="button" className="bp-link" onClick={() => focusLine(selected.current)}>
                        Choose another sentence
                    </button>
                </div>
            </article>
        }
    </main>;
}
