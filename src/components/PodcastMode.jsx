import { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, Pause, SkipForward, SkipBack, Headphones, Moon, Sun, List } from 'lucide-react';
import { GameLayout } from './layout/GameLayout';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
import { useProgress } from '../context/ProgressContext';
import { getDifficultyConfig } from './ui/DifficultyDial';
import { generatePodcastPlaylist, PLAYBACK_SPEEDS, SESSION_TYPES, SESSION_TEMPLATES } from '../data/podcastData';
import { CATEGORIES } from '../data/vocabulary';
import { playExample, stopExample, hasActiveExample } from '../learning/courseAudio';
import Words from '../pronunciation/Words';

function PodcastPlayer({ playlist, onBack, onFinish }) {
    const { stats, globalDifficulty } = useProgress();
    const config = getDifficultyConfig(globalDifficulty);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isPlaying, setIsPlaying] = useState(true);
    const [audioError, setAudioError] = useState(false);
    const [showTranslation, setShowTranslation] = useState(config.showTranslations === 'always');
    const [dimMode, setDimMode] = useState(false);
    const [showPlaylist, setShowPlaylist] = useState(false);
    const [speed, setSpeed] = useState(() => {
        const preferred = stats.preferredPlaybackSpeed || config.audioSpeed;
        return PLAYBACK_SPEEDS.map((s) => s.value).reduce((a, b) =>
            Math.abs(a - preferred) < Math.abs(b - preferred) ? a : b
        );
    });
    const heard = useRef(new Set());
    const currentItem = playlist[currentIndex];
    const last = playlist.length - 1;

    useEffect(() => {
        window.scrollTo(0, 0);
        return () => stopExample();
    }, []);

    useEffect(() => {
        if (!isPlaying) return;
        let disposed = false;
        let ownsClip = true;
        let timer;
        playExample(currentItem.french, 'fr', {
            rate: 0.92 * speed,
            onStop() {
                ownsClip = false;
                // Natural completion fires onEnd in the same turn. If a
                // learner plays a word in the inspector, pause the playlist
                // without cutting that word off when this effect cleans up.
                queueMicrotask(() => {
                    if (!disposed && !timer) setIsPlaying(false);
                });
            },
            onError() {
                if (disposed) return;
                setAudioError(true);
                setIsPlaying(false);
            },
            onEnd() {
                if (disposed) return;
                heard.current.add(currentItem.id);
                timer = setTimeout(() => {
                    if (disposed) return;
                    if (hasActiveExample()) setIsPlaying(false);
                    else if (currentIndex < last) setCurrentIndex((n) => n + 1);
                    else onFinish(heard.current.size);
                }, 1500);
            }
        });
        return () => {
            disposed = true;
            clearTimeout(timer);
            if (ownsClip) stopExample();
        };
    }, [isPlaying, currentItem, currentIndex, last, onFinish, speed]);

    function go(index) {
        setCurrentIndex(index);
        setAudioError(false);
        if (showPlaylist) {
            setShowPlaylist(false);
            window.scrollTo(0, 0);
        }
    }

    return (
        <GameLayout title="Podcast Mode" subtitle="Listen, repeat, then check the translation" onBack={onBack}>
            <div data-explicit-words className="max-w-xl mx-auto pb-24 space-y-4">
                <Card
                    initial={false}
                    className={`space-y-4 p-4 sm:p-6 ${dimMode ? 'bg-black text-slate-300' : 'bg-slate-900 text-white'}`}
                >
                    <div className="flex justify-between items-center gap-2 flex-wrap">
                        <Badge>
                            {currentIndex + 1} / {playlist.length}
                        </Badge>
                        <span className="text-sm">{currentItem.type === 'word' ? 'Vocabulary' : 'Sentence'}</span>
                        <Button
                            size="icon"
                            variant="ghost"
                            className="h-11 w-11"
                            aria-label="Dim screen"
                            aria-pressed={dimMode}
                            onClick={() => setDimMode(!dimMode)}
                        >
                            {dimMode ? <Sun size={20} /> : <Moon size={20} />}
                        </Button>
                    </div>
                    <progress
                        className="block w-full h-2 accent-indigo-400"
                        aria-label="Playlist position"
                        max={playlist.length}
                        value={currentIndex + 1}
                    />
                    <div className="min-h-48 flex flex-col gap-3 items-center justify-center text-center">
                        <h2
                            className="font-bold text-2xl sm:text-3xl [overflow-wrap:anywhere]"
                            key={currentItem.id}
                        >
                            <Words>{currentItem.displayText}</Words>
                        </h2>
                        {currentItem.ipa && <p className="text-base text-cyan-200">/{currentItem.ipa}/</p>}
                        {showTranslation && (
                            <p className="text-lg text-slate-300" data-translation="">
                                {currentItem.translation}
                            </p>
                        )}
                    </div>
                    <div className="flex justify-center gap-1" role="group" aria-label="Playback speed">
                        {PLAYBACK_SPEEDS.map((s) => (
                            <Button
                                key={s.value}
                                size="sm"
                                variant={s.value === speed ? 'primary' : 'ghost'}
                                aria-pressed={s.value === speed}
                                onClick={() => setSpeed(s.value)}
                                className="px-2 min-h-11 min-w-11"
                            >
                                {s.label}
                            </Button>
                        ))}
                    </div>
                    <div className="flex justify-center gap-4 items-center">
                        <Button
                            size="icon"
                            variant="outline"
                            aria-label="Previous item"
                            disabled={currentIndex === 0}
                            className="w-12 h-12 rounded-full"
                            onClick={() => go(currentIndex - 1)}
                        >
                            <SkipBack size={21} />
                        </Button>
                        <Button
                            size="icon"
                            className="w-16 h-16 rounded-full"
                            aria-label={isPlaying ? 'Pause audio' : 'Play audio'}
                            onClick={() => {
                                setAudioError(false);
                                setIsPlaying(!isPlaying);
                            }}
                        >
                            {isPlaying ? <Pause size={26} /> : <Play size={26} />}
                        </Button>
                        <Button
                            size="icon"
                            variant="outline"
                            aria-label="Next item"
                            disabled={currentIndex === last}
                            className="w-12 h-12 rounded-full"
                            onClick={() => go(currentIndex + 1)}
                        >
                            <SkipForward size={21} />
                        </Button>
                    </div>
                    {audioError && (
                        <p role="alert" className="text-amber-200">
                            Audio unavailable. Check your connection or save French audio from Sounds, then press
                            play.
                        </p>
                    )}
                    <div className="flex flex-wrap justify-center gap-2">
                        <Button
                            size="sm"
                            variant="ghost"
                            className="min-h-11"
                            aria-pressed={showTranslation}
                            onClick={() => setShowTranslation(!showTranslation)}
                        >
                            {showTranslation ? 'Hide' : 'Show'} Translation
                        </Button>
                        <Button
                            size="sm"
                            variant="outline"
                            className="min-h-11"
                            aria-expanded={showPlaylist}
                            onClick={() => setShowPlaylist(!showPlaylist)}
                        >
                            <List size={15} />
                            Playlist
                        </Button>
                    </div>
                </Card>
                {showPlaylist && (
                    <div role="group" aria-label="Playlist items" className="space-y-2">
                        {playlist.map((item, index) => (
                            <Button
                                key={item.id}
                                variant={index === currentIndex ? 'primary' : 'outline'}
                                aria-current={index === currentIndex ? 'step' : undefined}
                                className="w-full text-left justify-start"
                                onClick={() => go(index)}
                            >
                                <span>{index + 1}</span>
                                <span>
                                    <Words interactive={false}>{item.displayText}</Words>
                                    {showTranslation && <span className="block text-sm">{item.translation}</span>}
                                </span>
                            </Button>
                        ))}
                    </div>
                )}
            </div>
        </GameLayout>
    );
}

