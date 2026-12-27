import { legacySlot } from '../../utils/legacyStorage';
import { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, Volume2, Ghost, Swords, Clock, TrendingUp, Pause } from 'lucide-react';
import { useVocabulary } from '../../context/VocabularyContext';
import { useProgress } from '../../context/ProgressContext';
import { normalize, checkAnswer } from '../../learning/model';
import { advanceDrops, dropSpacing, canSpawn, nextDrop } from './dropPhysics';
import Recap from './Recap';
import WordItem from './WordItem';
import SoundManager from '../../utils/SoundManager';
import { Badge } from '../ui/Badge';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { GameLayout } from '../layout/GameLayout';
import { getDifficultyConfig } from '../ui/DifficultyDial';
import { calculateRewards } from '../../utils/rewardSystem';
import DifficultySlider from '../ui/DifficultySlider';
import { playExample, stopExample } from '../../learning/courseAudio';
import Words from '../../pronunciation/Words';

const GAME_WIDTH_PERCENT = 90;
const INITIAL_FALL_SPEED = 0.095;
const MAX_FALL_SPEED = 0.25;
const TIME_TO_MAX_DIFFICULTY = 120000;
const INITIAL_SPAWN_INTERVAL = 2000;
const MIN_SPAWN_INTERVAL = 800;
const TICK_RATE_MS = 16;

// Time Attack Constants
const INITIAL_TIME_SECONDS = 90;
const TIME_BONUS_PER_WORD = 5;
const MAX_TIME_CAP = 120;

const GHOST_STORAGE_KEY = 'frenchApp_fw_ghost';

const DIFFICULTY_BANDS = {
    1: { speed: 0.8, spawn: 1.2, score: 0.8, hintBias: 1.2 },
    2: { speed: 0.95, spawn: 1.05, score: 0.95, hintBias: 1.1 },
    3: { speed: 1, spawn: 1, score: 1, hintBias: 1 },
    4: { speed: 1.15, spawn: 0.9, score: 1.15, hintBias: 0.85 },
    5: { speed: 1.35, spawn: 0.8, score: 1.3, hintBias: 0.7 }
};

