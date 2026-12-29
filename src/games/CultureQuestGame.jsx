import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useReducedMotion } from 'framer-motion';
import { ArrowRight, Camera, Check } from 'lucide-react';
import confetti from 'canvas-confetti';
import { GameLayout } from '../components/layout/GameLayout';
import { FrenchPassage, FrenchQuestion, ReadingStep } from '../components/FrenchPassage';
import FrenchAudioButton from '../components/FrenchAudioButton';
import { Button } from '../components/ui/Button';
import { useProgress } from '../context/ProgressContext';
import { ReadingNotices } from '../context/ToastProvider';
import { getCultureSession } from '../data/cultureData';
import { makeAlbum } from '../data/album';
import { stopExample } from '../learning/courseAudio';
import Words from '../pronunciation/Words';
import SoundManager from '../utils/SoundManager';
import AlbumPhoto from './AlbumPhoto';
import './album.css';

function OtherPhoto({ turn, onNext, last }) {
    const [show, setShow] = useState(false);
    const { id, change, quiz } = turn;

    return <ReadingStep label="Your turn">
        <p className="flex flex-wrap items-baseline gap-2 text-teal-200">
            <Check size={16} aria-hidden="true"/> Added to Lina’s album
            <Words>{quiz.correctAnswer}</Words>
        </p>
        <h3 className="text-xl font-bold text-white">Ask Lina for the other photo.</h3>
        <figure className="album-print">
            <AlbumPhoto id={id} label={change.label}/>
            <figcaption><Words>{change.label}</Words></figcaption>
        </figure>
        <p>Try saying it in French before you check. Your voice stays private.</p>
        <Button variant="outline" className="w-full min-h-12" aria-expanded={show}
            aria-controls="album-example" onClick={() => { stopExample(); setShow(!show); }}>
            {show ? 'Hide a request' : 'Show a request'}
        </Button>
        <div id="album-example" hidden={!show} className="space-y-2">
            {show && <>
                <div className="reading-listen flex items-center justify-between gap-2">
                    <p className="text-xl font-semibold"><Words>{change.text}</Words></p>
                    <FrenchAudioButton text={change.text} label="Listen to request"/>
                </div>
                <p className="text-slate-300">{change.english}</p>
            </>}
        </div>
        <Button className="w-full min-h-12" onClick={onNext}>
            {last ? 'Open album' : 'Next message'} <ArrowRight aria-hidden="true" size={18}/>
        </Button>
    </ReadingStep>;
}

function PhotoAlbum({ trivia }) {
    const [turns, setTurns] = useState(makeAlbum);
    const [index, setIndex] = useState(0);
    const [change, setChange] = useState(false);
    const turn = turns[index];
    if (!turn) return <ReadingStep label="Lina’s album">
        <h3 className="text-2xl font-bold text-white">All five photos are in place.</h3>
        <p>Tell someone about Lina’s trip. Can you remember why she chose each photo?</p>
        <div className="album-finished">
            {turns.map(({ id, quiz }) => <figure className="album-print" key={id}>
                <AlbumPhoto id={id} label={quiz.correctAnswer}/>
                <figcaption><Words>{quiz.correctAnswer}</Words></figcaption>
            </figure>)}
        </div>
        <Button className="w-full min-h-12" onClick={() => { setTurns(makeAlbum(turns)); setIndex(0); }}>
            Try five different requests
        </Button>
        <Button variant="outline" className="w-full min-h-12" onClick={trivia}>Play classic trivia</Button>
    </ReadingStep>;

    if (change) return <OtherPhoto turn={turn} last={index === turns.length - 1}
        onNext={() => { setChange(false); setIndex(index + 1); }}/>;

    return <ReadingStep key={turn.id} label={`Photo ${index+1} of ${turns.length} · ${turn.place}`}>
        {index === 0 && <p>Help Lina fill her album. Listen or read, then pick one photo from each stop. You can try again as often as you like.</p>}
        <FrenchPassage content={turn.message.content} listenFirst/>
        <FrenchQuestion quiz={turn.quiz} questionInFrench={false}
            illustrate={label => <AlbumPhoto id={turn.id} label={label}/>}
            nextLabel="Add to album" onContinue={() => setChange(true)}/>
        {index === 0 && <Button variant="ghost" className="w-full min-h-12 underline" onClick={trivia}>
            Play classic trivia
        </Button>}
    </ReadingStep>;
}

