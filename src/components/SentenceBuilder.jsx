import { useState, useEffect, useRef, useLayoutEffect, useReducer } from 'react';
import { motion } from 'framer-motion';
import { Check, X, RotateCcw, Timer, Zap, Lightbulb, Pause, Play, ArrowRight } from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import { GameLayout } from './layout/GameLayout';
import { Card } from './ui/Card';
import { Link, useNavigate } from 'react-router-dom';
import SoundManager from '../utils/SoundManager';
import { Button } from './ui/Button';
import { checkGrammar } from '../data/grammarTips';
import { getDifficultyConfig } from './ui/difficulty';
import { sentenceRound } from '../systems/ExerciseGenerator';
import { builderRound, newBuilderRound, checkSentence, hintTile } from '../systems/builderRound';
import { SentenceLevel, SpokenForm, VerbAccents, VerbInput } from './FrenchForm';
import { stopExample } from '../learning/courseAudio';
import Words from '../pronunciation/Words';

const WordTile = ({ word, onClick, variant = 'default' }) => (
    <motion.button
        type="button"
        initial={false}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.95 }}
        onClick={(event) => onClick(word, event.detail === 0)}
        className={`
            font-bold break-words max-w-full px-3 sm:px-4 py-2 min-h-11 min-w-11 rounded-xl shadow-lg transition-colors border-b-4 active:border-b-0 active:translate-y-1
            ${
                variant === 'selected'
                    ? 'bg-indigo-700 text-white border-indigo-900 hover:bg-indigo-600'
                    : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-50'
            }
        `}
        aria-label={`${variant === 'selected' ? 'Remove' : 'Add'} word ${word.text}`}
    >
        <Words interactive={false}>{word.text}</Words>
    </motion.button>
);

const letters = ['à', 'â', 'é', 'è', 'ê', 'î', 'ù', 'û', 'œ', '’'];

function LearningMoment({ error, dismiss }) {
    const lesson = error.miniLesson;
    return (
        <aside
            aria-label="Grammar help"
            className="space-y-2 rounded-xl p-4 text-left bg-indigo-950 text-indigo-50 break-words"
        >
            <div className="flex flex-wrap items-start justify-between gap-2">
                <h3 className="min-w-0 flex-1 font-bold pt-2 [overflow-wrap:anywhere]">{lesson.title}</h3>
                <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    onClick={dismiss}
                    className="w-[44px] h-[44px] shrink-0"
                    aria-label="Close grammar help"
                >
                    <X size={18} />
                </Button>
            </div>
            <p>{error.explanation}</p>
            {lesson.keyPoint && (
                <p>
                    {lesson.keyPoint
                        .split(/(\*\*.*?\*\*)/g)
                        .map((part, i) => (i % 2 ? <strong key={i}>{part.slice(2, -2)}</strong> : part))}
                </p>
            )}
            {lesson.examples?.slice(0, 3).map((ex, i) => (
                <div key={i} className="p-2 bg-slate-950/60 rounded-lg">
                    {ex.wrong && (
                        <span className="text-red-200">
                            <span className="sr-only">Earlier form </span>
                            <s lang="fr">{ex.wrong}</s> →{' '}
                        </span>
                    )}
                    <strong className="text-teal-100">
                        <Words>{ex.correct}</Words>
                    </strong>
                    {ex.note && <p className="text-sm text-slate-300">{ex.note}</p>}
                </div>
            ))}
            {lesson.tip && <p className="text-sm text-indigo-100">{lesson.tip}</p>}
        </aside>
    );
}

function AgreementHint({ words, delay }) {
    const [hint, setHint] = useState(null);
    useEffect(() => {
        const text = words.map((w) => w.text).join(' ');
        const error = checkGrammar(text).find((item) => item.ruleId === 'gender_article_mismatch');
        if (!error) return;
        const timer = setTimeout(() => setHint({ words, error }), delay * 1000);
        return () => clearTimeout(timer);
    }, [words, delay]);
    if (hint?.words !== words) return null;
    return (
        <div role="status" className="text-amber-100">
            Look at the article in <Words>{hint.error.found}</Words>. {hint.error.explanation}
        </div>
    );
}

