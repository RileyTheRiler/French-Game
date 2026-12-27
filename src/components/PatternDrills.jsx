import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Check, CircleHelp, Puzzle, Shuffle, Table, TextCursorInput } from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import { DRILL_TYPES, generateDrillSession } from '../data/patternDrillsData';
import { stopExample } from '../learning/courseAudio';
import { checkForm } from '../games/verbRound';
import Words from '../pronunciation/Words';
import { GameLayout } from './layout/GameLayout';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { VerbAccents, VerbInput, SpokenForm } from './FrenchForm';

const { CONJUGATION_TABLE, AGREEMENT_MATCHING, PATTERN_COMPLETION } = DRILL_TYPES;
const modes = [
    ['all', 'Mixed Practice', 'Try all three kinds of exercise.', Shuffle],
    [CONJUGATION_TABLE, 'Conjugation Tables', 'Type the missing verb forms.', TextCursorInput],
    [AGREEMENT_MATCHING, 'Agreement Matching', 'Find the form that goes with the noun.', Puzzle],
    [PATTERN_COMPLETION, 'Pattern Completion', 'Complete a present tense pattern.', Table]
];

function VerbTable({ exercise, result, grade }) {
    const [values, setValues] = useState({});
    const field = useRef(null);
    const blanks = exercise.cells.filter((cell) => cell.isBlank);
    const ready = blanks.every(({ pronoun }) => values[pronoun]?.trim());
    const verdict = (cell) => checkForm(cell, values[cell.pronoun] || '');
    function change(value, name) {
        setValues((previous) => ({ ...previous, [name]: value }));
    }
    return (
        <form
            className="space-y-4"
            onSubmit={(event) => {
                event.preventDefault();
                if (!result && ready) grade(blanks.every((cell) => verdict(cell) === 'correct'));
            }}
        >
            <p className="text-slate-200">
                <Words>{exercise.tenseName}</Words> · Type the missing forms. Include any accents.
            </p>
            <div className="grid sm:grid-cols-2 gap-2">
                {exercise.cells.map((cell) => {
                    const { pronoun, subject, isBlank, phrase } = cell;
                    const error = isBlank && result && !result.guided && verdict(cell) !== 'correct';
                    return (
                        <div key={pronoun} data-pronoun={pronoun} className="bg-slate-800 rounded-xl p-3 min-w-0">
                            {isBlank && !result ? (
                                <div className="flex items-center gap-3">
                                    <span className="text-slate-100 font-bold" lang="fr">
                                        {subject}
                                    </span>
                                    <VerbInput
                                        label={'Verb for ' + pronoun}
                                        value={values[pronoun] || ''}
                                        change={(v) => change(v, pronoun)}
                                        name={pronoun}
                                        inputRef={cell === blanks[0] ? field : undefined}
                                        onFocus={(event) => {
                                            field.current = event.target;
                                        }}
                                    />
                                </div>
                            ) : (
                                <>
                                    <SpokenForm text={phrase} />
                                    {isBlank && result && !result.guided && (
                                        <span className={error ? 'text-amber-200 break-words' : 'text-green-300'}>
                                            {error ? (
                                                <>
                                                    {verdict(cell) === 'accent' ? 'Check accents' : 'You wrote'} ·{' '}
                                                    <span lang="fr">{values[pronoun]}</span>
                                                </>
                                            ) : (
                                                'Correct'
                                            )}
                                        </span>
                                    )}
                                </>
                            )}
                        </div>
                    );
                })}
            </div>
            {!result && (
                <>
                    <VerbAccents field={field} change={change} />
                    <Button className="w-full" type="submit" disabled={!ready}>
                        Check answers
                    </Button>
                    <Button className="w-full" type="button" variant="ghost" onClick={() => grade(false, true)}>
                        Show table · guided
                    </Button>
                </>
            )}
        </form>
    );
}

