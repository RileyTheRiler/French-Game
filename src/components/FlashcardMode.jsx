import FrenchReviewCard, { ReviewGrades } from './FrenchReviewCard';
import { isPassingGrade, sortByReviewPriority } from '../utils/srs';
import { useState, useEffect, useCallback, useRef } from 'react';
import { useLearningPath } from '../context/LearningPathContext';
import { getPersonalizedQueue } from '../services/AdaptiveLearningEngine';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, RotateCcw, Pin, Clock3, BellOff } from 'lucide-react';
import { useVocabulary } from '../context/VocabularyContext';
import { useProgress } from '../context/ProgressContext';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
import { GameLayout } from './layout/GameLayout';
import { calculateRewards } from '../utils/rewardSystem';
import DifficultySlider from './ui/DifficultySlider';
import { formatRelativeTime } from '../utils/time';

const FlashcardMode = ({ mode = 'standard' }) => {
    const { deckId } = useParams();
    const navigate = useNavigate();
    const [params] = useSearchParams();
    const { skillProfile } = useLearningPath();
    const topic = !deckId && params.get('topic');
    const suggested = !deckId && params.get('focus') === 'suggested';
    const focused = Boolean(topic || suggested);
    const onExit = useCallback(() => navigate(focused ? '/learn' : '/french'), [navigate,focused]);

    const {
        updateWordProgress,
        vocabulary,
        playWordAudio,
        getWeightedPracticeWords,
        getDeckWords,
        customDecks,
        togglePinWord,
        snoozeWord,
        clearSnooze,
        markWordSeen,
        CATEGORIES
    } = useVocabulary();

    const {
        reducedMotion,
        logWordAttempt,
        globalDifficulty,
        addXP,
        addCoins,
        updateDailyStat,
        setModeDifficulty,
        stats
    } = useProgress();

    const [difficulty, setDifficulty] = useState(stats?.difficultySettings?.flashcards || 2);
    const [now] = useState(Date.now);
    const cardStartRef = useRef(0);
    const containerRef = useRef(null);

    const getStudyQueue = useCallback(() => {
        if (deckId) {
            const deckWords = getDeckWords(deckId);
            return deckWords.slice(0, 20);
        }

        if (focused) {
            const candidates = topic ? vocabulary.filter(word => (word.category || 'General') === topic) : vocabulary;
            return getPersonalizedQueue(skillProfile, candidates, 10);
        }

        // Rank the whole collection before limiting the session. A saved
        // bookshop word can be due even when it has no earlier attempts.
        let pool = getWeightedPracticeWords ? getWeightedPracticeWords(Infinity) : vocabulary;
        pool = pool.filter(card => !card.snoozeUntil || card.snoozeUntil <= now);
        if (mode === 'mix') {
            pool = [...pool].sort(() => Math.random() - 0.5);
        } else {
            pool = sortByReviewPriority(pool, now);
        }

        // Session size adjusted by difficulty
        const sessionSize = globalDifficulty > 70 ? 15 : 10;
        return pool.slice(0, sessionSize);
    }, [getWeightedPracticeWords, vocabulary, mode, deckId, getDeckWords, globalDifficulty, focused, topic, skillProfile, now]);

    const [queue, setQueue] = useState(getStudyQueue);
    const [currentCardIndex, setCurrentCardIndex] = useState(0);
    const [isFlipped, setIsFlipped] = useState(false);
    const [sessionComplete, setSessionComplete] = useState(false);
    const [correctCount, setCorrectCount] = useState(0);
    const [wrongCount, setWrongCount] = useState(0);
    const [currentStreak, setCurrentStreak] = useState(0);
    const [bestStreak, setBestStreak] = useState(0);
    const [sessionReward, setSessionReward] = useState(null);
    const queued = queue[currentCardIndex];
    // Preserve scheduling order, but show changes to pin and snooze right away.
    const currentWord = vocabulary.find((word) => word.id === queued?.id) ?? queued;

    useEffect(() => {
        setModeDifficulty('flashcards', difficulty);
    }, [difficulty, setModeDifficulty]);

    useEffect(() => {
        if (queued) markWordSeen(queued.id);
    }, [queued, markWordSeen]);

    useEffect(() => {
        cardStartRef.current = performance.now();
    }, [currentCardIndex]);

    const finishSession = useCallback(
        (metrics) => {
            const reward = calculateRewards('flashcards', metrics);
            setSessionReward(reward);
            addXP(reward.xp);
            addCoins(reward.coins);
            setSessionComplete(true);
        },
        [addXP, addCoins]
    );

    const handleFlip = useCallback(() => {
        setIsFlipped((prev) => !prev);
        if (!isFlipped && currentWord) {
            playWordAudio(currentWord);
        }
    }, [currentWord, isFlipped, playWordAudio]);

    const handleGrading = useCallback(
        (grade) => {
            if (!currentWord || !isFlipped) return;
            const isCorrect = isPassingGrade(grade);

            // Calculate new stats
            const nextCorrect = isCorrect ? correctCount + 1 : correctCount;
            const nextWrong = isCorrect ? wrongCount : wrongCount + 1;
            const nextStreak = isCorrect ? currentStreak + 1 : 0;
            const nextBestStreak = isCorrect ? Math.max(bestStreak, nextStreak) : bestStreak;

            setCorrectCount(nextCorrect);
            setWrongCount(nextWrong);
            setCurrentStreak(nextStreak);
            setBestStreak(nextBestStreak);

            if (isCorrect) {
                updateDailyStat('dailyStreak', nextStreak, 'max');
            }
            updateDailyStat('dailyReviews', 1);

            logWordAttempt(
                currentWord.category || 'General',
                isCorrect,
                performance.now() - cardStartRef.current,
                currentWord.id
            );
            updateWordProgress(currentWord.id, grade, { format: 'self' });
            setIsFlipped(false);

            if (currentCardIndex < queue.length - 1) {
                setCurrentCardIndex((prev) => prev + 1);
            } else {
                finishSession({
                    correct: nextCorrect,
                    total: queue.length,
                    bestStreak: nextBestStreak
                });
            }
        },
        [
            currentCardIndex,
            currentWord,
            isFlipped,
            queue.length,
            updateWordProgress,
            logWordAttempt,
            correctCount,
            wrongCount,
            currentStreak,
            bestStreak,
            updateDailyStat,
            finishSession
        ]
    );

    useEffect(() => {
        if (containerRef.current) {
            containerRef.current.focus({ preventScroll: true });
            window.scrollTo(0, 0);
        }
    }, [currentCardIndex, sessionComplete]);

    useEffect(() => {
        const handleKeyDown = (event) => {
            if (
                event.defaultPrevented ||
                event.repeat ||
                event.target.closest('input,select,textarea,.sound-popover')
            )
                return;
            if (event.key === 'Escape') {
                event.preventDefault();
                onExit();
                return;
            }

            if (sessionComplete || !currentWord) return;
            const control = event.target.closest('button,a');
            if (control && !control.hasAttribute('data-flip')) return;
            if (!control && (event.key === ' ' || event.key === 'Enter')) {
                event.preventDefault();
                handleFlip();
            }

            if (isFlipped) {
                if (event.key === 'ArrowLeft') {
                    event.preventDefault();
                    handleGrading(false);
                }
                if (event.key === 'ArrowRight') {
                    event.preventDefault();
                    handleGrading(true);
                }
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [currentWord, isFlipped, sessionComplete, onExit, handleGrading, handleFlip]);

    if (!currentWord)
        return (
            <GameLayout title="Flashcards" onBack={onExit}>
                <p className="mb-5">No cards to review in this selection.</p>
                <Button onClick={() => deckId ? navigate('/decks') : onExit()}>
                    {deckId ? 'Choose a deck' : focused ? 'Return to practice plan' : 'Return to menu'}
                </Button>
            </GameLayout>
        );
    if (sessionComplete) {
        return (
            <GameLayout title="Session Complete">
                <div className="pb-20 flex flex-col items-center justify-center text-center">
                    <motion.div
                        initial={{ scale: 0, rotate: -10 }}
                        animate={{ scale: 1, rotate: 0 }}
                        className="mb-8 p-6 bg-emerald-500/20 rounded-full"
                    >
                        <Check size={80} className="text-emerald-400" />
                    </motion.div>
                    <h2 className="text-3xl font-black mb-4 text-white">Review complete</h2>
                    <p className="text-slate-400 mb-8 max-w-md">
                        You reviewed {queue.length} {queue.length === 1 ? 'card' : 'cards'}. You marked {wrongCount} for another try.
                    </p>
                    {sessionReward && (
                        <div className="flex gap-6 mb-8">
                            <div className="bg-indigo-500/10 border border-indigo-500/30 px-6 py-4 rounded-2xl text-center">
                                <p className="text-xs uppercase text-indigo-200 tracking-wider">XP</p>
                                <p className="text-3xl font-black text-indigo-300">+{sessionReward.xp}</p>
                            </div>
                            <div className="bg-amber-500/10 border border-amber-500/30 px-6 py-4 rounded-2xl text-center">
                                <p className="text-xs uppercase text-amber-200 tracking-wider">Coins</p>
                                <p className="text-3xl font-black text-amber-300">+{sessionReward.coins}</p>
                            </div>
                        </div>
                    )}
                    <div className="flex flex-wrap justify-center gap-3">
                        <Button
                            size="lg"
                            onClick={() => {
                                setQueue(getStudyQueue());
                                setCurrentCardIndex(0);
                                setSessionComplete(false);
                                setCorrectCount(0);
                                setWrongCount(0);
                                setCurrentStreak(0);
                                setBestStreak(0);
                                setSessionReward(null);
                                cardStartRef.current = performance.now();
                            }}
                        >
                            <RotateCcw size={20} /> Review Again
                        </Button>
                        <Button variant="ghost" size="lg" onClick={onExit}>
                            {focused ? 'Return to practice plan' : 'Return to Menu'}
                        </Button>
                    </div>
                </div>
            </GameLayout>
        );
    }

    const isSnoozed = currentWord?.snoozeUntil && currentWord.snoozeUntil > now;
    const metaTooltip = currentWord
        ? `Lvl ${currentWord.level} • Last seen ${formatRelativeTime(currentWord.lastSeen)}${currentWord.pinned ? ' • Pinned' : ''}`
        : '';

    return (
        <GameLayout
            title={
                deckId
                    ? customDecks.find((d) => d.id === deckId)?.name || 'Custom Deck'
                    : mode === 'mix'
                      ? 'Daily Mix'
                      : 'Flashcards'
            }
            subtitle={
                deckId
                    ? 'Reviewing your custom word collection.'
                    : topic ? 'Topic · ' + (Object.hasOwn(CATEGORIES,topic) ? CATEGORIES[topic].name : topic)
                    : suggested ? 'Suggested words from your practice plan.'
                    : 'Practice your vocabulary with spaced repetition.'
            }
            onBack={onExit}
            headerRight={
                <div className="flex items-center gap-3">
                    <div className="w-44">
                        <DifficultySlider value={difficulty} onChange={setDifficulty} label="Difficulty" />
                    </div>
                    <Badge variant="primary" className="text-lg py-1 px-4">
                        {currentCardIndex + 1} / {queue.length}
                    </Badge>
                </div>
            }
        >
            <div
                className="!outline-none flex flex-col items-center justify-center pb-24"
                ref={containerRef}
                tabIndex={-1}
                aria-label="Flashcard session"
                role="group"
                data-explicit-words
            >
                <FrenchReviewCard
                    word={currentWord}
                    flipped={isFlipped}
                    onFlip={handleFlip}
                    title={metaTooltip}
                    reducedMotion={reducedMotion}
                    hint={
                        difficulty <= 2
                            ? CATEGORIES?.[currentWord.category]?.name || currentWord.category
                            : undefined
                    }
                />
                {isFlipped && <ReviewGrades onRate={handleGrading} />}
                <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-sm text-slate-400">
                    <Badge variant="outline" className="bg-white/5 border-white/10 flex items-center gap-2">
                        <Clock3 size={14} /> Last seen {formatRelativeTime(queued.lastSeen)}
                    </Badge>
                    <Badge variant="primary" className="flex items-center gap-2">
                        Review level {currentWord.level}
                    </Badge>
                    <Button
                        variant="ghost"
                        size="sm"
                        className={`rounded-full ${currentWord.pinned ? 'text-emerald-300' : ''}`}
                        onClick={() => togglePinWord(currentWord.id)}
                    >
                        <Pin size={14} /> {currentWord.pinned ? 'Unpin' : 'Pin'}
                    </Button>
                    <Button
                        variant="ghost"
                        size="sm"
                        className="rounded-full"
                        onClick={() => (isSnoozed ? clearSnooze(currentWord.id) : snoozeWord(currentWord.id))}
                    >
                        <BellOff size={14} /> {isSnoozed ? 'Unsnooze' : 'Snooze 6h'}
                    </Button>
                </div>
            </div>
        </GameLayout>
    );
};

export default FlashcardMode;
