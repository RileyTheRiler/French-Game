import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Check, ArrowLeft, ArrowRight, BookOpen, CircleHelp, ListChecks, RotateCcw, Keyboard } from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import { useVocabulary } from '../context/VocabularyContext';
import { topicName } from '../services/AdaptiveLearningEngine';
import { recognitionItems, recognitionResult } from '../data/recognition';
import { stopExample } from '../learning/courseAudio';
import { checkAnswer, normalize } from '../learning/model';
import { SpokenForm, VerbAccents, VerbInput } from './FrenchForm';
import './recognition.css';

const labels={matched:'Matched',other:'Different choice',unsure:'Unsure'};
const accents=['é','è','ê','à','ç','ô','œ','î','ï','û','ù'];

function Example({word}) {
    return <div className="rc-example">
        <SpokenForm text={word.example.french}/>
        <p>{word.example.english}</p>
    </div>;
}

function Progress({index,total,title}) {
    return <div className="rc-progress">
        <div className="rc-row">
            <strong>{title}</strong>
            <span>{index+1} of {total}</span>
        </div>
        <progress value={index+1} max={total} aria-label={title+' progress'}/>
    </div>;
}

function Question({row,total,index,next}) {
    const feedback=useRef(null);
    const {word,options}=row;
    const [answer,setAnswer]=useState(undefined);
    const pending=answer===undefined;
    const correct=answer===word.english;
    function select(option) {
        if(!pending) return;
        stopExample();
        setAnswer(option);
    }
    useEffect(()=>{
        if(!pending) feedback.current?.focus();
    },[pending]);
    return <>
        <Progress index={index} total={total} title="Recognise the meaning"/>
        <div className="rc-card">
            <div className="rc-word"><SpokenForm text={word.french}/></div>
            <h2 id="rc-meaning">Which meaning fits?</h2>
            <div className="rc-options" role="group" aria-labelledby="rc-meaning">
                {options.map(meaning=><button type="button" className="rc-choice" key={meaning}
                    aria-pressed={answer===meaning} disabled={!pending} onClick={()=>select(meaning)}
                    data-state={pending?'':meaning===word.english?'matched':meaning===answer?'other':''}>
                    {meaning}
                    {!pending&&meaning===word.english&&<Check size={18}/>}
                </button>)}
            </div>
            {pending?<button className="rc-link" type="button" onClick={()=>select(null)}>
                <CircleHelp size={18}/>I’m not sure
            </button>:<>
                <div className="rc-feedback" ref={feedback} tabIndex={-1}>
                    <h3>{correct?'That matches.':answer===null?'Here’s the meaning.':'Compare the meanings.'}</h3>
                    <p>{answer!==null&&!correct&&<>You chose <b>{answer}</b>. </>}This card means <b>{word.english}</b>.</p>
                    <Example word={word}/>
                </div>
                <button className="rc-btn" type="button" onClick={()=>next(answer)}>
                    {index===total-1?'Review my answers':'Next word'}<ArrowRight size={17}/>
                </button>
            </>}
        </div>
    </>;
}

// This second pass has no scoring effect. The learner has just seen the
// answers, and a different translation can also be perfectly reasonable.
function Recall({word,index,total,advance,exit}) {
    const field=useRef(null);
    const feedback=useRef(null);
    const [draft,setDraft]=useState('');
    const [result,setResult]=useState(null);
    useEffect(()=>{
        if(result) feedback.current?.focus();
    },[result]);
    return <>
        <Progress index={index} total={total} title="Try from memory"/>
        <form className="rc-card" onSubmit={event=>{
            event.preventDefault();
            if (normalize(draft) && !result) setResult(checkAnswer({answer:word.french},draft));
        }}>
            <div>
                <p className="rc-kicker">{topicName(word.category)}</p>
                <h2 className="rc-recall">{word.english}</h2>
                <p>Write the French form from the card. Include the article if it had one.</p>
            </div>
            <VerbInput label="French from memory" value={draft} change={setDraft} inputRef={field} disabled={!!result}/>
            {result?<>
                <div className="rc-feedback" ref={feedback} tabIndex={-1}>
                    <h3>{result==='correct'?'Matches the card':result==='accent'?'Look at the accents':'Compare with this card'}</h3>
                    <SpokenForm text={word.french}/>
                    {result==='different'&&<p>Other translations may work for a different context.</p>}
                    <Example word={word}/>
                </div>
                <button type="button" className="rc-btn" onClick={advance}>{index===total-1?'Finish recall':'Next form'}<ArrowRight size={17}/></button>
            </>:<>
                <VerbAccents field={field} change={setDraft} letters={accents}/>
                <div className="rc-row">
                    <button className="rc-btn" type="submit" disabled={!normalize(draft)}>Check form</button>
                    <button className="rc-link" type="button" onClick={()=>setResult('model')}>Show model</button>
                </div>
            </>}
        </form>
        <button className="rc-link" type="button" onClick={exit}><ArrowLeft size={17}/>Back to results</button>
    </>;
}

