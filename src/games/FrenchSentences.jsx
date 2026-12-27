import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Check, RotateCcw, Search, TextCursorInput } from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import { GameLayout } from '../components/layout/GameLayout';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Gap, SpokenForm } from '../components/FrenchForm';
import Words from '../pronunciation/Words';
import { stopExample } from '../learning/courseAudio';
import SoundManager from '../utils/SoundManager';
import { sentenceRound } from '../systems/ExerciseGenerator';

function Heading({ children }) {
    const heading = useRef(null);
    useLayoutEffect(() => {
        heading.current.focus({ preventScroll: true });
    }, []);
    return (
        <h2
            ref={heading}
            tabIndex={-1}
            className="font-bold text-xl sm:text-2xl leading-snug text-white outline-none"
        >
            {children}
        </h2>
    );
}

function Turn({ puzzle, solve, next, last }) {
    const blank = puzzle.type === 'cloze';
    const [missed, setMissed] = useState([]);
    const [done, setDone] = useState(false);
    const model = useRef(null);
    useLayoutEffect(() => {
        if (done) model.current.focus();
    }, [done]);
    const options = blank ? puzzle.options : puzzle.sentence.match(/\S+(?:\s+[?!;:»]+)?/gu);
    const answer = blank ? puzzle.answer : puzzle.error.target;
    const Icon = blank ? TextCursorInput : Search;
    function tryOption(option, index) {
        if (done || missed.includes(index)) return;
        const word = blank ? option : option.replace(/[.,!?]/g, '').trim();
        if (word !== answer) {
            setMissed((old) => [...old, index]);
            SoundManager.playMiss();
            return;
        }
        setDone(true);
        SoundManager.playSuccess();
        solve(missed.length === 0);
    }
    return (
        <Card initial={false} className="space-y-5 p-4 sm:p-7">
            <div className="flex items-center gap-2 text-teal-200 text-sm font-semibold">
                <Icon size={20} aria-hidden="true" className="shrink-0" />
                {blank ? 'Complete the French sentence' : 'Find the word that needs fixing'}
            </div>
            <Heading>{puzzle.translation}</Heading>
            {done ? (
                <>
                    <div className="rounded-2xl p-4 space-y-3 bg-teal-950 border border-teal-700">
                        <h3
                            ref={model}
                            tabIndex={-1}
                            className="text-teal-100 font-bold flex items-center gap-2 outline-none"
                        >
                            <Check size={18} aria-hidden="true" />
                            {missed.length ? 'Solved with help' : 'Right on the first try'}
                        </h3>
                        <div className="text-xl">
                            <SpokenForm text={blank ? puzzle.sentence : puzzle.correctSentence} />
                        </div>
                        {blank ? (
                            <p>
                                <Words>{answer}</Words> means “{puzzle.meaning}”.
                            </p>
                        ) : (
                            <p>
                                Use{' '}
                                <strong>
                                    <Words>{puzzle.error.correction}</Words>
                                </strong>{' '}
                                here. {puzzle.error.explanation}
                            </p>
                        )}
                    </div>
                    <Button onClick={next} className="w-full">
                        {last ? 'Finish round' : 'Next sentence'}
                        <ArrowRight size={18} aria-hidden="true" />
                    </Button>
                </>
            ) : (
                <>
                    {blank && <Gap text={puzzle.question} />}
                    <div
                        role="group"
                        aria-label={blank ? 'Missing word' : 'Find the error'}
                        className="flex flex-wrap gap-2"
                    >
                        {options.map((word, i) => {
                            const ruledOut = missed.includes(i);
                            return (
                                <button
                                    type="button"
                                    key={i}
                                    aria-disabled={ruledOut}
                                    onClick={() => tryOption(word, i)}
                                    className={`min-h-12 min-w-11 rounded-xl py-2 px-3 border text-xl leading-relaxed focus-visible:outline-2 focus-visible:outline-teal-200 ${blank ? 'grow' : ''} ${ruledOut ? 'bg-slate-950 text-slate-300 border-slate-600' : 'bg-slate-800 text-white border-violet-300/50 hover:bg-violet-900'}`}
                                >
                                    <Words interactive={false}>{word}</Words>
                                    {ruledOut && (
                                        <span className="block text-xs">
                                            {blank ? 'Try another' : 'Fits here'}
                                        </span>
                                    )}
                                </button>
                            );
                        })}
                    </div>
                    <p className="text-amber-100" role="status">
                        {missed.length > 0 &&
                            (blank
                                ? `Look for the word meaning “${puzzle.meaning}”.${missed.length > 1 ? ' One choice left.' : ''}`
                                : missed.length > 1
                                  ? puzzle.error.explanation
                                  : 'That part fits. Try a different word.')}
                    </p>
                </>
            )}
        </Card>
    );
}

export default function FrenchSentences({ mode }) {
    const navigate = useNavigate();
    const { addXP } = useProgress();
    const blank = mode === 'cloze';
    const [deck, setDeck] = useState(() => sentenceRound(mode));
    const [level, setLevel] = useState(1);
    const [index, setIndex] = useState(0);
    const [first, setFirst] = useState(0);
    const leave = () => navigate('/french');
    useEffect(() => () => stopExample(), []);
    function next() {
        stopExample();
        setIndex((i) => i + 1);
    }
    function restart() {
        setIndex(0);
        setDeck(sentenceRound(mode, level));
        setFirst(0);
    }
    return (
        <GameLayout title={blank ? 'Fill in the Blank' : 'Spot the Error'} onBack={leave}>
            <div className="max-w-xl mx-auto space-y-4" data-explicit-words="">
                {index < deck.length ? (
                    <>
                        <div className="flex items-center gap-3 text-slate-200">
                            <span className="text-sm font-bold">
                                Sentence {index + 1} of {deck.length}
                            </span>
                            <progress
                                className="flex-1 h-2 min-w-0 accent-teal-400"
                                aria-label="Sentences completed"
                                max={deck.length}
                                value={index}
                            />
                        </div>
                        <Turn
                            key={index}
                            puzzle={deck[index]}
                            last={index === deck.length - 1}
                            next={next}
                            solve={(independent) => {
                                if (independent) setFirst((s) => s + 1);
                                addXP(blank ? 10 : 15);
                            }}
                        />
                    </>
                ) : (
                    <Card initial={false} className="space-y-5">
                        <Heading>Round complete</Heading>
                        <p className="text-lg">
                            {first} of {deck.length} on the first try.{' '}
                            {first < deck.length && `You fixed ${deck.length - first} with help.`}
                        </p>
                        {blank && (
                            <label className="block">
                                Next round
                                <select
                                    value={level}
                                    onChange={(e) => setLevel(Number(e.target.value))}
                                    className="block mt-2 bg-slate-800 p-3 border border-slate-500 rounded-xl w-full"
                                >
                                    <option value={1}>Everyday basics</option>
                                    <option value={2}>More situations</option>
                                    <option value={3}>All sentences</option>
                                </select>
                            </label>
                        )}
                        <Button onClick={restart} className="w-full">
                            <RotateCcw size={18} aria-hidden="true" />
                            Try another round
                        </Button>
                        <Button variant="outline" className="w-full" onClick={leave}>
                            French collection
                        </Button>
                    </Card>
                )}
            </div>
        </GameLayout>
    );
}
