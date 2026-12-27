import Words from '../pronunciation/Words';
import { useState, useRef, useEffect, useMemo } from 'react';
import { useVoiceRecorder } from '../hooks/useVoiceRecorder';
import { motion, useReducedMotion } from 'framer-motion';
import { Mic, Play, Square, ChevronRight, Volume2 } from 'lucide-react';
import { SHADOWING_PHRASES } from '../data/shadowingData';
import { useProgress } from '../context/ProgressContext';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { useNavigate } from 'react-router-dom';
import SoundManager from '../utils/SoundManager';
import { getDifficultyConfig } from './ui/DifficultyDial';
import { GameLayout } from './layout/GameLayout';
import { playExample, stopExample } from '../learning/courseAudio';

// Waveform Component (Decorative / Simulated)
const Waveform = ({ active, bars = 20, color = 'bg-indigo-500' }) => {
    const reduce = useReducedMotion();
    if (reduce) return null;
    return (
        <div aria-hidden="true" className="flex items-center justify-center gap-[2px] h-8 mt-2">
            {[...Array(bars)].map((_, i) => (
                <motion.div
                    key={i}
                    animate={
                        active
                            ? {
                                  height: [10, 10 + ((i * 17) % 22), 10]
                              }
                            : {
                                  height: 4
                              }
                    }
                    transition={
                        active
                            ? {
                                  duration: 0.5 + (i % 5) / 5,
                                  repeat: Infinity,
                                  ease: 'easeInOut'
                              }
                            : {}
                    }
                    className={`w-1 rounded-full ${color} opacity-80`}
                />
            ))}
        </div>
    );
};

