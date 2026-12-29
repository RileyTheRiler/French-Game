import { useEffect, useLayoutEffect, useReducer, useRef, useState } from 'react';
import { ArrowRight, BookOpen, Check, Coffee, TrainFront } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useProgress } from '../../context/ProgressContext';
import { GameLayout } from '../../components/layout/GameLayout';
import { ReadingStep } from '../../components/FrenchPassage';
import { Puzzle } from '../../components/SentenceBuilder';
import FrenchAudioButton from '../../components/FrenchAudioButton';
import { Button } from '../../components/ui/Button';
import { getDifficultyConfig } from '../../components/ui/difficulty';
import Words from '../../pronunciation/Words';
import { stopExample } from '../../learning/courseAudio';
import { builderRound, newBuilderRound } from '../../systems/builderRound';
import { chapterDeck, cluesFor } from './day';
import { stops } from './scenarios';
import './pierre.css';

const icons = [TrainFront, Coffee, BookOpen];

function DayMap({ visit, previous }) {
    const heading = useRef(null);
    useLayoutEffect(() => {
        const last = document.getElementById('day-'+previous);
        if (last) last.focus();
        else heading.current.focus({ preventScroll:true });
    },[previous]);
    return <div className="space-y-4">
        <h2 ref={heading} tabIndex={-1} className="text-2xl sm:text-3xl font-bold text-white">Play as Pierre</h2>
        <p>Build your side of the conversation. Listen to the replies or read them in French. At the end of each stop, use what you heard to make a plan.</p>
        <p className="text-sm text-teal-200">Five turns per stop · No timer · No points</p>
        <div className="space-y-4">
            {stops.map((stop,i) => {
                const Icon = icons[i];
                return <button key={stop.id} type="button" className="day-stop" id={'day-'+stop.id}
                    onClick={()=>visit(stop)} aria-label={stop.title} aria-describedby={stop.id+'-goal'}>
                    <span className="day-icon"><Icon size={32} aria-hidden="true"/></span>
                    <span>
                        <span className="block text-sm font-bold text-teal-200">{i+1} · {stop.place}</span>
                        <strong className="block my-1 text-xl">{stop.title}</strong>
                        <span className="block text-slate-200" id={stop.id+'-goal'}>{stop.goal}</span>
                    </span>
                    <ArrowRight size={20} aria-hidden="true"/>
                </button>;
            })}
        </div>
        <p className="text-sm text-slate-300">Pierre uses masculine forms to describe himself. You can compare his voice with the course voice. Both are synthetic.</p>
    </div>;
}

function PierreLine({ text }) {
    return <div className="space-y-2">
        <p className="text-lg font-bold text-teal-100"><Words>{text}</Words></p>
        <div className="day-voices">
            <span>Pierre <FrenchAudioButton text={text} label="Listen to Pierre" secondVoice/></span>
            <span>Course voice <FrenchAudioButton text={text} label="Compare the course voice"/></span>
        </div>
    </div>;
}

function Turn({ turn }) {
    const [meaning,setMeaning] = useState(false);
    return <div className="p-3 rounded-xl bg-slate-900 space-y-3">
        <div className="day-speaker">
            <p className="font-bold text-amber-200">{turn.speaker}</p>
            <FrenchAudioButton text={turn.reply} label={turn.speaker==='Lina'?'Listen to Lina’s reply':'Listen to the server’s reply'}/>
        </div>
        <p className="text-lg leading-relaxed" data-reply=""><Words>{turn.reply}</Words></p>
        <Button variant="outline" size="sm" className="min-h-11" aria-expanded={meaning}
            onClick={()=>setMeaning(!meaning)}>{meaning?'Hide meaning':'Show meaning'}</Button>
        {meaning && <p className="text-slate-200">{turn.meaning}</p>}
    </div>;
}