export default function PodcastMode() {
    const navigate = useNavigate();
    const { addXP, incrementStat } = useProgress();
    const [sessionType, setSessionType] = useState(SESSION_TYPES.MIXED);
    const [category, setCategory] = useState(null);
    const [playlist, setPlaylist] = useState(null);
    const [completed, setCompleted] = useState(null);

    const finishSession = useCallback(
        (count) => {
            if (count) {
                addXP(count * 2);
                incrementStat('podcastSessionsCompleted');
            }
            setCompleted(count);
        },
        [addXP, incrementStat]
    );
    function newSession() {
        setPlaylist(null);
        setCompleted(null);
    }
    const exit = () => navigate('/french');

    if (completed !== null)
        return (
            <GameLayout title="Listening complete" onBack={newSession}>
                <Card initial={false} className="max-w-md mx-auto text-center space-y-4">
                    <Headphones size={42} className="mx-auto text-indigo-200" />
                    <p className="text-lg">
                        You listened to {completed} of {playlist.length} items in full.
                    </p>
                    <p className="text-slate-300">Try saying one of the phrases from memory.</p>
                    <Button className="w-full" onClick={newSession}>
                        New session
                    </Button>
                    <Button className="w-full" variant="outline" onClick={exit}>
                        Done
                    </Button>
                </Card>
            </GameLayout>
        );

    if (playlist?.length)
        return <PodcastPlayer playlist={playlist} onBack={newSession} onFinish={finishSession} />;

    return (
        <GameLayout title="Podcast Mode" subtitle="Hands-free French listening" onBack={exit}>
            <div data-explicit-words className="max-w-2xl mx-auto space-y-5 pb-20">
                <p className="text-slate-300">
                    Listen and repeat in the pauses. Choose a word for its pronunciation, or reveal a translation
                    when you need it.
                </p>
                <div className="space-y-2" role="group" aria-label="Listening activity">
                    {Object.entries(SESSION_TEMPLATES).map(([key, template]) => (
                        <Button
                            key={key}
                            variant={sessionType === key ? 'primary' : 'outline'}
                            aria-pressed={sessionType === key}
                            className="w-full px-4 py-3 text-left justify-start gap-4"
                            onClick={() => setSessionType(key)}
                        >
                            <span className="text-xl" aria-hidden="true">
                                {template.icon}
                            </span>
                            <span>
                                <span className="font-semibold">{template.name}</span>
                                <span className="block text-sm">{template.description}</span>
                            </span>
                        </Button>
                    ))}
                </div>
                <h2 className="font-bold text-white">Choose a category</h2>
                <div className="flex flex-wrap gap-2">
                    {[[null, { name: 'All Categories' }], ...Object.entries(CATEGORIES)].map(([key, cat]) => (
                        <Button
                            key={key ?? 'all'}
                            size="sm"
                            className="min-h-11 rounded-full"
                            variant={category === key ? 'primary' : 'outline'}
                            aria-pressed={category === key}
                            onClick={() => setCategory(key)}
                        >
                            {cat.icon && <span aria-hidden="true">{cat.icon}</span>}
                            {cat.name}
                        </Button>
                    ))}
                </div>
                {playlist?.length === 0 && (
                    <p className="text-amber-200" role="status">
                        No clips for this selection. Try another category.
                    </p>
                )}
                <Button
                    className="w-full"
                    onClick={() => setPlaylist(generatePodcastPlaylist({ sessionType, category }))}
                >
                    <Play size={18} /> Start Listening Session
                </Button>
            </div>
        </GameLayout>
    );
}
