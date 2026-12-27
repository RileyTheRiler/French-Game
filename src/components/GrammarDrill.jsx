import { useState, useEffect, useRef, useLayoutEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, CheckCircle, XCircle, Lightbulb, Trophy, RotateCcw } from 'lucide-react';
import { GRAMMAR_DRILLS, GRAMMAR_TIPS, DRILL_CATEGORIES, grammarExamples } from '../data/grammar';
import { useProgress } from '../context/ProgressContext';
import { calculateRewards } from '../utils/rewardSystem';
import SoundManager from '../utils/SoundManager';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
import { GameLayout } from './layout/GameLayout';
import GrammarInsightCard from './ui/GrammarInsightCard';
import DifficultySlider from './ui/DifficultySlider';

import { FrenchTerms, Gap, SpokenForm } from './FrenchForm';
import Words from '../pronunciation/Words';
import { stopExample } from '../learning/courseAudio';
import { shuffle } from '../learning/model';

function Prompt({ drill }) {
    const { prompt } = drill;
    const parts = prompt.match(/^(.+___.*) \((.+)\)$/);
    if (parts)
        return (
            <div className="space-y-3 mb-4">
                <h2 className="text-xl font-bold text-white">{parts[2]}</h2>
                <Gap text={parts[1]} />
            </div>
        );
    return (
        <h2 className="text-xl font-bold text-white mb-4">
            {prompt
                .split(/(aller|passé composé)/)
                .map((term, i) => (i % 2 ? <Words key={i}>{term}</Words> : term))}
        </h2>
    );
}

function selectDrills(difficulty) {
    const bands = {
        1: ['beginner'],
        2: ['beginner', 'intermediate'],
        3: ['beginner', 'intermediate'],
        4: ['intermediate'],
        5: ['intermediate', 'advanced']
    };
    const allowedDifficulties = bands[difficulty] || bands[3];
    let pool = GRAMMAR_DRILLS.filter((d) => allowedDifficulties.includes(d.difficulty || 'beginner'));
    if (pool.length < 6) {
        pool = GRAMMAR_DRILLS;
    }
    return shuffle(pool)
        .slice(0, 10)
        .map((item) => ({ ...item, options: shuffle(item.options) }));
}