// One mounted puzzle owns both drafts. Changing modes leaves each draft
// intact. Advancing replaces only this panel, with no pending redirects.
export function Puzzle({ round, typing, setTyping, delay, solve, next, practiceOnly = false, Model = SpokenForm, children }) {
    const puzzle = round.deck[round.index];
    const { stats, consumeItem, logConceptAttempt } = useProgress();
    const [builtSentence, setBuiltSentence] = useState([]);
    const [typedAnswer, setTypedAnswer] = useState('');
    const [misses, setMisses] = useState(0);
    const [usedHint, setUsedHint] = useState(false);
    const [reveal, setReveal] = useState(false);
    const [message, setMessage] = useState('');
    const [result, setResult] = useState(null);
    const field = useRef(null);
    const heading = useRef(null);
    const check = useRef(null);
    const pool = useRef(null);
    const chosen = useRef(null);
    const afterMove = useRef(null);
    const availableWords = puzzle.scrambled.filter((word) => !builtSentence.includes(word));
    const playing = round.phase === 'playing';
    const canCheck = typing ? !!typedAnswer.trim() : !availableWords.length;
    const credits = practiceOnly ? 0 : stats.inventory?.hint_token || 0;
    const guided = usedHint || misses > 0;
    const correct = round.phase === 'correct';
    const feedback = useRef(null);

    useLayoutEffect(() => {
        if (correct) feedback.current.focus();
        else if (playing) (field.current ?? heading.current)?.focus({ preventScroll: true });
    }, [typing, correct, playing]);
    useLayoutEffect(() => {
        if (!afterMove.current) return;
        const area = afterMove.current === 'remove' ? chosen : pool;
        const firstButton = area.current?.querySelector('button');
        const fallback = afterMove.current === 'remove' ? pool.current?.querySelector('button') : check.current;
        (firstButton ?? fallback)?.focus();
        afterMove.current = null;
    }, [builtSentence]);

    function clearFeedback() {
        setResult(null);
        setMessage('');
    }

    function toggleMode() {
        clearFeedback();
        setTyping(!typing);
    }

    function addWord(word, keyboard) {
        if (!playing || builtSentence.includes(word)) return;
        SoundManager.playPop();
        clearFeedback();
        setBuiltSentence((prev) => [...prev, word]);
        if (keyboard) afterMove.current = 'add';
    }

    function removeWord(word, keyboard) {
        if (!playing) return;
        SoundManager.playPop();
        clearFeedback();
        setBuiltSentence((prev) => prev.filter((w) => w.id !== word.id));
        if (keyboard) afterMove.current = 'remove';
    }

    function spendHint() {
        if (!playing || !credits) return;
        const word = hintTile(puzzle, builtSentence);
        if (!word) {
            setMessage('Check the words already in place. You still have your hint.');
            return;
        }
        if (!consumeItem('hint_token')) return;
        addWord(word, false);
        setUsedHint(true);
        setMessage('Added the next word.');
    }

    function checkAnswer(event) {
        event.preventDefault();
        if (!playing || !canCheck) return;
        const response = checkSentence(puzzle, typing ? typedAnswer : null, builtSentence);
        if (response.verdict === 'correct') {
            solve(!guided, typing);
            return;
        }
        SoundManager.playMiss();
        setMisses((n) => n + 1);
        setResult(response);
        if (response.error && !round.timed && !practiceOnly) logConceptAttempt(response.error.ruleId, false);
        if (typing && !round.timed && misses === 2) {
            setTyping(false);
            setMessage('Try the tiles for a clue. Your typed answer is still available.');
        } else if (response.verdict === 'accent') {
            setMessage('Check the accents.');
        } else {
            setMessage(
                typing
                    ? 'This differs from the model. Try again or use the tiles.'
                    : 'Check the order. Tap a word to move it back.'
            );
        }
    }

    return (
        <Card initial={false} className="p-4 sm:p-6 space-y-4">
            <div>
                {puzzle.turn && <p className="mb-3 text-slate-200">{puzzle.turn.context}</p>}
                <p className="text-teal-200 text-sm font-semibold mb-2">
                    {typing ? 'Translate into French' : 'Build the French sentence'}
                </p>
                <h2 className="font-bold text-xl sm:text-2xl text-white outline-none" ref={heading} tabIndex={-1}>
                    {puzzle.targetEnglish}
                </h2>
            </div>
            {correct ? (
                <div ref={feedback} tabIndex={-1} className="space-y-4 outline-none">
                    <p className="text-teal-100 font-bold flex items-center gap-2">
                        <Check size={18} />
                        {practiceOnly ? 'Pierre’s line' : guided ? 'Solved with help' : 'Right on the first try'}
                    </p>
                    <div className="rounded-xl bg-teal-950 text-lg p-3">
                        <Model text={puzzle.targetFrench} />
                    </div>
                    {children ?? <Button className="w-full" onClick={next}>
                        {round.index === round.deck.length - 1 ? 'Finish round' : 'Next sentence'}
                        <ArrowRight size={18} aria-hidden="true" />
                    </Button>}
                </div>
            ) : (
                <form className="space-y-4" onSubmit={checkAnswer} hidden={!playing}>
                    <Button type="button" size="sm" variant="outline" onClick={toggleMode} className="min-h-11">
                        {typing ? 'Use word tiles' : 'Type my answer'}
                    </Button>
                    {typing ? (
                        <>
                            <p id="sentence-tip" className="text-slate-300 text-sm">
                                Match the model wording. Accents count. Capitals and final punctuation are
                                optional.
                            </p>
                            <VerbInput
                                inputRef={field}
                                label="Your French translation"
                                description="sentence-tip"
                                value={typedAnswer}
                                change={(text) => {
                                    setTypedAnswer(text);
                                    clearFeedback();
                                }}
                            />
                            <VerbAccents
                                field={field}
                                letters={letters}
                                change={(text) => {
                                    setTypedAnswer(text);
                                    clearFeedback();
                                }}
                            />
                        </>
                    ) : (
                        <>
                            <div
                                role="group"
                                aria-label="Your sentence"
                                className="rounded-2xl p-3 border-2 border-dashed border-slate-500 flex items-center flex-wrap min-h-20 gap-2 bg-slate-950/40"
                                ref={chosen}
                            >
                                {!builtSentence.length && (
                                    <p className="text-sm text-slate-300">
                                        Choose words below. Tap again to move them back.
                                    </p>
                                )}
                                {builtSentence.map((word) => (
                                    <WordTile key={word.id} word={word} variant="selected" onClick={removeWord} />
                                ))}
                            </div>
                            <div
                                role="group"
                                aria-label="Available words"
                                className="flex gap-2 flex-wrap"
                                ref={pool}
                            >
                                {availableWords.map((word) => (
                                    <WordTile key={word.id} word={word} onClick={addWord} />
                                ))}
                            </div>
                            {!round.timed && !result && <AgreementHint words={builtSentence} delay={delay} />}
                        </>
                    )}
                    <div role="status" className="text-amber-100 break-words">
                        {message}
                        {result?.changes?.map(({ word, from, to }, i) => (
                            <p key={i}>
                                Write <strong lang="fr">{to}</strong> in <Words>{word}</Words> in place of{' '}
                                <span lang="fr">{from}</span>.
                            </p>
                        ))}
                    </div>
                    <button
                        ref={check}
                        type="submit"
                        disabled={!canCheck}
                        className="w-full rounded-xl font-bold p-3 text-white bg-indigo-700 hover:bg-indigo-600 disabled:bg-slate-700 disabled:text-slate-300"
                    >
                        Check answer
                    </button>
                    {!typing && (
                        <div className="flex items-center flex-wrap gap-2">
                            <Button
                                type="button"
                                variant="ghost"
                                disabled={!builtSentence.length}
                                onClick={() => {
                                    clearFeedback();
                                    setBuiltSentence([]);
                                }}
                            >
                                <RotateCcw size={16} />
                                Start over
                            </Button>
                            {credits > 0 && (
                                <Button
                                    variant="outline"
                                    type="button"
                                    disabled={!availableWords.length}
                                    onClick={spendHint}
                                >
                                    <Lightbulb size={16} />
                                    Hint ({credits})
                                </Button>
                            )}
                        </div>
                    )}
                </form>
            )}
            {playing && !round.timed && misses > 0 && (
                <>
                    {result?.error?.miniLesson && (
                        <LearningMoment
                            error={result.error}
                            dismiss={() => {
                                clearFeedback();
                                (field.current ?? heading.current)?.focus();
                            }}
                        />
                    )}
                    {reveal ? (
                        <div className="space-y-1 rounded-xl p-3 bg-slate-900">
                            <p className="text-sm text-slate-300">Use this model, then try it yourself.</p>
                            <Model text={puzzle.targetFrench} />
                            <Button
                                variant="ghost"
                                onClick={() => {
                                    stopExample();
                                    setReveal(false);
                                }}
                            >
                                Hide model
                            </Button>
                        </div>
                    ) : (
                        <Button variant="outline" onClick={() => setReveal(true)}>
                            Show the model
                        </Button>
                    )}
                </>
            )}
        </Card>
    );
}