const ListenRepeatLab = () => {
    const navigate = useNavigate();
    const { stats, updateStats, addXP, globalDifficulty } = useProgress();
    const difficultyConfig = useMemo(() => getDifficultyConfig(globalDifficulty), [globalDifficulty]);

    const [currentStep, setCurrentStep] = useState('library');
    const [selectedPhrase, setSelectedPhrase] = useState(null);
    const recorder = useVoiceRecorder();
    const take = useRef(null);
    const [slow, setSlow] = useState(false);
    useEffect(() => () => stopExample(), []);
    const [isPlayingOriginal, setIsPlayingOriginal] = useState(false);
    const [audioWarning, setAudioWarning] = useState('');
    const { recording: isRecording, clip } = recorder;

    const handleSelectPhrase = (phrase) => {
        stopExample();
        window.scrollTo(0, 0);
        setSelectedPhrase(phrase);
        setCurrentStep('practice');
        setAudioWarning('');
        SoundManager.playFlip();
    };

    const leave = () => {
        stopExample();
        recorder.reset();
        setIsPlayingOriginal(false);
        setCurrentStep('library');
    };

    const playOriginal = () => {
        if (isPlayingOriginal) return stopExample();
        take.current?.pause();
        setAudioWarning('');
        setIsPlayingOriginal(true);
        playExample(selectedPhrase.french, 'fr', {
            rate: slow ? 0.65 : 0.92 * difficultyConfig.audioSpeed,
            onStop: () => setIsPlayingOriginal(false),
            onError: () =>
                setAudioWarning(
                    'French audio unavailable. Check your sound settings or save French audio from Sounds.'
                )
        });
    };

    const handleComplete = () => {
        addXP(25);
        const progress = stats.shadowingProgress || {};
        const phraseId = selectedPhrase.id;

        updateStats({
            shadowingProgress: {
                ...progress,
                [phraseId]: {
                    attempts: (progress[phraseId]?.attempts || 0) + 1,
                    lastPracticed: Date.now()
                }
            }
        });

        leave();
        setSelectedPhrase(null);
    };

    const renderLibrary = () => (
        <GameLayout
            title="Listen & Repeat Lab"
            subtitle="Repeat a phrase and compare it with the example"
            onBack={() => navigate('/french')}
        >
            <div data-explicit-words className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-20 max-w-5xl mx-auto">
                {SHADOWING_PHRASES.map((phrase) => {
                    const phraseProgress = stats.shadowingProgress?.[phrase.id];

                    return (
                        <Card
                            key={phrase.id}
                            initial={false}
                            onClick={() => handleSelectPhrase(phrase)}
                            className="group p-0 hover:border-cyan-200 relative overflow-hidden flex flex-col justify-between h-full border-white/5 bg-slate-900/40 backdrop-blur-sm"
                        >
                            <div className="p-5">
                                <div className="flex justify-between items-start mb-3">
                                    <Badge
                                        variant="outline"
                                        className="border-indigo-500/30 text-indigo-200 capitalize"
                                    >
                                        {phrase.category}
                                    </Badge>
                                    <Badge variant="secondary" className="bg-white/5 text-slate-300">
                                        {phrase.difficulty}
                                    </Badge>
                                </div>
                                <h3 className="text-lg font-bold text-white mb-1 group-hover:text-indigo-200 transition-colors">
                                    <Words interactive={false}>{phrase.french}</Words>
                                </h3>
                                <p className="text-sm text-slate-300 italic mb-4">{phrase.english}</p>
                            </div>

                            <div className="p-4 bg-white/5 flex justify-between items-center">
                                <div className="flex gap-1">
                                    <span className="text-xs text-slate-300">
                                        {phraseProgress
                                            ? `Practised ${phraseProgress.attempts} times`
                                            : 'New phrase'}
                                    </span>
                                </div>
                                <Play size={14} aria-hidden="true" />
                            </div>
                        </Card>
                    );
                })}
            </div>
        </GameLayout>
    );

    const renderPractice = () => (
        <GameLayout title="Shadowing Session" subtitle={selectedPhrase.category} onBack={leave}>
            <div data-explicit-words className="max-w-2xl mx-auto pb-24 flex flex-col items-center">
                <Card
                    initial={false}
                    className="w-full p-4 md:p-8 mb-2 bg-slate-950/60 backdrop-blur-xl border-white/5 text-center"
                >
                    <h2 className="text-2xl sm:text-3xl font-black text-white mb-2 leading-tight">
                        <Words>{selectedPhrase.french}</Words>
                    </h2>
                    <p className="text-lg text-slate-300 italic mb-4">{selectedPhrase.english}</p>

                    {/* Example playback */}
                    <div className="flex flex-col items-center gap-2 mb-4">
                        <Button
                            variant={isPlayingOriginal ? 'primary' : 'outline'}
                            size="lg"
                            className={`rounded-full h-16 w-16 p-0 shadow-lg ${isPlayingOriginal ? 'shadow-indigo-500/50' : ''}`}
                            onClick={playOriginal}
                            disabled={isRecording || recorder.status === 'requesting'}
                            aria-label={isPlayingOriginal ? 'Stop example' : 'Listen to example'}
                        >
                            {isPlayingOriginal ? <Square size={24} /> : <Play size={32} fill="currentColor" />}
                        </Button>
                        <p className="text-xs uppercase tracking-widest text-slate-300 font-bold">
                            {isPlayingOriginal ? 'Stop example' : 'Listen to example'}
                        </p>
                        <Button
                            variant="outline"
                            size="sm"
                            aria-pressed={slow}
                            className="min-h-11"
                            onClick={() => {
                                stopExample();
                                setSlow(!slow);
                            }}
                        >
                            <Volume2 size={16} />
                            Slow playback {slow ? 'on' : 'off'}
                        </Button>
                        <Waveform active={isPlayingOriginal} bars={30} color="bg-indigo-400" />
                    </div>

                    <div className="w-full h-px bg-white/5 mb-5" />

                    {/* recording Control */}
                    <div className="flex flex-col items-center gap-4">
                        <motion.div whileTap={{ scale: 0.9 }}>
                            <Button
                                variant={isRecording ? 'danger' : clip ? 'secondary' : 'primary'}
                                size="lg"
                                className={`rounded-full h-16 w-16 p-0 shadow-2xl transition-all duration-300 ${
                                    isRecording ? 'animate-pulse ring-4 ring-red-500/20 shadow-red-500/50' : ''
                                }`}
                                aria-label={isRecording ? 'Stop recording' : 'Record your voice'}
                                disabled={recorder.status === 'requesting' || recorder.status === 'saving'}
                                onClick={isRecording ? recorder.stop : recorder.start}
                            >
                                {isRecording ? (
                                    <Square size={36} fill="currentColor" />
                                ) : (
                                    <Mic size={36} fill="currentColor" />
                                )}
                            </Button>
                        </motion.div>
                        <p
                            className={`text-sm font-bold uppercase tracking-widest ${isRecording ? 'text-rose-200' : 'text-slate-300'}`}
                        >
                            {isRecording ? 'Recording...' : clip ? 'Rerecord' : 'Tap to Repeat'}
                        </p>
                        <Waveform active={isRecording} bars={30} color="bg-red-500" />
                    </div>
                </Card>

                <p role="status" className="my-4 text-slate-300">
                    {audioWarning ||
                        recorder.error ||
                        'Recording is optional and stays on this device. Repeat aloud, then compare the rhythm and last syllable.'}
                </p>
                {clip && (
                    <audio
                        ref={take}
                        onPlay={() => stopExample()}
                        controls
                        src={clip}
                        aria-label="Your recording"
                        className="mb-4 max-w-full"
                    />
                )}
                <Button
                    onClick={handleComplete}
                    disabled={isRecording || recorder.status === 'requesting' || recorder.status === 'saving'}
                    className="mb-6"
                >
                    I practised aloud <ChevronRight size={16} />
                </Button>
            </div>
        </GameLayout>
    );

    return currentStep === 'library' ? renderLibrary() : renderPractice();
};

export default ListenRepeatLab;
