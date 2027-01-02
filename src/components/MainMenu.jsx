import './collection-menu.css';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Book, Trophy, Play, Settings, Mic, ShoppingBag, Award, BookOpen, BarChart3,
    Users, Target, Zap, Brain, Box, Moon, Compass, Search
} from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import { useVocabulary } from '../context/VocabularyContext';
import LeaderboardModal from './LeaderboardModal';
import DictionaryModal from './DictionaryModal';
import LibraryHome from './Onboarding/LibraryHome';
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
import FrenchActivities from './FrenchActivities';
import { activities } from './collectionActivities';
import WeeklyGoalTracker from './WeeklyGoalTracker';

const MainMenu = () => {
    const navigate = useNavigate();
    const search = useRef(null);
    const shortcuts = useRef(null);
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

    const formatNumber = (num) => {
        return new Intl.NumberFormat(i18n.language).format(num);
    };

    return (
        <div id="main-content" tabIndex={-1} className="min-h-screen relative px-[min(4vw,2rem)] py-4 md:py-8 max-w-7xl mx-auto">

            <div className="collection-start flex flex-col items-center">
                <LibraryHome/>
                {/* Header */}
                <header className="mt-2 mb-5 text-center">
                    <h1 className="text-[min(13vw,4.5rem)] font-black mb-4 title-gradient drop-shadow-2xl tracking-tight">
                        {t('menu.title')}
                    </h1>
                    <p className="text-lg text-slate-300 font-medium tracking-wide">
                        {t('menu.subtitle')}
                    </p>
                </header>

                {/* Top Bar Actions */}
                <div className="collection-tools grid gap-2 w-full max-w-[18rem] sm:max-w-xl justify-items-center mb-6">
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
                    <Button variant="ghost" size="sm" aria-label="Shop" aria-description={t('menu.finder.coin', { count: stats.coins ?? 0 })} title="Shop" onClick={() => setShowShop(true)} className="rounded-full h-12 w-12 p-0 relative">
                        <ShoppingBag size={20} className="text-amber-400" />
                        {stats.coins > 0 && (
                            <span className="absolute -top-1 right-0 bg-amber-400 text-slate-950 text-xs px-1.5 py-0.5 rounded-full font-bold">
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

                <nav ref={shortcuts} aria-label={t('menu.finder.quick')} lang={i18n.resolvedLanguage}
                    className="w-full max-w-xl grid grid-cols-[repeat(auto-fit,minmax(min(100%,8rem),1fr))] gap-2 mb-6 scroll-mt-24">
                    {[
                        ['/game/flashcards', t('menu.finder.flashcards')], ['/game/falling-words', t('menu.items.falling_words.title')],
                        ['/decks', t('menu.finder.decks')], ['/game/daily-mix', t('menu.items.daily_mix.title')]
                    ].map(([to, label]) => (
                        <Link key={to} to={to} className="rounded-xl py-3 px-1 text-sm font-bold text-center bg-violet-800 hover:bg-violet-700 [overflow-wrap:anywhere]">
                            {label}
                        </Link>
                    ))}
                    <button type="button" aria-controls="collection-activities"
                        onClick={() => {
                            search.current.focus({ preventScroll: true });
                            search.current.scrollIntoView({ block: 'start' });
                        }}
                        className="col-span-full flex items-center justify-center gap-2 rounded-xl border border-indigo-400/70 py-3 px-2 font-bold text-indigo-100 bg-indigo-950/60 hover:bg-indigo-900">
                        <Search size={18} aria-hidden="true" />
                        {t('menu.finder.jump', { count: activities.length })}
                    </button>
                </nav>

                {/* Streak Card (Enhanced) */}
                <StreakCard />

                {/* Daily Tip Card */}
                <div className="w-full max-w-md mb-8">
                    {(() => {
                        const tip = getTipOfTheDay();
                        return (
                            <Card initial={false} className="bg-gradient-to-br from-indigo-900/40 to-purple-900/40 border-indigo-500/30">
                                <div className="flex flex-wrap items-start gap-4">
                                    <span className="text-3xl">{tip.icon}</span>
                                    <div className="grow basis-48">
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
                </div>

                {/* Goals Section */}
                <div className="w-full max-w-md space-y-4 mb-8">
                    <DailyGoalRing />
                    <WeeklyGoalTracker />
                </div>

                {/* Quick Session for Beginners */}
                <QuickSessionCard />

                {/* Next Best Action Card */}
                <div className="w-full max-w-md mb-8">
                    <Card initial={false} className={`border-${nextAction.color}-500/30 bg-gradient-to-r from-${nextAction.color}-900/20 to-slate-900/50`}>
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div className="flex flex-wrap items-center gap-4">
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
                </div>

                {/* Goals */}
                <div className="w-full max-w-4xl mb-8">
                    <Card initial={false} className="border border-indigo-500/20 bg-slate-900/60">
                        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                            <h3 className="text-lg font-bold text-white">Personal Targets</h3>
                            <Badge variant="outline">Weekly Momentum</Badge>
                        </div>
                        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,15rem),1fr))] gap-6">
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
                </div>

                {/* Daily Challenges */}
                <DailyChallengeWidget />
                {/* Next Best Action Grid */}
                <div className="w-full max-w-5xl mb-10">
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                        <h3 className="text-xl font-bold text-white flex items-center gap-2">
                            <Zap size={18} className="text-amber-400" /> Next Best Actions
                        </h3>
                        <p className="text-xs text-slate-400">{dueCount} due · {newCount} new</p>
                    </div>
                    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,16rem),1fr))] gap-4">
                        {nextActions.map((action, idx) => (
                            <Card
                                initial={false}
                                key={idx}
                                hover
                                onClick={action.onClick}
                                className="border border-white/10 bg-white/5"
                            >
                                <div className="flex flex-wrap items-center gap-3 mb-3">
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
                </div>

                {/* League Progress Widget */}
                <div className="w-full max-w-md mb-6">
                    <LeagueProgressWidget onClick={() => setShowLeaderboard(true)} />
                </div>

                {/* Additional Navigation Buttons */}
                <div className="flex flex-wrap gap-4 mb-12 w-full max-w-md">
                    <button
                        onClick={() => navigate('/neighborhood')}
                        className="glass-panel p-6 hover:bg-[rgba(255,255,255,0.05)] transition-all transform hover:scale-105 group cursor-pointer border-l-4 border-l-indigo-500 text-left grow basis-48"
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
                        className="glass-panel p-6 hover:bg-[rgba(255,255,255,0.05)] transition-all transform hover:scale-105 group cursor-pointer border-l-4 border-l-pink-500 text-left grow basis-48"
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
                <div className="w-full max-w-md mb-12">
                    <Card initial={false} hover onClick={() => setShowLeaderboard(true)} className="border-t border-white/10 bg-gradient-to-b from-white/5 to-transparent">
                        <div className="flex flex-wrap justify-between gap-2 items-end mb-4">
                            <div>
                                <p className="text-xs uppercase tracking-widest text-slate-400 mb-1">{t('menu.current_level')}</p>
                                <div className="flex flex-wrap items-baseline gap-2">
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
                        <div className="flex justify-between mt-2 text-xs text-slate-300">
                            <span>{formatNumber(Math.floor(progressToNextLevel))}% {t('menu.to_level')} {level + 1}</span>
                        </div>
                    </Card>
                </div>

                {/* Neighborhood Button */}
                <div className="w-full max-w-2xl mb-8">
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
                </div>

                {/* Cognitive Optimization Phase 12 */}
                <div className="w-full max-w-2xl mb-8">
                    <h2 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4 flex items-center gap-2">
                        <Brain className="w-5 h-5 text-purple-400" />
                        Memory and goals
                    </h2>
                    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,14rem),1fr))] gap-4">
                        <button
                            onClick={() => navigate('/memory-palace')}
                            className="glass-panel p-4 hover:bg-purple-500/10 border-l-4 border-l-purple-500 text-left transition-all hover:scale-[1.02]"
                        >
                            <div className="flex flex-wrap items-center gap-3 mb-2">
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
                            <div className="flex flex-wrap items-center gap-3 mb-2">
                                <div className="p-2 rounded-lg bg-blue-500/20 text-blue-300">
                                    <Moon className="w-5 h-5" />
                                </div>
                                <h3 className="font-bold text-slate-100">Visionary Goals</h3>
                            </div>
                            <p className="text-xs text-slate-400">Record personal milestones.</p>
                        </button>
                    </div>
                </div>
            </div>

            <FrenchActivities search={search} dueCount={dueCount} onReturn={() => {
                shortcuts.current.querySelector('a').focus({ preventScroll: true });
                shortcuts.current.scrollIntoView({ block: 'start' });
            }} />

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
