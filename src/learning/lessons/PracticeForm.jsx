import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Eye, Lightbulb, ListChecks, PenLine } from 'lucide-react';
import { checkAnswer } from '../model';
import { stopExample } from '../courseAudio';
import { useLearner } from '../useLearner';
import { Line } from '../Elements';
import { Options, ResponseField } from '../components/Input';
import SpellingNote from '../components/SpellingNote';
import Explanation from '../../pronunciation/Explanation';
import { ModelLine, StepTitle } from './Shared';

export default function PracticeForm({ item, number, total, next }) {
    const { lang, inspect } = useLearner();
    const [choices, setChoices] = useState(false);
    const [seen, setSeen] = useState(false);
    const [first, setFirst] = useState(null);
    const [result, setResult] = useState(null);
    const [before, after] = item.text.split('___');
    const entry = useRef(null);

    // In a narrow viewport the new cue can push the input behind the
    // bottom navigation. Keep both the cue and the answer within reach.
    useEffect(() => {
        if (!first || result || choices) return;
        const field = entry.current.querySelector('input');
        field.focus({ preventScroll:true });
        entry.current.scrollIntoView({ block:'center' });
    }, [first, result, choices]);

    function respond(input) {
        if (result) return;
        stopExample();
        const match = input ? checkAnswer(item, input) : 'shown';
        const response = { input, match, item, format: !input ? 'shown' : seen ? 'options' : 'typed' };
        if (!first) setFirst(response);
        // Offer one chance to repair a typed answer before revealing
        // the model. Choosing a distractor gives direct feedback.
        if (first || choices || match === 'correct' || match === 'shown') setResult(response);
    }

    return <article className="ll-panel gl-page">
        <p className="ll-label">Practice · {number} of {total}</p>
        {result ? <>
            <StepTitle key="feedback">{result.match === 'correct' ?
                first.match === 'correct' ? 'That fits' : 'You revised it' :
                result.match === 'accent' ? 'Check the spelling' : 'Compare with the model'}</StepTitle>
            <p><Explanation item={item.goal} lang={lang}/></p>
            {result.input && <p className="gl-answer">Your answer <b lang={lang}>{result.input}</b></p>}
            <ModelLine text={item.model}/>
            <SpellingNote response={result}/>
            <p><Explanation item={item.explanation} lang={lang}/></p>
            <div className="gl-actions">
                <button className="ll-btn" type="button" onClick={() => next({ format:first.format, match:first.match })}>
                    {number === total ? 'Use it in a message' : 'Next question'} <ArrowRight size={18}/>
                </button>
            </div>
        </> : <>
            <StepTitle key="question">Fill the gap</StepTitle>
            <p><Explanation item={item.goal} lang={lang}/></p>
            <div className="gl-gap">
                <Line>{before}</Line><span><span className="sr-only">blank</span><span aria-hidden="true">___</span></span><Line>{after}</Line>
            </div>
            {first && <div className="gl-tip" role="status"><Lightbulb size={21}/><p>
                {first.match === 'accent' ?
                    'The letters match. Check the accents or special letters and try once more.' :
                    <><b>Try a revision. </b><Explanation item={item.explanation} lang={lang}/></>}
            </p></div>}
            {choices && inspect && <p role="status">Turn off Word sounds when you’re ready to choose.</p>}
            <div ref={entry} hidden={choices}>
                <ResponseField item={item} submit={respond}/>
            </div>
            {choices && <Options options={item.options} target submit={respond}/>}
            <div className="gl-actions">
                <button className="ll-link" type="button" aria-pressed={choices} onClick={() => {
                    setChoices(!choices);
                    setSeen(true);
                }}>{choices ? <><PenLine size={17}/> Type my answer</> : <><ListChecks size={18}/> Show choices</>}</button>
                <button className="ll-link" type="button" onClick={() => respond('')}><Eye size={18}/> Show answer</button>
            </div>
        </>}
    </article>;
}
