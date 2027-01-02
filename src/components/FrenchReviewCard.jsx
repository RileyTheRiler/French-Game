import { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { RotateCw } from 'lucide-react';
import { stopExample } from '../learning/courseAudio';
import Words from '../pronunciation/Words';
import { studySentence } from '../utils/reviewWords';
import FrenchAudioButton from './FrenchAudioButton';

function NounNote({ word }) {
    if (word.pos !== 'noun' || !['m', 'f'].includes(word.gender)) return null;
    const masculine = word.gender === 'm';
    const plural = /^les /i.test(word.french);
    const noun = word.french.replace(/^(?:(?:le|la|les) |l['’])/i, '');
    const article = plural ? 'les ' : /^[aàâeéèêëhiîoôuû]/i.test(noun) ? "l'" : masculine ? 'le ' : 'la ';
    return (
        <div className="text-base mt-3 text-indigo-100">
            <strong>
                <Words>{article + noun}</Words>
            </strong>{' '}
            · {masculine ? 'masculine' : 'feminine'}
            {plural ? ' plural' : ''}
            {noun.endsWith('tion') && !masculine && <p>Most nouns ending in -tion are feminine.</p>}
            {noun.endsWith('ment') && masculine && <p>Most nouns ending in -ment are masculine.</p>}
        </div>
    );
}

// Both review queues use a single, accessible card face. A word, the
// playback control and the flip button are separate keyboard targets.
export default function FrenchReviewCard({ word, flipped, onFlip, reducedMotion, hint, title, picture }) {
    const reduced = useReducedMotion();
    useEffect(() => () => stopExample(), [word.id]);
    const cue = studySentence(word);
    const storyMeaning = typeof word.storyMeaning === 'string' && word.storyMeaning;
    const prompt = flipped ? 'Hide translation' : 'Reveal translation';
    return (
        <div
            id="flashcard-container"
            data-explicit-words
            title={title}
            className="relative w-full max-w-lg rounded-3xl border border-white/15 bg-gradient-to-br from-slate-900 to-indigo-950 text-center shadow-xl p-4 sm:p-6"
        >
            <div className="relative z-10 pointer-events-none [&_button]:pointer-events-auto">
                <div className="flex items-center justify-between gap-3">
                    <span className="text-sm text-indigo-200">{word.cefr ? word.cefr + ' · ' : ''}French</span>
                    <FrenchAudioButton text={word.french} label={'Hear pronunciation for ' + word.french} />
                </div>
                <motion.div
                    key={flipped ? 'answer' : 'prompt'}
                    aria-live="polite"
                    initial={reduced || reducedMotion ? false : { rotateY: 75 }}
                    animate={{ rotateY: 0 }}
                    transition={{ duration: 0.19 }}
                    style={{ transformPerspective: 900 }}
                    className="flex flex-col min-h-36 items-center justify-center [overflow-wrap:anywhere]"
                >
                    {!flipped && !storyMeaning && picture}
                    <h2
                        className={`font-extrabold text-white max-w-full ${flipped ? 'text-2xl' : 'text-3xl sm:text-4xl'}`}
                    >
                        <Words>{word.french}</Words>
                    </h2>
                    {flipped ? (
                        <>
                            <p className="text-lg text-cyan-100 mt-1">
                                {storyMeaning ? 'In this passage · ' + storyMeaning : word.english}
                            </p>
                            {storyMeaning && <p className="text-sm text-indigo-100 mt-1">On your original card · {word.english}</p>}
                            {word.ipa && <p className="text-indigo-200">/{word.ipa}/</p>}
                            <NounNote word={word} />
                            {(word.chapterId || word.voiceExample) && typeof word.studyContext === 'string' && (
                                <details className="pointer-events-auto text-sm text-slate-200 mt-3">
                                    <summary className="cursor-pointer font-bold py-2">
                                        {word.voiceExample ? 'See a suggested example' : 'See it in the story'}
                                    </summary>
                                    <p lang="fr" className="text-left leading-relaxed"><Words>{word.studyContext}</Words></p>
                                </details>
                            )}
                            {word.example?.french && (
                                <div className="mt-4 border-t border-white/15 pt-3 flex gap-1 justify-between items-center w-full">
                                    <div className="text-left text-slate-100">
                                        <p className="text-lg">
                                            <Words>{word.example.french}</Words>
                                        </p>
                                        <p className="text-slate-300 text-sm">{word.example.english}</p>
                                    </div>
                                    <FrenchAudioButton text={word.example.french} label="Listen to example" />
                                </div>
                            )}
                        </>
                    ) : (
                        <>
                            {cue && <p className="mt-3 text-base text-indigo-100" lang="fr"><Words>{cue}</Words></p>}
                            {picture && word.ipa && <p className="text-indigo-200 mt-1">/{word.ipa}/</p>}
                            {hint && <p className="mt-3 text-sm text-slate-300">Topic · {hint}</p>}
                        </>
                    )}
                </motion.div>
            </div>
            <button
                type="button"
                aria-pressed={flipped}
                data-flip=""
                className="inline-flex min-h-11 justify-center items-center gap-2 mt-3 px-4 py-2 rounded-full text-sm font-bold bg-indigo-100 text-indigo-950 hover:bg-white before:absolute before:inset-0 before:rounded-3xl"
                onClick={onFlip}
            >
                <RotateCw size={16} />
                {prompt}
            </button>
        </div>
    );
}

export function ReviewGrades({ onRate }) {
    return (
        <div
            role="group"
            aria-label="How well did you remember?"
            className="grid w-full max-w-lg grid-cols-2 sm:grid-cols-4 gap-3 mt-5"
        >
            {[
                ['again', 'Again', 'bg-rose-900 hover:bg-rose-800', 'ArrowLeft'],
                ['hard', 'Hard', 'bg-amber-900 hover:bg-amber-800'],
                ['good', 'Good', 'bg-emerald-800 hover:bg-emerald-700', 'ArrowRight'],
                ['easy', 'Easy', 'bg-blue-800 hover:bg-blue-700']
            ].map(([grade, label, style, shortcut]) => (
                <button
                    type="button"
                    key={grade}
                    className={`rounded-xl text-white font-semibold min-h-12 px-4 py-3 ${style}`}
                    aria-keyshortcuts={shortcut}
                    onClick={() => onRate(grade)}
                >
                    {label}
                </button>
            ))}
        </div>
    );
}