const GrammarDrill = () => {
    const navigate = useNavigate();
    const { addXP, addCoins, updateDailyStat, stats, recordCategoryPerformance, setModeDifficulty } =
        useProgress();
    const difficultySetting = stats?.difficultySettings?.grammar || 2;
    const [difficulty, setDifficulty] = useState(difficultySetting);
    const [sessionPoints, setSessionPoints] = useState(0);
    const questionStartRef = useRef(0);

    const [drills, setDrills] = useState(() => selectDrills(difficulty));
    const [currentIndex, setCurrentIndex] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState(null);
    const [showResult, setShowResult] = useState(false);
    const [showTip, setShowTip] = useState(false);
    const [score, setScore] = useState({ correct: 0, total: 0, guided: 0, independent: 0 });
    const [sessionComplete, setSessionComplete] = useState(false);
    const feedback = useRef(null);
    const question = useRef(null);
    const [sessionReward, setSessionReward] = useState(null);

    useEffect(() => {
        questionStartRef.current = performance.now();
        return () => stopExample();
    }, []);
    useLayoutEffect(() => {
        const element = showResult ? feedback.current : question.current;
        element?.focus({ preventScroll: true });
        element?.scrollIntoView({ block: 'nearest' });
    }, [currentIndex, showResult, sessionComplete]);

    useEffect(() => {
        setModeDifficulty('grammar', difficulty);
    }, [difficulty, setModeDifficulty]);

    const currentDrill = drills[currentIndex];
    const relatedTip = currentDrill ? GRAMMAR_TIPS.find((t) => t.id === currentDrill.tip) : null;
    const category = currentDrill ? DRILL_CATEGORIES[currentDrill.category] : null;
    const categoryPerf = stats?.categoryPerformance?.[currentDrill?.category] || null;
    const categoryAccuracy =
        categoryPerf?.accuracy ?? (categoryPerf ? categoryPerf.correct / (categoryPerf.attempts || 1) : 1);
    const allowInstantTip = difficulty <= 2 || categoryAccuracy < 0.7;

    const handleAnswer = (answer, timestamp) => {
        if (showResult) return;

        setSelectedAnswer(answer);
        setShowResult(true);

        const isCorrect = answer === currentDrill.answer;
        const responseTime = Math.max(0, timestamp - questionStartRef.current);
        if (!showTip)
            recordCategoryPerformance(currentDrill.category, {
                success: isCorrect,
                responseTime,
                mode: 'grammar'
            });

        setScore((prev) => ({
            correct: prev.correct + (isCorrect ? 1 : 0),
            total: prev.total + 1,
            guided: prev.guided + Number(showTip),
            independent: prev.independent + Number(!showTip && isCorrect)
        }));

        if (isCorrect) {
            SoundManager.playSuccess();
            updateDailyStat('dailyGrammar', 1);
            const difficultyBoost = 1 + (difficulty - 2) * 0.12;

            const adaptiveReward = Math.max(5, Math.round(currentDrill.xpReward * difficultyBoost));
            setSessionPoints((prev) => prev + adaptiveReward);
            addXP(adaptiveReward);
        } else {
            SoundManager.playFailure();
            setSessionPoints((prev) => Math.max(0, prev - 5));
        }
    };

    const nextDrill = () => {
        stopExample();
        if (currentIndex + 1 >= drills.length) {
            const reward = calculateRewards('grammar', {
                correct: score.correct,
                total: score.total
            });
            setSessionReward(reward);
            addXP(reward.xp);
            addCoins(reward.coins);
            SoundManager.playLevelUp();
            setSessionComplete(true);
        } else {
            setCurrentIndex((prev) => prev + 1);
            setSelectedAnswer(null);
            setShowResult(false);
            setShowTip(false);
            questionStartRef.current = performance.now();
        }
    };

    const restartSession = (value = difficulty) => {
        stopExample();
        const shuffled = selectDrills(value);
        setDrills(shuffled);
        setCurrentIndex(0);
        setSelectedAnswer(null);
        setShowResult(false);
        setScore({ correct: 0, total: 0, guided: 0, independent: 0 });
        setSessionComplete(false);
        setShowTip(false);
        setSessionReward(null);
        setSessionPoints(0);
        questionStartRef.current = performance.now();
    };

    const [model, translation, explanation] = grammarExamples[currentDrill.id];
    const changeDifficulty = (value) => {
        setDifficulty(value);
        restartSession(value);
    };

    if (sessionComplete) {
        const percentage = Math.round((score.correct / score.total) * 100);
        return (
            <GameLayout title="Grammar Drill" onBack={() => navigate('/french')}>
                <motion.div initial={false} animate={{ opacity: 1, scale: 1 }} className="max-w-lg mx-auto">
                    <Card initial={false} className="p-4 sm:p-8 text-center" data-explicit-words="">
                        <Trophy size={64} className="text-amber-400 mx-auto mb-4" />
                        <h2
                            ref={feedback}
                            tabIndex={-1}
                            className="text-3xl font-bold text-white mb-2 outline-none"
                        >
                            Round complete
                        </h2>
                        <p className="text-slate-200">
                            You got {score.correct} of {score.total} right.
                        </p>
                        <p className="text-slate-300 mb-5">
                            {score.total > score.guided && (
                                <>
                                    {score.independent} of {score.total - score.guided} correct without hints.{' '}
                                </>
                            )}
                            {score.guided > 0 && <>Hints used on {score.guided}.</>}
                        </p>

                        <div className="mb-8">
                            <div className="text-6xl font-black text-teal-100">{percentage}%</div>
                            <Badge
                                variant={percentage >= 80 ? 'success' : percentage >= 50 ? 'warning' : 'danger'}
                            >
                                {percentage >= 80
                                    ? 'Excellent!'
                                    : percentage >= 50
                                      ? 'Good Job!'
                                      : 'Keep Practicing!'}
                            </Badge>
                            <div className="mt-3">
                                <Badge variant="outline">Round points {sessionPoints}</Badge>
                            </div>
                        </div>

                        {sessionReward && (
                            <div className="flex flex-wrap justify-center gap-3 mb-6">
                                <div className="bg-indigo-500/10 border border-indigo-500/30 px-3 py-4 rounded-2xl text-center">
                                    <p className="text-xs uppercase text-indigo-200 tracking-wider">XP</p>
                                    <p className="text-3xl font-black text-indigo-300">+{sessionReward.xp}</p>
                                </div>
                                <div className="bg-amber-500/10 border border-amber-500/30 px-3 py-4 rounded-2xl text-center">
                                    <p className="text-xs uppercase text-amber-200 tracking-wider">Coins</p>
                                    <p className="text-3xl font-black text-amber-300">+{sessionReward.coins}</p>
                                </div>
                            </div>
                        )}

                        <DifficultySlider className="mb-6" value={difficulty} onChange={setDifficulty} />
                        <div className="flex flex-wrap gap-3 justify-center">
                            <Button variant="ghost" onClick={() => navigate('/french')}>
                                <ArrowLeft size={18} /> Menu
                            </Button>
                            <Button onClick={() => restartSession()}>
                                <RotateCcw size={18} /> Try again
                            </Button>
                        </div>
                    </Card>
                </motion.div>
            </GameLayout>
        );
    }

    return (
        <GameLayout title="Grammar Drill" onBack={() => navigate('/french')}>
            {currentIndex === 0 && !showResult && !showTip && (
                <DifficultySlider
                    value={difficulty}
                    onChange={changeDifficulty}
                    className="max-w-2xl mx-auto mb-4"
                />
            )}
            <div className="max-w-2xl mx-auto mb-6">
                <div className="flex justify-between text-sm text-slate-300 mb-2">
                    <span>
                        Question {currentIndex + 1} of {drills.length}
                    </span>
                    <span>{score.correct} correct</span>
                </div>
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${((currentIndex + 1) / drills.length) * 100}%` }}
                        className="h-full bg-gradient-to-r from-indigo-500 to-violet-500"
                    />
                </div>
            </div>

            {/* Question Card */}
            <motion.div
                key={currentDrill.id}
                initial={false}
                animate={{ opacity: 1, x: 0 }}
                className="max-w-2xl mx-auto"
            >
                <Card
                    initial={false}
                    className="p-4 sm:p-7"
                    data-question={currentDrill.id}
                    data-explicit-words=""
                >
                    {/* Category Badge */}
                    {category && (
                        <div ref={question} tabIndex={-1} className="mb-4 outline-none">
                            <Badge variant="outline" className="text-sm">
                                {category.icon} {category.name}
                            </Badge>
                        </div>
                    )}

                    {/* Prompt */}
                    <Prompt drill={currentDrill} />

                    {relatedTip && allowInstantTip && !showResult && !showTip && (
                        <Button variant="ghost" onClick={() => setShowTip(true)} className="mb-4 gap-2">
                            <Lightbulb size={18} /> Show hint
                        </Button>
                    )}

                    {showTip && !showResult && (
                        <aside role="status" className="rounded-xl mb-4 p-4 bg-indigo-950 text-indigo-100">
                            <strong className="block mb-2">Guided practice</strong>
                            <FrenchTerms text={relatedTip.content} />
                        </aside>
                    )}
                    <div
                        role="group"
                        aria-label="Answer choices"
                        className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-5"
                    >
                        {currentDrill.options.map((option, idx) => {
                            const isSelected = selectedAnswer === option;
                            const isCorrect = option === currentDrill.answer;

                            let buttonClass =
                                'w-full p-3 rounded-xl border-2 text-left font-medium transition-all ';
                            if (showResult) {
                                if (isCorrect) {
                                    buttonClass += 'border-emerald-500 bg-emerald-500/20 text-emerald-300';
                                } else if (isSelected && !isCorrect) {
                                    buttonClass += 'border-red-500 bg-red-500/20 text-red-300';
                                } else {
                                    buttonClass += 'border-white/10 bg-slate-800/50 text-slate-300';
                                }
                            } else {
                                buttonClass +=
                                    'border-white/10 bg-slate-800/50 text-white hover:border-indigo-500 hover:bg-indigo-500/10';
                            }

                            return (
                                <motion.button
                                    key={idx}
                                    whileHover={!showResult ? { scale: 1.02 } : {}}
                                    whileTap={!showResult ? { scale: 0.98 } : {}}
                                    onClick={(event) => handleAnswer(option, event.timeStamp)}
                                    disabled={showResult}
                                    className={buttonClass}
                                >
                                    <span className="flex items-center gap-3">
                                        {showResult && isCorrect && <CheckCircle size={20} />}
                                        {showResult && isSelected && !isCorrect && <XCircle size={20} />}
                                        <Words interactive={false}>{option}</Words>
                                    </span>
                                </motion.button>
                            );
                        })}
                    </div>

                    {/* Result Feedback */}
                    <AnimatePresence>
                        {showResult && (
                            <motion.div
                                initial={false}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="space-y-4"
                            >
                                <section
                                    ref={feedback}
                                    tabIndex={-1}
                                    className="rounded-xl space-y-2 bg-slate-900 p-4 outline-none"
                                >
                                    <h3 className="font-bold text-teal-100">
                                        {selectedAnswer === currentDrill.answer ? (
                                            showTip ? (
                                                'Correct with a hint'
                                            ) : (
                                                'Correct'
                                            )
                                        ) : (
                                            <>
                                                <span className="text-amber-200">Use </span>
                                                <Words>{currentDrill.answer}</Words>
                                            </>
                                        )}
                                    </h3>
                                    <div className="text-xl">
                                        <SpokenForm text={model} />
                                    </div>
                                    <p className="text-slate-300">{translation}</p>
                                    <p>
                                        <FrenchTerms text={explanation} />
                                    </p>
                                </section>

                                {relatedTip && (
                                    <GrammarInsightCard
                                        compact
                                        tip={relatedTip}
                                        isCorrect={selectedAnswer === currentDrill.answer}
                                        showDeepDiveLink={true}
                                        onDeepDiveClick={() => navigate('/grammar-deep-dive')}
                                    />
                                )}

                                {/* Next Button */}
                                <Button onClick={nextDrill} className="w-full mt-4">
                                    {currentIndex + 1 >= drills.length ? 'Finish' : 'Next question'}
                                </Button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </Card>
            </motion.div>
        </GameLayout>
    );
};

export default GrammarDrill;
