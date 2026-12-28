import { stopExample } from './courseAudio';
import { useEffect, useRef, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ArrowRight, Bookmark, ChevronLeft, MapPin, RotateCcw } from 'lucide-react';
import { useLearner } from './useLearner';
import { readingFocus, readingLabels } from './reading';
import { modes, planMix, record } from './model';
import { practicePlan } from './course';
import { LensSwitch, Line, Listen } from './Elements';
import Exercise from './components/Exercise';
import { CardReason } from './components/MixPlan';
import { Feedback, Summary } from './components/Results';
import './session.css';

const extra = { saved:'Saved cards', errors:'Revisit mistakes' };

function Study({ unit, start }) {
    return <div className="ll-panel ll-study">
        <span className="ll-kicker"><MapPin size={16}/> {unit.level} · Mission</span>
        <h1>{unit.title}</h1>
        <p>{unit.goal}</p>
        <button className="ll-btn" type="button" onClick={start}>Start mission <ArrowRight size={18}/></button>
        <h2>Words to know</h2>
        <div className="ll-terms">
            {unit.words.map(([word,meaning]) => <div key={word}>
                <div><b><Line>{word}</Line></b><p>{meaning}</p></div><Listen compact text={word}/>
            </div>)}
        </div>
        <h2>Try saying these</h2>
        {unit.lines.map(([text,meaning]) => <div className="ll-example" key={text}>
            <div><b><Line>{text}</Line></b><p>{meaning}</p></div>
            <Listen compact text={text}/>
        </div>)}
        <button type="button" onClick={start} className="ll-btn">Ready to practise <ArrowRight size={18}/></button>
    </div>;
}

function Empty({ mode, restart }) {
    const { profile, course } = useLearner();
    const next = course.reviewBank.map(item => profile.records[item.id]?.srs.dueDate).filter(Boolean).sort((a,b)=>a-b)[0];
    const title = { saved:'No saved cards yet', errors:'All caught up', review:'Nothing due yet' }[mode];
    return <div className="ll-panel ll-check">
        <h1>{title || 'Activity unavailable'}</h1>
        {mode==='saved' ? <p>Use the bookmark on a practice card to save it for later.</p> :
            mode==='review' && next ? <>
                <p>Next scheduled review · {new Date(next).toLocaleString()}</p>
                <button className="ll-link" type="button" onClick={restart}><RotateCcw size={16}/> Check again</button>
            </> : <p>Choose an activity to build your next session.</p>}
        <Link className="ll-btn" to="/practice">Choose practice <ArrowRight size={18}/></Link>
    </div>;
}

function Round({ mode, unit, restart, fixed }) {
    const { course, profile, update, language } = useLearner();
    const [mix, setMix] = useState(() => mode==='mixed' ? planMix(profile,course.reviewBank,{fixed}) : null);
    const [queue, setQueue] = useState(() => mix ? mix.steps.map(s=>s.item) : practicePlan(course, profile, mode, unit?.id));
    const [intro, setIntro] = useState(Boolean(unit));
    const [results, setResults] = useState([]);
    const [result, setResult] = useState(null);
    const [startStage, setStartStage] = useState(profile.highest);
    const [untimed, setUntimed] = useState(() => !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
    const step = results.length;
    const item = queue[step];
    const current = course.units.find(u => u.id===item?.unit);
    const saved = profile.saved.includes(item?.id);
    const header = useRef(null);
    const focus = item?.kind==='read' && readingFocus(item);
    const situation = current?.title ?? item?.episode;
    const modeTitle = unit?.title ?? extra[mode] ?? modes[mode]?.[0];

    useEffect(() => {
        if (!intro) {
            header.current?.focus({ preventScroll:true });
            window.scrollTo(0,0);
        }
    }, [intro, step]);

    function finish(answer) {
        if (result) return;
        update(p => {
            const changed = record(p, answer.item, { ...answer, review: mode === 'review' });
            if (step+1!==queue.length) return changed;
            const completed = unit ? { ...changed.completed, [unit.id]:Date.now() } : changed.completed;
            return { ...changed, completed, sessions:changed.sessions+1 };
        });
        setResult(answer);
    }

    function next() {
        stopExample();
        setResults([...results,result]);
        setResult(null);
    }

    function retry(items) {
        setMix(null);
        setStartStage(profile.highest);
        setQueue(items.map(r => course.index[r.item.id]));
        setResults([]);
        setResult(null);
    }

    function bookmark() {
        update(p => ({ ...p, saved: saved ? p.saved.filter(id => id!==item.id) : [...p.saved, item.id] }));
    }
    if (!queue.length) return <Empty mode={mode} restart={restart}/>;
    if (intro) return <Study unit={unit} start={() => setIntro(false)}/>;
    if (!item) return <Summary unit={unit} results={results} startStage={startStage} retry={retry} restart={restart}/>;
    return <div className="ll-panel ll-round" data-card={item.id}>
        <div className="ll-round-top">
            <div>
                <span className="ll-kicker">{language.name} · {item.level} · {step+1} of {queue.length}</span>
                <h1 tabIndex={-1} ref={header}>{modeTitle}</h1>
            </div>
            <button className="ll-icon" type="button" aria-pressed={saved} title="Save for later"
                aria-label={saved ? 'Remove saved card' : 'Save for later'} onClick={bookmark}>
                <Bookmark size={20} fill={saved ? 'currentColor' : 'none'}/>
            </button>
        </div>
        <progress max={queue.length} value={step+Number(!!result)} aria-label="Session progress"/>
        <div className="ll-context">{unit || ['mixed','review','saved','errors'].includes(mode) ? modes[item.kind][0]+' · ' : ''}
            {situation}{focus && readingLabels[focus]!==situation && ' · '+readingLabels[focus]}
            {item.turn !== undefined && ' · Turn '+(item.turn+1)+' of 2'}</div>
        {mix && !result && <CardReason key={'reason-'+item.id} mix={mix} step={step}/>}
        {result ? <Feedback result={result} advance={next} last={step+1===queue.length}/> :
            <Exercise key={item.id} original={item} finish={finish} falling={mode==='falling'}
                untimed={untimed} slowDown={() => setUntimed(true)}/>}
    </div>;
}

export default function Session() {
    const { course } = useLearner();
    const { unitId, mode } = useParams();
    const [params] = useSearchParams();
    const fixed = mode==='mixed' && params.get('range')==='selected';
    const [round, setRound] = useState(0);
    const unit = course.units.find(u => u.id===unitId);
    return <div className="ll-session">
        <div className="ll-row ll-spread ll-session-nav">
            <Link to={unit ? '/' : '/practice'} className="ll-link"><ChevronLeft size={18}/>{unit ? 'World' : 'Activities'}</Link>
            <LensSwitch/>
        </div>
        <Round key={round+'-'+fixed} fixed={fixed} unit={unit} mode={unit ? 'mission' : mode} restart={() => setRound(r => r+1)}/>
    </div>;
}
