import { Fragment } from 'react';
import Words from '../pronunciation/Words';
import ExampleAudio from './FrenchAudioButton';

// Write the whole phrase together so elisions and liaison keep their context.
export function SpokenForm({ text }) {
    return (
        <div className="flex min-w-0 items-center gap-2">
            <strong className="flex-1 min-w-0 break-words leading-relaxed text-teal-100">
                <Words>{text}</Words>
            </strong>
            <ExampleAudio text={text} label={'Hear ' + text} />
        </div>
    );
}

export function VerbInput({ label, value, change, disabled, inputRef, description, onFocus, name }) {
    return (
        <input
            ref={inputRef}
            type="text"
            name={name}
            onFocus={onFocus}
            lang="fr"
            value={value}
            aria-label={label}
            aria-describedby={description}
            maxLength={100}
            autoCapitalize="none"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            disabled={disabled}
            onChange={(event) => change(event.target.value)}
            className="p-2 border-2 border-slate-500 rounded-xl text-center min-w-0 w-full text-lg bg-slate-950 text-white focus:border-indigo-300 focus-visible:outline-indigo-300 disabled:opacity-70"
        />
    );
}

export function VerbAccents({ field, change, letters = ['é', 'ê'] }) {
    function insert(char) {
        const input = field.current;
        if (!input || input.disabled || input.value.length >= input.maxLength) return;
        input.focus();
        input.setRangeText(char, input.selectionStart, input.selectionEnd, 'end');
        change(input.value, input.name);
    }
    return (
        <div
            className="flex flex-wrap gap-2 items-center text-slate-300 text-sm"
            role="group"
            aria-label="Insert an accent"
        >
            Accents
            {letters.map((char) => (
                <button
                    key={char}
                    type="button"
                    onClick={() => insert(char)}
                    className="rounded-lg bg-slate-700 hover:bg-slate-600 text-white text-lg font-bold w-11 h-11"
                >
                    {char}
                </button>
            ))}
        </div>
    );
}

export function Gap({ text }) {
    const parts = text.split(/_{3,}/);
    return (
        <div className="text-xl md:text-2xl leading-relaxed py-4 px-3 bg-slate-950/50 rounded-xl" lang="fr">
            {parts.map((part, i) => (
                <Fragment key={i}>
                    {i > 0 && (
                        <span className="rounded-md bg-violet-300/20 text-violet-100 px-2">
                            <span lang="en" className="sr-only">
                                blank
                            </span>
                            <span aria-hidden="true">____</span>
                        </span>
                    )}
                    <Words>{part}</Words>
                </Fragment>
            ))}
        </div>
    );
}

// Grammar notes use English explanations and put French examples in quotes.
// A bare elision has no independent sound. Keep the full forms interactive.
export function FrenchTerms({ text }) {
    return text?.split(/(“[^”]+”)/g).map((part, i) =>
        i % 2 && !part.endsWith('’”') ? (
            <Fragment key={i}>
                “<Words>{part.slice(1, -1)}</Words>”
            </Fragment>
        ) : (
            part
        )
    );
}

export function SentenceLevel({ level, setLevel }) {
    return (
        <label className="block">
            Next round
            <select
                value={level}
                onChange={(e) => setLevel(Number(e.target.value))}
                className="block mt-2 bg-slate-800 p-3 border border-slate-500 rounded-xl w-full"
            >
                <option value={1}>Everyday basics</option>
                <option value={2}>More situations</option>
                <option value={3}>All sentences</option>
            </select>
        </label>
    );
}

export function GrammarPrompt({ drill }) {
    const { prompt } = drill;
    const parts = prompt.match(/^(.*___.*) \((.+)\)$/);
    if (parts)
        return (
            <div className="space-y-3 mb-4">
                <h2 className="text-xl font-bold text-white">{parts[2]}</h2>
                <Gap text={parts[1]} />
            </div>
        );
    return (
        <h2 className="text-xl font-bold text-white mb-4">
            {prompt
                .split(/(aller|passé composé)/)
                .map((term, i) => (i % 2 ? <Words key={i}>{term}</Words> : term))}
        </h2>
    );
}
