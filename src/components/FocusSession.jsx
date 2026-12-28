import { useEffect, useRef, useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { ChevronLeft, RotateCw } from 'lucide-react';
import { useVocabulary } from '../context/VocabularyContext';
import { useProgress } from '../context/ProgressContext';
import { getDifficultyConfig } from './ui/DifficultyDial';
import { Button } from './ui/Button';
import { ReviewNote, ReviewWord } from './FrenchReview';
import { FrenchTerms, SpokenForm } from './FrenchForm';
import FrenchReviewTurn from './FrenchReviewTurn';
import FrenchSpeedRound from './FrenchSpeedRound';
import SoundManager from '../utils/SoundManager';
import { grammarExamples } from '../data/grammar';
import { focusModes, focusSummary, focusTurns } from '../data/focus';
import { distinctMeanings } from '../data/meaningChoices';
import { stopExample } from '../learning/courseAudio';

function Revisit({ turn }) {
    if (turn.word) return <ReviewWord word={turn.word}/>;
    const [model,translation,why]=grammarExamples[turn.drill.id];
    return <>
        <SpokenForm text={model}/>
        <p>{translation}</p>
        <p><FrenchTerms text={why}/></p>
    </>;
}

function Results({ mode, summary, again, exit }) {
    const { matches, checked, guided, revisit, bonus }=summary;
    const sprint=mode==='vocabSprint';
    const practice={
        grammarHour:['Try a grammar lesson','/learn/grammar'],
        listeningLab:['Try a dictation','/game/dictation'],
        vocabSprint:['Practise with flashcards','/game/flashcards']
    }[mode];
    return <ReviewNote>
        <p className="text-sm text-teal-200 font-semibold">Round complete</p>
        <h2 className="text-2xl font-bold">
            {sprint?matches+' of '+checked+' choices matched':
                checked?matches+' of '+checked+' correct without help':'Guided practice'}
        </h2>
        {!!guided&&<p>{guided} with the spelling shown. Guided answers leave word reviews unchanged.</p>}
        {sprint&&<p>{summary.untimed?'Untimed practice.':'This round included a time limit.'} Matches leave word reviews unchanged.</p>}
        <p>Round bonus · {bonus} XP before boosts</p>
        {mode==='listeningLab'&&matches>0&&<p>Word reviews · {10*matches} XP before boosts</p>}
        {revisit.length>0&&<section aria-label="Review examples" className="grid gap-4">
            <h3 className="font-bold text-lg">Try these again</h3>
            {revisit.map(turn=><div key={turn.word?.id??turn.drill.id}
                className="grid gap-2 pt-3 border-t border-slate-600"><Revisit turn={turn}/></div>)}
        </section>}
        <div className="grid gap-3 pt-2">
            <Button onClick={again}><RotateCw size={17}/>New round</Button>
            <Link to={practice[1]} className="text-center rounded-xl py-3 bg-teal-950 text-teal-100 font-bold">{practice[0]}</Link>
            <Button variant="outline" onClick={exit}>Back to Focus Training</Button>
        </div>
    </ReviewNote>;
}

function Round({mode,again,exit}) {
    const { vocabulary, getWeightedPracticeWords }=useVocabulary();
    const { addXP, globalDifficulty, recordFocusModeCompletion }=useProgress();
    const sprint=mode==='vocabSprint';
    const [started]=useState(Date.now);
    const [words]=useState(()=>vocabulary.filter(w=>!w.snoozeUntil||w.snoozeUntil<=started));
    const [turns]=useState(()=>focusTurns(mode,words,
        mode==='listeningLab'?getWeightedPracticeWords(vocabulary.length):[],
        getDifficultyConfig(globalDifficulty).numOptions));
    const [answers,setAnswers]=useState([]);
    const [result,setResult]=useState(null);
    const submitted=useRef(-1);
    useEffect(()=>()=>stopExample(),[]);

    function advance(response) {
        const index=answers.length;
        if(result||submitted.current===index) return;
        submitted.current=index;
        stopExample();
        const next=sprint?answers:[...answers,{...response,turn:turns[index]}];
        setAnswers(next);
        if(!sprint&&next.length<turns.length) return;
        const summary=sprint?response:focusSummary(next);
        setResult(summary);
        if(!summary.checked&&!summary.guided) return;
        recordFocusModeCompletion(mode,Math.max(0,Date.now()-started));
        if(summary.bonus) {
            addXP(summary.bonus);
            SoundManager.playLevelUp();
        }
    }

    if(result) return <Results mode={mode} summary={result} again={again} exit={exit}/>;
    if(sprint?distinctMeanings(words).length<2:!turns.length) return <ReviewNote>
        <h2 className="font-bold text-xl">This round needs two different meanings</h2>
        <p>There aren’t enough distinct words available right now. You can still practise grammar or review individual cards.</p>
        <Link className="block py-3 text-teal-200" to="/focus/grammarHour">Try grammar practice</Link>
        <Link className="block py-3 text-teal-200" to="/game/flashcards">Open flashcards</Link>
    </ReviewNote>;
    if(sprint) return <FrenchSpeedRound focus vocabulary={words} onComplete={advance}/>;

    const position=answers.length+1;
    return <div className="grid gap-4">
        <p className="text-teal-100">Question {position} of {turns.length}</p>
        <FrenchReviewTurn key={position} turn={turns[answers.length]} position={position} advance={advance}/>
    </div>;
}

export default function FocusSession() {
    const { mode }=useParams();
    const navigate=useNavigate();
    const [round,setRound]=useState(0);
    const title=useRef(null);
    const active=focusModes.find(item=>item.id===mode);
    useEffect(()=>{
        title.current?.focus({preventScroll:true});
        window.scrollTo(0,0);
    },[mode,round]);
    if(!active) return <Navigate to="/focus" replace/>;
    return <main className="max-w-xl mx-auto p-4 sm:p-6 pb-12" id="main-content" tabIndex={-1} data-explicit-words="">
        <Link className="inline-flex items-center gap-1 py-3 text-teal-200" to="/focus">
            <ChevronLeft size={17}/>Focus Training
        </Link>
        <h1 className="text-3xl font-bold mt-3 mb-5 outline-none" tabIndex={-1} ref={title}>{active.name}</h1>
        <Round mode={mode} key={mode+round} exit={()=>navigate('/focus')} again={()=>setRound(n=>n+1)}/>
    </main>;
}
