import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, ChevronLeft, RotateCcw } from 'lucide-react';
import { useProgress } from '../../context/ProgressContext';
import { Line, Listen } from '../Elements';
import { StepTitle, ModelLine } from '../lessons/Shared';
import { stopExample } from '../courseAudio';
import { Message } from './Message';

function Turn({ group, item, onFirst, next, last }) {
    const [options, showOptions] = useState(false);
    const [hint, setHint] = useState(false);
    const [misses, setMisses] = useState([]);
    const [outcome,setOutcome] = useState(null);
    const choices = useRef(null);
    const feedback = useRef(null);
    const solved = outcome === 'matched' || outcome === 'shown';

    useEffect(()=>{
        if (outcome) {
            feedback.current.focus({preventScroll:true});
            feedback.current.scrollIntoView({block:'nearest'});
        } else if (options) {
            const first = choices.current.querySelector('.ll-choice:not(:disabled)');
            first.focus({preventScroll:true});
            first.scrollIntoView({block:'nearest'});
        }
    },[outcome,options]);

    function respond(option) {
        stopExample();
        const correct = option === item.answer;
        if (!misses.length) onFirst(hint || !option ? 'assisted' : correct ? 'matched' : 'missed');
        if (option && !correct) setMisses([...misses,option]);
        setOutcome(!option ? 'shown' : correct ? 'matched' : 'missed');
    }

    return <section className="ll-panel gl-page">
        <p className="ll-kicker">{group}</p>
        <StepTitle>What do they mean?</StepTitle>
        <p>{item.scene}</p>
        <div className="gl-models">
            <Message item={item} expanded={hint || solved} reveal={()=>setHint(true)}/>
        </div>
        {!options && !solved && <>
            <p>Try saying it another way in French. Then choose the message that keeps the meaning.</p>
            <button type="button" className="ll-btn" onClick={()=>showOptions(true)}>Show choices <ArrowRight size={18}/></button>
        </>}
        {options && !outcome && <div className="ll-options" ref={choices}>
            {item.options.map((option,i)=><div key={option} className="fu-choice">
                <button type="button" className="ll-choice" onClick={()=>respond(option)} disabled={misses.includes(option)}>
                    <b aria-hidden="true">{i+1}</b><Line interactive={false}>{option}</Line>
                </button>
                <Listen text={option} compact/>
            </div>)}
        </div>}
        {outcome && <div tabIndex={-1} ref={feedback} className="fu-feedback" data-state={outcome}>
            {solved ? <>
                <p className="ll-kicker">{outcome==='shown' ? 'One way to say it' : <><Check size={18}/> Same meaning</>}</p>
                <ModelLine text={item.answer}/>
                <p>{item.note}</p>
                <button className="ll-btn" type="button" onClick={next}>
                    {last ? 'See results' : 'Next message'} <ArrowRight size={18}/>
                </button>
            </> : <>
                <p className="ll-kicker">That changes the message</p>
                <ModelLine text={misses.at(-1)}/>
                <p>Compare the key phrase with this clue.</p>
                <ModelLine text={item.standard} meaning={item.meaning}/>
                <button className="ll-btn" type="button" onClick={()=>setOutcome(null)}><RotateCcw size={17}/> Try again</button>
            </>}
        </div>}
        {!solved && <button className="ll-link" type="button" onClick={()=>respond(null)}>Show a model answer</button>}
    </section>;
}

export default function Round({ set, regional, cards, leave, replay }) {
    const { addXP } = useProgress();
    const [step, setStep] = useState(0);
    const [results, setResults] = useState([]);
    const matched = results.filter(value=>value==='matched').length;
    const missed = results.filter(value=>value==='missed').length;
    const assisted = results.length - matched - missed;
    const item = cards[step];
    function first(value) {
        setResults([...results,value]);
        if (!regional && value==='matched') addXP(5);
    }
    function next() {
        stopExample();
        if (regional && step===cards.length-1 && matched) addXP(matched*10);
        setStep(step+1);
    }
    return <div className="ll-session fu-round">
        <div className="ll-row ll-session-nav">
            <button className="ll-link" type="button" onClick={leave}><ChevronLeft size={17}/> Word list</button>
            {item && <span className="ll-subtle">Message {step+1} of {cards.length}</span>}
        </div>
        <h1 className="sr-only">{set.title}</h1>
        {item ? <Turn key={item.id} group={set.groups.find(group=>group.id===item.category).title}
            item={item} onFirst={first} next={next} last={step===cards.length-1}/> :
            <section className="ll-panel gl-page">
                <p className="ll-kicker">{set.title} · Round complete</p>
                <StepTitle>{matched} of {cards.length} matched on the first choice</StepTitle>
                {missed > 0 && <p>You chose a different meaning first on {missed} {missed===1?'message':'messages'}.</p>}
                {assisted > 0 && <p>You used a hint or model before choosing on {assisted} {assisted===1?'message':'messages'}.</p>}
                <p className="ll-subtle">These results describe choices in this round. Try passing one of the messages on without seeing the options.</p>
                <div className="ll-row">
                    <button className="ll-btn" type="button" onClick={replay}>Play again <RotateCcw size={18}/></button>
                    <button className="ll-btn secondary" type="button" onClick={leave}>Browse words</button>
                </div>
                <div className="gl-models">{cards.map((entry,i)=><ModelLine key={entry.id}
                    text={entry.answer} meaning={results[i]==='matched'?'First choice matched' :
                        results[i]==='missed'?'First choice changed the meaning':'With a hint or model'}/>)}</div>
            </section>}
        <p className="ll-subtle fu-voice">One synthetic French voice reads the examples. {regional ?
            'It doesn’t model local accents.' : 'For chat abbreviations, you hear a full phrase.'}</p>
    </div>;
}
