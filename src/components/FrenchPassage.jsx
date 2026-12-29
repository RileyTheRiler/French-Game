import { useEffect, useId, useRef, useState } from 'react';
import { ArrowRight, Check, RotateCcw } from 'lucide-react';
import { passageGlosses, passageText } from '../data/passage';
import { stopExample } from '../learning/courseAudio';
import Words from '../pronunciation/Words';
import SoundManager from '../utils/SoundManager';
import FrenchAudioButton from './FrenchAudioButton';
import { Button } from './ui/Button';
import { Card } from './ui/Card';

// Key this component by scene or question. Each new step owns its audio,
// focus and local answer state, even when two questions are consecutive.
export function ReadingStep({ label, children }) {
    const heading = useRef(null);
    useEffect(() => {
        heading.current.focus({ preventScroll: true });
        window.scrollTo(0, 0);
        return () => stopExample();
    }, []);
    return (
        <div data-explicit-words className="reading-page max-w-2xl mx-auto pb-24">
            <Card initial={false} className="p-4 sm:p-7 bg-slate-950/80 space-y-5">
                <h2 tabIndex={-1} ref={heading} className="outline-none font-bold text-cyan-200">
                    {label}
                </h2>
                {children}
            </Card>
        </div>
    );
}

export function FrenchPassage({ content, speaker, listenFirst = false }) {
    const [read, setRead] = useState(!listenFirst);
    const transcript = useId();
    const text = passageText(content);
    const [slow, setSlow] = useState(false);
    return (
        <div className="space-y-3">
            <div className="flex justify-between items-center gap-1 flex-wrap text-sm text-slate-300">
                <span>{listenFirst ? 'Lina’s message' :
                    speaker && speaker !== 'Narrator' ? <Words>{speaker}</Words> : 'Read or listen'}</span>
                <div className="reading-listen flex items-center gap-1">
                    <button
                        type="button"
                        aria-pressed={slow}
                        onClick={() => {
                            stopExample();
                            setSlow(!slow);
                        }}
                        className="rounded-xl font-bold p-2 min-h-11 aria-pressed:bg-teal-800 text-cyan-100"
                    >
                        {slow ? 'Slow' : 'Normal'} speed
                    </button>
                    <FrenchAudioButton text={text} label={listenFirst ? 'Listen to message' : 'Listen to passage'} rate={slow ? 0.68 : 0.92} />
                </div>
            </div>
            {listenFirst && <Button size="sm" variant="outline" aria-expanded={read} aria-controls={transcript}
                className="min-h-11" onClick={() => setRead(!read)}>
                {read ? 'Hide message' : 'Read message'}
            </Button>}
            <div id={transcript} hidden={!read} className="space-y-3">
                <p className="text-xl sm:text-2xl leading-loose text-white font-serif whitespace-pre-line" data-passage="">
                    <Words glosses={passageGlosses(content)}>{text}</Words>
                </p>
                <p className="text-sm text-slate-300">Choose a word for its meaning and sounds.</p>
            </div>
        </div>
    );
}

export function FrenchQuestion({ quiz, questionInFrench = true, evidence, onContinue, nextLabel = 'Continue', illustrate }) {
    const [selected, setSelected] = useState(null);
    const [retried, setRetried] = useState(false);
    const feedback = useRef(null);
    const answers = useRef(null);
    const answered = selected !== null;
    const correct = selected === quiz.correctAnswer;

    useEffect(() => {
        if (answered) feedback.current.focus();
        else if (retried) answers.current.querySelector('button').focus();
    }, [answered, retried]);

    function choose(option) {
        if (answered) return;
        stopExample();
        setSelected(option);
        if (option === quiz.correctAnswer) SoundManager.playMatch();
        else SoundManager.playMiss();
    }

    return (
        <>
            {quiz.questionEn && <p className="text-slate-300">{quiz.questionEn}</p>}
            <div className="reading-listen flex items-center gap-2 justify-between">
                <h3 className="text-xl font-bold text-white">
                    {questionInFrench ? <Words>{quiz.question}</Words> : quiz.question}
                </h3>
                {questionInFrench && <FrenchAudioButton text={quiz.question} label="Listen to question" />}
            </div>
            <div className={illustrate ? 'album-choices' : 'space-y-2'} ref={answers}>
                {quiz.options.map((option, i) => (
                    <div key={i} className="reading-listen flex items-center gap-1">
                        <Button
                            variant="outline"
                            disabled={answered}
                            className={`min-h-12 px-3 text-left justify-start flex-1 disabled:opacity-100 ${
                                option === selected
                                    ? correct
                                        ? 'border-green-300 bg-green-950'
                                        : 'border-amber-300 bg-amber-950'
                                    : ''
                            }`}
                            onClick={() => choose(option)}
                        >
                            {illustrate?.(option)}
                            <Words interactive={false}>{option}</Words>
                        </Button>
                        <FrenchAudioButton text={option} label={`Listen to option ${i + 1}`} />
                    </div>
                ))}
            </div>
            {answered && (
                <div className="space-y-3">
                    <div ref={feedback} tabIndex={-1} className="outline-none">
                        <p
                            className={`font-bold flex items-center gap-2 ${correct ? 'text-green-200' : 'text-amber-200'}`}
                        >
                            {correct ? (
                                <>
                                    <Check size={18} /> Correct
                                </>
                            ) : (
                                'Take another look'
                            )}
                        </p>
                        <p className="text-slate-200">
                            {quiz.feedback ? quiz.feedback[correct ? 'correct' : 'incorrect'] : quiz.clue}
                        </p>
                        {evidence && (
                            <div className="reading-listen mt-3 rounded-xl p-3 bg-slate-900 flex items-center gap-3 justify-between">
                                <div>
                                    <span className="text-xs font-bold text-cyan-200">
                                        {evidence.label ?? ('Listen again · line ' + evidence.id)}
                                    </span>
                                    {correct && (
                                        <>
                                            <p className="font-semibold">
                                                <Words>{evidence.text}</Words>
                                            </p>
                                            <p className="text-sm text-slate-300">{evidence.english}</p>
                                        </>
                                    )}
                                </div>
                                <FrenchAudioButton text={evidence.text} label="Replay evidence" />
                            </div>
                        )}
                    </div>
                    {correct ? (
                        <Button className="w-full" onClick={() => onContinue(!retried)}>
                            {nextLabel}
                            <ArrowRight size={17} />
                        </Button>
                    ) : (
                        <Button
                            className="w-full"
                            onClick={() => {
                                stopExample();
                                setRetried(true);
                                setSelected(null);
                            }}
                        >
                            <RotateCcw size={17} /> Try again
                        </Button>
                    )}
                </div>
            )}
        </>
    );
}
