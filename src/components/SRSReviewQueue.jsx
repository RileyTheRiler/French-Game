import { ContextPrompt, ReviewNote, ReviewWord } from './FrenchReview';
import { SpokenForm } from './FrenchForm';
import { stopExample } from '../learning/courseAudio';
import { useState, useEffect, useCallback, useRef, useLayoutEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Brain, Check, Target } from 'lucide-react';
import { useVocabulary } from '../context/VocabularyContext';
import { useProgress } from '../context/ProgressContext';
import { GameLayout } from './layout/GameLayout';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
import { Card } from './ui/Card';
import { LoadingState } from './ui/LoadingState';
import { SuccessState } from './ui/SuccessState';
import { triggerShake, triggerConfetti } from '../utils/InteractionEffects';
import SoundManager from '../utils/SoundManager';
import { calculateRetentionProbability, sortByReviewPriority, getAdaptiveLearningRate } from '../utils/srs';
import { generateContextCloze } from '../data/contextClozeData';

const GRADES = [
    {
        key: 'again',
        label: 'Again',
        grade: 1,
        color: 'bg-red-500/20 text-red-200 border-red-500/30',
        desc: 'Completely forgot'
    },
    {
        key: 'hard',
        label: 'Hard',
        grade: 3,
        color: 'bg-orange-500/20 text-orange-200 border-orange-500/30',
        desc: 'Took effort'
    },
    {
        key: 'good',
        label: 'Good',
        grade: 4,
        color: 'bg-emerald-500/20 text-emerald-200 border-emerald-500/30',
        desc: 'Recalled correctly'
    },
    {
        key: 'easy',
        label: 'Easy',
        grade: 5,
        color: 'bg-indigo-500/20 text-indigo-200 border-indigo-500/30',
        desc: 'Instant recall'
    }
];

const RetentionIndicator = ({ probability }) => {
    const percentage = Math.round(probability * 100);
    const color = probability > 0.8 ? 'text-emerald-200' : probability > 0.5 ? 'text-amber-200' : 'text-red-200';
    const bgColor = probability > 0.8 ? 'bg-emerald-500' : probability > 0.5 ? 'bg-amber-500' : 'bg-red-500';

    return (
        <div className="flex items-center gap-2">
            <div className="w-20 h-2 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                    className={`h-full ${bgColor}`}
                    initial={false}
                    animate={{ width: `${percentage}%` }}
                    transition={{ duration: 0.5 }}
                />
            </div>
            <span className={`text-xs font-bold ${color}`}>{percentage}%</span>
        </div>
    );
};

