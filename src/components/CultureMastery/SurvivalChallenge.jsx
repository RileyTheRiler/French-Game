import { useState, useEffect, useReducer, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useReducedMotion } from 'framer-motion';
import { Clock, CheckCircle, Lightbulb, TimerOff } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useProgress } from '../../context/ProgressContext';
import { GameLayout } from '../layout/GameLayout';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { SURVIVAL_SCENARIOS } from '../../data/survivalScenarios';
import Listen from '../FrenchAudioButton';
import { stopExample } from '../../learning/courseAudio';
import Words from '../../pronunciation/Words';
import SoundManager from '../../utils/SoundManager';
import { survivalRound, HINT_LIMIT, HINT_COST } from './survivalRound';
import useChallengeClock from './useChallengeClock';

function ScenarioList({ timed, setTimed, start }) {
    return (
        <div className="max-w-4xl mx-auto pb-8" data-explicit-words>
            <Card className="p-4 mb-5 flex flex-wrap gap-4 items-center justify-between">
                <div className="max-w-lg text-slate-200">
                    <h2 className="font-bold text-lg mb-1 text-white">Choose a situation</h2>
                    <p className="text-sm">
                        {timed
                            ? 'Beat the clock. It pauses while you listen or check a word. Mistakes and hints cost seconds.'
                            : 'Take your time. You can listen, check words and use hints without a countdown.'}
                    </p>
                </div>
                <div className="flex flex-wrap gap-1" role="group" aria-label="Timer">
                    {[true, false].map((value) => (
                        <Button
                            key={String(value)}
                            type="button"
                            size="sm"
                            className="min-h-11"
                            variant={timed === value ? 'primary' : 'outline'}
                            aria-pressed={timed === value}
                            onClick={() => setTimed(value)}
                        >
                            {value ? <Clock size={17} /> : <TimerOff size={17} />}
                            {value ? 'Timed' : 'Untimed'}
                        </Button>
                    ))}
                </div>
            </Card>
            <div className="grid gap-3 md:grid-cols-2">
                {SURVIVAL_SCENARIOS.map((scenario) => (
                    <Card
                        key={scenario.id}
                        onClick={() => start(scenario)}
                        className="p-4 hover:bg-slate-700/60 cursor-pointer border-slate-600 hover:border-violet-300"
                    >
                        <span className="flex items-center flex-wrap gap-2 text-sm">
                            <span className="text-2xl mr-1" aria-hidden="true">
                                {scenario.icon}
                            </span>
                            <Badge
                                variant={
                                    scenario.difficulty === 'Beginner'
                                        ? 'success'
                                        : scenario.difficulty === 'Intermediate'
                                          ? 'warning'
                                          : 'danger'
                                }
                            >
                                {scenario.difficulty}
                            </Badge>
                            {timed && <span className="ml-auto text-slate-200">{scenario.timeLimit}s</span>}
                        </span>
                        <span className="mt-2 block font-bold text-lg text-white">
                            <Words interactive={false}>{scenario.title}</Words>
                        </span>
                        <span className="block text-violet-200 text-sm font-semibold">{scenario.titleEn}</span>
                        <span className="mt-2 block text-slate-200 text-sm">
                            <Words interactive={false}>{scenario.description}</Words>
                        </span>
                    </Card>
                ))}
            </div>
        </div>
    );
}

function Outcome({ round, menu, retry }) {
    const { scenario, result, timed, remaining } = round;
    return (
        <Card initial={false} className="p-4 sm:p-6">
            <div className="flex flex-wrap gap-2 items-center mb-3">
                {result.success ? (
                    <CheckCircle className="text-teal-300" />
                ) : (
                    <TimerOff className="text-amber-300" />
                )}
                <h2 className="text-lg font-bold">{scenario.titleEn}</h2>
            </div>
            {result.message && (
                <div className="flex gap-2 items-center justify-between text-lg">
                    <Words>{result.message}</Words>
                    <Listen text={result.message} label="Listen to outcome" />
                </div>
            )}
            {result.success ? (
                <p className="text-sm mt-2 text-teal-200">
                    +{result.score} collection XP {timed && ` · ${remaining}s left`}
                </p>
            ) : (
                <p>Review the words below or try the untimed round to practise at your own pace.</p>
            )}
            <div className="flex flex-wrap gap-3 my-5">
                <Button type="button" onClick={retry}>
                    Try again
                </Button>
                <Button type="button" variant="outline" onClick={menu}>
                    Choose another
                </Button>
            </div>
            <h3 className="font-bold mb-2">Useful words</h3>
            <ul className="divide-y divide-white/10">
                {scenario.vocabulary.map(({ french, english }) => (
                    <li key={french} className="flex gap-2 py-2 items-center justify-between">
                        <div>
                            <Words>{french}</Words>
                            <span className="block text-slate-300 text-sm">{english}</span>
                        </div>
                        <Listen text={french} label={`Listen to ${french}`} />
                    </li>
                ))}
            </ul>
        </Card>
    );
}

