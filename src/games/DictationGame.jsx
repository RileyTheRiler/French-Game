import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useReducedMotion } from 'framer-motion';
import { Volume2, Turtle, Square, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useProgress } from '../context/ProgressContext';
import { GameLayout } from '../components/layout/GameLayout';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import SoundManager from '../utils/SoundManager';
import { DICTATION_SENTENCES } from '../data/dictationSentences';
import { checkAnswer, spellingChanges, shuffle } from '../learning/model';
import { playExample, stopExample } from '../learning/courseAudio';
import Words from '../pronunciation/Words';

const accents = 'éèêëàâçîïôùûüœ’';
const levels = [...new Set(DICTATION_SENTENCES.map((item) => item.level)), 'Mixed'];

function makeSet(level, previous) {
    const queue = shuffle(DICTATION_SENTENCES.filter((item) => level === 'Mixed' || item.level === level));
    if (queue[0] === previous && queue.length > 1) queue.push(queue.shift());
    return { level, queue, index: 0 };
}

function AudioControls({ text }) {
    const [playing, setPlaying] = useState('');
    const [failed, setFailed] = useState(false);
    useEffect(() => () => stopExample(), []);
    function listen(mode) {
        if (playing === mode) return stopExample();
        setFailed(false);
        playExample(text, 'fr', {
            rate: mode === 'Listen' ? 0.92 : 0.61,
            onStop: () => setPlaying(''),
            onError: () => setFailed(true)
        });
        setPlaying(mode);
    }
    return (
        <div>
            <div className="flex flex-wrap gap-2">
                {['Listen', 'Listen slowly'].map((mode) => {
                    const reading = playing === mode;
                    const Icon = reading ? Square : mode === 'Listen' ? Volume2 : Turtle;
                    return (
                        <Button
                            type="button"
                            key={mode}
                            data-lens-control
                            onClick={() => listen(mode)}
                            className="px-3 min-h-11 text-sm"
                            variant={mode === 'Listen' ? 'primary' : 'outline'}
                        >
                            <Icon size={18} />
                            {reading ? 'Stop audio' : mode}
                        </Button>
                    );
                })}
            </div>
            {failed && (
                <p role="status" className="text-amber-200 mt-3">
                    Audio unavailable. Check your connection or reveal the sentence to practise reading.
                </p>
            )}
        </div>
    );
}

