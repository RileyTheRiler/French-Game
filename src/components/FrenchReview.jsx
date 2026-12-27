import { useLayoutEffect, useRef } from 'react';
import Words from '../pronunciation/Words';
import { Gap, SpokenForm } from './FrenchForm';

// Keep one focus stop per answer. The sound lens can inspect French
// choices without submitting a response.
export function ReviewChoices({ options, choose, french = false, name = 'Answer choices' }) {
    return (
        <div role="group" aria-label={name} className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {options.map((option) => (
                <button
                    key={option}
                    type="button"
                    onClick={() => choose(option)}
                    className="min-h-12 p-3 rounded-xl text-lg font-semibold text-white border border-indigo-300/50 bg-slate-800 hover:bg-indigo-900 break-words"
                >
                    {french ? <Words interactive={false}>{option}</Words> : option}
                </button>
            ))}
        </div>
    );
}

export function ReviewNote({ children }) {
    const ref = useRef(null);
    useLayoutEffect(() => {
        ref.current.focus();
    }, []);
    return (
        <div
            ref={ref}
            tabIndex={-1}
            className="space-y-3 rounded-xl bg-slate-900 p-4 text-left outline-none break-words"
        >
            {children}
        </div>
    );
}

export function ContextPrompt({ exercise, selected, onAnswer }) {
    const right = selected === exercise.answer;
    return (
        <div className="space-y-4">
            <p className="text-teal-200 text-sm font-bold">
                Fill in the blank
                {exercise.source === 'story'
                    ? ' · From a story'
                    : exercise.source === 'conversation'
                      ? ' · In conversation'
                      : ''}
            </p>
            <h2 className="text-xl font-bold text-white">{exercise.translation}</h2>
            {selected == null ? (
                <>
                    <Gap text={exercise.question} />
                    <ReviewChoices french options={exercise.options} choose={onAnswer} name="Missing word" />
                </>
            ) : (
                <ReviewNote>
                    <h3 className={right ? 'text-teal-100 font-bold' : 'text-amber-100 font-bold'}>
                        {right ? (
                            'Correct'
                        ) : (
                            <>
                                Use <Words>{exercise.answer}</Words> here
                            </>
                        )}
                    </h3>
                    <div className="text-lg">
                        <SpokenForm text={exercise.sentence} />
                    </div>
                </ReviewNote>
            )}
        </div>
    );
}

export function ReviewWord({ word }) {
    // Current examples store both languages. User decks can still carry
    // an older string example or no example at all.
    const example = typeof word.example === 'string' ? word.example : word.example?.french;
    return (
        <>
            <div className="text-xl font-semibold">
                <SpokenForm text={word.french} />
            </div>
            <p className="text-lg text-indigo-100">{word.english}</p>
            {typeof example === 'string' && example.trim() && (
                <div className="pt-3 border-t border-slate-600">
                    <SpokenForm text={example} />
                    {typeof word.example?.english === 'string' && (
                        <p className="text-slate-300">{word.example.english}</p>
                    )}
                </div>
            )}
        </>
    );
}