const SRSReviewQueue = () => {
    const navigate = useNavigate();
    const { getDueWords, updateWordProgress } = useVocabulary();
    const { addCoins, stats: progress } = useProgress();
    const [openingXP] = useState(progress.xp);

    const [reviewQueue] = useState(() =>
        sortByReviewPriority(getDueWords())
            .slice(0, 20)
            .map((word, index) => ({
                ...word,
                cloze: index % 3 === 1 ? generateContextCloze(word, 2) : null,
                retention: calculateRetentionProbability(word.srs)
            }))
    );
    const [currentIndex, setCurrentIndex] = useState(0);
    const clozeData = reviewQueue[currentIndex]?.cloze;
    const mode = clozeData ? 'cloze' : 'flashcard';
    const [isRevealed, setIsRevealed] = useState(false);
    const [sessionComplete, setSessionComplete] = useState(false);
    const title = useRef(null);
    const graded = useRef(-1);
    useEffect(() => () => stopExample(), []);
    useLayoutEffect(() => {
        if (currentIndex > 0) title.current?.focus();
    }, [currentIndex]);

    // Session stats
    const [stats, setStats] = useState({ correct: 0, total: 0 });

    // Cloze state
    const [selectedOption, setSelectedOption] = useState(null);
    const [clozeAnswered, setClozeAnswered] = useState(false);

    const initializeCard = useCallback(() => {
        setIsRevealed(false);
        setSelectedOption(null);
        setClozeAnswered(false);
    }, []);

    const currentWord = reviewQueue[currentIndex];

    const handleGrade = useCallback(
        (gradeKey) => {
            if (!currentWord || graded.current === currentIndex) return;
            if (clozeData ? !clozeAnswered : !isRevealed) return;
            if (clozeData && selectedOption !== clozeData.answer && gradeKey !== 'again') return;
            graded.current = currentIndex;
            stopExample();

            const gradeInfo = GRADES.find((g) => g.key === gradeKey);
            const adaptiveRate = getAdaptiveLearningRate(currentWord);

            // Update word progress with enhanced SRS
            updateWordProgress(currentWord.id, gradeInfo.grade, {
                adaptiveRate
            });

            // Update stats
            const isCorrect = gradeInfo.grade >= 3;

            setStats((prev) => ({
                correct: prev.correct + (isCorrect ? 1 : 0),
                total: prev.total + 1
            }));

            if (!clozeData && isCorrect) {
                SoundManager.playMatch();
            } else if (!clozeData) {
                SoundManager.playMiss();
                triggerShake('srs-card-container');
            }

            // Move to next card
            if (currentIndex < reviewQueue.length - 1) {
                setCurrentIndex((prev) => prev + 1);
                initializeCard();
            } else {
                if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) triggerConfetti();
                SoundManager.playLevelUp();
                // VocabularyContext awards 10 XP for passing a review.
                addCoins((stats.correct + Number(isCorrect)) * 2);
                setSessionComplete(true);
            }
        },
        [
            currentWord,
            currentIndex,
            reviewQueue,
            clozeData,
            clozeAnswered,
            isRevealed,
            selectedOption,
            updateWordProgress,
            initializeCard,
            stats.correct,
            addCoins
        ]
    );

    const handleClozeAnswer = useCallback(
        (option) => {
            if (clozeAnswered || !clozeData) return;

            setSelectedOption(option);
            setClozeAnswered(true);

            const isCorrect = option === clozeData.answer;

            if (isCorrect) {
                SoundManager.playMatch();
            } else {
                SoundManager.playMiss();
                triggerShake('srs-card-container');
            }
        },
        [clozeAnswered, clozeData]
    );

    if (reviewQueue.length === 0) {
        return (
            <GameLayout title="SRS Review" onBack={() => navigate('/french')}>
                <div className="flex flex-col items-center justify-center min-h-[60vh]">
                    <div className="p-6 bg-emerald-500/20 rounded-full mb-6">
                        <Check size={48} className="text-emerald-200" />
                    </div>
                    <h2 className="text-2xl font-bold text-white mb-2">All Caught Up!</h2>
                    <p className="text-slate-300 mb-8">No words due for review right now.</p>
                    <Button onClick={() => navigate('/french')}>Return Home</Button>
                </div>
            </GameLayout>
        );
    }

    if (sessionComplete) {
        return (
            <GameLayout title="Review Complete" onBack={() => navigate('/french')}>
                <SuccessState
                    title="Review complete"
                    playSound={false}
                    description={`You reviewed ${stats.total} words and marked ${stats.total - stats.correct} to practise again.`}
                    actionLabel="Return to French collection"
                    onAction={() => navigate('/french')}
                >
                    <p className="text-slate-200">
                        {stats.correct} recalled · {progress.xp - openingXP} XP
                    </p>
                </SuccessState>
            </GameLayout>
        );
    }

    if (!currentWord) return <LoadingState message="Loading review..." />;

    return (
        <GameLayout
            title="SRS Review"
            subtitle={`${currentIndex + 1} / ${reviewQueue.length}`}
            onBack={() => navigate('/french')}
            headerRight={
                <div className="flex items-center gap-3">
                    <Badge variant="outline" className="border-indigo-500/30 text-indigo-300">
                        <Brain size={14} className="mr-1" /> {stats.correct}/{stats.total}
                    </Badge>
                </div>
            }
        >
            <div id="srs-card-container" data-explicit-words="" className="max-w-xl mx-auto space-y-4">
                <div className="flex flex-wrap justify-between items-center gap-2">
                    <span className="text-sm text-slate-300 flex items-center gap-2">
                        <Target size={16} aria-hidden="true" />
                        {currentWord.lastPracticed ? (
                            <>
                                Recall estimate <RetentionIndicator probability={currentWord.retention} />
                            </>
                        ) : (
                            'First review'
                        )}
                    </span>
                    <span ref={title} tabIndex={-1} className="font-bold text-teal-200 outline-none">
                        Word {currentIndex + 1} of {reviewQueue.length}
                    </span>
                </div>
                <Card
                    initial={false}
                    key={currentWord.id}
                    data-word={currentWord.id}
                    className="p-4 sm:p-6 space-y-4 break-words"
                >
                    {mode === 'cloze' ? (
                        <ContextPrompt
                            exercise={clozeData}
                            selected={selectedOption}
                            onAnswer={handleClozeAnswer}
                        />
                    ) : !isRevealed ? (
                        <>
                            <h2 className="font-bold">What does this mean?</h2>
                            <div className="text-2xl">
                                <SpokenForm text={currentWord.french} />
                            </div>
                            <Button className="w-full" onClick={() => setIsRevealed(true)}>
                                Reveal translation
                            </Button>
                        </>
                    ) : (
                        <ReviewNote>
                            <ReviewWord word={currentWord} />
                        </ReviewNote>
                    )}
                </Card>

                {(clozeAnswered || isRevealed) &&
                    (clozeAnswered && selectedOption !== clozeData.answer ? (
                        <Button className="w-full" onClick={() => handleGrade('again')}>
                            Save for more practice
                        </Button>
                    ) : (
                        <section className="space-y-3">
                            <h2 className="font-semibold">How well did you remember?</h2>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                                {GRADES.map((grade) => (
                                    <Button
                                        variant="outline"
                                        key={grade.key}
                                        className={`flex-col items-center gap-1 px-2 py-3 border ${grade.color}`}
                                        onClick={() => handleGrade(grade.key)}
                                    >
                                        <span className="font-bold">{grade.label}</span>
                                        <span className="text-xs text-white">{grade.desc}</span>
                                    </Button>
                                ))}
                            </div>
                        </section>
                    ))}
            </div>
        </GameLayout>
    );
};

export default SRSReviewQueue;
