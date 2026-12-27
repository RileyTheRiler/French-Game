import { useEffect, useLayoutEffect, useReducer, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Infinity as Untimed, Pause, Play, Timer, Trophy, Zap } from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import { GameLayout } from '../components/layout/GameLayout';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { SpokenForm, VerbAccents, VerbInput } from '../components/FrenchForm';
import Words from '../pronunciation/Words';
import SoundManager from '../utils/SoundManager';
import { stopExample } from '../learning/courseAudio';
import { shuffle } from '../learning/model';
import { timeHints, verbChallenges } from '../data/verbData';
import { verbRound } from './verbRound';

const outcomes = {
    correct: 'Correct',
    accent: 'Check the accents',
    different: 'Check the form',
    skipped: 'Skipped'
};

function Correction({ entry, compact }) {
    const { card, value, verdict } = entry;
    return (
        <div className="bg-slate-800 rounded-2xl p-4 text-left break-words space-y-1">
            <p className={verdict === 'correct' ? 'font-bold text-green-300' : 'font-bold text-amber-200'}>
                {outcomes[verdict]} · <Words>{card.tense.label}</Words>
            </p>
            {value && verdict !== 'correct' && (
                <p className="text-slate-200">
                    You wrote <span lang="fr">{value}</span>
                </p>
            )}
            {compact ? (
                <Words>{card.phrase}</Words>
            ) : (
                <>
                    <SpokenForm text={card.sentence} />
                    {card.subject === 'j’' && (
                        <p className="text-slate-300 text-sm">
                            The verb starts with a vowel sound. Drop the e in <Words>je</Words> and join the two
                            words with an apostrophe.
                        </p>
                    )}
                </>
            )}
        </div>
    );
}

function Results({ round, score, start, menu }) {
    const missed = round.history.filter((entry) => entry.verdict !== 'correct');
    const heading = useRef(null);
    useLayoutEffect(() => {
        heading.current.focus();
    }, []);
    return (
        <div className="space-y-5">
            <Card initial={false} className="p-5 text-center space-y-4">
                <Trophy aria-hidden="true" className="text-amber-300 mx-auto" size={40} />
                <h2 className="text-2xl font-bold text-white focus:outline-none" ref={heading} tabIndex={-1}>
                    {round.seconds === 0 ? 'Time’s up' : 'Round complete'}
                </h2>
                <p>
                    {round.history.length
                        ? score + ' of ' + round.history.length + ' correct'
                        : 'No answers yet. Try a round without the clock.'}
                </p>
                {missed.length > 0 && (
                    <Button
                        className="w-full"
                        onClick={() =>
                            start(
                                false,
                                missed.map((entry) => entry.card)
                            )
                        }
                    >
                        Practise missed forms
                    </Button>
                )}
                <div className="flex gap-3 flex-wrap">
                    <Button className="flex-1" variant="outline" onClick={menu}>
                        Choose round
                    </Button>
                    <Button className="flex-1" onClick={() => start(round.timed)}>
                        Play again
                    </Button>
                </div>
            </Card>
            {round.history.length > 0 && (
                <>
                    <h2 className="text-xl text-white font-bold">Review the sentences</h2>
                    {round.history.map((entry, i) => (
                        <Correction key={i} entry={entry} />
                    ))}
                </>
            )}
        </div>
    );
}

