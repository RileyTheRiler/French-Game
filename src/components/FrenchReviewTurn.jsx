import { useLayoutEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useVocabulary } from '../context/VocabularyContext';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import SoundManager from '../utils/SoundManager';
import { grammarExamples } from '../data/grammar';
import { stopExample } from '../learning/courseAudio';
import Words from '../pronunciation/Words';
import { FrenchTerms, GrammarPrompt, SpokenForm } from './FrenchForm';
import { ContextPrompt, ReviewChoices, ReviewNote, ReviewWord } from './FrenchReview';
import ExampleAudio from './FrenchAudioButton';

export default function FrenchReviewTurn({ turn, advance, position }) {
    const [selected, setSelected] = useState(null);
    const [heard, setHeard] = useState(false);
    const [revealed, setRevealed] = useState(false);
    const [guided, setGuided] = useState(false);
    const { type, word, drill, exercise, options, answer } = turn;
    const { updateWordProgress } = useVocabulary();
    const title = useRef(null);
    const answered = selected !== null;
    const canChoose = type !== 'listen' || heard || guided;
    const correct = selected === answer;
    useLayoutEffect(() => {
        if (position > 1) title.current.focus();
    }, [position]);

    function check(choice) {
        if (answered || !canChoose) return;
        stopExample();
        setSelected(choice);
        const right = choice === answer;
        if (right) SoundManager.playMatch();
        else SoundManager.playMiss();
        if (word && !guided) updateWordProgress(word.id, right ? 'good' : 'again', { format: 'choice' });
    }
    function selfCheck(gotIt) {
        updateWordProgress(word.id, gotIt ? 'good' : 'again', { format: 'self' });
        if (gotIt) SoundManager.playMatch();
        else SoundManager.playMiss();
        advance({ correct: gotIt });
    }
    const [model, translation, why] = drill ? grammarExamples[drill.id] : [];
    const labels = {
        listen: 'Listen for the meaning',
        translate: 'Choose the meaning',
        recall: 'Recall the French',
        cloze: 'In context',
        grammar: 'Grammar'
    };
    return (
        <Card
            initial={false}
            className="p-4 sm:p-6 space-y-4 break-words"
            data-turn={type}
            data-word={word?.id}
            data-question={drill?.id}
        >
            <p ref={title} tabIndex={-1} className="text-teal-200 font-semibold outline-none">
                {labels[type]}
            </p>
            {type === 'recall' ? (
                <>
                    <h2 className="font-bold text-2xl">{word.english}</h2>
                    {revealed ? (
                        <>
                            <ReviewNote>
                                <ReviewWord word={word} />
                            </ReviewNote>
                            <p>Did you remember it before looking?</p>
                            <div className="flex flex-wrap gap-2">
                                <Button className="flex-1" variant="outline" onClick={() => selfCheck(false)}>
                                    Forgot
                                </Button>
                                <Button className="flex-1" onClick={() => selfCheck(true)}>
                                    Got it
                                </Button>
                            </div>
                        </>
                    ) : (
                        <Button onClick={() => setRevealed(true)}>Reveal French</Button>
                    )}
                </>
            ) : type === 'cloze' ? (
                <ContextPrompt exercise={exercise} selected={selected} onAnswer={check} />
            ) : (
                <>
                    {drill && <GrammarPrompt drill={drill} />}
                    {!answered && (
                        <>
                            {type === 'translate' && (
                                <h2 className="text-2xl font-bold">
                                    <SpokenForm text={word.french} />
                                </h2>
                            )}
                            {type === 'listen' && (
                                <>
                                    <div className="flex gap-3 items-center">
                                        <ExampleAudio label="Listen to the word" text={word.french} onStart={() => setHeard(true)} />
                                        <h2 className="text-xl font-bold">Which word do you hear?</h2>
                                    </div>
                                    {!canChoose && <p>Play the word or show the spelling to continue.</p>}
                                    {guided ? (
                                        <p className="text-amber-100">
                                            Guided practice · <Words>{word.french}</Words>
                                        </p>
                                    ) : (
                                        <Button variant="outline" onClick={() => setGuided(true)}>
                                            Show word · guided
                                        </Button>
                                    )}
                                </>
                            )}
                            {canChoose && <ReviewChoices options={options} choose={check} french={!!drill} />}
                        </>
                    )}
                    {answered && (
                        <ReviewNote>
                            <h3 className={correct ? 'font-bold text-teal-100' : 'font-bold text-amber-100'}>
                                {correct ? (
                                    guided ? (
                                        'Correct with help'
                                    ) : (
                                        'Correct'
                                    )
                                ) : drill ? (
                                    <>
                                        Use <Words>{answer}</Words> here
                                    </>
                                ) : (
                                    'Check the meaning'
                                )}
                            </h3>
                            {!correct && <p>You chose {drill ? <Words>{selected}</Words> : selected}.</p>}
                            {drill ? (
                                <>
                                    <SpokenForm text={model} />
                                    <p>{translation}</p>
                                    <p>
                                        <FrenchTerms text={why} />
                                    </p>
                                </>
                            ) : (
                                <ReviewWord word={word} />
                            )}
                        </ReviewNote>
                    )}
                </>
            )}
            {answered && (
                <Button className="w-full" onClick={() => advance({ correct, guided })}>
                    Continue
                    <ArrowRight size={16} aria-hidden="true" />
                </Button>
            )}
        </Card>
    );
}