const FallingWordsGame = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const mode = queryParams.get('mode');
    const opponentName = queryParams.get('opponent') || 'Opponent';
    const isRivalsMode = mode === 'rivals';

    const onExit = useCallback(() => navigate('/french'), [navigate]);

    const { getPracticeQueue, updateWordProgress, markWordSeen, CATEGORIES } = useVocabulary();
    const {
        stats,
        addXP,
        addCoins,
        updateDailyStat,
        incrementStat,
        recordCategoryPerformance,
        setModeDifficulty,
        logWordAttempt,
        globalDifficulty,
        difficultySettings
    } = useProgress();

    const difficultySetting = stats?.difficultySettings?.fallingWords || 3;
    const [difficulty, setDifficulty] = useState(difficultySetting);

    const difficultyConfig = useMemo(() => getDifficultyConfig(globalDifficulty), [globalDifficulty]);

    // Game State (Visual)
    const [score, setScore] = useState(0);
    const [timeLeft, setTimeLeft] = useState(INITIAL_TIME_SECONDS);
    const [paused, setPaused] = useState(false);
    const [firstBatch] = useState(() => getPracticeQueue('fallingWords', 40));
    const empty = !firstBatch.length;
    const pausedAt = useRef(0);
    const [missed, setMissed] = useState([]);
    const [accent, setAccent] = useState(false);
    const board = useRef(null);
    const [gameOver, setGameOver] = useState(false);
    const [inputValue, setInputValue] = useState('');
    const [isZenMode, setIsZenMode] = useState(false);
    const [listenMode, setListenMode] = useState(false);
    const [shadowFeedback, setShadowFeedback] = useState(null);
    const [isShadowing, setIsShadowing] = useState(false);
    const [notice, setNotice] = useState('');
    const spokenTargets = useRef(null);
    const onTranscript = useRef(null);
    const canDictate = Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
    useEffect(() => () => stopExample(), []);

    // Ghost State
    const [isGhostMode, setIsGhostMode] = useState(false);
    const [ghostScore, setGhostScore] = useState(0);
    const [replaySlot] = useState(() =>
        legacySlot(GHOST_STORAGE_KEY, [], {
            validate: (run) =>
                Array.isArray(run) &&
                run.every(
                    (entry) =>
                        Number.isFinite(entry?.time) &&
                        entry.time >= 0 &&
                        Number.isFinite(entry.score) &&
                        entry.score >= 0
                )
        })
    );
    const [previousRun, setPreviousRun] = useState(replaySlot.initial);
    const hasGhostData = previousRun.length > 0;
    const frame = useRef(null);

    // Rivals State
    const [opponentScore, setOpponentScore] = useState(0);

    // Juice State
    const [combo, setCombo] = useState(0);
    const [maxCombo, setMaxCombo] = useState(0);
    const [particles, setParticles] = useState([]);
    const [isShaking, setIsShaking] = useState(false);
    const [level, setLevel] = useState(1);
    const [showLevelUp, setShowLevelUp] = useState(false);
    const [addedTime, setAddedTime] = useState(null);
    const [wordsCaught, setWordsCaught] = useState(0);
    const [wordsDropped, setWordsDropped] = useState(0);
    const [sessionReward, setSessionReward] = useState(null);

    // Game Logic State
    const activeWordsRef = useRef([]);
    const [renderedWords, setRenderedWords] = useState([]);

    const lastTimeRef = useRef(0);
    const startTimeRef = useRef(0);
    const spawnTimerRef = useRef(0);
    const requestRef = useRef(null);
    const wordIdCounter = useRef(0);
    const particleIdCounter = useRef(0);
    const validWords = useRef(firstBatch);
    const isPlayingRef = useRef(false);
    const isZenModeRef = useRef(false);
    const timeLeftRef = useRef(INITIAL_TIME_SECONDS);
    const bandRef = useRef(DIFFICULTY_BANDS[difficultySetting] || DIFFICULTY_BANDS[3]);
    const listenModeRef = useRef(false);
    const recognitionRef = useRef(null);
    const lastHeardWordRef = useRef(null);

    const categoryPerformance = useMemo(() => stats?.categoryPerformance || {}, [stats?.categoryPerformance]);
    const performanceSummaryRef = useRef({
        averageAccuracy: 1,
        averageResponse: 2000,
        lowestCategory: null
    });

    const currentFallSpeedRef = useRef(INITIAL_FALL_SPEED);
    const currentSpawnIntervalRef = useRef(INITIAL_SPAWN_INTERVAL);
    const rewardGrantedRef = useRef(false);

    const recordingRef = useRef([]);

    // Sync Refs with State
    useEffect(() => {
        isZenModeRef.current = isZenMode;
    }, [isZenMode]);

    useEffect(() => {
        listenModeRef.current = listenMode;
    }, [listenMode]);

    useEffect(() => {
        bandRef.current = DIFFICULTY_BANDS[difficulty] || DIFFICULTY_BANDS[3];
        setModeDifficulty('fallingWords', difficulty);
    }, [difficulty, setModeDifficulty]);

    const performanceSummary = useMemo(() => {
        const entries = Object.entries(categoryPerformance);
        if (!entries.length) return { averageAccuracy: 1, averageResponse: 2000, lowestCategory: null };

        let totalAccuracy = 0;
        let totalResponse = 0;
        let lowestCategory = null;
        entries.forEach(([category, perf]) => {
            const accuracy = perf.accuracy ?? perf.correct / (perf.attempts || 1);
            totalAccuracy += accuracy;
            totalResponse += perf.averageResponseTime || 0;

            if (!lowestCategory || accuracy < lowestCategory.accuracy) {
                lowestCategory = { category, accuracy, response: perf.averageResponseTime };
            }
        });

        return {
            averageAccuracy: totalAccuracy / entries.length,
            averageResponse: totalResponse / entries.length,
            lowestCategory
        };
    }, [categoryPerformance]);

    useEffect(() => {
        performanceSummaryRef.current = performanceSummary;
    }, [performanceSummary]);

    // Opponent Simulation (Rivals Mode)
    useEffect(() => {
        if (!isRivalsMode || gameOver || paused) return;
        const interval = setInterval(() => {
            if (Math.random() > 0.3) {
                const gain = Math.floor(Math.random() * 30) + 10;
                setOpponentScore((prev) => prev + gain);
            }
        }, 1000);
        return () => clearInterval(interval);
    }, [isRivalsMode, gameOver, paused]);

    // Init Speech Recognition
    useEffect(() => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) return;

        try {
            recognitionRef.current = new SpeechRecognition();
        } catch {
            return;
        }
        recognitionRef.current.lang = 'fr-FR';
        recognitionRef.current.interimResults = false;
        recognitionRef.current.maxAlternatives = 1;

        recognitionRef.current.onresult = (event) => {
            const heard = event.results[0]?.[0]?.transcript;
            if (heard) onTranscript.current?.(heard);
            setIsShadowing(false);
        };
        recognitionRef.current.onerror = (event) => {
            if (event.error === 'aborted') return;
            setIsShadowing(false);
            setNotice('Could not hear a response. Check microphone access or use typing.');
        };
        recognitionRef.current.onend = () => {
            spokenTargets.current = null;
            setIsShadowing(false);
        };
        return () => {
            const engine = recognitionRef.current;
            engine.onresult = null;
            engine.onerror = null;
            engine.onend = null;
            engine.abort?.();
        };
    }, []);

    const getCategoryAccuracy = (category) => {
        if (!categoryPerformance[category]) return 0.85;
        const perf = categoryPerformance[category];
        return perf.accuracy ?? perf.correct / (perf.attempts || 1);
    };

    const getCategoryResponse = (category) => {
        const perf = categoryPerformance[category];
        return perf?.averageResponseTime || performanceSummary.averageResponse || 2000;
    };

    const startGame = useCallback(() => {
        if (!validWords.current.length) return;
        isPlayingRef.current = true;

        recordingRef.current = [{ time: 0, score: 0 }];
        const now = performance.now();
        lastTimeRef.current = now;
        startTimeRef.current = now;

        timeLeftRef.current = INITIAL_TIME_SECONDS;

        requestRef.current = requestAnimationFrame((time) => frame.current(time));
    }, []);

    const pronounce = (target) => {
        if (!target) return;
        playExample(target.french, 'fr', {
            onError: (event) => {
                if (['canceled', 'interrupted'].includes(event?.error)) return;
                setNotice('Audio unavailable. Translations are visible again.');
                setListenMode(false);
            }
        });
    };

    const spawnWord = () => {
        const randomWord = nextDrop(validWords.current, activeWordsRef.current, lastHeardWordRef.current?.id);
        if (!randomWord) return;
        const randomX = 10 + Math.random() * (GAME_WIDTH_PERCENT - 20);
        const now = performance.now();

        const newWord = {
            id: wordIdCounter.current++,
            wordId: randomWord.id,
            text: randomWord.french,
            translation: randomWord.english,
            category: randomWord.category,
            x: randomX,
            y: 0,
            isMatched: false,
            spawnTime: now,
            spawnedAt: now,
            categoryAccuracy: getCategoryAccuracy(randomWord.category),
            categoryResponse: getCategoryResponse(randomWord.category),
            target: randomWord,
            lastSeen: randomWord.lastSeen,
            gender: randomWord.gender
        };

        markWordSeen(randomWord.id);
        activeWordsRef.current.push(newWord);
        lastHeardWordRef.current = randomWord;

        if (listenModeRef.current && !isShadowing) pronounce(randomWord);
    };

    function toggleListening() {
        stopExample();
        setNotice('');
        setInputValue('');
        setAccent(false);
        // Don't hide several unsounded English prompts behind identical icons.
        if (!listenMode) {
            const first = activeWordsRef.current[0];
            activeWordsRef.current = first
                ? [{ ...first, y: 0, spawnedAt: performance.now(), spawnTime: performance.now() }]
                : [];
            setRenderedWords([...activeWordsRef.current]);
            if (first) pronounce(first.target);
        }
        setListenMode(!listenMode);
    }

    const spawnParticles = (x, y) => {
        const newParticles = [];
        const colors = ['#f472b6', '#38bdf8', '#4ade80', '#fbbf24', '#ffffff'];

        for (let i = 0; i < 12; i++) {
            const angle = Math.random() * Math.PI * 2;
            const velocity = 50 + Math.random() * 100;
            const tx = Math.cos(angle) * velocity + 'px';
            const ty = Math.sin(angle) * velocity + 'px';

            newParticles.push({
                id: particleIdCounter.current++,
                x,
                y,
                tx,
                ty,
                color: colors[Math.floor(Math.random() * colors.length)]
            });
        }

        setParticles((prev) => [...prev, ...newParticles]);
        setTimeout(() => {
            setParticles((prev) => prev.filter((p) => !newParticles.find((np) => np.id === p.id)));
        }, 1000);
    };

    const grantSessionRewards = useCallback(() => {
        if (rewardGrantedRef.current) return;
        rewardGrantedRef.current = true;
        const reward = calculateRewards('fallingWords', {
            score,
            maxCombo,
            wordsCaught,
            livesRemaining: 1, // Simplified as lives removed
            zenMode: isZenModeRef.current
        });
        setSessionReward(reward);
        addXP(reward.xp);
        addCoins(reward.coins);
        updateDailyStat('dailyStreak', maxCombo, 'max');
        incrementStat('gamesPlayed', 1);
    }, [addCoins, addXP, incrementStat, maxCombo, score, updateDailyStat, wordsCaught]);

    const triggerShake = () => {
        setIsShaking(true);
        setTimeout(() => setIsShaking(false), 500);
    };

    function endGame(finalScore) {
        if (gameOver) return;
        isPlayingRef.current = false;
        cancelAnimationFrame(requestRef.current);
        stopExample();
        spokenTargets.current = null;
        recognitionRef.current?.abort?.();
        setPaused(false);
        setGameOver(true);
        SoundManager.playGameOver();

        if (!isZenModeRef.current && finalScore > 0) {
            if (replaySlot.save(recordingRef.current)) setPreviousRun(recordingRef.current);
        }
    }

    const pause = useCallback(() => {
        if (!isPlayingRef.current) return;
        isPlayingRef.current = false;
        pausedAt.current = performance.now();
        cancelAnimationFrame(requestRef.current);
        stopExample();
        spokenTargets.current = null;
        recognitionRef.current?.abort?.();
        setIsShadowing(false);
        setPaused(true);
    }, []);

    function resume() {
        if (!paused || isPlayingRef.current) return;
        stopExample();
        const now = performance.now();
        const elapsed = now - pausedAt.current;
        startTimeRef.current += elapsed;
        lastTimeRef.current = now;
        for (const word of activeWordsRef.current) {
            word.spawnedAt += elapsed;
            word.spawnTime += elapsed;
        }
        isPlayingRef.current = true;
        setPaused(false);
        if (listenMode) pronounce(activeWordsRef.current[0]?.target);
        requestRef.current = requestAnimationFrame((time) => frame.current(time));
    }

    const gameLoop = (time) => {
        if (!isPlayingRef.current) return;

        const perf = performanceSummaryRef.current;
        const deltaTime = Math.max(0, time - lastTimeRef.current);
        lastTimeRef.current = time;
        const timeElapsed = time - startTimeRef.current;

        if (!isZenModeRef.current) {
            timeLeftRef.current -= deltaTime / 1000;
            if (timeLeftRef.current <= 0) {
                timeLeftRef.current = 0;
                setTimeLeft(0);
                endGame(score);
                return;
            }
            setTimeLeft(Math.ceil(timeLeftRef.current));
        }

        if (isGhostMode && hasGhostData) {
            const latestEvent = previousRun.findLast((entry) => entry.time <= timeElapsed);
            setGhostScore(latestEvent?.score ?? 0);
        }

        const currentLevel = 1 + Math.floor(timeElapsed / 30000);
        if (currentLevel > level) {
            setLevel(currentLevel);
            setShowLevelUp(true);
            SoundManager.playLevelUp();
            setTimeout(() => setShowLevelUp(false), 2000);
        }

        let difficultyProgress = 0;
        if (!isZenModeRef.current) {
            difficultyProgress = Math.min(timeElapsed / TIME_TO_MAX_DIFFICULTY, 1.0);
        }

        const flowMultiplier = 1 + combo * 0.05;
        const band = bandRef.current;

        // Combined multiplier logic
        const performanceSpeedMod = perf.averageAccuracy < 0.8 ? 0.92 : 1.05;
        const responseSpeedMod = perf.averageResponse > 3500 ? 0.9 : 1.05;
        const baseSpeed = INITIAL_FALL_SPEED * (band?.speed || 1);
        const dynamicScale = 1 + difficultyProgress * (band?.speed || 1);
        const pace = Math.min(2, Math.max(0.5, difficultySettings?.globalMultiplier ?? 1));
        const difficultyMultiplier = pace * Math.max(0.75, (globalDifficulty ?? 50) / 50);

        currentFallSpeedRef.current = Math.min(
            baseSpeed *
                dynamicScale *
                flowMultiplier *
                performanceSpeedMod *
                responseSpeedMod *
                difficultyMultiplier,
            MAX_FALL_SPEED * 1.5
        );

        const spawnTension = perf.averageAccuracy < 0.75 ? 1.15 : 0.95;
        const baseInterval =
            INITIAL_SPAWN_INTERVAL - (INITIAL_SPAWN_INTERVAL - MIN_SPAWN_INTERVAL) * difficultyProgress;

        currentSpawnIntervalRef.current = Math.max(
            ((baseInterval / difficultyMultiplier) * (band?.spawn || 1) * spawnTension) / (1 + combo * 0.1),
            MIN_SPAWN_INTERVAL * 0.75
        );

        const gap = dropSpacing(board.current?.clientHeight || 340);
        const distance = (currentFallSpeedRef.current * deltaTime) / TICK_RATE_MS;
        const drops = advanceDrops(activeWordsRef.current, distance, gap, deltaTime);
        activeWordsRef.current = drops.active;
        for (const word of drops.missed) {
            recordCategoryPerformance(word.category, {
                success: false,
                responseTime: time - word.spawnedAt,
                mode: 'fallingWords'
            });
            updateWordProgress(word.wordId, 'again', { format: 'game' });
            logWordAttempt(word.category || 'General', false, time - word.spawnTime, word.wordId);
        }
        if (drops.missed.length) {
            setWordsDropped(previous => previous + drops.missed.length);
            setMissed((previous) => [
                ...new Map([...drops.missed.map((w) => w.target), ...previous].map((w) => [w.id, w])).values()
            ]);
            triggerShake();
            SoundManager.playMiss();
            setCombo(0);
            setAccent(false);
        }
        // Move existing words first. A word spawned after a slow frame
        // starts at the top and is never graded as if it were already falling.
        spawnTimerRef.current += deltaTime;
        if (
            spawnTimerRef.current > currentSpawnIntervalRef.current &&
            canSpawn(drops.active, gap, listenModeRef.current)
        ) {
            spawnWord();
            spawnTimerRef.current = 0;
        }

        if (isPlayingRef.current) {
            setRenderedWords([...activeWordsRef.current]);
            requestRef.current = requestAnimationFrame((time) => frame.current(time));
        }
    };

    // Use live game state without restarting the timer on each vocabulary update.
    useEffect(() => {
        frame.current = gameLoop;
    });
    useEffect(() => {
        startGame();
        return () => {
            isPlayingRef.current = false;
            cancelAnimationFrame(requestRef.current);
        };
    }, [startGame]);

    const submitWord = (val) => {
        if (!isPlayingRef.current) return;
        setInputValue(val);

        const text = normalize(val);
        const matchIndex = activeWordsRef.current.findIndex((w) => w.y >= 0 && normalize(w.text) === text);
        setAccent(
            matchIndex === -1 &&
                activeWordsRef.current.some((w) => w.y >= 0 && checkAnswer({ answer: w.text }, val) === 'accent')
        );

        if (matchIndex !== -1) {
            const word = activeWordsRef.current[matchIndex];

            SoundManager.playMatch();
            spawnParticles(word.x + '%', word.y + '%');
            setWordsCaught((prev) => prev + 1);
            updateDailyStat('dailyWordsCaught', 1);
            updateWordProgress(word.wordId, 'good', { format: 'game' });
            logWordAttempt(word.category || 'General', true, performance.now() - word.spawnTime, word.wordId);

            const responseTime = performance.now() - word.spawnedAt;
            recordCategoryPerformance(word.category, {
                success: true,
                responseTime,
                mode: 'fallingWords'
            });

            const categoryAccuracy = word.categoryAccuracy ?? getCategoryAccuracy(word.category);
            const accuracyBoost = categoryAccuracy < 0.75 ? 1.2 : 1;
            const speedBoost = responseTime < 2200 ? 1.1 : 0.95;
            const comboMultiplier = 1 + combo * 0.1;

            // Score Calculation
            const bandScore = bandRef.current?.score || 1;
            const totalMultiplier = comboMultiplier * bandScore * accuracyBoost * speedBoost;

            // Add Time (Bonus)
            if (!isZenModeRef.current) {
                const bonus = TIME_BONUS_PER_WORD;
                timeLeftRef.current = Math.min(timeLeftRef.current + bonus, MAX_TIME_CAP);
                setTimeLeft(Math.ceil(timeLeftRef.current));
                setAddedTime(`+${bonus}s`);
                setTimeout(() => setAddedTime(null), 1000);
            }

            const newScore = Math.floor(score + 12 * totalMultiplier);
            recordingRef.current.push({ time: performance.now() - startTimeRef.current, score: newScore });
            setScore(newScore);
            setCombo(combo + 1);
            setMaxCombo(Math.max(maxCombo, combo + 1));
            updateDailyStat('dailyStreak', combo + 1, 'max');

            setInputValue('');
            activeWordsRef.current.splice(matchIndex, 1);
            setRenderedWords([...activeWordsRef.current]);
        }
    };

    // Only accept a word which was on screen when the microphone was
    // started and is still visible. Recognition tests a transcript, not
    // the quality of the learner's pronunciation.
    useEffect(() => {
        onTranscript.current = (heard) => {
            const visible = spokenTargets.current;
            spokenTargets.current = null;
            if (!isPlayingRef.current || !visible) return;
            const matched = activeWordsRef.current.some(
                (word) => word.y >= 0 && visible.has(word.id) && normalize(word.text) === normalize(heard)
            );
            setShadowFeedback({ heard, matched });
            if (matched) submitWord(heard);
        };
    });

    const startShadowing = () => {
        if (!recognitionRef.current) return setNotice('Voice input is unavailable. Use typing to play.');
        if (isShadowing) return;
        const targets = activeWordsRef.current.filter((word) => word.y >= 0);
        if (!targets.length) return setNotice('Wait for a word to appear.');
        stopExample();
        setNotice('');
        spokenTargets.current = new Set(targets.map((word) => word.id));
        setShadowFeedback(null);
        setIsShadowing(true);
        try {
            recognitionRef.current.start();
        } catch {
            setIsShadowing(false);
            setNotice('Voice input could not start. Please use typing.');
        }
    };

    const restartGame = () => {
        stopExample();
        const batch = getPracticeQueue('fallingWords', 40);
        validWords.current = batch.length ? batch : firstBatch;
        lastHeardWordRef.current = null;
        setTimeLeft(INITIAL_TIME_SECONDS);
        setMissed([]);
        setAccent(false);
        setNotice('');
        setAddedTime(null);
        setShowLevelUp(false);
        setScore(0);
        setGhostScore(0);
        setOpponentScore(0);
        setGameOver(false);
        setInputValue('');
        setCombo(0);
        setMaxCombo(0);
        setLevel(1);
        setIsShaking(false);
        setParticles([]);
        setWordsCaught(0);
        setWordsDropped(0);
        setSessionReward(null);
        rewardGrantedRef.current = false;
        spawnTimerRef.current = 0;
        currentSpawnIntervalRef.current = INITIAL_SPAWN_INTERVAL * (bandRef.current?.spawn || 1);
        currentFallSpeedRef.current = INITIAL_FALL_SPEED * (bandRef.current?.speed || 1);
        setShadowFeedback(null);
        setIsShadowing(false);

        activeWordsRef.current = [];
        setRenderedWords([]);

        startGame();
    };

    useEffect(() => {
        if (gameOver) {
            grantSessionRewards();
        }
    }, [gameOver, grantSessionRewards]);

    const inputRef = useRef(null);
    const field = useRef(null);
    useEffect(() => {
        const area = field.current;
        const input = inputRef.current;
        const viewport = window.visualViewport;
        if (!area || !viewport || !input) return;
        // A soft keyboard can reduce only the visual viewport, leaving
        // 100dvh unchanged. Keep the word track and text field together.
        function fit() {
            const editing = document.activeElement === input && viewport.scale === 1;
            const available = Math.round(viewport.height) - 16;
            if (editing && viewport.height < window.innerHeight) {
                area.style.maxHeight = Math.max(260, available) + 'px';
                area.scrollIntoView({ block: 'end', behavior: 'instant' });
            } else {
                area.style.maxHeight = '';
            }
        }
        viewport.addEventListener('resize', fit);
        input.addEventListener('focus', fit);
        input.addEventListener('blur', fit);
        return () => {
            viewport.removeEventListener('resize', fit);
            input.removeEventListener('focus', fit);
            input.removeEventListener('blur', fit);
        };
    }, [gameOver, paused]);
    useEffect(() => {
        if (!paused && !gameOver && !window.matchMedia?.('(pointer: coarse)').matches)
            inputRef.current?.focus({ preventScroll: true });
    }, [gameOver, paused]);

    const hintData = useMemo(() => {
        if (listenMode) return null;
        const strugglingCategory = performanceSummary.lowestCategory?.category;
        if (!strugglingCategory) return null;

        const word = renderedWords.find((w) => w.y >= 0 && w.category === strugglingCategory);
        if (!word) return null;

        const allowHint =
            (performanceSummary.lowestCategory?.accuracy ?? 1) < 0.78 ||
            difficulty <= 2 ||
            (DIFFICULTY_BANDS[difficulty]?.hintBias || 1) > 1;
        if (!allowHint) return null;

        const masked = `${word.text[0]}${'•'.repeat(Math.max(0, word.text.length - 1))}`;
        return {
            masked,
            translation: word.translation,
            category: strugglingCategory,
            name: CATEGORIES?.[strugglingCategory]?.name || strugglingCategory
        };
    }, [renderedWords, performanceSummary, difficulty, CATEGORIES, listenMode]);

    useEffect(() => {
        function handleKeyDown(event) {
            if (event.defaultPrevented || event.key !== 'Escape' || event.target.closest?.('[role="dialog"]'))
                return;
            event.preventDefault();
            if (gameOver) onExit();
            else pause();
        }
        function hidden() {
            if (document.hidden) pause();
        }
        document.addEventListener('keydown', handleKeyDown);
        document.addEventListener('visibilitychange', hidden);
        document.addEventListener('lingolift:inspect', pause);
        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            document.removeEventListener('visibilitychange', hidden);
            document.removeEventListener('lingolift:inspect', pause);
        };
    }, [gameOver, onExit, pause]);

    if (empty)
        return (
            <GameLayout title="Falling Words" onBack={onExit}>
                <Card initial={false} className="max-w-md mx-auto space-y-4">
                    <h2 className="text-xl font-semibold">No words available</h2>
                    <p>Your French list is empty or the words are snoozed. Try words from your selected course.</p>
                    <Button onClick={() => navigate('/practice/falling')}>Play course words</Button>
                    <Button variant="outline" onClick={onExit}>
                        Return to Menu
                    </Button>
                </Card>
            </GameLayout>
        );

    if (paused || gameOver)
        return (
            <Recap
                finished={gameOver}
                rivals={isRivalsMode}
                opponent={opponentScore}
                score={score}
                combo={maxCombo}
                caught={wordsCaught}
                missed={missed}
                reward={sessionReward}
                play={gameOver ? restartGame : resume}
                finish={() => endGame(score)}
                exit={onExit}
                clock={isZenMode ? null : timeLeft}
            />
        );

    return (
        <GameLayout
            title={isRivalsMode ? `VS ${opponentName}` : 'Falling Words'}
            subtitle={
                isRivalsMode
                    ? "Beat your opponent's score!"
                    : 'Type the French translation before the words hit the ground!'
            }
            onBack={onExit}
            headerRight={
                <div className="flex flex-wrap items-center justify-center gap-2 lg:gap-3">
                    <Button
                        variant="outline"
                        size="sm"
                        aria-label="Pause"
                        onClick={pause}
                        className="rounded-full min-h-10 min-w-10"
                    >
                        <Pause size={16} aria-hidden="true" />
                    </Button>
                    {!isRivalsMode && (
                        <div className="hidden xl:block w-40">
                            <DifficultySlider value={difficulty} onChange={setDifficulty} label="Game Pace" />
                        </div>
                    )}
                    {isRivalsMode && (
                        <Badge
                            variant="destructive"
                            className="inline-flex items-center whitespace-nowrap text-sm lg:text-base py-2 px-3 animate-pulse gap-2 border-red-500/50 text-red-100"
                        >
                            <Swords size={16} aria-hidden="true" /> Bot {opponentScore}
                        </Badge>
                    )}
                    {isGhostMode && (
                        <Badge
                            variant="outline"
                            className="inline-flex items-center whitespace-nowrap text-sm lg:text-base py-2 px-3 border-cyan-500/50 text-cyan-400 gap-2"
                        >
                            <Ghost size={16} aria-hidden="true" />{' '}
                            <span>
                                <span className="sr-only">Previous score </span>
                                {ghostScore}
                            </span>
                        </Badge>
                    )}
                    {!isRivalsMode && (
                        <Badge variant="outline" className="hidden lg:inline-flex text-xs py-1 px-3">
                            {wordsCaught + wordsDropped ? wordsCaught+' caught · '+wordsDropped+' dropped' : 'No words attempted'}
                        </Badge>
                    )}
                    <Badge
                        variant="primary"
                        className="inline-flex items-center whitespace-nowrap text-sm lg:text-base py-2 px-3"
                    >
                        <TrendingUp size={16} className="mr-2 text-indigo-300" />
                        <span>Score: {score}</span>
                    </Badge>

                    {!isZenMode && (
                        <div className="relative">
                            <Badge
                                variant={timeLeft <= 10 ? 'destructive' : 'secondary'}
                                className={`inline-flex items-center whitespace-nowrap text-sm lg:text-base py-2 px-3 w-24 justify-center font-mono ${timeLeft <= 10 ? 'animate-pulse' : ''}`}
                            >
                                <Clock size={16} className="mr-2 opacity-50" />
                                <span role="timer">
                                    {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
                                </span>
                            </Badge>
                            <AnimatePresence>
                                {addedTime && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 0, scale: 0.5 }}
                                        animate={{ opacity: 1, y: -20, scale: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="absolute -top-8 left-1/2 -translate-x-1/2 text-emerald-400 font-bold shadow-black drop-shadow-md"
                                    >
                                        {addedTime}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    )}

                    {!isRivalsMode && hasGhostData && (
                        <Button
                            variant={isGhostMode ? 'default' : 'outline'}
                            size="sm"
                            onClick={() => setIsGhostMode(!isGhostMode)}
                            aria-pressed={isGhostMode}
                            aria-label="Compete against your previous run"
                            className={`rounded-full ${isGhostMode ? 'bg-cyan-600 hover:bg-cyan-500' : ''}`}
                            title="Compete against your previous run"
                        >
                            <Ghost size={16} className={isGhostMode ? 'text-white' : 'text-slate-400'} />
                        </Button>
                    )}

                    <Button
                        variant={listenMode ? 'success' : 'outline'}
                        size="sm"
                        aria-pressed={listenMode}
                        disabled={isShadowing}
                        onClick={toggleListening}
                        className="rounded-full flex items-center gap-2"
                    >
                        <Volume2 size={14} />
                        Listen then Type
                    </Button>
                    <Button
                        variant={isZenMode ? 'success' : 'outline'}
                        size="sm"
                        onClick={() => setIsZenMode(!isZenMode)}
                        className="rounded-full"
                        aria-pressed={isZenMode}
                        aria-label={
                            isZenMode ? 'Zen Mode · switch to Time Attack' : 'Time Attack · switch to Zen Mode'
                        }
                    >
                        {isZenMode ? 'Zen Mode' : 'Time Attack'}
                    </Button>
                </div>
            }
        >
            <div
                ref={field}
                data-explicit-words=""
                className={`relative w-full flex flex-col h-[max(340px,calc(100dvh-320px))] lg:h-[max(340px,calc(100dvh-230px))] min-h-min overflow-x-clip rounded-3xl glass-panel ${isShaking ? 'shake' : ''}`}
            >
                <AnimatePresence>
                    {showLevelUp && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 1.5 }}
                            className="absolute bottom-1 left-2 z-20 pointer-events-none"
                        >
                            <p className="text-base sm:text-2xl font-bold text-yellow-400 drop-shadow-[0_0_25px_rgba(250,204,21,0.8)]">
                                LEVEL {level}!
                            </p>
                        </motion.div>
                    )}
                </AnimatePresence>

                {combo > 1 && (
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="absolute top-1 right-1 z-20 pointer-events-none"
                    >
                        <Badge variant="warning" className="text-xs py-1 px-2">
                            COMBO x{combo}
                        </Badge>
                    </motion.div>
                )}

                <div
                    ref={board}
                    className="w-full flex-1 min-h-[126px] relative overflow-hidden"
                    role="group"
                    aria-label="Falling words"
                >
                    {renderedWords
                        .filter((w) => w.y >= 0)
                        .map((word) => (
                            <WordItem
                                key={word.id}
                                text={
                                    listenMode ? (
                                        <Volume2 aria-label="Spoken word" className="block" size={22} />
                                    ) : (
                                        word.translation
                                    )
                                }
                                hintDelay={difficultySettings?.hintDelay ?? 8}
                                x={word.x}
                                y={word.y}
                                isMatched={false}
                                lastSeen={word.lastSeen}
                                hint={
                                    difficultySettings?.showHints === false ? null :
                                    difficultySettings?.learnerType === 'scholar'
                                        ? `[${word.gender || word.category || '?'}]`
                                        : !listenMode && difficulty <= 2 && difficultyConfig.showHints
                                          ? word.text.charAt(0)
                                          : null
                                }
                            />
                        ))}

                    {particles.map((p) => (
                        <div
                            key={p.id}
                            className="particle"
                            style={{
                                left: p.x,
                                top: p.y,
                                backgroundColor: p.color,
                                width: '8px',
                                height: '8px',
                                borderRadius: '50%',
                                '--tx': p.tx,
                                '--ty': p.ty
                            }}
                        />
                    ))}
                </div>

                <div className="mx-auto w-full max-w-lg px-2 pb-2">
                    <Card initial={false} className="p-2 sm:p-4 bg-slate-950/80 border-white/20 space-y-2">
                        <input
                            ref={inputRef}
                            autoComplete="off"
                            autoCorrect="off"
                            autoCapitalize="none"
                            spellCheck={false}
                            lang="fr"
                            maxLength={100}
                            type="text"
                            value={inputValue}
                            onChange={(event) => {
                                setShadowFeedback(null);
                                setNotice('');
                                submitWord(event.target.value);
                            }}
                            placeholder={listenMode ? 'Type what you hear...' : 'Type the French translation...'}
                            className="w-full px-2 py-3 bg-transparent text-white text-center text-base sm:text-xl font-bold focus:outline-none placeholder:text-slate-400"
                            disabled={gameOver}
                            aria-label="Type the matching French word"
                        />
                        {accent && (
                            <p role="status" className="text-center text-sm text-amber-100">
                                Check the accents.
                            </p>
                        )}
                        {hintData && !accent && (
                            <div className="mt-2 text-center text-sm text-slate-300">
                                <Badge variant="outline" className="mr-2">
                                    Hint
                                </Badge>
                                <span className="text-xs text-slate-400">{hintData.name}</span>
                                <div className="mt-1 text-slate-200 font-semibold">
                                    {hintData.masked} · {hintData.translation}
                                </div>
                            </div>
                        )}
                        <div className="flex flex-wrap items-center justify-center gap-2">
                            <Button
                                variant={isShadowing ? 'success' : 'outline'}
                                size="sm"
                                className="rounded-full flex items-center gap-2"
                                onClick={startShadowing}
                                disabled={gameOver || isShadowing}
                                aria-describedby={
                                    canDictate && !shadowFeedback && !notice ? 'speech-privacy' : undefined
                                }
                            >
                                <Mic size={16} />
                                {isShadowing ? 'Listening…' : 'Speak the word'}
                            </Button>
                            {listenMode && (
                                <Button
                                    type="button"
                                    size="sm"
                                    variant="outline"
                                    onClick={() => pronounce(renderedWords[0]?.target)}
                                    disabled={!renderedWords.length || isShadowing}
                                >
                                    <Volume2 size={16} />
                                    Replay
                                </Button>
                            )}
                        </div>
                        {canDictate && !shadowFeedback && !notice && (
                            <p className="text-xs text-center text-slate-300" id="speech-privacy">
                                Your browser’s speech service may process your audio.
                            </p>
                        )}
                        {notice && (
                            <p role="status" className="text-center text-xs text-amber-100">
                                {notice}
                            </p>
                        )}
                        {shadowFeedback && (
                            <p role="status" className="text-center text-sm break-words text-slate-200">
                                Heard “<Words>{shadowFeedback.heard}</Words>” ·{' '}
                                {shadowFeedback.matched ? 'Caught!' : 'Try again'}
                            </p>
                        )}
                    </Card>
                </div>
            </div>
        </GameLayout>
    );
};

export default FallingWordsGame;