function Results({result,first,recall,again,practised}) {
    const {stats}=useProgress();
    const {vocabulary}=useVocabulary();
    const {summary,priority,answers}=result;
    const topic=priority.find(word=>vocabulary.some(w=>w.category===word.category))?.category;
    const another=summary.matched===summary.totalQuestions;
    const different=summary.totalQuestions-summary.matched-summary.unsure;
    return <>
        <section className="rc-card">
            <p className="rc-kicker"><ListChecks size={17}/>Recognition results</p>
            <h2 className="rc-recall">{summary.matched} of {summary.totalQuestions} meanings matched</h2>
            <p>{summary.unsure} unsure · {different} different {different===1?'choice':'choices'}</p>
            <p>This shows which French words you recognised among four choices. Your starting stage and language progress stay the same.</p>
            <div className="rc-note">
                <h3>{practised?'Try the words another day':'Can you recall three of them?'}</h3>
                <p>{another?'Try three words from this round.':'Try uncertain words first.'} You just saw the answers, so this is a quick practice round. It carries no score.</p>
                <button className="rc-btn" type="button" onClick={recall}><Keyboard size={18}/>Try from memory</button>
            </div>
            <div className="rc-row">
                {topic&&<Link className="rc-link" to={'/game/flashcards?topic='+encodeURIComponent(topic)}>
                    <BookOpen size={18}/>Practise {topicName(topic)}
                </Link>}
                <button type="button" className="rc-link" onClick={again}><RotateCcw size={17}/>New sample</button>
            </div>
            <p className="rc-small">{first?'The first sample sets a minimum for starter game points. Existing points are kept.':'Replays keep your original game points.'} Game points have no bearing on your language level.</p>
        </section>
        <section className="rc-card">
            <h2>All nine words</h2>
            {answers.map(({word,selected,state})=><details key={word.id}>
                <summary><span>{word.english}</span><span className="rc-status" data-state={state}>{labels[state]}</span></summary>
                {state==='other'&&<p>You chose {selected}.</p>}
                <SpokenForm text={word.french}/>
                <Example word={word}/>
            </details>)}
        </section>
        <div className="rc-row">
            {!stats.learningProfile?.completed&&<Link to="/profile-quiz" className="rc-link">Practice preferences<ArrowRight size={17}/></Link>}
            <Link to="/learn" className="rc-link">Your practice plan<ArrowRight size={17}/></Link>
            <Link to="/french" className="rc-btn">French collection<ArrowRight size={17}/></Link>
        </div>
    </>;
}

export default function PlacementQuiz() {
    const {stats,applyPlacementResult}=useProgress();
    const [items,setItems]=useState(()=>recognitionItems());
    const [answers,setAnswers]=useState([]);
    const [first,setFirst]=useState(!stats.placementComplete);
    const [practice,setPractice]=useState(null);
    const [practised,setPractised]=useState(false);
    const title=useRef(null);
    const index=answers.length;
    const result=index===items.length?recognitionResult(items,answers):null;
    useEffect(()=>{
        window.scrollTo(0,0);
        title.current?.focus({preventScroll:true});
        return ()=>stopExample();
    },[index,practice]);

    function next(answer) {
        const responses=[...answers,answer];
        if (responses.length===items.length&&first) {
            applyPlacementResult(recognitionResult(items,responses).summary);
        }
        setAnswers(responses);
    }
    function again() {
        setFirst(false);
        setPractised(false);
        setItems(recognitionItems());
        setAnswers([]);
    }
    return <main className="rc-wrap" id="main-content" data-explicit-words="" tabIndex={-1}>
        <Link className="rc-link" to="/french"><ArrowLeft size={17}/>French collection</Link>
        <div>
            <h1 ref={title} tabIndex={-1}>French vocabulary check</h1>
            {!result&&<p>Choose the meanings of nine words. Review each one with an example, then try writing three from memory.</p>}
        </div>
        {!result?<Question key={index} row={items[index]} total={items.length} index={index} next={next}/>:
            practice!==null?<Recall key={practice} word={result.priority[practice]} index={practice} total={3}
                advance={()=>{
                    if (practice===2) {
                        setPractised(true);
                        setPractice(null);
                    } else setPractice(practice+1);
                }} exit={()=>setPractice(null)}/>:
                <Results result={result} first={first} practised={practised} again={again} recall={()=>setPractice(0)}/>}
    </main>;
}