function Turn({ round, dispatch, score }) {
    const field = useRef(null);
    const feedback = useRef(null);
    const resume = useRef(null);
    const [input, setInput] = useState('');
    const { deck, index, timed, phase, history } = round;
    const { verb, tense, pronoun, subject, ending } = deck[index];
    const paused = phase === 'paused';
    const reviewed = phase === 'feedback';
    const last = history.at(-1);
    useLayoutEffect(() => {
        if (paused) {
            if (!document.querySelector('.sound-popover')) resume.current?.focus();
        } else if (reviewed) feedback.current.focus();
        else field.current.focus();
    }, [paused, reviewed, index]);
    function send(type, pass = false) {
        stopExample();
        dispatch({ type, pass, index, input, now: performance.now() });
        if (type === 'answer' || type === 'next') setInput('');
    }
    return (
        <>
            <div className="flex flex-wrap justify-between items-center gap-3 mb-4 font-bold text-slate-100">
                {timed ? (
                    <div className="flex items-center gap-2 text-amber-300">
                        <Timer size={19} />
                        <span role="timer">{round.seconds}s</span>
                        {paused ? (
                            <button
                                ref={resume}
                                className="flex gap-2 items-center p-2 text-white"
                                onClick={() => send('resume')}
                            >
                                <Play size={16} /> Resume
                            </button>
                        ) : (
                            <button
                                className="flex gap-2 items-center p-2 text-white"
                                onClick={() => send('pause')}
                            >
                                <Pause size={16} /> Pause
                            </button>
                        )}
                    </div>
                ) : (
                    <span>
                        Form {index + 1} of {deck.length}
                    </span>
                )}
                <span>{score} correct</span>
            </div>
            <Card initial={false} className="space-y-5 p-4 sm:p-7">
                <div className="text-center space-y-1">
                    <strong className="text-amber-200 block">
                        <Words>{tense.label}</Words>
                    </strong>
                    <p className="text-slate-300 text-sm">{timeHints[tense.id]}</p>
                    <h2 className="text-3xl text-white font-bold pt-2">
                        <Words>{verb.infinitive}</Words>
                    </h2>
                    <p className="text-slate-200">{verb.translation}</p>
                </div>
                {reviewed ? (
                    <div ref={feedback} tabIndex={-1} className="space-y-4 focus:outline-none">
                        <Correction entry={last} />
                        <Button className="w-full" onClick={() => send('next')}>
                            {index + 1 === deck.length ? 'See results' : 'Next verb'} <ArrowRight size={18} />
                        </Button>
                    </div>
                ) : (
                    <form
                        className="space-y-4"
                        onSubmit={(event) => {
                            event.preventDefault();
                            if (!paused && input.trim()) send('answer');
                        }}
                    >
                        <div id="blitz-sentence" className="text-lg font-bold text-center">
                            <span lang="fr">
                                {subject[0].toUpperCase() + subject.slice(1)}
                                {subject === 'j’' ? '' : ' '}
                            </span>
                            <span className="sr-only">blank</span>
                            <span className="text-amber-200" aria-hidden="true">
                                ___
                            </span>{' '}
                            <Words>{ending}</Words>
                        </div>
                        <p className="text-sm text-slate-200 text-center" id="blitz-rule">
                            Type the verb form for <Words>{pronoun}</Words>, including any accents.
                        </p>
                        <VerbInput
                            label="Verb form"
                            description="blitz-sentence blitz-rule"
                            disabled={paused}
                            inputRef={field}
                            value={input}
                            change={setInput}
                        />
                        {paused ? (
                            <p role="status" className="text-center text-amber-200">
                                Clock paused. Resume to answer.
                            </p>
                        ) : (
                            <>
                                <VerbAccents field={field} change={setInput} />
                                <div className="grid gap-2 grid-cols-[auto_1fr]">
                                    <Button variant="outline" type="button" onClick={() => send('answer', true)}>
                                        Skip
                                    </Button>
                                    <Button type="submit" disabled={!input.trim()}>
                                        Submit <ArrowRight size={17} />
                                    </Button>
                                </div>
                            </>
                        )}
                    </form>
                )}
            </Card>
            {timed && (
                <div className="mt-4" role="status">
                    {last && <Correction entry={last} compact />}
                </div>
            )}
            <Button variant="ghost" className="mt-3 mx-auto" onClick={() => send('finish')}>
                Finish round
            </Button>
        </>
    );
}

export default function ConjugationBlitz() {
    const navigate = useNavigate();
    const { addXP } = useProgress();
    const [round, dispatch] = useReducer(verbRound, null);
    const paid = useRef(false);
    const phase = round?.phase;
    const running = round?.timed && phase === 'writing';
    const score = round?.history.filter((entry) => entry.verdict === 'correct').length || 0;
    const last = round?.history.at(-1);

    useEffect(() => {
        if (!running) return;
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
    }, [running]);

    useEffect(() => {
        if (phase !== 'finished' || paid.current) return;
        paid.current = true;
        if (score) {
            addXP(score * 2);
            SoundManager.playLevelUp();
        }
    }, [phase, score, addXP]);
    useEffect(() => {
        if (last?.verdict === 'correct') SoundManager.playSuccess();
        else if (last && last.verdict !== 'skipped') SoundManager.playMiss();
    }, [last]);
    useEffect(() => () => stopExample(), []);

    function start(timed, review) {
        stopExample();
        const deck = review || shuffle(verbChallenges).slice(0, timed ? verbChallenges.length : 10);
        paid.current = false;
        dispatch({ type: 'start', timed, deck, now: performance.now() });
    }
    return (
        <GameLayout title="Conjugation Blitz" onBack={() => navigate('/french')}>
            <div className="max-w-xl mx-auto pb-24" data-explicit-words>
                {!round ? (
                    <Card initial={false} className="text-center p-5 sm:p-8 space-y-5">
                        <div className="bg-amber-300/15 w-16 h-16 grid place-items-center rounded-2xl mx-auto">
                            <Zap size={34} className="text-amber-300" />
                        </div>
                        <h2 className="text-2xl text-white font-bold">Find the missing verb</h2>
                        <p className="text-slate-200">
                            Practise six everyday verbs in the present, future and imperfect. Type the missing form
                            and press Enter.
                        </p>
                        <Button className="w-full" onClick={() => start(true)}>
                            <Timer size={19} /> Start game
                        </Button>
                        <p className="text-sm text-slate-300">
                            Start with 60 seconds. Each correct answer adds two seconds, up to 60. Inspect a word
                            to pause the clock.
                        </p>
                        <Button className="w-full" variant="outline" onClick={() => start(false)}>
                            <Untimed size={19} /> Untimed practice
                        </Button>
                        <p className="text-sm text-slate-300">
                            Ten sentences with feedback and audio after each answer.
                        </p>
                    </Card>
                ) : phase === 'finished' ? (
                    <Results
                        round={round}
                        score={score}
                        start={start}
                        menu={() => {
                            stopExample();
                            dispatch({ type: 'menu' });
                        }}
                    />
                ) : (
                    <Turn round={round} dispatch={dispatch} score={score} />
                )}
            </div>
        </GameLayout>
    );
}
