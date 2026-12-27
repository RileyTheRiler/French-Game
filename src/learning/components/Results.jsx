import Reread from './Reread';
import SpellingNote from './SpellingNote';
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Compass, Info, RefreshCw } from 'lucide-react';
import Explanation from '../../pronunciation/Explanation';
import { useLearner } from '../useLearner';
import { Line, Listen } from '../Elements';
import { stages } from '../model';
import { Character } from '../world/Avatar';

const reasonLabels = {
    self: 'Speaking practice saved',
    hint: 'Hint used',
    transcript: 'Transcript used',
    time: 'Practised after landing',
    compare: 'Compare your wording',
    reveal: 'Read the model'
};

export function Feedback({ result, advance, last }) {
    const { lang } = useLearner();
    const { item, input, match, assisted, correct, reason } = result;
    const target = !item.options || item.targetOptions;
    const model = item.text?.includes('___') ?
        item.text.replace('___',item.answer) : item.answer;
    const button = useRef();
    const label = assisted ? reasonLabels[reason] : correct ? 'That’s right' :
        match==='accent' ? 'Check the spelling' : 'One to revisit';
    useEffect(() => {
        button.current?.focus({ preventScroll:true });
        button.current?.scrollIntoView?.({ block: 'nearest' });
    }, []);
    return <div className="ll-feedback" data-result={assisted ? 'guided' : correct ? 'correct' : 'missed'}>
        <div role="status">
            <div className="ll-feedback-title">
                {correct && !assisted ? <Check size={25}/> : <Info size={23}/>}
                <h2>{label}</h2>
            </div>
            {input && !correct && <p className="ll-reply"><strong>Your answer</strong> {target ? <Line>{input}</Line> : input}</p>}
            {item.kind==='listen' && <p className="ll-heard"><Line>{item.text}</Line> <Listen text={item.text} compact/></p>}
            {item.kind==='story' && <p><Line>{item.scene}</Line></p>}
            <div className="ll-solution">{target ? <><p><Line>{model}</Line></p><Listen text={model} compact/></> : <p>{model}</p>}</div>
            {target && <SpellingNote response={result}/>}
            {item.meaning && <p>{item.meaning}</p>}
            {item.why && <p><Explanation item={item} lang={lang}/></p>}
            {assisted && <p className="ll-subtle">{reason==='compare' ?
                'Other translations may be valid. Compare your message with the model, then try it again later.' :
                'Guided practice is saved separately from independent answers.'}</p>}
        </div>
        {item.kind==='read' && <Reread key={item.id} item={item}/>}
        <button type="button" ref={button} className="ll-btn" onClick={advance}>{last ? 'See results' : 'Next'} <ArrowRight size={18}/></button>
    </div>;
}

export function Summary({ unit, results, startStage, retry, restart }) {
    const { profile, language } = useLearner();
    const independent = results.filter(r => !r.assisted);
    const correct = independent.filter(r => r.correct);
    const repeats = results.filter(r => r.reason!=='self' && (r.assisted || !r.correct));
    const stage = stages[profile.highest];
    const grew = profile.highest>startStage;
    return <div className="ll-panel ll-summary">
        <div className="ll-portrait"><Character portrait stage={profile.highest}/></div>
        <span className="ll-kicker">{language.name} · Session complete</span>
        <h1>{grew ? 'New stage · '+stage.name : 'Practice complete'}</h1>
        {grew && <p>{stage.freedom}</p>}
        {independent.length>0 &&
            <p><strong>{correct.length} of {independent.length}</strong> independent answers correct.</p>}
        {independent.length<results.length && <p>{results.length-independent.length} guided or self-assessed.</p>}
        <p className="ll-subtle">An early retry keeps your next check in place. Missed cards return in 10 minutes. Guided cards return within 30 minutes.</p>
        <div className="ll-row">
            {repeats.length>0 && <button type="button" className="ll-btn" onClick={() => retry(repeats)}><RefreshCw size={18}/> Retry {repeats.length}</button>}
            <Link className={'ll-btn'+(grew ? '' : ' secondary')} to="/"><Compass size={18}/> {grew ? 'Explore '+stage.place.toLowerCase() : 'My world'}</Link>
            <button className="ll-btn secondary" type="button" onClick={restart}>Another round</button>
        </div>
        {unit && <Link className="ll-link" to={'/messages/'+unit.id}>Use it in a festival message <ArrowRight size={17}/></Link>}
        <Link className="ll-link" to="/progress">Review progress <ArrowRight size={17}/></Link>
    </div>;
}
