import Words from '../pronunciation/Words';
import { useState, useEffect, useRef, useMemo } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Send, User, Bot, Lightbulb, Award, Volume2, Headphones } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useProgress } from '../context/ProgressContext';
import { GameLayout } from './layout/GameLayout';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
import SoundManager from '../utils/SoundManager';
import { npcSystem } from '../systems/NPCSystem';
import { getDifficultyConfig } from './ui/difficulty';
import { withExamples } from '../learning/lessonNotes';
import Explanation from '../pronunciation/Explanation';
import { SCENARIOS } from '../data/conversationScenarios';
import { matchReply } from '../learning/dialogue';
import { playExample, stopExample } from '../learning/courseAudio';
import { calculateRewards } from '../utils/rewardSystem';

const ConversationSimulator = () => {
    const navigate = useNavigate();
    const onExit = () => navigate('/french');
    const { addXP, addCoins, updateDailyStat, incrementStat, globalDifficulty, difficultySettings } =
        useProgress();

    const difficultyConfig = useMemo(() => getDifficultyConfig(globalDifficulty), [globalDifficulty]);
    const messagesEndRef = useRef(null);
    const transition = useRef(null);
    const [waiting, setWaiting] = useState(false);
    const [audioProblem, setAudioProblem] = useState(false);
    const feedback = useRef(null);

    // Scenario State
    const [activeScenario, setActiveScenario] = useState(null);
    const [currentNodeId, setCurrentNodeId] = useState('start');
    const [history, setHistory] = useState([]);
    const [gameOver, setGameOver] = useState(false);
    const [stepsTaken, setStepsTaken] = useState(0);
    const [mistakes, setMistakes] = useState(0);
    const [sessionReward, setSessionReward] = useState(null);
    const [outcome, setOutcome] = useState(null);

    // Hybrid Input State
    const [userInputValue, setUserInputValue] = useState('');
    const [showLegacyOptions, setShowLegacyOptions] = useState(false);

    // Feedback State for Scholar Mode
    const [feedbackModal, setFeedbackModal] = useState(null);

    // Hint Delay State
    const [showOptions, setShowOptions] = useState(false);

    // Config
    const hintDelay = difficultyConfig.hintDelay;
    const learnerType = difficultySettings?.learnerType || 'casual';

    useEffect(() => {
        const log = messagesEndRef.current?.parentElement;
        if (log) log.scrollTop = log.scrollHeight;
    }, [history]);

    useEffect(
        () => () => {
            clearTimeout(transition.current);
            stopExample();
        },
        []
    );

    useEffect(() => {
        if (feedbackModal) feedback.current?.showModal();
    }, [feedbackModal]);

    const prepareTurn = () => {
        setUserInputValue('');
        setShowLegacyOptions(false);
        setShowOptions(hintDelay === 0);
    };

    useEffect(() => {
        if (!activeScenario || gameOver || feedbackModal || !hintDelay) return;
        const id = setTimeout(() => setShowOptions(true), hintDelay * 1000);
        return () => clearTimeout(id);
    }, [currentNodeId, activeScenario, gameOver, hintDelay, feedbackModal]);

    const startScenario = (scenario) => {
        setActiveScenario(scenario);
        setCurrentNodeId('start');
        setGameOver(false);
        setStepsTaken(0);
        setMistakes(0);
        setSessionReward(null);
        setOutcome(null);
        prepareTurn();
        setFeedbackModal(null);
        setHistory([{ text: scenario.initialMessage, speaker: scenario.initialSpeaker, isUser: false }]);
    };

    const grantRewards = (success, lastOption) => {
        if (!activeScenario) return;
        const reward = success
            ? calculateRewards('conversation', {
                  baseXp: activeScenario.xpReward,
                  difficulty: activeScenario.difficulty,
                  mistakes: mistakes + Number(!lastOption.isCorrect),
                  steps: stepsTaken + 1,
                  success
              })
            : { xp: 0, coins: 0 };
        setSessionReward(reward);
        if (success) {
            addXP(reward.xp);
            addCoins(reward.coins);
            updateDailyStat('dailyConversations', 1);
            incrementStat('conversationsCompleted', 1);
        }
    };

    const enterTurn = (option, text) => {
        if (transition.current !== null || gameOver) return;
        const next = activeScenario.nodes[option.nextNode];
        setHistory((prev) => [...prev, { text, isUser: true }]);
        setStepsTaken((prev) => prev + 1);
        if (!option.isCorrect) setMistakes((prev) => prev + 1);
        setWaiting(true);
        setUserInputValue('');
        stopExample();
        if (activeScenario.npcId) void npcSystem.interact(activeScenario.npcId, text);
        transition.current = setTimeout(() => {
            transition.current = null;
            setWaiting(false);
            setHistory((prev) => [...prev, { text: next.message, speaker: next.speaker, isUser: false }]);
            if (next.end) {
                setOutcome(next.success ? 'success' : 'fail');
                setGameOver(true);
                if (next.success) SoundManager.playLevelUp();
                else SoundManager.playMiss();
                grantRewards(next.success, option);
            } else {
                prepareTurn();
                setCurrentNodeId(option.nextNode);
            }
        }, 400);
    };

    const handleOptionClick = (option, text = option.text) => {
        if (transition.current !== null || feedbackModal || gameOver) return;
        SoundManager.playPop();
        if (option.feedback && (learnerType === 'scholar' || !option.isCorrect)) {
            setFeedbackModal({
                ...withExamples({text:option.feedback}, 'text'),
                isCorrect: option.isCorrect,
                onDismiss: () => {
                    setFeedbackModal(null);
                    enterTurn(option, text);
                }
            });
        } else enterTurn(option, text);
    };

    const handleTypedSubmit = () => {
        if (!userInputValue.trim() || transition.current !== null || feedbackModal || gameOver) return;
        const options = activeScenario.nodes[currentNodeId].options;
        const match = matchReply(
            'fr',
            activeScenario.id,
            { key: currentNodeId, choices: options },
            userInputValue
        );
        if (match) {
            handleOptionClick(match, userInputValue.trim());
            return;
        }
        // Keep unrecognised wording editable instead of guessing a branch
        // from overlapping words such as “une” and “deux baguettes”.
        const repair = npcSystem.handleOffScript(userInputValue, activeScenario, options);
        setShowLegacyOptions(true);
        setShowOptions(true);
        setHistory((prev) => [
            ...prev.filter((m) => !m.isRepair),
            {
                text: repair.text,
                speaker: activeScenario.initialSpeaker,
                isRepair: true
            }
        ]);
        if (repair.correction)
            setFeedbackModal({
                text: repair.correction,
                isCorrect: false,
                onDismiss: () => setFeedbackModal(null)
            });
    };

    const reset = () => {
        clearTimeout(transition.current);
        transition.current = null;
        setWaiting(false);
        stopExample();
        setAudioProblem(false);
        setActiveScenario(null);
        setHistory([]);
        prepareTurn();
        setFeedbackModal(null);
        setGameOver(false);
        setCurrentNodeId('start');
        setSessionReward(null);
        setOutcome(null);
    };

    if (!activeScenario) {
        return (
            <GameLayout
                title="Conversation Practice"
                subtitle="Real-world dialogues to improve your speaking skills."
                onBack={onExit}
            >
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-1 sm:p-4">
                    {SCENARIOS.map(scenario => (
                        <Card
                            key={scenario.id}
                            initial={false}
                            onClick={() => startScenario(scenario)}
                            className="h-full min-w-0 p-4 sm:p-6 [overflow-wrap:anywhere] cursor-pointer hover:bg-white/5 hover:border-white/20 transition-colors group"
                        >
                            <div className="flex flex-wrap gap-2 justify-between items-start mb-4">
                                <div className="p-3 bg-indigo-500/20 rounded-xl text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-colors">
                                    <MessageCircle size={24} />
                                </div>
                                <Badge variant="primary" className="max-w-full">+{scenario.xpReward} XP</Badge>
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2">{scenario.title}</h3>
                            <p className="text-slate-300 text-sm mb-4">{scenario.description}</p>
                            <div className="mt-auto flex flex-wrap gap-2 items-center justify-between">
                                <span className="max-w-full text-xs uppercase tracking-wider font-bold text-slate-300 bg-slate-900/50 px-2 py-1 rounded">
                                    {scenario.difficulty}
                                </span>
                                <Badge
                                    variant="outline"
                                    className="max-w-full text-xs text-indigo-200 border-indigo-400/40"
                                >
                                    {Object.keys(scenario.nodes).length} possible turns
                                </Badge>
                            </div>
                        </Card>
                    ))}
                </div>
            </GameLayout>
        );
    }

    const currentNode = activeScenario.nodes[currentNodeId];

    return (
        <GameLayout
            title={activeScenario.title}
            subtitle="Reply in French or choose a line."
            onBack={reset}
            headerRight={
                sessionReward && (
                    <Badge variant="primary" className="bg-indigo-500/20 border-indigo-400/40 text-indigo-200">
                        +{sessionReward.xp} XP / +{sessionReward.coins}⛃
                    </Badge>
                )
            }
        >
            <div className="flex flex-col max-w-3xl mx-auto">
                <Link to={'/game/voice-call?scene=' + activeScenario.id}
                    className="inline-flex min-h-11 items-center gap-2 text-teal-200 font-bold mb-2 self-start"
                    data-lens-control="">
                    <Headphones size={18} aria-hidden="true"/>Voice roleplay
                </Link>
                <Card
                    initial={false}
                    role="log"
                    aria-label="Conversation"
                    className="max-h-[43dvh] overflow-y-auto mb-4 p-3 sm:p-6 space-y-4 bg-slate-950/40 border-white/10"
                >
                    {history.map((msg, idx) => (
                        <motion.div
                            key={idx}
                            initial={idx ? { y: 10 } : false}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            className={`flex ${msg.isSystem ? 'justify-center' : msg.isUser ? 'justify-end' : 'justify-start'}`}
                        >
                            <div
                                className={`flex max-w-[85%] gap-3 ${msg.isUser ? 'flex-row-reverse' : 'flex-row'}`}
                            >
                                {!msg.isSystem && (
                                    <div
                                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-1 ${
                                            msg.isUser ? 'bg-indigo-500 text-white' : 'bg-slate-700 text-slate-300'
                                        }`}
                                    >
                                        {msg.isUser ? <User size={14} /> : <Bot size={14} />}
                                    </div>
                                )}

                                <div
                                    className={`min-w-0 [overflow-wrap:anywhere] p-3 sm:p-4 rounded-2xl shadow-sm ${
                                        msg.isSystem
                                            ? 'bg-transparent text-slate-400 text-sm italic py-2'
                                            : msg.isUser
                                              ? 'bg-indigo-600 text-white rounded-tr-none'
                                              : 'bg-slate-800 text-slate-50 rounded-tl-none border border-white/5'
                                    }`}
                                >
                                    {!msg.isUser && !msg.isSystem && (
                                        <p className="text-xs text-indigo-300 mb-1 font-bold">{msg.speaker}</p>
                                    )}
                                    <p className="leading-relaxed">
                                        <Words>{msg.text}</Words>
                                    </p>
                                    {!msg.isUser && (
                                        <button
                                            type="button"
                                            data-lens-control
                                            className="flex min-h-10 items-center gap-2 text-teal-200 text-sm"
                                            onClick={() => {
                                                setAudioProblem(false);
                                                playExample(msg.text, 'fr', {
                                                    onError: () => setAudioProblem(true)
                                                });
                                            }}
                                        >
                                            <Volume2 size={16} /> Listen
                                        </button>
                                    )}
                                    {msg.isRepair && (
                                        <p className="mt-2 text-amber-200 text-sm">
                                            Edit your reply or choose one of the suggested lines.
                                        </p>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                    <div ref={messagesEndRef} />
                </Card>

                {audioProblem && (
                    <p role="status" className="text-amber-200">
                        Audio unavailable. Continue with the text.
                    </p>
                )}
                <div className="min-h-[160px] space-y-3">
                    {sessionReward && (
                        <div
                            className={`p-3 rounded-xl border ${outcome === 'success' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200' : 'bg-red-500/10 border-red-500/30 text-red-200'}`}
                        >
                            <div className="flex items-center gap-2">
                                <Award size={18} />
                                <span>
                                    {outcome === 'success' ? 'Scenario complete!' : 'Scenario failed.'} +
                                    {sessionReward.xp} XP / +{sessionReward.coins}⛃
                                </span>
                            </div>
                        </div>
                    )}
                    {gameOver ? (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                            <Button onClick={reset} className="w-full py-4 text-lg" size="lg">
                                Choose Another Scenario
                            </Button>
                        </motion.div>
                    ) : (
                        <div className="grid gap-3">
                            {waiting ? (
                                <p role="status" className="p-3 text-indigo-200">
                                    Replying…
                                </p>
                            ) : (
                                <div className="space-y-3">
                                    <div className="flex gap-2">
                                        <input
                                            type="text"
                                            aria-label="Reply in French"
                                            lang="fr"
                                            maxLength={320}
                                            value={userInputValue}
                                            onChange={(e) => setUserInputValue(e.target.value)}
                                            onKeyDown={(e) => {
                                                if (
                                                    e.key === 'Enter' &&
                                                    !e.nativeEvent.isComposing &&
                                                    userInputValue.trim()
                                                ) {
                                                    handleTypedSubmit();
                                                }
                                            }}
                                            placeholder="Type your response..."
                                            className="flex-1 min-w-0 bg-slate-800 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
                                        />
                                        <Button
                                            aria-label="Send reply"
                                            data-lens-control
                                            onClick={handleTypedSubmit}
                                            disabled={!userInputValue.trim()}
                                            className="px-6"
                                        >
                                            <Send size={18} />
                                        </Button>
                                    </div>
                                    {!showOptions && (
                                        <p className="text-sm text-center text-slate-300">
                                            Try a reply first. Suggestions will appear shortly.
                                        </p>
                                    )}
                                    {showOptions && (
                                        <div className="flex justify-center">
                                            <button
                                                data-lens-control
                                                aria-expanded={showLegacyOptions}
                                                onClick={() => setShowLegacyOptions(!showLegacyOptions)}
                                                className="min-h-11 text-sm text-indigo-200 hover:text-white transition-colors flex items-center gap-1"
                                            >
                                                {showLegacyOptions ? 'Hide Options' : "Show Options (I'm stuck)"}
                                            </button>
                                        </div>
                                    )}
                                    {showLegacyOptions && (
                                        <motion.div
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: 'auto' }}
                                            className="grid gap-3"
                                        >
                                            {currentNode &&
                                                currentNode.options.map((opt, idx) => (
                                                    <motion.button
                                                        key={idx}
                                                        initial={{ opacity: 0, x: -20 }}
                                                        animate={{ opacity: 1, x: 0 }}
                                                        transition={{ delay: idx * 0.1 }}
                                                        onClick={() => handleOptionClick(opt)}
                                                        className="w-full text-left p-4 bg-slate-800/80 hover:bg-slate-700 hover:translate-x-1 border border-white/10 hover:border-indigo-500/50 rounded-xl transition-all flex items-center justify-between group"
                                                    >
                                                        <span className="text-slate-200 group-hover:text-white font-medium">
                                                            <Words interactive={false}>{opt.text}</Words>
                                                        </span>
                                                    </motion.button>
                                                ))}
                                        </motion.div>
                                    )}
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
            {feedbackModal && (
                <dialog
                    ref={feedback}
                    onCancel={feedbackModal.onDismiss}
                    data-explicit-words=""
                    aria-labelledby="reply-help"
                    className="m-auto bg-transparent max-w-md w-[92%] backdrop:bg-black/60"
                >
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        className="bg-slate-900 border border-indigo-500/30 p-6 rounded-2xl max-w-md w-full shadow-2xl relative overflow-hidden"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-500" />

                        <div className="flex flex-col items-center text-center space-y-4">
                            <div
                                className={`p-4 rounded-full ${feedbackModal.isCorrect ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'}`}
                            >
                                <Lightbulb size={32} />
                            </div>

                            <div>
                                <h3 id="reply-help" className="text-xl font-bold text-white mb-2">
                                    {feedbackModal.isCorrect ? 'Correct, but...' : 'Learning Moment'}
                                </h3>
                                <p className="text-slate-300 leading-relaxed"><Explanation item={feedbackModal} field="text" lang="fr"/></p>
                            </div>

                            <Button data-lens-control onClick={feedbackModal.onDismiss} className="w-full mt-2">
                                Got it
                            </Button>
                        </div>
                    </motion.div>
                </dialog>
            )}
        </GameLayout>
    );
};

export default ConversationSimulator;