function DayPlan({ stop, visit, onBack }) {
    const { recall } = stop;
    const [choice, setChoice] = useState(null);
    const [show, setShow] = useState(false);
    const [review, setReview] = useState(false);
    const feedback = useRef(null);
    const correct = choice === recall.answer;
    const next = stops[stops.indexOf(stop)+1];

    useLayoutEffect(()=>{
        feedback.current?.focus();
    },[choice]);

    return <ReadingStep label="What happened?">
        <h3 className="text-xl font-bold">{recall.question}</h3>
        <div className="space-y-2">
            {recall.options.map(answer=>
                <Button key={answer} variant="outline" className="w-full min-h-12 justify-start text-left disabled:opacity-100"
                    aria-pressed={answer === choice} disabled={correct}
                    onClick={()=>{stopExample(); setChoice(answer);}}>
                    {answer === choice && correct && <Check aria-hidden="true" size={16}/>}
                    {answer}
                </Button>)}
        </div>
        {choice && <div ref={feedback} tabIndex={-1} className="space-y-2">
            <p className={correct?'font-bold text-teal-200':'font-bold text-amber-200'}>
                {correct?'That’s right.':'Try another answer.'}
            </p>
            <p>{correct?recall.why:recall.clue}</p>
        </div>}
        <Button variant="outline" aria-expanded={review} aria-controls="day-review" className="w-full min-h-12"
            onClick={()=>{stopExample(); setReview(!review);}}>
            {review?'Hide conversation':'Review the conversation'}
        </Button>
        <div id="day-review" hidden={!review} className="space-y-4">
            {review && cluesFor(stop).map(turn=><div key={turn.id} className="space-y-2" role="group" aria-label={turn.context}>
                <PierreLine text={turn.targetSentence}/>
                <Turn turn={turn}/>
            </div>)}
        </div>
        {correct && <>
            <h3 className="text-xl font-bold">Change one detail</h3>
            <p>{recall.prompt} Try it aloud before you check.</p>
            <Button variant="outline" aria-expanded={show} aria-controls="day-model" className="w-full min-h-12"
                onClick={()=>{stopExample(); setShow(!show);}}>{show?'Hide example':'Show an example'}</Button>
            <div id="day-model" hidden={!show} className="space-y-2">
                {show && <>
                    <PierreLine text={recall.model}/>
                    <p className="text-slate-200">{recall.meaning}</p>
                </>}
            </div>
            {next && <Button className="w-full min-h-12" onClick={()=>visit(next)}>
                {next.title} <ArrowRight size={18} aria-hidden="true"/>
            </Button>}
            <Button className="w-full min-h-12" variant={next?'outline':'primary'} onClick={onBack}>All three stops</Button>
        </>}
    </ReadingStep>;
}

function Conversation({ stop, visit, onBack, typing, setTyping, delay }) {
    const [round, dispatch] = useReducer(builderRound,stop,current=>newBuilderRound(chapterDeck(current)));
    const { deck, phase, index } = round;
    const puzzle=deck[index];

    useLayoutEffect(()=>{
        window.scrollTo(0,0);
    },[index]);

    if (phase === 'finished') return <DayPlan stop={stop} visit={visit} onBack={onBack}/>;

    return <div data-explicit-words="" className="reading-page space-y-4">
        <p className="font-bold text-amber-200">{stop.title} · {index+1} of {deck.length}</p>
        <Puzzle key={puzzle.id} round={round} typing={typing} setTyping={setTyping} delay={delay}
            practiceOnly Model={PierreLine}
            solve={first=>{stopExample(); dispatch({type:'solve',index,first});}}>
            <Turn turn={puzzle.turn}/>
            <Button className="min-h-12 w-full" onClick={()=>{stopExample(); dispatch({type:'next'});}}>
                {index===deck.length-1?'Check what happened':'Continue the conversation'}
                <ArrowRight size={18} aria-hidden="true"/>
            </Button>
        </Puzzle>
    </div>;
}

// The original stand-alone prototype never reached the router. Use the
// same keyboard and tile puzzle as the collection, with no timed advance.
export default function SentenceBuilderGame({ onExit }) {
    const navigate=useNavigate();
    const {globalDifficulty}=useProgress();
    const config=getDifficultyConfig(globalDifficulty);
    const [typing,setTyping]=useState(config.preferFreeForm);
    const [stop,setStop]=useState(null);
    const [previous,setPrevious]=useState(null);
    useEffect(()=>()=>stopExample(),[]);
    function visit(next) {
        stopExample();
        setStop(next);
        setPrevious(next.id);
    }
    function back() {
        stopExample();
        if(stop)setStop(null);
        else if(onExit)onExit();
        else navigate('/game/sentence-builder');
    }
    return <GameLayout title="A day with Pierre" subtitle={stop?.place ?? 'Sentence Builder'} onBack={back}>
        <div className="pierre-day max-w-2xl mx-auto pb-16" data-explicit-words="">
            {stop
                ? <Conversation key={stop.id} stop={stop} visit={visit} onBack={back}
                    typing={typing} setTyping={setTyping} delay={config.hintDelay}/>
                : <DayMap visit={visit} previous={previous}/>}
        </div>
    </GameLayout>;
}
