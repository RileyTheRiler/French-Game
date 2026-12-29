import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Book, Trophy, Play, MessageCircle, PenTool, Map, Star, Lock, Settings,
    Mic, ShoppingBag, Award, BookOpen, BarChart3, Users, Target,
    Zap, Sparkles, Globe, Wand2, Phone, Table, Layers, Brain, Box, Moon,
    Compass, Briefcase
} from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import { useVocabulary } from '../context/VocabularyContext';
import LeaderboardModal from './LeaderboardModal';
import DictionaryModal from './DictionaryModal';
import SettingsModal from './SettingsModal';
import ShopModal from './ShopModal';
import AchievementsModal from './AchievementsModal';
import GrammarModal from './GrammarModal';
import StatsModal from './StatsModal';
import { wordReviewStatus } from '../utils/srs';
import { french } from '../learning/data/fr';
import { saveActiveLanguage } from '../learning/storage';
import GoalSettingsModal from './GoalSettingsModal';
import SocialModal from './SocialModal';
import WeeklyRecapModal from './WeeklyRecapModal';
import DailyChallengeWidget from './DailyChallengeWidget';
import DailyGoalRing from './DailyGoalRing';
import StreakCard from './StreakCard';
import LeagueProgressWidget from './LeagueProgressWidget';
import QuickSessionCard from './QuickSessionCard';
import { getTipOfTheDay } from '../data/dailyTips';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
import LanguageSwitcher from './LanguageSwitcher';
import WeeklyGoalTracker from './WeeklyGoalTracker';

