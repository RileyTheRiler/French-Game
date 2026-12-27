import Words from '../pronunciation/Words';
import React, { useState } from 'react';
import { useVoiceRecorder } from '../hooks/useVoiceRecorder';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Mic, Play, Pause, Square, RefreshCcw, CheckCircle2,
    ChevronRight, Volume2, Info, Award, Zap, Library
} from 'lucide-react';
import { SHADOWING_PHRASES } from '../data/shadowingData';
import { useProgress } from '../context/ProgressContext';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { useNavigate } from 'react-router-dom';
import SoundManager from '../utils/SoundManager';
import { getDifficultyConfig } from './ui/DifficultyDial';
import { GameLayout } from './layout/GameLayout';
import { speak } from '../utils/audio';

// Waveform Component (Decorative / Simulated)
const Waveform = ({ active, bars = 20, color = 'bg-indigo-500' }) => {
    return (
        <div className="flex items-center justify-center gap-[2px] h-12">
            {[...Array(bars)].map((_, i) => (
                <motion.div
                    key={i}
                    animate={active ? {
                        height: [10, 10 + (i * 17) % 40, 10],
                    } : {
                        height: 4
                    }
                    }
                    transition={active ? {
                        duration: 0.5 + (i % 5) / 5,
                        repeat: Infinity,
                        ease: "easeInOut"
                    } : {}}
                    className={`w-1 rounded-full ${color} opacity-80`}
                />
            ))}
        </div>
    );
};

