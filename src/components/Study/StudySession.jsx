import FrenchReviewCard, { ReviewGrades } from '../FrenchReviewCard';
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Ghost, Download, Trash2, CheckCircle2, Loader2 } from 'lucide-react';
import { EmptyState } from '../ui/EmptyState';
import { SuccessState } from '../ui/SuccessState';
import { triggerShake, triggerConfetti } from '../../utils/InteractionEffects';
import { useVocabulary } from '../../context/VocabularyContext';
import { useProgress } from '../../context/ProgressContext';
import SoundManager from '../../utils/SoundManager';
import { useNavigate } from 'react-router-dom';
import {
    downloadCategoryAssets,
    isCategoryDownloaded,
    deleteCategoryAssets
} from '../../services/downloadManager';
import { useToast } from '../../context/ToastContext';
import { calculateRewards } from '../../utils/rewardSystem';
import { formatRelativeTime } from '../../utils/time';

const StudySession = () => {
    const navigate = useNavigate();
    const onExit = () => navigate('/french');
    const { getDueWords, updateWordProgress, vocabulary, preloadAudioForWords, CATEGORIES, markWordSeen } =
        useVocabulary();
    const { addXP, addCoins, updateDailyStat } = useProgress();
    const { showToast } = useToast();

    const [dueWords, setDueWords] = useState(() => getDueWords());
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isFlipped, setIsFlipped] = useState(false);
    const [sessionComplete, setSessionComplete] = useState(false);
    const [correctCount, setCorrectCount] = useState(0);
    const [wrongCount, setWrongCount] = useState(0);
    const [currentStreak, setCurrentStreak] = useState(0);
    const [bestStreak, setBestStreak] = useState(0);
    const [sessionReward, setSessionReward] = useState(null);

    const [filterCEFR, setFilterCEFR] = useState('all');
    const [filterCategory, setFilterCategory] = useState('all');
    const [downloadStatus, setDownloadStatus] = useState('idle');
    const containerRef = useRef(null);

    const cefrLevels = useMemo(() => {
        return Array.from(new Set(vocabulary.map((word) => word.cefr).filter(Boolean))).sort();
    }, [vocabulary]);

    useEffect(() => {
        if (filterCategory === 'all') return;
        let active = true;
        isCategoryDownloaded(filterCategory)
            .then((isDown) => {
                if (active) setDownloadStatus(isDown ? 'downloaded' : 'idle');
            })
            .catch(() => {
                if (active) setDownloadStatus('idle');
            });
        return () => {
            active = false;
        };
    }, [filterCategory]);

    const handleDownload = async () => {
        if (filterCategory === 'all') return;
        setDownloadStatus('downloading');
        try {
            await downloadCategoryAssets(filterCategory);
            setDownloadStatus('downloaded');
            showToast('Topic audio saved for offline review.', 'success');
        } catch {
            setDownloadStatus('idle');
            showToast('Download failed.', 'error');
        }
    };

    const handleDeleteDownload = async () => {
        if (filterCategory === 'all') return;
        setDownloadStatus('checking');
        try {
            await deleteCategoryAssets(filterCategory);
            setDownloadStatus('idle');
            showToast('Topic audio removed.', 'info');
        } catch {
            setDownloadStatus('downloaded');
            showToast('Could not remove topic audio.', 'error');
        }
    };

    // Snapshot each queue so grading a word never resets an active review.
    const changeFilter = (cefr, category) => {
        setFilterCEFR(cefr);
        setFilterCategory(category);
        if (category !== filterCategory) setDownloadStatus(category === 'all' ? 'idle' : 'checking');
        const baseDue = getDueWords();
        const filtered = baseDue.filter((word) => {
            const matchesCEFR = cefr === 'all' || word.cefr === cefr;
            const matchesCategory = category === 'all' || word.category === category;
            return matchesCEFR && matchesCategory;
        });

        setDueWords(filtered);
        setCurrentIndex(0);
        setIsFlipped(false);
        setSessionComplete(filtered.length === 0);
        setCorrectCount(0);
        setWrongCount(0);
        setCurrentStreak(0);
        setBestStreak(0);
        setSessionReward(null);
    };

    useEffect(() => {
        preloadAudioForWords(dueWords);
    }, [dueWords, preloadAudioForWords]);

    useEffect(() => {
        const current = dueWords[currentIndex];
        if (current) {
            markWordSeen(current.id);
        }
    }, [currentIndex, dueWords, markWordSeen]);

    useEffect(() => {
        if (containerRef.current) {
            containerRef.current.focus({ preventScroll: true });
            window.scrollTo(0, 0);
        }
    }, [currentIndex, sessionComplete]);

    const finalizeSession = (metrics) => {
        const reward = calculateRewards('studySession', metrics);
        setSessionReward(reward);
        addXP(reward.xp);
        addCoins(reward.coins);
        setSessionComplete(true);
        triggerConfetti();
    };

    const handleCardClick = () => {
        if (!sessionComplete) {
            setIsFlipped(!isFlipped);
            SoundManager.playFlip();
        }
    };

    const handleResult = (grade) => {
        const isCorrect = grade !== 'again';

        if (isCorrect) {
            SoundManager.playSuccess();
        } else {
            SoundManager.playFailure();
            triggerShake('flashcard-container');
        }

        const currentWord = dueWords[currentIndex];
        updateWordProgress(currentWord.id, grade, { format: 'self' });

        const nextCorrect = isCorrect ? correctCount + 1 : correctCount;
        const nextWrong = isCorrect ? wrongCount : wrongCount + 1;
        const nextStreak = isCorrect ? currentStreak + 1 : 0;
        const nextBestStreak = isCorrect ? Math.max(bestStreak, nextStreak) : bestStreak;

        setCorrectCount(nextCorrect);
        setWrongCount(nextWrong);
        setCurrentStreak(nextStreak);
        setBestStreak(nextBestStreak);

        updateDailyStat('dailyReviews', 1);
        if (isCorrect) updateDailyStat('dailyStreak', nextStreak, 'max');

        setIsFlipped(false);

        if (currentIndex < dueWords.length - 1) {
            setCurrentIndex((prev) => prev + 1);
        } else {
            finalizeSession({
                correct: nextCorrect,
                total: dueWords.length,
                bestStreak: nextBestStreak
            });
        }
    };

    const handleExit = () => {
        if (onExit) onExit();
    };

    const handleKeyDown = (event) => {
        if (event.repeat || event.defaultPrevented || event.target.closest('select,input')) return;
        const control = event.target.closest('button,a');
        if (control && !control.hasAttribute('data-flip')) return;
        if (event.key === 'Escape') {
            event.preventDefault();
            handleExit();
            return;
        }

        if (sessionComplete || dueWords.length === 0) return;

        if (!control && (event.key === ' ' || event.key === 'Enter')) {
            event.preventDefault();
            handleCardClick();
        }

        if (isFlipped) {
            if (event.key === 'ArrowLeft') {
                event.preventDefault();
                handleResult('again');
            }
            if (event.key === 'ArrowRight') {
                event.preventDefault();
                handleResult('good');
            }
        }
    };

    // Filter Controls JSX
    const filterControls = (
        <div className="w-full max-w-3xl mb-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
                <label htmlFor="review-level" className="text-sm text-slate-400 font-semibold">
                    CEFR Level
                </label>
                <select
                    id="review-level"
                    value={filterCEFR}
                    onChange={(e) => changeFilter(e.target.value, filterCategory)}
                    className="bg-slate-900 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-indigo-400"
                >
                    <option value="all">All levels</option>
                    {cefrLevels.map((level) => (
                        <option key={level} value={level}>
                            {level}
                        </option>
                    ))}
                </select>
            </div>
            <div className="flex flex-col gap-2">
                <label htmlFor="review-topic" className="text-sm text-slate-400 font-semibold">
                    Topic
                </label>
                <div className="flex gap-2">
                    <select
                        id="review-topic"
                        value={filterCategory}
                        disabled={downloadStatus === 'downloading' || downloadStatus === 'checking'}
                        onChange={(e) => changeFilter(filterCEFR, e.target.value)}
                        className="bg-slate-900 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-indigo-400 flex-1"
                    >
                        <option value="all">All topics</option>
                        {Object.entries(CATEGORIES).map(([key, value]) => (
                            <option key={key} value={key}>
                                {value.name}
                            </option>
                        ))}
                    </select>

                    {filterCategory !== 'all' && (
                        <button
                            onClick={downloadStatus === 'downloaded' ? handleDeleteDownload : handleDownload}
                            disabled={downloadStatus === 'checking' || downloadStatus === 'downloading'}
                            className={`p-2 rounded-xl border transition-colors ${
                                downloadStatus === 'downloaded'
                                    ? 'bg-emerald-900/30 border-emerald-500/30 text-emerald-400 hover:bg-emerald-900/50 hover:text-red-400 hover:border-red-500/30 group'
                                    : 'bg-slate-800 border-white/10 text-slate-400 hover:bg-slate-700 hover:text-white'
                            }`}
                            aria-label={
                                downloadStatus === 'downloaded'
                                    ? 'Remove offline pack'
                                    : 'Download for offline use'
                            }
                            title={
                                downloadStatus === 'downloaded'
                                    ? 'Remove offline pack'
                                    : 'Download for offline use'
                            }
                        >
                            {downloadStatus === 'downloading' ? (
                                <Loader2 size={20} className="animate-spin text-indigo-400" />
                            ) : downloadStatus === 'downloaded' ? (
                                <>
                                    <CheckCircle2 size={20} className="group-hover:hidden" />
                                    <Trash2 size={20} className="hidden group-hover:block" />
                                </>
                            ) : (
                                <Download size={20} />
                            )}
                        </button>
                    )}
                </div>
            </div>
        </div>
    );

    if (dueWords.length === 0) {
        return (
            <main className="min-h-screen p-4 flex flex-col items-center justify-center">
                <EmptyState
                    title="All Caught Up!"
                    description="No words are due for review right now. Nice work!"
                    icon={Ghost}
                    actionLabel="Return to Menu"
                    onAction={handleExit}
                >
                    {filterControls}
                </EmptyState>
            </main>
        );
    }

    if (sessionComplete) {
        return (
            <main className="min-h-screen p-4 flex flex-col items-center justify-center">
                <SuccessState
                    title="Session Complete!"
                    description={`You reviewed ${dueWords.length} words.`}
                    actionLabel="Return to Menu"
                    onAction={handleExit}
                >
                    {sessionReward && (
                        <div className="flex gap-4 mt-6 justify-center">
                            <div className="px-6 py-4 bg-indigo-500/10 border border-indigo-500/30 rounded-2xl text-center">
                                <p className="text-xs uppercase text-indigo-200 tracking-wider">XP</p>
                                <p className="text-3xl font-black text-indigo-300">+{sessionReward.xp}</p>
                            </div>
                            <div className="px-6 py-4 bg-amber-500/10 border border-amber-500/30 rounded-2xl text-center">
                                <p className="text-xs uppercase text-amber-200 tracking-wider">Coins</p>
                                <p className="text-3xl font-black text-amber-300">+{sessionReward.coins}</p>
                            </div>
                        </div>
                    )}
                </SuccessState>
            </main>
        );
    }

    const currentWord = dueWords[currentIndex];
    const metaTooltip = currentWord
        ? `Lvl ${currentWord.level} • Last seen ${formatRelativeTime(currentWord.lastSeen || currentWord.lastPracticed)}`
        : '';

    return (
        <main
            className="!outline-none flex flex-col items-center pb-24 text-white p-4"
            onKeyDown={handleKeyDown}
            tabIndex={-1}
            ref={containerRef}
            role="main"
            aria-label="Study session flashcards"
            data-explicit-words
        >
            <h1 className="text-xl font-bold">Spaced review</h1>
            <div className="mb-4 text-gray-400" aria-live="polite">
                Word {currentIndex + 1} of {dueWords.length}
            </div>

            {filterControls}

            <FrenchReviewCard
                word={currentWord}
                flipped={isFlipped}
                onFlip={handleCardClick}
                title={metaTooltip}
            />
            {isFlipped && <ReviewGrades onRate={handleResult} />}
            <div className="flex flex-wrap gap-3 mt-4 text-sm text-slate-400 justify-center">
                <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10">
                    Review level {currentWord.level}
                </span>
                <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10">
                    Last seen {formatRelativeTime(currentWord.lastSeen || currentWord.lastPracticed)}
                </span>
            </div>

            <button
                onClick={handleExit}
                className="mt-12 text-slate-300 hover:text-white underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded"
                aria-label="Exit study mode"
            >
                Exit Study Mode
            </button>
        </main>
    );
};

export default StudySession;
