import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, BookPlus, EyeOff, PencilLine } from 'lucide-react';
import { normalizeText } from '../../utils/textMatching';
import { analyzeText } from '../../utils/textAnalysis';
import Explanation from '../../pronunciation/Explanation';
import { withExamples } from '../lessonNotes';
import Words from '../../pronunciation/Words';
import { stopExample } from '../courseAudio';
import { coverWord, readable, readingWords } from './passage';
import RecallWord from './RecallWord';
import ReadAloud from './ReadAloud';

function Prompt({ passage, lang }) {
    const [open,show]=useState(false);
    const [,question,answer,,,note]=passage;
    return <div className="rp-prompt">
        <strong>{question}</strong>
        <p>Find your evidence in the text. Tell someone what you found.</p>
        <button className="ll-link" type="button" onClick={()=>show(!open)} aria-expanded={open}>
            {open?'Hide answer':'Show an answer'}
        </button>
        {open && <div><p><strong>{answer}</strong></p>{note && <p><Explanation item={withExamples({why:note})} lang={lang}/></p>}</div>}
    </div>;
}

function WordNotes({ word, entries, examples, add, lang }) {
    return <>
        {Boolean(entries?.matches.length) && <div className="rp-list">
            <h3>In your vocabulary</h3>
            {entries.matches.map((row,i)=><p key={i}>
                {row.english}
                <small>Review level {row.level || 1}</small>
            </p>)}
        </div>}
        {Boolean(examples?.length) && <div className="rp-list">
            <h3>From the course</h3>
            {examples.map(({answer,meaning},i)=><p key={i}><strong>
                <Words lang={lang}>{answer}</Words>
            </strong> · {meaning}</p>)}
        </div>}
        {entries?.matches.length || examples?.length ?
            <p className="rp-note">A word can have other meanings here.</p> :
            <p className="rp-note">No match in this list. You can still explore the sounds and practise the word.</p>}
        {add && !entries && <button className="ll-btn secondary" type="button" onClick={()=>add(word)}>
            <BookPlus size={19}/>Add to vocabulary
        </button>}
    </>;
}

function ReadingText({text,lang,inspect,stateOf,cover}) {
    const paper=useRef(null);
    useLayoutEffect(()=>{
        const current=paper.current;
        function select(event) {
            const word=event.target.dataset?.pronounce;
            if (!word) return;
            inspect(word);
            if (event.type==='lingolift:cover-word') {
                stopExample();
                cover(true);
            }
        }
        current.addEventListener('lingolift:select-word',select);
        current.addEventListener('lingolift:cover-word',select);
        return ()=>{
            current.removeEventListener('lingolift:select-word',select);
            current.removeEventListener('lingolift:cover-word',select);
        };
    },[inspect,cover]);
    return <div ref={paper} className="rp-lines" data-passage="" data-word-recall="">
        <Words lang={lang} includeWord={readable} wordState={stateOf}>{text}</Words>
    </div>;
}

export default function Paper({ pages, index, sample, lang, collection, examples, edit, turn }) {
    const article=useRef(null);
    const text=pages[index];
    const choices=useMemo(()=>{
        const forms=new Map();
        for (const {word} of readingWords(text)) {
            const key=normalizeText(word);
            if (!forms.has(key)) forms.set(key,word);
        }
        return [...forms.values()];
    },[text]);
    const listed=useMemo(()=>{
        const found=new Map();
        if (collection) for (const part of analyzeText(text,collection.vocabulary)) {
            if (part.matches) found.set(normalizeText(part.text),part);
        }
        return found;
    },[text,collection]);
    const [focus,choose]=useState(()=>choices.find(w=>w.length>=4)??choices[0]);
    const [hidden,cover]=useState(false);
    const key=focus?normalizeText(focus):'';
    const selected=choices.find(w=>normalizeText(w)===key);
    const local=!sample;
    const gap=hidden && coverWord(text,focus);
    function begin(flag) {
        stopExample();
        cover(flag);
    }
    useLayoutEffect(()=>{
        const node=article.current;
        node.focus({preventScroll:true});
        node.scrollIntoView({block:'start'});
    },[hidden]);
    function stateOf(word) {
        const form=normalizeText(word);
        if (key===form) return 'active';
        return listed.get(form)?.status;
    }
    const heading=sample?sample.title:'Your text';
    return <div className="rp-reading" data-private-reading={local?'':undefined}>
        <div className="rp-main">
            <div className="rp-top">
                <h2 ref={article} tabIndex={-1}>{hidden?'Read around the gap':heading}</h2>
                {!hidden && <button type="button" className="ll-link" onClick={edit}>
                    {sample?<><ArrowLeft size={17}/>Choose text</>:<><PencilLine size={17}/>Edit text</>}
                </button>}
            </div>
            {hidden ? <>
                <p>{gap.count>1?`The same word fills all ${gap.count} gaps.`:'Which word fits here?'} Try it aloud first.</p>
                <div className="rp-lines" lang={lang} data-covered="">{gap.text}</div>
            </> : <>
                <p className="rp-note">Hover to see how a word sounds. Tap or press Enter to select it. Use the arrow keys to move between words.</p>
                <ReadingText text={text} lang={lang} inspect={choose} stateOf={stateOf} cover={cover}/>
                {collection && <p className="rp-key">
                    <span data-word-state="learning">In review</span>
                    <span data-word-state="known">Review level 5+</span>
                    <span data-word-state="active">Selected</span>
                </p>}
                {pages.length>1 && <div className="rp-turn">
                    <button type="button" className="ll-link" disabled={!index} onClick={()=>turn(index-1)}>
                        <ArrowLeft size={17}/>Previous page
                    </button>
                    <strong>{index+1} / {pages.length}</strong>
                    <button type="button" className="ll-link" disabled={index===pages.length-1} onClick={()=>turn(index+1)}>
                        Next page <ArrowRight size={17}/>
                    </button>
                </div>}
                <ReadAloud text={text} lang={lang} local={local}/>
                {local?<p className="rp-note">Your text plays with saved audio or an installed voice. Leaving this reader clears the text.</p>:
                    <Prompt passage={sample.read} lang={lang}/>}
            </>}
        </div>
        {hidden?<RecallWord word={focus} lang={lang} local={local} finish={()=>begin(false)}/> :
            <div className="rp-side">
                {selected?<><label>Selected word
                    <select ref={collection?.selection} lang={lang} value={selected} onChange={event=>choose(event.target.value)}>
                        {choices.map(word=><option key={word} value={word}>{word}</option>)}
                    </select>
                </label>
                <button className="ll-btn" type="button" onClick={()=>begin(true)}>
                    <EyeOff size={18}/>Cover this word
                </button>
                <WordNotes lang={lang} word={focus} entries={listed.get(key)}
                    examples={examples.get(key)} add={collection?.add}/>
                {collection?.added===focus && collection?.notice}
                </> : <p>No words to practise on this page. Try a word of up to 80 letters in the Latin alphabet.</p>}
            </div>}
    </div>;
}