const MainMenu = () => {
    const navigate = useNavigate();
    const { t, i18n } = useTranslation();
    const { stats, level, progressToNextLevel, getWeeklySummary, setTargetCefr, setWeeklyGoal } = useProgress();
    const { getDueWords, CATEGORIES } = useVocabulary();
    const ready = getDueWords();
    const dueCount = ready.filter(word=>wordReviewStatus(word)==='due').length;
    const newCount = ready.length-dueCount;
    const [weeklySessions, setWeeklySessions] = useState(stats.weeklyGoal?.sessions || 5);
    const [weeklyMinutes, setWeeklyMinutes] = useState(stats.weeklyGoal?.minutes || 120);
    const targetLevel = stats.userGoals.targetCEFR;

    // Calculate weak words count
    const weakWordsCount = Object.values(stats.weakWords || {}).filter(w => w.strength < 70).length;

    const [showLeaderboard, setShowLeaderboard] = useState(false);
    const [showDictionary, setShowDictionary] = useState(false);
    const [showSettings, setShowSettings] = useState(false);
    const [showShop, setShowShop] = useState(false);
    const [showAchievements, setShowAchievements] = useState(false);
    const [showGrammar, setShowGrammar] = useState(false);
    const [params,setParams]=useSearchParams();
    const studio=params.get('studio');
    const showSocial=['friends','writing','review','partners','coop','rivals'].includes(studio);
    function showPractice(section) {
        const next=new URLSearchParams(params);
        if(section) next.set('studio',section);
        else next.delete('studio');
        setParams(next,{replace:true,preventScrollReset:true});
    }

    const [showStats, setShowStats] = useState(false);
    const [showGoals, setShowGoals] = useState(false);
    const [showWeeklyRecap, setShowWeeklyRecap] = useState(false);

    // Derived toughest category
    const toughestCategory = useMemo(() => {
        const perf = stats.categoryPerformance || {};
        let worst = null;
        let minAcc = 1;
        Object.entries(perf).forEach(([cat, data]) => {
            if (data.attempts >= 3 && data.correct / data.attempts < minAcc) {
                minAcc = data.correct / data.attempts;
                worst = { category: cat, ...data };
            }
        });
        return worst;
    }, [stats.categoryPerformance]);

    // Check for Weekly Recap
    React.useEffect(() => {
        if (!getWeeklySummary || showSocial) return;
        const weeklyData = getWeeklySummary();
        const hasActivity = weeklyData.some(d => d.xp > 0);

        if (hasActivity) {
            const lastSeen = stats.lastWeeklyRecap ? new Date(stats.lastWeeklyRecap) : new Date(0);
            const now = new Date();
            const diffDays = (now - lastSeen) / (1000 * 60 * 60 * 24);

            if (diffDays > 6) {
                setShowWeeklyRecap(true);
            }
        }
    }, [getWeeklySummary, stats.lastWeeklyRecap, showSocial]);

    const getNextBestAction = () => {
        // Priority 1: Due Words
        if (dueCount > 5) {
            return {
                title: "Memory Refresh",
                description: `You have ${dueCount} words ready for review.`,
                icon: <BookOpen className="text-pink-400" size={24} />,
                action: () => navigate('/study-session'),
                btnText: t('menu.actions.start_review'),
                color: "pink"
            };
        }

        // Priority 2: Weak Words (Words to Polish)
        if (weakWordsCount > 2) {
            return {
                title: "Practise speaking",
                description: `Revisit ${weakWordsCount} previously flagged words with the pronunciation coach.`,
                icon: <Mic className="text-rose-400" size={24} />,
                action: () => navigate('/pronunciation'),
                btnText: t('menu.actions.polish_now'),
                color: "rose"
            };
        }

        if (newCount && !dueCount) {
            return {
                title: "Meet a few new words",
                description: "Pick a topic, then try recalling a word before turning the card over.",
                icon: <BookOpen className="text-pink-400" size={24} />,
                action: () => navigate('/study-session'),
                btnText: "Choose a topic",
                color: "pink"
            };
        }

        // A round count is available here, but there is no daily focus log.
        const triedFocus = Object.values(stats.focusModeStats || {}).some(s => s.completed > 0);
        if (!triedFocus) {
            return {
                title: "Focus Training",
                description: "Choose grammar, listening or word matching.",
                icon: <Target className="text-indigo-400" size={24} />,
                action: () => navigate('/focus'),
                btnText: "Focus Now",
                color: "indigo"
            };
        }

        // Default
        return {
            title: "Catch a few words",
            description: "Play a quick round of Falling Words.",
            icon: <Play className="text-violet-400" size={24} />,
            action: () => navigate('/game/falling-words'),
            btnText: t('menu.actions.play_now'),
            color: "violet"
        };
    };

    const nextAction = getNextBestAction();

    useEffect(() => {
        setWeeklyGoal({ sessions: weeklySessions, minutes: weeklyMinutes });
    }, [setWeeklyGoal, weeklyMinutes, weeklySessions]);

    const nextActions = useMemo(() => {
        const actions = [];
        if (dueCount > 0) {
            actions.push({
                title: 'Revisit earlier cards',
                description: dueCount === 1 ? 'One familiar card is due.' : `${dueCount} familiar cards are due.`,
                cta: 'Study Session',
                onClick: () => navigate('/study-session'),
                icon: Book,
                color: 'pink'
            });
        }

        if (toughestCategory) {
            const cat = CATEGORIES?.[toughestCategory.category];
            actions.push({
                title: `Strengthen ${cat?.name || toughestCategory.category}`,
                description: `${toughestCategory.correct} of ${toughestCategory.attempts} correct in this topic.`,
                cta: 'Play Falling Words',
                onClick: () => navigate('/game/falling-words'),
                icon: Target,
                color: 'violet'
            });
        }

        const mission = french.find(unit => unit.level === targetLevel);
        if (mission) {
            actions.push({
                title: `French ${targetLevel} · ${mission.title}`,
                description: mission.goal,
                cta: 'Try this mission',
                onClick: () => {
                    saveActiveLanguage('fr');
                    navigate('/mission/' + mission.id);
                },
                icon: Compass,
                color: 'indigo'
            });
        }

        if (actions.length < 3) {
            actions.push({
                title: 'Chase a speed bonus',
                description: 'Run an adaptive Falling Words sprint.',
                cta: 'Start Falling Words',
                onClick: () => navigate('/game/falling-words'),
                icon: Zap,
                color: 'amber'
            });
        }
        return actions.slice(0, 3);
    }, [CATEGORIES, dueCount, navigate, targetLevel, toughestCategory]);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: { y: 0, opacity: 1 }
    };

    const menuItems = [
        {
            id: 'neighborhood',
            title: t('menu.items.quartier.title'),
            description: t('menu.items.quartier.desc'),
            icon: Map,
            color: 'text-indigo-400',
            borderColor: 'border-l-indigo-500',
            minLevel: 1,
            path: '/neighborhood'
        },
        {
            id: 'fallingWords',
            title: t('menu.items.falling_words.title'),
            description: t('menu.items.falling_words.desc'),
            icon: Star,
            color: 'text-violet-400',
            borderColor: 'border-l-violet-500',
            minLevel: 1,
            path: '/game/falling-words'
        },
        {
            id: 'studySession',
            title: t('menu.items.study_session.title'),
            description: t('menu.items.study_session.desc'),
            icon: Book,
            color: 'text-pink-400',
            borderColor: 'border-l-pink-500',
            minLevel: 1,
            path: '/study-session'
        },
        {
            id: 'dailyMix',
            title: t('menu.items.daily_mix.title'),
            description: t('menu.items.daily_mix.desc'),
            icon: Play,
            color: 'text-amber-400',
            borderColor: 'border-l-amber-500',
            minLevel: 2,
            path: '/game/daily-mix'
        },
        {
            id: 'focusTraining',
            title: 'Focus Training',
            description: 'Grammar, listening and timed or untimed word matching',
            icon: Target,
            color: 'text-indigo-400',
            borderColor: 'border-l-indigo-500',
            minLevel: 1,
            path: '/focus'
        },
        {
            id: 'customDecks',
            title: 'Custom Decks',
            description: 'Create and study your own vocabulary sets',
            icon: Layers,
            color: 'text-emerald-400',
            borderColor: 'border-l-emerald-500',
            minLevel: 1,
            path: '/decks'
        },
        {
            id: 'conversation',
            title: t('menu.items.roleplay.title'),
            description: t('menu.items.roleplay.desc'),
            icon: MessageCircle,
            color: 'text-purple-400',
            borderColor: 'border-l-purple-500',
            minLevel: 2,
            path: '/game/conversation'
        },
        {
            id: 'freeChat',
            title: 'Free Conversation',
            description: 'Write your own replies to local characters',
            icon: MessageCircle,
            color: 'text-fuchsia-400',
            borderColor: 'border-l-fuchsia-500',
            minLevel: 1,
            path: '/game/free-chat'
        },
        {
            id: 'storyMode',
            title: t('menu.items.story_mode.title'),
            description: t('menu.items.story_mode.desc'),
            icon: Book,
            color: 'text-emerald-400',
            borderColor: 'border-l-emerald-500',
            minLevel: 1,
            path: '/game/story'
        },
        {
            id: 'branchingStoryMode',
            title: "Story Mode 2.0",
            description: "Branching narratives with multiple endings",
            icon: Map,
            color: 'text-orange-400',
            borderColor: 'border-l-orange-500',
            minLevel: 1,
            path: '/game/branching-story'
        },
        {
            id: 'readingRoom',
            title: "Reading Room",
            description: "Graded readers with tap-to-translate",
            icon: BookOpen,
            color: 'text-blue-400',
            borderColor: 'border-l-blue-500',
            minLevel: 1,
            path: '/reading-room'
        },
        {
            id: 'listenRepeatLab',
            title: "Listen & Repeat Lab",
            description: "Shadowing and pronunciation practice",
            icon: Mic,
            color: 'text-rose-400',
            borderColor: 'border-l-rose-500',
            minLevel: 1,
            path: '/listen-repeat-lab'
        },
        {
            id: 'culturalDeepDive',
            title: "Cultural Deep Dives",
            description: "Immersive articles on French civilization",
            icon: Globe,
            color: 'text-indigo-400',
            borderColor: 'border-l-indigo-500',
            minLevel: 1,
            path: '/cultural-deep-dive'
        },
        {
            id: 'lessonCreator',
            title: "Lesson Creator",
            description: "Build and share your own learning materials",
            icon: Sparkles,
            color: 'text-amber-400',
            borderColor: 'border-l-amber-500',
            minLevel: 1,
            path: '/lesson-creator'
        },
        {
            id: 'sentenceBuilder',
            title: t('menu.items.sentence_builder.title'),
            description: t('menu.items.sentence_builder.desc'),
            icon: PenTool,
            color: 'text-blue-400',
            borderColor: 'border-l-blue-500',
            minLevel: 1,
            path: '/game/sentence-builder'
        },
        {
            id: 'pronunciation',
            title: t('menu.items.pronunciation.title'),
            description: t('menu.items.pronunciation.desc'),
            icon: Mic,
            color: 'text-rose-400',
            borderColor: 'border-l-rose-500',
            minLevel: 3,
            path: '/pronunciation'
        },
        {
            id: 'grammar',
            title: t('menu.items.grammar.title'),
            description: t('menu.items.grammar.desc'),
            icon: BookOpen,
            color: 'text-cyan-400',
            borderColor: 'border-l-cyan-500',
            minLevel: 1,
            path: '/learn/grammar'
        },
        {
            id: 'grammarDeepDive',
            title: 'Grammar Deep Dive',
            description: 'In-depth explanations for serious learners',
            icon: Book,
            color: 'text-teal-400',
            borderColor: 'border-l-teal-500',
            minLevel: 1,
            path: '/grammar-deep-dive'
        },
        {
            id: 'cloze',
            title: t('menu.items.cloze.title'),
            description: t('menu.items.cloze.desc'),
            icon: PenTool,
            color: 'text-teal-400',
            borderColor: 'border-l-teal-500',
            minLevel: 1,
            path: '/game/cloze'
        },
        {
            id: 'errorSpotting',
            title: t('menu.items.error_spotting.title'),
            description: t('menu.items.error_spotting.desc'),
            icon: Target,
            color: 'text-red-400',
            borderColor: 'border-l-red-500',
            minLevel: 1,
            path: '/game/error-spotting'
        },
        {
            id: 'videoImmersion',
            title: 'Video Immersion',
            description: 'Watch illustrated conversations with bilingual captions',
            icon: Play,
            color: 'text-rose-400',
            borderColor: 'border-l-rose-500',
            minLevel: 1,
            path: '/video-immersion'
        },
        {
            id: 'dictation',
            title: 'La Dictée',
            description: 'Listen and write what you hear',
            icon: PenTool,
            color: 'text-indigo-400',
            borderColor: 'border-l-indigo-500',
            minLevel: 1,
            path: '/game/dictation'
        },
        {
            id: 'conjugationBlitz',
            title: 'Conjugation Blitz',
            description: 'Race against time to conjugate verbs',
            icon: Zap,
            color: 'text-amber-400',
            borderColor: 'border-l-amber-500',
            minLevel: 1,
            path: '/game/conjugation-blitz'
        },
        {
            id: 'memoryMatch',
            title: 'Memory Match',
            description: 'Flip cards and find the pairs',
            icon: Sparkles,
            color: 'text-cyan-400',
            borderColor: 'border-l-cyan-500',
            minLevel: 1,
            path: '/game/memory-match'
        },
        {
            id: 'cultureQuest',
            title: 'Culture Quest',
            description: 'Help Lina choose photos or play classic trivia',
            icon: Globe,
            color: 'text-emerald-400',
            borderColor: 'border-l-emerald-500',
            minLevel: 1,
            path: '/game/culture-quest'
        },
        {
            id: 'smartImport',
            title: 'Smart Importer',
            description: 'Convert any text into a lesson',
            icon: Wand2,
            color: 'text-fuchsia-400',
            borderColor: 'border-l-fuchsia-500',
            minLevel: 1,
            path: '/smart-import'
        },
        {
            id: 'voiceCall',
            title: 'Phone Call Simulation',
            description: 'Listen, dictate or choose replies',
            icon: Phone,
            color: 'text-green-400',
            borderColor: 'border-l-green-500',
            minLevel: 1,
            path: '/game/voice-call'
        },
        {
            id: 'cultureMap',
            title: 'Explore France',
            description: 'Interactive map, dialects & regions',
            icon: Globe,
            color: 'text-indigo-400',
            borderColor: 'border-l-indigo-500',
            minLevel: 1,
            path: '/culture-map'
        },
        {
            id: 'survivalChallenge',
            title: 'Survival Mode',
            description: 'Timed high-stakes scenarios',
            icon: Zap,
            color: 'text-red-400',
            borderColor: 'border-l-red-500',
            minLevel: 1,
            path: '/survival-challenge'
        },
        {
            id: 'mediaCenter',
            title: 'Media Center',
            description: 'Listen to short scenes and check your understanding',
            icon: Play,
            color: 'text-amber-400',
            borderColor: 'border-l-amber-500',
            minLevel: 1,
            path: '/media-center'
        },
        {
            id: 'slangExplorer',
            title: 'Slang & Verlan',
            description: 'Decode casual speech and text messages',
            icon: MessageCircle,
            color: 'text-fuchsia-400',
            borderColor: 'border-l-fuchsia-500',
            minLevel: 1,
            path: '/real-world/slang'
        },
        {
            id: 'professionalSuite',
            title: 'Professional Suite',
            description: 'Business, Medical & Tech French',
            icon: Briefcase,
            color: 'text-blue-400',
            borderColor: 'border-l-blue-500',
            minLevel: 2,
            path: '/real-world/professional'
        },
        {
            id: 'dialectTours',
            title: 'Dialect Tours',
            description: 'Explore words from Québec to Dakar',
            icon: Globe,
            color: 'text-amber-400',
            borderColor: 'border-l-amber-500',
            minLevel: 1,
            path: '/real-world/dialects'
        },
        {
            id: 'podcastMode',
            title: 'Podcast Mode',
            description: 'Audio-only lessons for hands-free learning',
            icon: Mic,
            color: 'text-indigo-400',
            borderColor: 'border-l-indigo-500',
            minLevel: 1,
            path: '/learn/podcast'
        },
        {
            id: 'visualStoryCards',
            title: 'Visual Story Cards',
            description: 'Learn with illustrated vocabulary cards',
            icon: Sparkles,
            color: 'text-pink-400',
            borderColor: 'border-l-pink-500',
            minLevel: 1,
            path: '/learn/story-cards'
        },
        {
            id: 'writingPad',
            title: 'Writing Pad',
            description: 'Practice writing accents and characters',
            icon: PenTool,
            color: 'text-emerald-400',
            borderColor: 'border-l-emerald-500',
            minLevel: 1,
            path: '/learn/writing-pad'
        },
        {
            id: 'patternDrills',
            title: 'Pattern Drills',
            description: 'Structured grammar and conjugation drills',
            icon: Table,
            color: 'text-blue-400',
            borderColor: 'border-l-blue-500',
            minLevel: 1,
            path: '/learn/pattern-drills'
        },
        {
            id: 'prosodyLab',
            title: 'Prosody Lab',
            description: 'Visualize your rhythm & intonation',
            icon: Mic,
            color: 'text-rose-400',
            borderColor: 'border-l-rose-500',
            minLevel: 1,
            path: '/lab/prosody'
        },
        {
            id: 'sentenceBlueprint',
            title: 'Sentence Architect',
            description: 'Visualize grammar trees & structure',
            icon: Layers,
            color: 'text-cyan-400',
            borderColor: 'border-l-cyan-500',
            minLevel: 1,
            path: '/lab/sentence-blueprint'
        }
    ];

    const formatNumber = (num) => {
        return new Intl.NumberFormat(i18n.language).format(num);
    };

    return (
        <div id="main-content" tabIndex={-1} className="min-h-screen relative p-4 md:p-8 flex flex-col items-center max-w-7xl mx-auto">

            {/* Header */}
            <motion.header
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-2 mb-5 text-center"
            >
                <h1 className="text-5xl md:text-7xl font-black mb-4 title-gradient drop-shadow-2xl tracking-tight">
                    {t('menu.title')}
                </h1>
                <p className="text-lg text-slate-300 font-medium tracking-wide">
                    {t('menu.subtitle')}
                </p>
            </motion.header>

            {/* Top Bar Actions */}
            <div className="grid grid-cols-5 sm:grid-cols-10 gap-2 w-full max-w-xl justify-items-center mb-6">
                <LanguageSwitcher />
                <Button variant="ghost" size="sm" aria-label="Leaderboard" title="Leaderboard" onClick={() => setShowLeaderboard(true)} className="rounded-full h-12 w-12 p-0">
                    <Trophy size={20} className="text-yellow-400" />
                </Button>
                <Button variant="ghost" size="sm" aria-label="Friends" title="Friends" onClick={() => showPractice('friends')} className="rounded-full h-12 w-12 p-0">
                    <Users size={20} className="text-violet-400" />
                </Button>
                <Button variant="ghost" size="sm" aria-label="Dictionary" title="Dictionary" onClick={() => setShowDictionary(true)} className="rounded-full h-12 w-12 p-0">
                    <Book size={20} className="text-blue-400" />
                </Button>
                <Button variant="ghost" size="sm" aria-label="Settings" title="Settings" onClick={() => setShowSettings(true)} className="rounded-full h-12 w-12 p-0">
                    <Settings size={20} className="text-slate-400" />
                </Button>
                <Button variant="ghost" size="sm" aria-label="Shop" title="Shop" onClick={() => setShowShop(true)} className="rounded-full h-12 w-12 p-0 relative">
                    <ShoppingBag size={20} className="text-amber-400" />
                    {stats.coins > 0 && (
                        <span className="absolute -top-1 -right-1 bg-amber-500 text-white text-[10px] px-1.5 py-0.5 rounded-full font-bold">
                            {formatNumber(stats.coins)}
                        </span>
                    )}
                </Button>
                <Button variant="ghost" size="sm" aria-label="Achievements" title="Achievements" onClick={() => setShowAchievements(true)} className="rounded-full h-12 w-12 p-0">
                    <Award size={20} className="text-orange-400" />
                </Button>
                <Button variant="ghost" size="sm" aria-label="Grammar reference" title="Grammar reference" onClick={() => setShowGrammar(true)} className="rounded-full h-12 w-12 p-0">
                    <BookOpen size={20} className="text-emerald-400" />
                </Button>
                <Button variant="ghost" size="sm" aria-label="Vocabulary practice history" title="Vocabulary practice history" onClick={() => navigate('/mastery')} className="rounded-full h-12 w-12 p-0">
                    <BarChart3 size={20} className="text-indigo-400" />
                </Button>
                <Button variant="ghost" size="sm" aria-label="Set goals" title="Set goals" onClick={() => setShowGoals(true)} className="rounded-full h-12 w-12 p-0">
                    <Target size={20} className="text-red-400" />
                </Button>
            </div>

            <nav aria-label="Quick start" className="w-full max-w-xl grid grid-cols-2 sm:grid-cols-4 gap-2 mb-6">
                {[
                    ['/game/flashcards', 'Flashcards'], ['/game/falling-words', 'Falling Words'],
                    ['/decks', 'Study decks'], ['/game/daily-mix', 'Daily Mix']
                ].map(([to, label]) => (
                    <Link key={to} to={to} className="rounded-xl py-3 px-1 text-sm font-bold text-center bg-violet-800 hover:bg-violet-700">
                        {label}
                    </Link>
                ))}
            </nav>

            {/* Streak Card (Enhanced) */}
            <StreakCard />

            {/* Daily Tip Card */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="w-full max-w-md mb-8"
            >
                {(() => {
                    const tip = getTipOfTheDay();
                    return (
                        <Card className="bg-gradient-to-br from-indigo-900/40 to-purple-900/40 border-indigo-500/30">
                            <div className="flex items-start gap-4">
                                <span className="text-3xl">{tip.icon}</span>
                                <div className="flex-1">
                                    <Badge variant="outline" className="mb-2 text-xs border-indigo-400/50 text-indigo-300">
                                        {t('menu.tip_of_day')}
                                    </Badge>
                                    <h3 className="font-bold text-white mb-1">{tip.title}</h3>
                                    <p className="text-sm text-slate-300 leading-relaxed">{tip.content}</p>
                                    {tip.funFact && (
                                        <p className="text-xs text-indigo-300 mt-2 italic">💡 {tip.funFact}</p>
                                    )}
                                </div>
                            </div>
                        </Card>
                    );
                })()}
            </motion.div>

            {/* Goals Section */}
            <div className="w-full max-w-md space-y-4 mb-8">
                <DailyGoalRing />
                <WeeklyGoalTracker />
            </div>

            {/* Quick Session for Beginners */}
            <QuickSessionCard />

            {/* Next Best Action Card */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.25 }}
                className="w-full max-w-md mb-8"
            >
                <Card className={`border-${nextAction.color}-500/30 bg-gradient-to-r from-${nextAction.color}-900/20 to-slate-900/50`}>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className={`p-3 rounded-full bg-${nextAction.color}-500/20`}>
                                {nextAction.icon}
                            </div>
                            <div>
                                <Badge variant="outline" className={`mb-1 text-[10px] border-${nextAction.color}-400/50 text-${nextAction.color}-300`}>
                                    {t('menu.recommended')}
                                </Badge>
                                <h3 className="font-bold text-white">{nextAction.title}</h3>
                                <p className="text-xs text-slate-400">{nextAction.description}</p>
                            </div>
                        </div>
                        <Button size="sm" onClick={nextAction.action} className={`bg-${nextAction.color}-600 hover:bg-${nextAction.color}-500`}>
                            {nextAction.btnText}
                        </Button>
                    </div>
                </Card>
            </motion.div>

            {/* Goals */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-4xl mb-8"
            >
                <Card className="border border-indigo-500/20 bg-slate-900/60">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-bold text-white">Personal Targets</h3>
                        <Badge variant="outline">Weekly Momentum</Badge>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div>
                            <p className="text-xs uppercase text-slate-400 mb-1">Target CEFR</p>
                            <select
                                aria-label="Target CEFR"
                                value={targetLevel}
                                onChange={(e) => setTargetCefr(e.target.value)}
                                className="w-full bg-slate-900 border border-white/10 rounded-xl p-3 text-white"
                            >
                                {['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].map(level => (
                                    <option key={level} value={level}>{level}</option>
                                ))}
                            </select>
                            <p className="text-xs text-slate-400 mt-2">See a French {targetLevel} mission below. Your XP level only affects the game.</p>
                        </div>
                        <div>
                            <p className="text-xs uppercase text-slate-400 mb-1">Sessions / week</p>
                            <input
                                type="range"
                                min="2"
                                max="14"
                                aria-label="Sessions per week"
                                value={weeklySessions}
                                onChange={(e) => setWeeklySessions(Number(e.target.value))}
                                className="w-full accent-indigo-400"
                            />
                            <p className="text-sm text-white font-semibold">{weeklySessions} focused sessions</p>
                        </div>
                        <div>
                            <p className="text-xs uppercase text-slate-400 mb-1">Minutes / week</p>
                            <input
                                type="range"
                                min="60"
                                max="300"
                                step="15"
                                aria-label="Minutes per week"
                                value={weeklyMinutes}
                                onChange={(e) => setWeeklyMinutes(Number(e.target.value))}
                                className="w-full accent-indigo-400"
                            />
                            <p className="text-sm text-white font-semibold">{weeklyMinutes} min goal</p>
                        </div>
                    </div>
                </Card>
            </motion.div>

            {/* Daily Challenges */}
            <DailyChallengeWidget />
            {/* Next Best Action Grid */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-5xl mb-10"
            >
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-white flex items-center gap-2">
                        <Zap size={18} className="text-amber-400" /> Next Best Actions
                    </h3>
                    <p className="text-xs text-slate-400">{dueCount} due · {newCount} new</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {nextActions.map((action, idx) => (
                        <Card
                            key={idx}
                            hover
                            onClick={action.onClick}
                            className="border border-white/10 bg-white/5"
                        >
                            <div className="flex items-center gap-3 mb-3">
                                <span className="p-2 rounded-xl bg-white/10">
                                    <action.icon size={18} className={`text-${action.color}-400`} />
                                </span>
                                <h4 className="font-bold text-white">{action.title}</h4>
                            </div>
                            <p className="text-sm text-slate-400 mb-4">{action.description}</p>
                            <Badge variant="primary" className="mt-auto">{action.cta}</Badge>
                        </Card>
                    ))}
                </div>
            </motion.div>

            {/* League Progress Widget */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="w-full max-w-md mb-6"
            >
                <LeagueProgressWidget onClick={() => setShowLeaderboard(true)} />
            </motion.div>

            {/* Additional Navigation Buttons */}
            <div className="flex flex-col md:flex-row gap-4 mb-12 w-full max-w-md">
                <button
                    onClick={() => navigate('/neighborhood')}
                    className="glass-panel p-6 hover:bg-[rgba(255,255,255,0.05)] transition-all transform hover:scale-105 group cursor-pointer border-l-4 border-l-indigo-500 text-left flex-1"
                >
                    <h3 className="text-2xl font-bold mb-2 group-hover:text-indigo-500 transition-colors">
                        {t('menu.items.quartier.title')} (Hub)
                    </h3>
                    <p className="text-[var(--text-secondary)] text-sm">
                        {t('menu.items.quartier.desc')}
                    </p>
                </button>
                <button
                    onClick={() => navigate('/game/sentence-builder')}
                    className="glass-panel p-6 hover:bg-[rgba(255,255,255,0.05)] transition-all transform hover:scale-105 group cursor-pointer border-l-4 border-l-pink-500 text-left flex-1"
                >
                    <h3 className="text-2xl font-bold mb-2 group-hover:text-pink-500 transition-colors">
                        {t('menu.items.sentence_builder.title')} (Builder)
                    </h3>
                    <p className="text-[var(--text-secondary)] text-sm">
                        {t('menu.items.sentence_builder.desc')}
                    </p>
                </button>
            </div>

            {/* Progress Section */}
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="w-full max-w-md mb-12"
            >
                <Card hover onClick={() => setShowLeaderboard(true)} className="border-t border-white/10 bg-gradient-to-b from-white/5 to-transparent">
                    <div className="flex justify-between items-end mb-4">
                        <div>
                            <p className="text-xs uppercase tracking-widest text-slate-400 mb-1">{t('menu.current_level')}</p>
                            <div className="flex items-baseline gap-2">
                                <span className="text-4xl font-bold text-white">{level}</span>
                                <Badge variant="primary">Cadet</Badge>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="text-xs uppercase tracking-widest text-slate-400 mb-1">{t('menu.total_xp')}</p>
                            <span className="text-2xl font-bold text-indigo-300">{formatNumber(stats.xp)}</span>
                        </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="relative h-2 bg-slate-800 rounded-full overflow-hidden mb-2">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${progressToNextLevel}%` }}
                            transition={{ duration: 1, ease: "easeOut" }}
                            className="absolute top-0 left-0 h-full bg-gradient-to-r from-violet-500 to-fuchsia-500"
                        />
                    </div>
                    <div className="flex justify-between mt-2 text-xs text-slate-500">
                        <span>{formatNumber(Math.floor(progressToNextLevel))}% {t('menu.to_level')} {level + 1}</span>
                    </div>
                </Card>
            </motion.div>

            {/* Neighborhood Button */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="w-full max-w-2xl mb-8"
            >
                <button
                    onClick={() => navigate('/neighborhood')}
                    className="w-full glass-panel p-6 bg-gradient-to-r from-indigo-900/50 to-purple-900/50 hover:from-indigo-800/50 hover:to-purple-800/50 border border-indigo-500/30 hover:border-indigo-400 text-white font-bold rounded-2xl shadow-lg hover:shadow-indigo-500/20 transition-all transform hover:scale-[1.02] flex items-center justify-center gap-3 group"
                >
                    <span className="text-3xl group-hover:animate-bounce">🗺️</span>
                    <div className="text-left">
                        <div className="text-xl font-bold text-indigo-100">{t('menu.visit_quartier')}</div>
                        <div className="text-sm text-indigo-300">{t('menu.visit_quartier_desc')}</div>
                    </div>
                </button>
            </motion.div>

            {/* Cognitive Optimization Phase 12 */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.32 }}
                className="w-full max-w-2xl mb-8"
            >
                <h2 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4 flex items-center gap-2">
                    <Brain className="w-5 h-5 text-purple-400" />
                    Memory and goals
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <button
                        onClick={() => navigate('/memory-palace')}
                        className="glass-panel p-4 hover:bg-purple-500/10 border-l-4 border-l-purple-500 text-left transition-all hover:scale-[1.02]"
                    >
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-2 rounded-lg bg-purple-500/20 text-purple-300">
                                <Box className="w-5 h-5" />
                            </div>
                            <h3 className="font-bold text-slate-100">Memory Palace</h3>
                        </div>
                        <p className="text-xs text-slate-400">Place words around a room.</p>
                    </button>

                    <button
                        onClick={() => navigate('/dream-goals')}
                        className="glass-panel p-4 hover:bg-blue-500/10 border-l-4 border-l-blue-500 text-left transition-all hover:scale-[1.02]"
                    >
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-2 rounded-lg bg-blue-500/20 text-blue-300">
                                <Moon className="w-5 h-5" />
                            </div>
                            <h3 className="font-bold text-slate-100">Visionary Goals</h3>
                        </div>
                        <p className="text-xs text-slate-400">Record personal milestones.</p>
                    </button>
                </div>
            </motion.div>

            {/* Game Grid */}
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full"
            >
                {
                    menuItems.map((item) => (
                        <motion.div key={item.id} variants={itemVariants}>
                            <button
                                onClick={() => item.minLevel <= level && navigate(item.path)}
                                disabled={item.minLevel > level}
                                className={`w-full text-left group relative overflow-hidden rounded-2xl p-6 transition-all duration-300 glass-panel
                                ${item.minLevel <= level
                                        ? 'hover:bg-white/5 hover:border-white/20 hover:shadow-2xl hover:shadow-indigo-500/10 hover:-translate-y-1'
                                        : 'opacity-50 cursor-not-allowed grayscale'
                                    }`
                                }
                            >
                                <div className={`absolute top-0 left-0 w-1 h-full ${item.minLevel <= level ? item.color.replace('text', 'bg') : 'bg-slate-700'}`} />

                                <div className="flex justify-between items-start mb-4">
                                    <div className={`p-3 rounded-xl bg-white/5 ${item.minLevel <= level ? item.color : 'text-slate-500'}`}>
                                        <item.icon size={24} />
                                    </div>
                                    {item.minLevel > level && (
                                        <Badge variant="default" className="flex items-center gap-1">
                                            <Lock size={12} /> Lvl {item.minLevel}
                                        </Badge>
                                    )}
                                </div>

                                <h3 className={`text-xl font-bold mb-2 ${item.minLevel <= level ? 'text-slate-100 group-hover:text-white' : 'text-slate-500'}`}>
                                    {item.title}
                                    {item.id === 'studySession' && dueCount > 0 && (
                                        <Badge variant="destructive" className="ml-2 animate-pulse">
                                            {dueCount} Due
                                        </Badge>
                                    )}
                                </h3>
                                <p className="text-sm text-slate-400 group-hover:text-slate-300">
                                    {item.description}
                                </p>
                            </button>
                        </motion.div>
                    ))
                }
            </motion.div >

            {/* Modals */}
            < AnimatePresence >
                {showLeaderboard && (
                    <LeaderboardModal
                        onClose={() => setShowLeaderboard(false)}
                        userStats={{ ...stats, level }}
                    />
                )}
                {
                    showDictionary && (
                        <DictionaryModal
                            onClose={() => setShowDictionary(false)}
                        />
                    )
                }
                {showSettings && (
                    <SettingsModal
                        onClose={() => setShowSettings(false)}
                    />
                )}
                {showShop && (
                    <ShopModal
                        onClose={() => setShowShop(false)}
                    />
                )}
                {showAchievements && (
                    <AchievementsModal
                        isOpen={showAchievements}
                        onClose={() => setShowAchievements(false)}
                    />
                )}
                {showGrammar && (
                    <GrammarModal
                        isOpen={showGrammar}
                        onClose={() => setShowGrammar(false)}
                    />
                )}
                {showStats && (
                    <StatsModal
                        isOpen={showStats}
                        onClose={() => setShowStats(false)}
                    />
                )}
                {showGoals && (
                    <GoalSettingsModal
                        isOpen={showGoals}
                        onClose={() => setShowGoals(false)}
                    />
                )}
                {showSocial && (
                    <SocialModal initial={studio} onClose={()=>showPractice(null)}/>
                )}
                {showWeeklyRecap && (
                    <WeeklyRecapModal
                        onClose={() => setShowWeeklyRecap(false)}
                    />
                )}
            </AnimatePresence>
        </div >
    );
};

export default MainMenu;
