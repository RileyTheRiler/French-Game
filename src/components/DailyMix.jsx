import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Pause, Play, Timer, Zap } from 'lucide-react';
import { useVocabulary } from '../context/VocabularyContext';
import { useProgress } from '../context/ProgressContext';
import { GameLayout } from './layout/GameLayout';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { SuccessState } from './ui/SuccessState';
import { triggerConfetti } from '../utils/InteractionEffects';
import SoundManager from '../utils/SoundManager';
import { makeSpeedQuestion } from '../utils/practiceQueue';
import { makeDailyMix, startingTotals, tally } from '../utils/dailyMix';
import { grammarExamples } from '../data/grammar';
import { stopExample } from '../learning/courseAudio';
import Words from '../pronunciation/Words';
import { FrenchTerms, GrammarPrompt, SpokenForm } from './FrenchForm';
import { ContextPrompt, ReviewChoices, ReviewNote, ReviewWord } from './FrenchReview';
import ExampleAudio from './FrenchAudioButton';

function SpeedRound({ vocabulary, onComplete }) {
    const [phase, setPhase] = useState('ready');
    const [score, setScore] = useState(0);
    const [time, setTime] = useState(30000);
    const [message, setMessage] = useState('');
    const deadline = useRef(0);
    const [{ currentWord, options }, setQuestion] = useState(() => makeSpeedQuestion(vocabulary));

    useEffect(() => {
        if (phase !== 'playing') return;
        function tick(pause = false) {
            const remaining = Math.max(0, deadline.current - performance.now());
            if (remaining === 0) setPhase('end');
            else if (pause) setPhase('paused');
            setTime((t) => (pause || Math.ceil(t / 1000) !== Math.ceil(remaining / 1000) ? remaining : t));
        }
        function inspect() {
            tick(true);
        }
        function hidden() {
            if (document.hidden) inspect();
        }
        const timer = setInterval(() => tick(), 200);
        document.addEventListener('lingolift:inspect', inspect);
        document.addEventListener('visibilitychange', hidden);
        return () => {
            clearInterval(timer);
            document.removeEventListener('lingolift:inspect', inspect);
            document.removeEventListener('visibilitychange', hidden);
        };
    }, [phase]);

    function resume() {
        deadline.current = performance.now() + time;
        setPhase('playing');
    }
    function choose(choice) {
        if (phase !== 'playing') return;
        if (performance.now() >= deadline.current) {
            setPhase('end');
            return;
        }
        if (choice !== currentWord.english) {
            SoundManager.playMiss();
            setMessage('Try another meaning.');
            return;
        }
        SoundManager.playMatch();
        setScore((n) => n + 1);
        setMessage('');
        setQuestion(makeSpeedQuestion(vocabulary));
    }

    if (phase === 'ready')
        return (
            <Card initial={false} className="text-center space-y-4">
                <Zap size={38} aria-hidden="true" className="mx-auto text-amber-200" />
                <h2 className="text-2xl font-bold">Speed Round</h2>
                <p>Match French words to their meanings for 30 seconds. You can inspect a word to pause.</p>
                <Button className="w-full" onClick={resume}>
                    Start speed round
                </Button>
                <Button className="w-full" variant="outline" onClick={() => onComplete({ matches: 0 })}>
                    Finish without the timer
                </Button>
            </Card>
        );
    if (phase === 'end')
        return (
            <ReviewNote>
                <h2 className="text-2xl font-bold">Time’s up</h2>
                <p>
                    {score} {score === 1 ? 'match' : 'matches'} · {score * 5} bonus XP
                </p>
                <Button onClick={() => onComplete({ matches: score })}>Finish round</Button>
            </ReviewNote>
        );
    const paused = phase === 'paused';
    return (
        <Card initial={false} className="space-y-5" data-speed={currentWord.id}>
            <div className="flex flex-wrap gap-2 justify-between items-center">
                <span className="inline-flex items-center gap-2" role="timer">
                    <Timer size={18} aria-hidden="true" />
                    {Math.ceil(time / 1000)}s
                </span>
                <span>
                    {score} {score === 1 ? 'match' : 'matches'}
                </span>
                <Button
                    variant="outline"
                    onClick={() => {
                        if (paused) {
                            resume();
                            return;
                        }
                        const remaining = deadline.current - performance.now();
                        setTime(Math.max(0, remaining));
                        setPhase(remaining > 0 ? 'paused' : 'end');
                    }}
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
            </div>
            <h2 className="text-2xl font-bold text-white break-words">
                <Words>{currentWord.french}</Words>
            </h2>
            {paused ? <p>Clock paused. Resume to answer.</p> : <ReviewChoices options={options} choose={choose} />}
            <p role="status" className="text-amber-100">
                {message}
            </p>
        </Card>
    );
}