const ListenRepeatLab = () => {
    const navigate = useNavigate();
    const { stats, updateStats, addXP, globalDifficulty } = useProgress();
    const difficultyConfig = React.useMemo(() => getDifficultyConfig(globalDifficulty), [globalDifficulty]);

    const [currentStep, setCurrentStep] = useState('library'); // library, practice, results
    const [selectedPhrase, setSelectedPhrase] = useState(null);
    const recorder = useVoiceRecorder();
    const [isPlayingOriginal, setIsPlayingOriginal] = useState(false);
    const [audioWarning, setAudioWarning] = useState('');
    const { recording: isRecording, clip } = recorder;

    const handleSelectPhrase = phrase => {
        setSelectedPhrase(phrase);
        setCurrentStep('practice');
        setAudioWarning('');
        SoundManager.playFlip();
    };

    const leave = () => {
        window.speechSynthesis?.cancel();
        recorder.reset();
        setIsPlayingOriginal(false);
        setCurrentStep('library');
    };

    const playOriginal = () => {
        setIsPlayingOriginal(true);
        setAudioWarning('');
        const onError = () => {
            setIsPlayingOriginal(false);
            setAudioWarning('French audio unavailable. Check your device voices and sound settings.');
        };
        if (!speak(selectedPhrase.french, 'fr-FR', {
            rate: difficultyConfig.audioSpeed, onEnd: () => setIsPlayingOriginal(false), onError
        })) onError();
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
            subtitle="Shadowing exercises to perfect your accent"
            onBack={() => navigate('/french')}
        >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 max-w-5xl mx-auto">
                {SHADOWING_PHRASES.map((phrase, idx) => {
                    const phraseProgress = stats.shadowingProgress?.[phrase.id];


                    return (
                        <motion.div
                            key={phrase.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.05 }}
                        >
                            <Card
                                onClick={() => handleSelectPhrase(phrase)}
                                hover
                                className="group relative overflow-hidden flex flex-col justify-between h-full border-white/5 bg-slate-900/40 backdrop-blur-sm"
                            >
                                <div className="p-5">
                                    <div className="flex justify-between items-start mb-3">
                                        <Badge variant="outline" className="border-indigo-500/30 text-indigo-400 capitalize">
                                            {phrase.category}
                                        </Badge>
                                        <Badge variant="secondary" className="bg-white/5 text-slate-400">
                                            {phrase.difficulty}
                                        </Badge>
                                    </div>
                                    <h3 className="text-lg font-bold text-white mb-1 group-hover:text-indigo-400 transition-colors">
                                        <Words interactive={false}>{phrase.french}</Words>
                                    </h3>
                                    <p className="text-sm text-slate-400 italic mb-4">{phrase.english}</p>
                                </div>

                                <div className="p-4 bg-white/5 flex justify-between items-center">
                                    <div className="flex gap-1">
                                        <span className="text-xs text-slate-300">
                                            {phraseProgress ? `Practised ${phraseProgress.attempts} times` : 'New phrase'}
                                        </span>
                                    </div>
                                    <Play size={14} aria-hidden="true" />
                                </div>
                            </Card>
                        </motion.div>
                    );
                })}
            </div>
        </GameLayout>
    );

    const renderPractice = () => (
        <GameLayout
            title="Shadowing Session"
            subtitle={selectedPhrase.category}
            onBack={leave}
        >
            <div className="max-w-2xl mx-auto px-4 mt-8 flex flex-col items-center">
                <Card className="w-full p-8 md:p-12 mb-8 bg-slate-950/60 backdrop-blur-xl border-white/5 text-center">
                    <h2 className="text-3xl font-black text-white mb-4 leading-tight">
                        <Words>{selectedPhrase.french}</Words>
                    </h2>
                    <p className="text-xl text-slate-400 italic mb-10">{selectedPhrase.english}</p>

                    {/* Native Audio Control */}
                    <div className="flex flex-col items-center gap-4 mb-12">
                        <Button
                            variant={isPlayingOriginal ? 'primary' : 'outline'}
                            size="lg"
                            className={`rounded-full h-20 w-20 p-0 shadow-lg ${isPlayingOriginal ? 'shadow-indigo-500/50' : ''}`}
                            onClick={playOriginal}
                            disabled={isRecording} aria-label="Listen to example"
                        >
                            {isPlayingOriginal ? <Volume2 size={32} className="animate-pulse" /> : <Play size={32} fill="currentColor" />}
                        </Button>
                        <p className="text-xs uppercase tracking-widest text-slate-500 font-bold">Listen to example</p>
                        <Waveform active={isPlayingOriginal} bars={30} color="bg-indigo-400" />
                    </div>

                    <div className="w-full h-px bg-white/5 mb-12" />

                    {/* recording Control */}
                    <div className="flex flex-col items-center gap-4">
                        <motion.div whileTap={{ scale: 0.9 }}>
                            <Button
                                variant={isRecording ? 'destructive' : clip ? 'secondary' : 'primary'}
                                size="lg"
                                className={`rounded-full h-24 w-24 p-0 shadow-2xl transition-all duration-300 ${isRecording ? 'animate-pulse ring-4 ring-red-500/20 shadow-red-500/50' : ''
                                    }`}
                                aria-label={isRecording ? 'Stop recording' : 'Record your voice'}
                                disabled={recorder.status === 'requesting' || recorder.status === 'saving'}
                                onClick={isRecording ? recorder.stop : recorder.start}
                            >
                                {isRecording ? <Square size={36} fill="currentColor" /> : <Mic size={36} fill="currentColor" />}
                            </Button>
                        </motion.div>
                        <p className={`text-sm font-bold uppercase tracking-widest ${isRecording ? 'text-red-500 animate-pulse' : 'text-slate-400'}`}>
                            {isRecording ? 'Recording...' : clip ? 'Rerecord' : 'Tap to Repeat'}
                        </p>
                        <Waveform active={isRecording} bars={40} color="bg-red-500" />
                    </div>
                </Card>

                <p role="status" className="my-4 text-slate-300">{audioWarning || recorder.error ||
                    'Recording is optional and stays on this device. Repeat aloud, then compare the rhythm and last syllable.'}</p>
                {clip && <audio controls src={clip} aria-label="Your recording" className="mb-4 max-w-full" />}
                <Button onClick={handleComplete} disabled={isRecording} className="mb-6">
                    I practised aloud <ChevronRight size={16} />
                </Button>
            </div>
        </GameLayout>
    );

    return currentStep === 'library' ? renderLibrary() : renderPractice();
};

export default ListenRepeatLab;