function Match({ exercise, grade, result }) {
    const [hint, setHint] = useState(false);
    const agreement = exercise.type === AGREEMENT_MATCHING;
    const missing = exercise.pattern?.find((item) => item.isHidden);
    return (
        <div className="space-y-4">
            {agreement ? (
                <p className="text-slate-200">
                    Choose the form of “{exercise.adjective.meaning}” for this{' '}
                    {exercise.noun.gender === 'f' ? 'feminine' : 'masculine'} singular noun.
                </p>
            ) : (
                <>
                    <p className="text-slate-200">Find the missing form in the present tense.</p>
                    <div className="grid sm:grid-cols-2 gap-2">
                        {exercise.pattern.map(({ pronoun, subject, phrase, isHidden }) => (
                            <div
                                data-pronoun={pronoun}
                                key={pronoun}
                                className={
                                    'rounded-xl px-3 flex flex-col justify-center min-h-12 ' +
                                    (isHidden ? 'bg-violet-950 border-2 border-violet-400' : 'bg-slate-800')
                                }
                            >
                                {isHidden && !result ? (
                                    <span lang="fr">{subject} ___</span>
                                ) : (
                                    <SpokenForm text={phrase} />
                                )}
                            </div>
                        ))}
                    </div>
                    {!result && !hint && (
                        <Button type="button" variant="ghost" onClick={() => setHint(true)}>
                            <CircleHelp size={18} /> Show hint
                        </Button>
                    )}
                    {hint && (
                        <p role="status" className="text-amber-200">
                            {exercise.hint} This answer is guided.
                        </p>
                    )}
                </>
            )}
            {!result ? (
                <div role="group" aria-label="Possible forms" className="grid gap-3">
                    {exercise.options.map((option) => (
                        <Button
                            key={option}
                            variant="outline"
                            className="min-h-12 text-lg"
                            onClick={() => grade(option === exercise.correctAnswer, hint, option)}
                        >
                            <Words interactive={false}>{option}</Words>
                        </Button>
                    ))}
                </div>
            ) : (
                <div className="space-y-2 p-4 rounded-2xl bg-slate-800">
                    <p>
                        You chose <Words>{result.choice}</Words>
                    </p>
                    {agreement ? (
                        <>
                            <SpokenForm text={exercise.phrase} />
                            <p className="text-slate-200">{exercise.explanation}</p>
                        </>
                    ) : (
                        <p>
                            The missing form is <Words>{missing.conjugation}</Words>.
                        </p>
                    )}
                </div>
            )}
        </div>
    );
}

function Drill({ exercise, index, total, submit, advance }) {
    const [result, setResult] = useState(null);
    const lock = useRef(false);
    const title = useRef(null);
    const outcome = useRef(null);
    const table = exercise.type === CONJUGATION_TABLE;
    const label = table
        ? 'Conjugation Table'
        : exercise.type === AGREEMENT_MATCHING
          ? 'Agreement Matching'
          : 'Pattern Completion';
    useLayoutEffect(() => {
        title.current.focus({ preventScroll: true });
        window.scrollTo(0, 0);
    }, []);
    useLayoutEffect(() => {
        if (result) outcome.current.focus();
    }, [result]);
    function grade(correct, guided = false, choice) {
        if (lock.current) return;
        lock.current = true;
        stopExample();
        setResult({ correct, guided, choice });
        submit(correct, guided, table ? 5 : 3);
    }
    return (
        <Card initial={false} className="p-4 sm:p-6 space-y-4" data-pattern-type={exercise.type}>
            <span className="text-sm font-bold text-violet-200">
                {label} · {index + 1} of {total}
            </span>
            <div>
                <h2 ref={title} tabIndex={-1} className="text-white text-2xl font-bold focus:outline-none">
                    <Words>{exercise.verb || exercise.noun.fullNoun}</Words>
                </h2>
                <p className="text-slate-300">{exercise.translation || exercise.noun.english}</p>
            </div>
            {table ? (
                <VerbTable exercise={exercise} grade={grade} result={result} />
            ) : (
                <Match exercise={exercise} grade={grade} result={result} />
            )}
            {result && (
                <div ref={outcome} tabIndex={-1} className="space-y-4 focus:outline-none">
                    <h3 className={'font-bold text-lg ' + (result.correct ? 'text-green-300' : 'text-amber-200')}>
                        {result.guided ? 'Guided practice · ' : ''}
                        {result.correct ? 'That’s right' : table ? 'Review the forms' : 'Check the model'}
                    </h3>
                    <Button className="w-full" onClick={advance}>
                        {index + 1 === total ? 'See results' : 'Next exercise'} <ArrowRight size={17} />
                    </Button>
                </div>
            )}
        </Card>
    );
}