function Question({ turn, advance, position }) {
    const [selected, setSelected] = useState(null);
    const [revealed, setRevealed] = useState(false);
    const [guided, setGuided] = useState(false);
    const { type, word, drill, exercise, options, answer } = turn;
    const { updateWordProgress } = useVocabulary();
    const title = useRef(null);
    const answered = selected !== null;
    const correct = selected === answer;
    useLayoutEffect(() => {
        if (position > 1) title.current.focus();
    }, [position]);

    function check(choice) {
        if (answered) return;
        stopExample();
        setSelected(choice);
        const right = choice === answer;
        if (right) SoundManager.playMatch();
        else SoundManager.playMiss();
        if (word && !guided) updateWordProgress(word.id, right ? 'good' : 'again', { format: 'choice' });
    }
    function selfCheck(gotIt) {
        updateWordProgress(word.id, gotIt ? 'good' : 'again', { format: 'self' });
        if (gotIt) SoundManager.playMatch();
        else SoundManager.playMiss();
        advance({ correct: gotIt });
    }
    const [model, translation, why] = drill ? grammarExamples[drill.id] : [];
    const labels = {
        listen: 'Listen for the meaning',
        translate: 'Choose the meaning',
        recall: 'Recall the French',
        cloze: 'In context',
        grammar: 'Grammar'
    };
    return (
        <Card
            initial={false}
            className="p-4 sm:p-6 space-y-4 break-words"
            data-turn={type}
            data-word={word?.id}
            data-question={drill?.id}
        >
            <p ref={title} tabIndex={-1} className="text-teal-200 font-semibold outline-none">
                {labels[type]}
            </p>
            {type === 'recall' ? (
                <>
                    <h2 className="font-bold text-2xl">{word.english}</h2>
                    {revealed ? (
                        <>
                            <ReviewNote>
                                <ReviewWord word={word} />
                            </ReviewNote>
                            <p>Did you remember it before looking?</p>
                            <div className="flex flex-wrap gap-2">
                                <Button className="flex-1" variant="outline" onClick={() => selfCheck(false)}>
                                    Forgot
                                </Button>
                                <Button className="flex-1" onClick={() => selfCheck(true)}>
                                    Got it
                                </Button>
                            </div>
                        </>
                    ) : (
                        <Button onClick={() => setRevealed(true)}>Reveal French</Button>
                    )}
                </>
            ) : type === 'cloze' ? (
                <ContextPrompt exercise={exercise} selected={selected} onAnswer={check} />
            ) : (
                <>
                    {drill && <GrammarPrompt drill={drill} />}
                    {!answered && (
                        <>
                            {type === 'translate' && (
                                <h2 className="text-2xl font-bold">
                                    <SpokenForm text={word.french} />
                                </h2>
                            )}
                            {type === 'listen' && (
                                <>
                                    <div className="flex gap-3 items-center">
                                        <ExampleAudio label="Listen to the word" text={word.french} />
                                        <h2 className="text-xl font-bold">Which word do you hear?</h2>
                                    </div>
                                    {guided ? (
                                        <p className="text-amber-100">
                                            Guided practice · <Words>{word.french}</Words>
                                        </p>
                                    ) : (
                                        <Button variant="outline" onClick={() => setGuided(true)}>
                                            Show word · guided
                                        </Button>
                                    )}
                                </>
                            )}
                            <ReviewChoices options={options} choose={check} french={!!drill} />
                        </>
                    )}
                    {answered && (
                        <ReviewNote>
                            <h3 className={correct ? 'font-bold text-teal-100' : 'font-bold text-amber-100'}>
                                {correct ? (
                                    guided ? (
                                        'Correct with help'
                                    ) : (
                                        'Correct'
                                    )
                                ) : drill ? (
                                    <>
                                        Use <Words>{answer}</Words> here
                                    </>
                                ) : (
                                    'Check the meaning'
                                )}
                            </h3>
                            {drill ? (
                                <>
                                    <SpokenForm text={model} />
                                    <p>{translation}</p>
                                    <p>
                                        <FrenchTerms text={why} />
                                    </p>
                                </>
                            ) : (
                                <ReviewWord word={word} />
                            )}
                        </ReviewNote>
                    )}
                </>
            )}
            {answered && (
                <Button className="w-full" onClick={() => advance({ correct, guided })}>
                    Continue
                    <ArrowRight size={16} aria-hidden="true" />
                </Button>
            )}
        </Card>
    );
}