export default function SentenceBuilder() {
    const navigate = useNavigate();
    const { addXP, globalDifficulty } = useProgress();
    const config = getDifficultyConfig(globalDifficulty);
    const [typing, setTyping] = useState(config.preferFreeForm);
    const [level, setLevel] = useState(1);
    const [round, dispatch] = useReducer(builderRound, level, (n) => newBuilderRound(sentenceRound('builder', n)));
    const { phase, timed, index, deck, score, first } = round;
    const finished = phase === 'finished';
    const paused = phase === 'paused';
    const completed = useRef(null);
    const title = useRef(null);
    const leave = () => navigate('/french');

    useEffect(() => () => stopExample(), []);
    useLayoutEffect(() => {
        if (finished) title.current.focus();
    }, [finished]);
    useEffect(() => {
        if (!timed || phase !== 'playing') return;
        function pause() {
            dispatch({ type: 'pause', now: performance.now() });
        }
        function hidden() {
            if (document.hidden) pause();
        }
        const timer = setInterval(() => dispatch({ type: 'tick', now: performance.now() }), 200);
        document.addEventListener('visibilitychange', hidden);
        document.addEventListener('lingolift:inspect', pause);
        return () => {
            clearInterval(timer);
            document.removeEventListener('visibilitychange', hidden);
            document.removeEventListener('lingolift:inspect', pause);
        };
    }, [timed, phase]);

    function start(speed) {
        stopExample();
        dispatch({ type: 'start', timed: speed, deck: sentenceRound('builder', level), now: performance.now() });
    }

    function solve(firstTry, typed) {
        const now = performance.now();
        if (phase !== 'playing' || completed.current === deck[index]) return;
        if (timed && now >= round.deadline) {
            dispatch({ type: 'tick', now });
            return;
        }
        completed.current = deck[index];
        stopExample();
        SoundManager.playSuccess();
        addXP(timed ? 5 : typed ? 30 : 20);
        const refill = timed && index === deck.length - 1;
        dispatch({
            type: 'solve',
            index,
            first: firstTry,
            now,
            deck: refill ? sentenceRound('builder', level) : null
        });
    }

    function next() {
        stopExample();
        if (index === deck.length - 1) SoundManager.playLevelUp();
        dispatch({ type: 'next' });
    }

    return (
        <GameLayout title="Sentence Builder" onBack={leave}>
            <div className="max-w-2xl mx-auto space-y-4" data-explicit-words="">
                {finished ? (
                    <Card initial={false} className="space-y-5 p-5">
                        <h2 ref={title} tabIndex={-1} className="text-2xl font-bold outline-none">
                            {timed ? 'Time’s up' : 'Round complete'}
                        </h2>
                        {timed ? (
                            <p>
                                {score} solved · {score * 5} XP
                            </p>
                        ) : (
                            <p>
                                {first} of {score} on the first try.{' '}
                                {score > first && `You fixed ${score - first} with help.`}
                            </p>
                        )}
                        <SentenceLevel level={level} setLevel={setLevel} />
                        <div className="flex flex-wrap gap-2">
                            <Button onClick={() => start(false)}>
                                <RotateCcw size={18} aria-hidden="true" />
                                Try another round
                            </Button>
                            <Button variant="outline" onClick={() => start(true)}>
                                <Zap size={16} aria-hidden="true" />
                                Speed Run
                            </Button>
                        </div>
                        <Link to="/game/sentence-builder/pierre" className="block py-3 text-teal-200 underline">A day with Pierre</Link>
                        <Button variant="ghost" onClick={leave}>
                            French collection
                        </Button>
                    </Card>
                ) : (
                    <>
                        <div className="flex flex-wrap gap-2 justify-between items-center font-semibold text-slate-200">
                            {timed ? (
                                <>
                                    <span className="inline-flex items-center gap-1 text-amber-100" role="timer">
                                        <Timer size={18} aria-hidden="true" />
                                        {Math.ceil(round.remaining / 1000)}s
                                    </span>
                                    <span>{score} solved</span>
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        className="min-h-11"
                                        onClick={() =>
                                            dispatch({ type: paused ? 'resume' : 'pause', now: performance.now() })
                                        }
                                    >
                                        {paused ? (
                                            <>
                                                <Play size={16} aria-hidden="true" />
                                                Resume
                                            </>
                                        ) : (
                                            <>
                                                <Pause size={16} aria-hidden="true" />
                                                Pause
                                            </>
                                        )}
                                    </Button>
                                </>
                            ) : (
                                <>
                                    <span>
                                        Sentence {index + 1} of {deck.length}
                                    </span>
                                    {index === 0 && phase === 'playing' && (
                                        <Button
                                            size="sm"
                                            variant="outline"
                                            className="min-h-11"
                                            onClick={() => start(true)}
                                        >
                                            <Zap size={16} aria-hidden="true" />
                                            Speed Run
                                        </Button>
                                    )}
                                </>
                            )}
                        </div>
                        {!timed && phase === 'playing' && index === 0 && (
                            <Link to="/game/sentence-builder/pierre" className="inline-block py-2 text-teal-200 underline">
                                A day with Pierre
                            </Link>
                        )}
                        {timed && (
                            <p className="text-sm text-slate-300">
                                {paused
                                    ? 'Clock paused. Resume to answer.'
                                    : 'Each correct answer adds five seconds. Inspect a word to pause.'}
                            </p>
                        )}
                        <Puzzle
                            key={`${timed}-${index}`}
                            round={round}
                            typing={typing}
                            setTyping={setTyping}
                            delay={config.hintDelay}
                            solve={solve}
                            next={next}
                        />
                        {paused && (
                            <Button variant="outline" onClick={() => start(false)}>
                                Switch to untimed practice
                            </Button>
                        )}
                    </>
                )}
            </div>
        </GameLayout>
    );
}
