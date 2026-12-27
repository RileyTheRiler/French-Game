import SpellingNote from './SpellingNote';
import { Check, ChevronDown, Info } from 'lucide-react';
import { Line, Listen, Prompt } from '../Elements';
import { stopExample } from '../courseAudio';
import { levels } from '../model';
import './check-review.css';

function Model({ text }) {
    return (
        <div className="ll-check-model">
            <p>
                <Line>{text}</Line>
            </p>
            <Listen text={text} compact />
        </div>
    );
}

function Correction({ response, index }) {
    const { item, correct, input } = response;
    const cloze = item.text.includes('___');
    const label = correct ? 'Correct' : input ? 'Review' : 'Skipped';
    return (
        <li data-correct={correct}>
            <div className="ll-row ll-spread">
                <strong>{['Reading', 'Conversation', 'Grammar', 'Writing'][index]}</strong>
                <span>
                    {correct ? <Check size={16} /> : <Info size={16} />}
                    {label}
                </span>
            </div>
            <p>
                <Prompt item={item} />
            </p>
            {cloze ? (
                <Model text={item.text.replace('___', item.answer)} />
            ) : (
                <>
                    <Model text={item.text} />
                    {item.targetOptions ? (
                        <Model text={item.answer} />
                    ) : (
                        <p>
                            <strong>{item.answer}</strong>
                        </p>
                    )}
                </>
            )}
            {!correct && input && <p>Your answer · {item.targetOptions ? <Line>{input}</Line> : input}</p>}
            <SpellingNote response={response} />
            <p className="ll-subtle">{item.why}</p>
        </li>
    );
}

// These answers stay in the current screen. The saved assessment contains
// only the band, score and decision, never a transcript.
export default function CheckReview({ reviews }) {
    return (
        <div className="ll-check-reviews">
            {reviews.map(({ band, responses }) => (
                <details
                    key={band}
                    onToggle={(event) => {
                        if (!event.currentTarget.open) stopExample();
                    }}
                >
                    <summary>
                        Review {levels[band]} answers
                        <ChevronDown size={19} />
                    </summary>
                    <ol>
                        {responses.map((response, index) => (
                            <Correction key={response.item.id} response={response} index={index} />
                        ))}
                    </ol>
                </details>
            ))}
        </div>
    );
}