export default function DailyMix() {
    const navigate = useNavigate();
    const onExit = () => navigate('/french');
    const { vocabulary, getWeightedPracticeWords, preloadAudioForWords } = useVocabulary();
    const { addXP, addCoins, stats } = useProgress();
    const [sessionQueue] = useState(() =>
        makeDailyMix(vocabulary, getWeightedPracticeWords(10), stats.speedRoundEnabled)
    );
    const [currentIndex, setCurrentIndex] = useState(0);
    const [totals, setTotals] = useState(startingTotals);
    const submitted = useRef(-1);
    const [openingXP] = useState(stats.xp);
    const [openingCoins] = useState(stats.coins || 0);
    const current = sessionQueue[currentIndex];
    useEffect(() => {
        preloadAudioForWords(sessionQueue.map((turn) => turn.word).filter(Boolean));
        return () => stopExample();
    }, [sessionQueue, preloadAudioForWords]);

    function advance(response) {
        if (!current || submitted.current === currentIndex) return;
        submitted.current = currentIndex;
        stopExample();
        const next = tally(totals, current, response);
        setTotals(next);
        setCurrentIndex(currentIndex + 1);
        if (currentIndex + 1 !== sessionQueue.length) return;
        // Include the final turn immediately. React will commit the updated
        // state after this handler returns.
        addXP(next.bonus);
        addCoins(25);
        SoundManager.playLevelUp();
        if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) triggerConfetti();
    }

    return (
        <GameLayout title="Daily Mix" onBack={onExit}>
            <div id="daily-mix-container" data-explicit-words="" className="max-w-xl mx-auto space-y-4">
                {current ? (
                    <>
                        <p className="text-slate-300 font-bold">
                            Challenge {currentIndex + 1} of {sessionQueue.length}
                        </p>
                        {current.type === 'speed' ? (
                            <SpeedRound vocabulary={vocabulary} onComplete={advance} />
                        ) : (
                            <Question
                                key={currentIndex}
                                turn={current}
                                position={currentIndex + 1}
                                advance={advance}
                            />
                        )}
                    </>
                ) : (
                    <SuccessState
                        title="Daily Mix complete"
                        actionLabel="Return to French collection"
                        onAction={onExit}
                        playSound={false}
                        description={`${totals.correct} of ${totals.checked} correct without help.`}
                    >
                        {totals.practised > 0 && (
                            <p className="text-slate-300">
                                {totals.practised} guided or self-checked. {totals.recalled} recalled before
                                revealing the answer.
                            </p>
                        )}
                        <p className="font-bold text-teal-100">{stats.xp - openingXP} XP · {stats.coins - openingCoins} coins</p>
                    </SuccessState>
                )}
            </div>
        </GameLayout>
    );
}