function Menu({ kind, setKind, start }) {
    return (
        <Card initial={false} className="p-4 sm:p-7 space-y-5">
            <h2 className="text-2xl text-white font-bold">Choose a pattern</h2>
            <div className="grid gap-3" role="group" aria-label="Exercise type">
                {modes.map(([id, title, description, Icon]) => (
                    <button
                        type="button"
                        key={id}
                        aria-pressed={kind === id}
                        aria-label={title}
                        onClick={() => setKind(id)}
                        className={
                            'rounded-2xl border-2 p-3 sm:p-4 text-left flex items-center gap-3 ' +
                            (kind === id
                                ? 'bg-violet-950 border-violet-400'
                                : 'bg-slate-800 border-slate-600 hover:border-violet-300')
                        }
                    >
                        <Icon className="text-violet-200 shrink-0" size={22} />
                        <span className="flex-1">
                            <strong>{title}</strong>
                            <span className="block text-sm text-slate-200">{description}</span>
                        </span>
                        {kind === id && <Check className="text-violet-200 shrink-0" size={20} />}
                    </button>
                ))}
            </div>
            <Button className="w-full" onClick={start}>
                Start 10 exercises <ArrowRight size={17} />
            </Button>
        </Card>
    );
}

export default function PatternDrills() {
    const navigate = useNavigate();
    const { addXP, incrementStat, globalDifficulty } = useProgress();
    const [kind, setKind] = useState('all');
    const [exercises, setExercises] = useState([]);
    const [index, setIndex] = useState(0);
    const [tally, setTally] = useState({ checked: 0, correct: 0, guided: 0 });
    const summary = useRef(null);
    const current = exercises[index];
    const total = exercises.length;
    const exit = () => navigate('/french');
    useEffect(() => () => stopExample(), []);
    useLayoutEffect(() => {
        if (!current) {
            window.scrollTo(0, 0);
            summary.current?.focus();
        }
    }, [current]);
    function start() {
        setExercises(generateDrillSession(10, globalDifficulty, kind));
        setTally({ checked: 0, correct: 0, guided: 0 });
        setIndex(0);
    }
    function submit(correct, guided, reward) {
        if (correct && !guided) addXP(reward);
        setTally((previous) => ({
            checked: previous.checked + 1,
            correct: previous.correct + Number(correct && !guided),
            guided: previous.guided + Number(guided)
        }));
    }
    function advance() {
        stopExample();
        if (index + 1 === total) {
            addXP(10);
            incrementStat('patternDrillsCompleted');
        }
        setIndex(index + 1);
    }
    return (
        <GameLayout title="Pattern Drills" onBack={exit}>
            <div className="max-w-2xl mx-auto pb-24" data-explicit-words>
                {!total ? (
                    <Menu kind={kind} setKind={setKind} start={start} />
                ) : current ? (
                    <>
                        <div className="flex gap-4 items-center mb-4">
                            <div
                                role="progressbar"
                                aria-label="Exercises checked"
                                aria-valuenow={tally.checked}
                                aria-valuemin={0}
                                aria-valuemax={total}
                                className="flex-1 min-w-0 rounded-full h-2 bg-slate-700"
                            >
                                <div
                                    className="h-full rounded-full bg-violet-300"
                                    style={{ width: (100 * tally.checked) / total + '%' }}
                                />
                            </div>
                            <span>{tally.correct} correct</span>
                        </div>
                        <Drill
                            key={index}
                            exercise={current}
                            index={index}
                            total={total}
                            submit={submit}
                            advance={advance}
                        />
                    </>
                ) : (
                    <Card initial={false} className="p-5 space-y-4 text-center">
                        <h2 ref={summary} tabIndex={-1} className="text-2xl font-bold focus:outline-none">
                            Round complete
                        </h2>
                        <strong className="block text-3xl text-teal-200">
                            {tally.correct} of {total} correct without help
                        </strong>
                        <p>
                            {tally.guided} guided · {total - tally.guided - tally.correct} to review
                        </p>
                        <Button onClick={start} className="w-full">
                            Play again
                        </Button>
                        <Button variant="outline" onClick={() => setExercises([])} className="w-full">
                            Choose exercise type
                        </Button>
                        <Button variant="ghost" onClick={exit} className="w-full">
                            Back to collection
                        </Button>
                    </Card>
                )}
            </div>
        </GameLayout>
    );
}