function TriviaQuestion({ item, number, total, onNext }) {
    const [choice, setChoice] = useState(null);
    const feedback = useRef(null);
    const answered = choice !== null;
    const correct = choice === item.answer;
    useEffect(() => {
        if (answered) feedback.current?.focus();
    }, [answered]);

    function choose(option) {
        if (answered) return;
        setChoice(option);
        if (option === item.answer) SoundManager.playMatch();
        else SoundManager.playMiss();
    }

    return <ReadingStep label={`Classic trivia · ${number} of ${total} · ${item.category}`}>
        <h3 className="text-xl font-bold text-white">{item.question}</h3>
        <div className="space-y-2">
            {item.options.map(option => <Button variant="outline" key={option}
                className={`w-full min-h-12 text-left justify-start disabled:opacity-100 ${
                    answered && option === item.answer ? 'border-teal-200 bg-teal-950' :
                        choice === option ? 'border-amber-200 bg-amber-950' : ''}`}
                onClick={() => choose(option)} disabled={answered}>
                {option}
                {answered && option === item.answer && <Check size={17} aria-hidden="true"/>}
            </Button>)}
        </div>
        {answered && <>
            <div ref={feedback} tabIndex={-1} className="outline-none space-y-2">
                <p className={`font-bold ${correct ? 'text-teal-200' : 'text-amber-200'}`}>
                    {correct ? 'Correct' : 'The answer is'} · {item.answer}
                </p>
                <p>{item.fact}</p>
            </div>
            <Button className="w-full min-h-12" onClick={() => onNext(correct)}>
                {number === total ? 'Finish quiz' : 'Next question'} <ArrowRight size={18} aria-hidden="true"/>
            </Button>
        </>}
    </ReadingStep>;
}

function ClassicTrivia({ album }) {
    const { addXP, reducedMotion } = useProgress();
    const reduce = useReducedMotion() || reducedMotion;
    const [questions, setQuestions] = useState(getCultureSession);
    const [score, setScore] = useState(0);
    const [index, setIndex] = useState(0);
    const lastStep = useRef(-1);
    const question = questions[index];

    function next(correct) {
        if (lastStep.current === index) return;
        lastStep.current = index;
        const count = score + Number(correct);
        setScore(count);
        setIndex(index + 1);
        if (index + 1 === questions.length) {
            if (count) addXP(count * 15);
            if (count > questions.length / 2) {
                SoundManager.playLevelUp();
                if (!reduce) confetti({ particleCount: 60, spread: 65, disableForReducedMotion: true });
            }
        }
    }

    if (question) return <TriviaQuestion key={index} item={question} number={index+1}
        total={questions.length} onNext={next}/>;

    return <ReadingStep label="Classic trivia complete">
        <h3 className="text-2xl font-bold text-white">{score} of {questions.length} correct</h3>
        <p>Base reward of {score * 15} XP in the French collection. Trivia doesn’t change your practice level.</p>
        <ReadingNotices/>
        <Button className="w-full min-h-12" onClick={() => {
            lastStep.current = -1;
            setQuestions(getCultureSession());
            setScore(0);
            setIndex(0);
        }}>Play again</Button>
        <Button className="w-full min-h-12" variant="outline" onClick={album}>
            <Camera size={18} aria-hidden="true"/> Fill Lina’s album
        </Button>
    </ReadingStep>;
}

export default function CultureQuestGame() {
    const navigate = useNavigate();
    const [classic, setClassic] = useState(false);
    return <GameLayout title="Culture Quest" subtitle={classic ? 'Classic trivia' : 'Lina’s album'}
        onBack={() => classic ? setClassic(false) : navigate('/french')}>
        {classic ? <ClassicTrivia album={() => setClassic(false)}/> : <PhotoAlbum trivia={() => setClassic(true)}/>}
    </GameLayout>;
}
