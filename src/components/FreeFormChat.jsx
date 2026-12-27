import Words from '../pronunciation/Words';
import { playExample, stopExample } from '../learning/courseAudio';
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Send,
    User,
    Bot,
    Lightbulb,
    BookOpen,
    Sparkles,
    MessageCircle,
    ChevronDown,
    ChevronUp,
    Volume2,
    Target
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { getPromptsByDifficulty } from '../data/conversationPrompts';
import { npcSystem } from '../systems/NPCSystem';
import { useProgress } from '../context/ProgressContext';
import { useToast } from '../context/ToastContext';
import { GameLayout } from './layout/GameLayout';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
import SoundManager from '../utils/SoundManager';
import ConversationSummary from './ConversationSummary';

// French keyboard shortcuts
const FRENCH_CHARS = [
    { char: 'é', key: 'e' },
    { char: 'è', key: 'E' },
    { char: 'ê', key: '3' },
    { char: 'ë', key: '4' },
    { char: 'à', key: 'a' },
    { char: 'â', key: 'A' },
    { char: 'ù', key: 'u' },
    { char: 'û', key: 'U' },
    { char: 'ô', key: 'o' },
    { char: 'î', key: 'i' },
    { char: 'ï', key: 'I' },
    { char: 'ç', key: 'c' },
    { char: 'œ', key: 'O' }
];

/**
 * Prompt Selection Screen
 */