function DictationRound({ sentence, advance, last }) {
    const { addXP, reducedMotion } = useProgress();
    const reduceMotion = useReducedMotion() || reducedMotion;
    const [input, setInput] = useState('');
    const [result, setResult] = useState(null);
    const [assisted, setAssisted] = useState(false);
    const field = useRef(null);
    const title = useRef(null);
    const retry = useRef(false);
    const item = { answer: sentence.text };

    useLayoutEffect(() => {
        if (result) title.current?.focus();
        else if (retry.current) field.current?.focus();
        retry.current = false;
    }, [result]);

    function insert(char) {
        const element = field.current;
        element.focus();
        element.setRangeText(char, element.selectionStart, element.selectionEnd, 'end');
        setInput(element.value);
    }
    function submit() {
        if (!input.trim() || result) return;
        const outcome = checkAnswer(item, input);
        setResult(outcome);
        if (outcome === 'correct') {
            SoundManager.playSuccess();
            if (!assisted) addXP(15);
            if (!reduceMotion) confetti({ particleCount: 60, spread: 65, disableForReducedMotion: true });
        } else {
            SoundManager.playMiss();
        }
    }
    function revise() {
        retry.current = true;
        setAssisted(true);
        setResult(null);
    }

    return (
        <div className="grid gap-4">
            <AudioControls text={sentence.text} />
            {!result ? (
                <form
                    onSubmit={(event) => {
                        event.preventDefault();
                        submit();
                    }}
                    className="grid gap-3"
                >
                    <label htmlFor="dictation" className="font-bold">
                        Write what you hear in French
                    </label>
                    <textarea
                        id="dictation"
                        ref={field}
                        value={input}
                        onChange={(event) => setInput(event.target.value)}
                        lang="fr"
                        autoCorrect="off"
                        spellCheck={false}
                        autoCapitalize="off"
                        autoComplete="off"
                        enterKeyHint="done"
                        aria-describedby="dictation-rule"
                        rows={3}
                        maxLength={320}
                        className="w-full p-3 bg-slate-950 border-2 border-slate-500 rounded-2xl text-xl text-white focus:border-indigo-300"
                        onKeyDown={(event) => {
                            if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
                                event.preventDefault();
                                submit();
                            }
                        }}
                    />
                    <div
                        className="flex flex-wrap gap-1"
                        role="group"
                        aria-label="Accented characters"
                        data-lens-control
                    >
                        {[...accents].map((letter) => (
                            <button
                                type="button"
                                key={letter}
                                lang="fr"
                                className="bg-slate-800 border border-slate-500 hover:bg-slate-700 rounded-lg w-9 min-h-10"
                                onPointerDown={(event) => event.preventDefault()}
                                onClick={() => insert(letter)}
                            >
                                {letter}
                            </button>
                        ))}
                    </div>
                    <p id="dictation-rule" className="text-sm text-slate-300">
                        Check the spelling and accents. Capitals and sentence punctuation are optional.
                    </p>
                    <div className="flex flex-wrap gap-2">
                        <Button type="submit" disabled={!input.trim()}>
                            Check answer
                        </Button>
                        <Button type="button" variant="ghost" onClick={() => setResult('shown')}>
                            Reveal sentence
                        </Button>
                    </div>
                </form>
            ) : (
                <div className="space-y-4 [overflow-wrap:anywhere]">
                    <h2 tabIndex={-1} ref={title} className="font-bold text-xl">
                        {result === 'correct'
                            ? assisted
                                ? 'Correct after practice'
                                : 'Correct!'
                            : result === 'accent'
                              ? 'Check the accents'
                              : result === 'shown'
                                ? 'Guided practice'
                                : 'Compare the two sentences'}
                    </h2>
                    {result !== 'shown' && result !== 'correct' && (
                        <div>
                            <p className="text-sm text-slate-300">You wrote</p>
                            <p>
                                <Words>{input.trim()}</Words>
                            </p>
                        </div>
                    )}
                    <div className="rounded-2xl bg-slate-800/80 p-4">
                        <p className="text-teal-200 text-sm mb-2">Model sentence · {sentence.level}</p>
                        <p className="text-xl font-medium mb-1">
                            <Words>{sentence.text}</Words>
                        </p>
                        <p className="text-slate-200">{sentence.translation}</p>
                    </div>
                    {result === 'accent' && (
                        <ul className="text-amber-200">
                            {spellingChanges(item, input).map(({ word, from, to }, index) => (
                                <li key={index}>
                                    Write <strong lang="fr">{to}</strong> in <Words>{word}</Words> in place of{' '}
                                    <span lang="fr">{from}</span>.
                                </li>
                            ))}
                        </ul>
                    )}
                    <p className="text-slate-300 text-sm">{sentence.grammar}</p>
                    <div className="flex flex-wrap gap-2">
                        {result !== 'correct' && (
                            <Button type="button" onClick={revise}>
                                Try again
                            </Button>
                        )}
                        <Button
                            type="button"
                            variant={result === 'correct' ? 'primary' : 'outline'}
                            onClick={advance}
                        >
                            {last ? 'New set' : 'Next sentence'} <ArrowRight size={18} />
                        </Button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default function DictationGame() {
    const navigate = useNavigate();
    const [{ level, queue, index }, setRound] = useState(() => makeSet('A1'));
    const sentence = queue[index];
    const top = useRef(null);
    const last = index === queue.length - 1;
    function advance() {
        setRound(last ? makeSet(level, sentence) : { level, queue, index: index + 1 });
        top.current.focus();
        window.scrollTo(0, 0);
    }
    return (
        <GameLayout title="La Dictée" subtitle="Listen and write in French" onBack={() => navigate('/french')}>
            <div className="max-w-xl mx-auto pb-6" data-explicit-words>
                <Card className="p-4 sm:p-6" initial={false}>
                    <div className="flex justify-between items-center gap-2 mb-4 flex-wrap">
                        <h2 className="font-bold" ref={top} tabIndex={-1}>
                            Sentence {index + 1} of {queue.length}
                        </h2>
                        <select
                            value={level}
                            aria-label="Dictation level"
                            className="p-2 min-h-11 rounded-lg border border-slate-500 bg-slate-950 text-white"
                            onChange={(event) => {
                                if (event.target.value !== level) setRound(makeSet(event.target.value, sentence));
                            }}
                        >
                            {levels.map((option) => (
                                <option key={option}>{option}</option>
                            ))}
                        </select>
                    </div>
                    <DictationRound key={level + sentence.id} sentence={sentence} last={last} advance={advance} />
                </Card>
            </div>
        </GameLayout>
    );
}