function Scene({ round, choose, hint, paused }) {
    const { stage, scenario, remaining, timed, feedback, showHint, hints } = round;
    const lines = [stage.situation, stage.systemMessage, stage.npcMessage].filter(Boolean);
    const percent = (100 * remaining) / scenario.timeLimit;
    return (
        <>
            {timed && (
                <div className="sticky top-[60px] z-10 mb-2 py-2 bg-slate-950">
                    <div className="flex items-center gap-2 text-sm mb-2">
                        <Clock size={16} />
                        {paused ? 'Paused' : 'Time remaining'}
                        <strong role="timer" className="ml-auto tabular-nums">
                            {remaining}s
                        </strong>
                    </div>
                    <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden">
                        <div
                            className={`h-full ${percent > 50 ? 'bg-teal-300' : percent > 25 ? 'bg-amber-300' : 'bg-red-400'}`}
                            style={{ width: percent + '%' }}
                        />
                    </div>
                </div>
            )}
            {feedback && (
                <p role="status" className="text-sm text-amber-200 mb-3">
                    {feedback}
                </p>
            )}
            <Card className="p-4 sm:p-5 mb-4 space-y-3" initial={false} data-scene={stage.id}>
                {lines.map((line, index) => (
                    <div key={line} className="flex items-start justify-between gap-1">
                        <div className="min-w-0">
                            {line === stage.npcMessage && (
                                <p lang="fr" className="text-sm font-bold text-violet-200 mb-1">
                                    {stage.npcSpeaker}
                                </p>
                            )}
                            <p className="whitespace-pre-line leading-7 text-white sm:text-lg">
                                <Words>{line}</Words>
                            </p>
                        </div>
                        <Listen text={line} label={index === 0 ? 'Listen to scene' : 'Listen to speaker'} />
                    </div>
                ))}
            </Card>
            <h2 className="font-bold mb-2">What do you do?</h2>
            <div className="grid gap-2" role="group" aria-label="Responses">
                {stage.options.map((option, index) => (
                    <div className="flex gap-1 items-center" key={option.text}>
                        <Button
                            type="button"
                            variant="outline"
                            className="text-left flex-1 min-w-0 justify-start py-3 px-3 bg-slate-900/50"
                            onClick={() => choose(index)}
                        >
                            <Words interactive={false}>{option.text}</Words>
                        </Button>
                        <Listen text={option.text} label={`Listen to response ${index + 1}`} />
                    </div>
                ))}
            </div>
            <div className="mt-4">
                {!showHint && (
                    <Button
                        type="button"
                        className="min-h-11 text-amber-200 px-2"
                        size="sm"
                        variant="ghost"
                        onClick={hint}
                        disabled={hints >= HINT_LIMIT}
                    >
                        <Lightbulb size={18} />
                        {hints >= HINT_LIMIT
                            ? 'No hints left'
                            : `Hint · ${HINT_LIMIT - hints} left${timed ? ' · −' + HINT_COST + 's' : ''}`}
                    </Button>
                )}
                {showHint && (
                    <p role="status" className="p-3 rounded-xl bg-amber-200/10 text-amber-100">
                        {stage.hint}
                    </p>
                )}
            </div>
        </>
    );
}

export default function SurvivalChallenge() {
    const navigate = useNavigate();
    const { addXP, updateSurvivalBest } = useProgress();
    const [round, dispatch] = useReducer(survivalRound, null);
    const [timed, setTimed] = useState(true);
    const reduced = useReducedMotion();
    const paid = useRef();
    const scene = useRef(null);
    const { result, scenario, turn, remaining } = round ?? {};
    const { paused, flush } = useChallengeClock(Boolean(round?.timed && !result), dispatch);

    useEffect(() => {
        if (!result || paid.current === result) return;
        paid.current = result;
        if (!result.success) {
            SoundManager.playMiss();
            return;
        }
        addXP(result.score);
        if (timed) updateSurvivalBest(scenario.id, remaining);
        SoundManager.playLevelUp();
        if (!reduced) confetti({ particleCount: 70, spread: 70, disableForReducedMotion: true });
    }, [result, addXP, updateSurvivalBest, scenario, remaining, timed, reduced]);

    useEffect(() => {
        scene.current?.focus({ preventScroll: true });
        window.scrollTo(0, 0);
        return stopExample;
    }, [turn, result]);

    function start(challenge) {
        dispatch({ type: 'start', scenario: challenge, timed });
    }
    function menu() {
        dispatch({ type: 'menu' });
    }
    function choose(index) {
        flush();
        const option = round.stage.options[index];
        if (!option.isCorrect) SoundManager.playMiss();
        else if (!scenario.stages.find((s) => s.id === option.nextStage).isEnd) SoundManager.playMatch();
        dispatch({ type: 'choose', index, turn });
    }
    function hint() {
        flush();
        dispatch({ type: 'hint', turn });
    }

    if (!round)
        return (
            <GameLayout
                title="Survival Mode"
                subtitle="French in everyday situations"
                onBack={() => navigate('/french')}
            >
                <ScenarioList timed={timed} setTimed={setTimed} start={start} />
            </GameLayout>
        );

    const title = result ? (result.success ? 'Mission complete!' : 'Time’s up!') : scenario.titleEn;
    return (
        <GameLayout title={title} subtitle={timed ? 'Timed challenge' : 'Untimed practice'} onBack={menu}>
            <section
                data-explicit-words
                aria-label={result ? title : `${title} · Turn ${turn}`}
                ref={scene}
                tabIndex={-1}
                className="max-w-2xl mx-auto pb-8 focus:outline-none [overflow-wrap:anywhere]"
            >
                {result ? (
                    <Outcome round={round} menu={menu} retry={() => start(scenario)} />
                ) : (
                    <Scene key={turn} round={round} paused={paused} hint={hint} choose={choose} />
                )}
            </section>
        </GameLayout>
    );
}