const PromptSelector = ({ onSelectPrompt }) => {
    const [selectedDifficulty, setSelectedDifficulty] = useState('Beginner');
    const difficulties = ['Beginner', 'Intermediate', 'Advanced'];

    const filteredPrompts = getPromptsByDifficulty(selectedDifficulty);

    return (
        <div className="space-y-6 px-1 sm:p-4">
            <p className="max-w-xl text-center mx-auto text-slate-300 text-sm">
                Write in French. Characters listen for key phrases. Try Helpful Vocabulary if a character misunderstands you.
            </p>
            {/* Difficulty Tabs */}
            <div className="flex gap-1 sm:gap-2 justify-center">
                {difficulties.map((diff) => (
                    <button
                        key={diff}
                        aria-pressed={selectedDifficulty === diff}
                        onClick={() => setSelectedDifficulty(diff)}
                        className={`px-2 sm:px-4 py-2 min-h-11 text-[13px] sm:text-base rounded-lg font-medium transition-all ${
                            selectedDifficulty === diff
                                ? 'bg-indigo-600 text-white'
                                : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                        }`}
                    >
                        {diff}
                    </button>
                ))}
            </div>

            {/* Prompt Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredPrompts.map((prompt, idx) => (
                    <motion.div
                        key={prompt.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                    >
                        <Card
                            onClick={() => onSelectPrompt(prompt)}
                            className="h-full cursor-pointer hover:bg-white/5 hover:border-indigo-500/30 transition-all group"
                        >
                            <div className="flex justify-between items-start mb-3">
                                <span className="text-3xl">{prompt.icon}</span>
                                <Badge variant="primary">+{prompt.xpReward} XP</Badge>
                            </div>

                            <h3 className="text-lg font-bold text-white mb-1 group-hover:text-indigo-300 transition-colors">
                                {prompt.title}
                            </h3>

                            <p className="text-slate-400 text-sm mb-3">{prompt.description}</p>

                            <div className="flex items-center gap-2 text-xs text-slate-400">
                                <MessageCircle size={12} />
                                <span>Chat with {prompt.npcName}</span>
                            </div>

                            <div className="mt-3 pt-3 border-t border-white/5">
                                <p className="text-xs text-slate-400 flex items-center gap-1">
                                    <Target size={12} />
                                    <span className="break-words">{prompt.goal}</span>
                                </p>
                            </div>
                        </Card>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

/**
 * Vocabulary Helper Panel
 */
const VocabularyPanel = ({ vocabulary, isOpen, onToggle }) => {
    return (
        <div className="bg-slate-900/80 border border-white/10 rounded-xl overflow-hidden">
            <button
                aria-expanded={isOpen}
                data-lens-control
                onClick={onToggle}
                className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
            >
                <div className="flex items-center gap-2 text-indigo-400">
                    <BookOpen size={16} />
                    <span className="font-medium">Helpful Vocabulary</span>
                </div>
                {isOpen ? (
                    <ChevronUp size={16} className="text-slate-400" />
                ) : (
                    <ChevronDown size={16} className="text-slate-400" />
                )}
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                    >
                        <div className="px-4 pb-4 grid grid-cols-1 gap-2">
                            {vocabulary.map((item, idx) => (
                                <div
                                    key={idx}
                                    className="flex flex-wrap gap-2 justify-between items-center p-2 bg-slate-800/50 rounded-lg text-sm"
                                >
                                    <span className="font-medium text-white">
                                        <Words>{item.french}</Words>
                                    </span>
                                    <span className="text-slate-400">{item.english}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

/**
 * French Character Input Helper
 */
const FrenchKeyboard = ({ onInsert }) => {
    return (
        <div className="flex flex-wrap gap-1 p-2 bg-slate-900/50 rounded-lg">
            {FRENCH_CHARS.map(({ char }) => (
                <button
                    key={char}
                    type="button"
                    data-lens-control
                    onClick={() => onInsert(char)}
                    className="w-10 h-10 rounded bg-slate-700 hover:bg-indigo-500 text-white font-medium transition-colors"
                >
                    {char}
                </button>
            ))}
        </div>
    );
};

/**
 * Chat Message Component
 */
const ChatMessage = ({ message, isNew }) => {
    const [unavailable, setUnavailable] = useState(false);
    const isUser = message.isUser;
    const isSystem = message.isSystem;

    if (isSystem) {
        return (
            <motion.div
                initial={isNew ? { y: 5 } : false}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-center py-2"
            >
                <div className="px-4 py-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-indigo-200 text-sm">
                    {message.text}
                </div>
            </motion.div>
        );
    }

    return (
        <motion.div
            initial={isNew ? { y: 10 } : false}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
        >
            <div className={`flex max-w-[85%] gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
                <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 mt-1 ${
                        isUser
                            ? 'bg-gradient-to-br from-indigo-500 to-purple-600 text-white'
                            : 'bg-gradient-to-br from-slate-600 to-slate-700 text-slate-300'
                    }`}
                >
                    {isUser ? <User size={16} /> : <Bot size={16} />}
                </div>

                <div
                    className={`min-w-0 [overflow-wrap:anywhere] p-3 sm:p-4 rounded-2xl shadow-lg ${
                        isUser
                            ? 'bg-gradient-to-br from-indigo-700 to-indigo-800 text-white rounded-tr-sm'
                            : 'bg-slate-800 text-slate-50 rounded-tl-sm border border-white/5'
                    }`}
                >
                    {!isUser && message.speaker && (
                        <p className="text-xs text-indigo-300 mb-1 font-bold">{message.speaker}</p>
                    )}
                    <p className="leading-relaxed">
                        <Words>{message.text}</Words>
                    </p>
                    {!isUser && (
                        <button
                            type="button"
                            data-lens-control
                            className="flex gap-2 items-center text-teal-200 text-sm min-h-10"
                            onClick={() => {
                                setUnavailable(false);
                                playExample(message.text, 'fr', { onError: () => setUnavailable(true) });
                            }}
                        >
                            <Volume2 size={16} /> Listen
                        </button>
                    )}
                    {unavailable && (
                        <p className="text-sm" role="status">
                            Audio unavailable. Continue in writing.
                        </p>
                    )}

                    {message.correction && (
                        <div className="mt-2 pt-2 border-t border-white/10 text-xs text-amber-300">
                            <Lightbulb size={12} className="inline mr-1" />
                            {message.correction}{' '}
                            <strong>
                                <Words>{message.suggestion}</Words>
                            </strong>
                        </div>
                    )}
                </div>
            </div>
        </motion.div>
    );
};

/**
 * Main Free-Form Chat Component
 */
const FreeFormChat = () => {
    const navigate = useNavigate();
    const { addXP, trackConversationSession } = useProgress();
    const { showToast } = useToast();

    const [activePrompt, setActivePrompt] = useState(null);
    const [messages, setMessages] = useState([]);
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [showVocab, setShowVocab] = useState(true);
    const [showFrenchKeyboard, setShowFrenchKeyboard] = useState(false);
    const [conversationComplete, setConversationComplete] = useState(false);
    const [turnCount, setTurnCount] = useState(0);

    const messagesEndRef = useRef(null);
    const inputRef = useRef(null);

    // A response belongs only to the current conversation. Cancelling or
    // changing prompts invalidates any callback still in flight.
    const pending = useRef(null);
    const [ended, setEnded] = useState(false);
    const [sendError, setSendError] = useState(false);

    useEffect(
        () => () => {
            pending.current = null;
            stopExample();
        },
        []
    );
    useEffect(() => {
        const log = messagesEndRef.current?.parentElement;
        if (log) log.scrollTop = log.scrollHeight;
    }, [messages]);

    function startConversation(prompt) {
        pending.current = null;
        stopExample();
        setActivePrompt(prompt);
        setTurnCount(0);
        setInputValue('');
        setConversationComplete(false);
        setShowFrenchKeyboard(false);
        setIsTyping(false);
        setEnded(false);
        setSendError(false);
        setMessages([
            { text: prompt.context, isSystem: true },
            { text: prompt.starterMessages[0].text, speaker: prompt.npcName, isUser: false }
        ]);
        SoundManager.playPop();
    }

    async function handleSend() {
        const text = inputValue.trim();
        if (!text || pending.current || conversationComplete || ended) return;
        const request = {};
        pending.current = request;
        setSendError(false);
        setIsTyping(true);
        try {
            const answer = await npcSystem.interactFreeForm(activePrompt.npcId, text, {
                prompt: activePrompt,
                turnCount,
                previousMessages: messages
            });
            if (pending.current !== request) return;
            if (!answer?.text) throw new Error('No response');
            setMessages((previous) => [
                ...previous,
                { text, isUser: true },
                {
                    text: answer.text,
                    speaker: activePrompt.npcName,
                    isUser: false,
                    correction: answer.correction,
                    suggestion: answer.suggestion
                }
            ]);
            setTurnCount((prev) => prev + 1);
            setInputValue('');
            setEnded(Boolean(answer.endConversation || turnCount + 1 >= 10));
            SoundManager.playPop();
        } catch {
            if (pending.current === request) setSendError(true);
        } finally {
            if (pending.current === request) {
                pending.current = null;
                setIsTyping(false);
            }
        }
    }

    function insertFrenchChar(char) {
        const input = inputRef.current;
        if (!input || input.disabled) return;
        const start = input.selectionStart;
        const end = input.selectionEnd;
        if (inputValue.length - (end - start) >= input.maxLength) return;
        setInputValue(inputValue.slice(0, start) + char + inputValue.slice(end));
        requestAnimationFrame(() => {
            if (inputRef.current !== input) return;
            input.setSelectionRange(start + 1, start + 1);
            input.focus();
        });
    }

    function review() {
        if (!turnCount || pending.current) return;
        stopExample();
        setConversationComplete(true);
        window.scrollTo(0, 0);
    }

    function handleBack() {
        pending.current = null;
        stopExample();
        setActivePrompt(null);
        setMessages([]);
        setConversationComplete(false);
    }

    function handleComplete(analysis) {
        if (analysis.earnedXP) {
            addXP(analysis.earnedXP);
            showToast('+' + analysis.earnedXP + ' XP earned!', 'success');
        }
        // Keep raw replies and feedback in memory only.
        trackConversationSession({
            promptId: activePrompt.id,
            title: activePrompt.title,
            metrics: { turns: analysis.totalTurns, topics: analysis.covered.length }
        });
        handleBack();
    }

    // Show summary screen
    if (conversationComplete && activePrompt) {
        return (
            <ConversationSummary
                messages={messages}
                prompt={activePrompt}
                onComplete={handleComplete}
                onRetry={() => startConversation(activePrompt)}
            />
        );
    }

    // Show prompt selector
    if (!activePrompt) {
        return (
            <GameLayout
                title="Free Conversation"
                subtitle="Try a conversation with a local character."
                onBack={() => navigate('/french')}
            >
                <PromptSelector onSelectPrompt={startConversation} />
            </GameLayout>
        );
    }

    // Active conversation view
    return (
        <GameLayout
            title={activePrompt.title}
            subtitle={`Chat with ${activePrompt.npcName}`}
            onBack={handleBack}
            headerRight={
                turnCount > 0 &&
                !ended && (
                    <Button data-lens-control size="sm" variant="outline" onClick={review}>
                        Review conversation
                    </Button>
                )
            }
        >
            <div className="flex flex-col max-w-4xl mx-auto">
                {/* Top Bar - Goal & Vocabulary Toggle */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3 px-2">
                    <div className="flex items-center gap-2 text-sm text-slate-400">
                        <Target size={14} className="text-indigo-400" />
                        <span className="break-words">{activePrompt.goal}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-400">
                        <span>Turn {turnCount}/10</span>
                    </div>
                </div>

                {/* Main Content Area */}
                <div className="flex gap-4 flex-col lg:flex-row">
                    {/* Chat Area */}
                    <div className="flex-1 flex flex-col min-w-0">
                        <Card
                            initial={false}
                            role="log"
                            aria-label="Chat"
                            className="max-h-[45dvh] min-h-44 overflow-y-auto p-3 sm:p-4 space-y-4 bg-slate-950/40 border-white/10"
                        >
                            {messages.map((msg, idx) => (
                                <ChatMessage key={idx} message={msg} isNew={idx > 0 && idx === messages.length - 1} />
                            ))}

                            {/* Typing indicator */}
                            {isTyping && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="flex items-center gap-2 text-slate-400"
                                >
                                    <Bot size={16} />
                                    <span className="text-sm">{activePrompt.npcName} is typing</span>
                                    <span className="flex gap-1">
                                        <span
                                            className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce"
                                            style={{ animationDelay: '0ms' }}
                                        />
                                        <span
                                            className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce"
                                            style={{ animationDelay: '150ms' }}
                                        />
                                        <span
                                            className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce"
                                            style={{ animationDelay: '300ms' }}
                                        />
                                    </span>
                                </motion.div>
                            )}

                            <div ref={messagesEndRef} />
                        </Card>

                        {ended ? (
                            <Button data-lens-control variant="success" className="mt-4" onClick={review}>
                                Review conversation
                            </Button>
                        ) : (
                            <div className="mt-3 space-y-2">
                                {sendError && (
                                    <p role="alert" className="text-amber-200">
                                        The reply couldn’t be loaded. Your draft is here. Try again.
                                    </p>
                                )}
                                {/* French Keyboard Toggle */}
                                <div className="flex justify-end">
                                    <button
                                        type="button"
                                        data-lens-control
                                        aria-expanded={showFrenchKeyboard}
                                        onClick={() => setShowFrenchKeyboard(!showFrenchKeyboard)}
                                        className={`text-sm min-h-10 px-3 py-1 rounded-full transition-colors ${
                                            showFrenchKeyboard
                                                ? 'bg-indigo-600 text-white'
                                                : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                                        }`}
                                    >
                                        àéç French Accents
                                    </button>
                                </div>

                                {showFrenchKeyboard && <FrenchKeyboard onInsert={insertFrenchChar} />}

                                <form
                                    className="flex gap-2"
                                    onSubmit={(e) => {
                                        e.preventDefault();
                                        handleSend();
                                    }}
                                >
                                    <input
                                        ref={inputRef}
                                        type="text"
                                        value={inputValue}
                                        onChange={(e) => setInputValue(e.target.value)}
                                        maxLength={320}
                                        lang="fr"
                                        aria-label="Write a reply in French"
                                        placeholder="Type your response in French..."
                                        className="flex-1 min-w-0 bg-slate-800/80 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
                                        disabled={isTyping || conversationComplete}
                                    />
                                    <Button
                                        type="submit"
                                        data-lens-control
                                        aria-label="Send message"
                                        disabled={!inputValue.trim() || isTyping || conversationComplete}
                                        className="px-5 bg-none bg-emerald-700"
                                        variant="success"
                                    >
                                        <Send size={18} />
                                    </Button>
                                </form>
                            </div>
                        )}
                    </div>

                    {/* Side Panel - Vocabulary */}
                    <div className="w-full lg:w-72 shrink-0">
                        <VocabularyPanel
                            vocabulary={activePrompt.suggestedVocabulary}
                            isOpen={showVocab}
                            onToggle={() => setShowVocab(!showVocab)}
                        />

                        {/* Grammar Focus */}
                        <div className="mt-3 p-4 bg-slate-900/60 border border-white/10 rounded-xl">
                            <div className="flex items-center gap-2 text-amber-400 mb-2">
                                <Sparkles size={14} />
                                <span className="text-sm font-medium">Grammar Focus</span>
                            </div>
                            <div className="space-y-1">
                                {activePrompt.grammarFocus.map((grammar, idx) => (
                                    <div key={idx} className="text-xs text-slate-400">
                                        • {grammar}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </GameLayout>
    );
};

export default FreeFormChat;
