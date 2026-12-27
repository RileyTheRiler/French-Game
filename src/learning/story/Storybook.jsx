import { useEffect, useRef, useState } from 'react';
import { Link, Navigate, useLocation, useNavigate, useParams } from 'react-router-dom';
import { ArrowRight, BookOpen, Check, ChevronDown, ChevronLeft, Footprints, Languages, RefreshCw } from 'lucide-react';
import { useLearner } from '../useLearner';
import { levels, record, growth, situationHandled, stages } from '../model';
import { stopExample } from '../courseAudio';
import { LensSwitch, Line, Listen } from '../Elements';
import Exercise from '../components/Exercise';
import { Feedback } from '../components/Results';
import Backdrop, { SymbolMark } from './Backdrop';
import Retell from './Retell';
import '../session.css';
import './story.css';

function SpokenLine({ text }) {
    return <div className="ll-passage"><div><Line>{text}</Line></div><Listen compact text={text}/></div>;
}

function Fork({ chapter, choose }) {
    const { inspect } = useLearner();
    const [translations, setTranslations] = useState(false);
    return <div className="ll-question">
        <h2>Which path will you take?</h2>
        <p>Both choices work. Your decision changes the next scene.</p>
        {inspect && <p className="ll-notice">Inspect a word, then switch off Word sounds to choose.</p>}
        {chapter.routes.map((route,i) => <div key={i} className="story-fork">
            <button type="button" className="ll-choice" onClick={() => choose(i)}>
                <b><SymbolMark symbol={chapter.symbols[i]}/></b>
                <span><Line interactive={false}>{route.action}</Line>{translations && <small>{route.gloss}</small>}</span>
                <ArrowRight size={18}/>
            </button>
            <Listen compact text={route.action}/>
        </div>)}
        <button type="button" className="ll-link" aria-expanded={translations} onClick={() => setTranslations(!translations)}>
            <Languages size={17}/> {translations ? 'Hide translations' : 'Translate the paths'}
        </button>
    </div>;
}

function Ending({ chapter, index, choice, replay, startStage }) {
    const { course, profile, lang } = useLearner();
    const next = course.book[index+1];
    const grew = profile.highest>startStage;
    const stage = stages[profile.highest];
    const mission = course.units.find(unit => unit.id === chapter.mission);
    const done = situationHandled(growth(profile,index+1).perUnit[chapter.unit]);
    return <div className="story-end">
        {!next && <div className="story-carried">
            <span className="ll-label">Your ending</span>
            <SpokenLine text={chapter.routes[choice].next}/>
        </div>}
        <SpokenLine text={chapter.close}/>
        <Retell events={chapter.routes[choice].events}/>
        <div className="story-continue">
            {done ? <strong className="ll-kicker"><Check size={18}/> One {chapter.level} situation handled</strong> :
                <p className="ll-subtle">You reached the ending. Solve the four language tasks independently to count this chapter toward growth.</p>}
            {grew && <Link className="ll-btn" to="/"><Footprints size={19}/>
                New stage · {stage.name} · Explore {stage.place.toLowerCase()}</Link>}
            {!profile.highest && done && <p className="ll-subtle">
                This chapter counts toward A1. <Link to="/">Find five objects in the playroom</Link> to take your first steps.
            </p>}
            {next && <Link className="ll-btn" to={'/story/'+next.level} state={{ from:chapter.level, choice, lang }}>
                Next chapter · {next.level} <ArrowRight size={18}/></Link>}
            <Link to={'/mission/'+chapter.mission} className={'ll-btn'+(next?' secondary':'')}>{chapter.level} mission · {mission.title}</Link>
            <button type="button" onClick={replay} className="ll-link"><RefreshCw size={17}/> Try the other path</button>
        </div>
    </div>;
}

function Chapter({ chapter, index, replay }) {
    const { course, lang, profile, update } = useLearner();
    const [startStage] = useState(profile.highest);
    const { state } = useLocation();
    const [step, setStep] = useState(0);
    const [choice, setChoice] = useState(null);
    const [result, setResult] = useState(null);
    const heading = useRef(null);
    const route = chapter.routes[choice];
    const previous = course.book[index-1];
    const carried = previous && state?.from === previous.level && state.lang===lang &&
        previous.routes[state.choice]?.next;
    const card = [chapter.reading, null, route?.reply, chapter.build, chapter.echo][step];
    const beats = ['The clue', 'Your decision', 'In conversation', 'What happened', 'From memory', 'The ending'];

    useEffect(() => {
        heading.current?.focus({ preventScroll:true });
        window.scrollTo(0,0);
        return () => stopExample();
    }, [step]);

    function advance() {
        setResult(null);
        setStep(s => s+1);
    }
    function answer(response) {
        update(profile => record(profile, response.item, response));
        setResult(response);
    }
    return <div className="story-layout">
        <div className="story-heading">
            <span className="ll-kicker"><BookOpen size={17}/> The Paper Bird · Chapter {index+1} of 6</span>
            <h1 tabIndex={-1} ref={heading}>{chapter.title}</h1>
        </div>
        <Backdrop index={index} chapter={chapter} step={step} choice={choice}/>
        <section className="story-page ll-panel" aria-label="Story page" data-scene={step} data-card={card?.id}>
            <div className="story-heading-row">
                <span className="ll-kicker" aria-live="polite">{beats[step]}</span>
                <span>{step+1} / 6</span>
            </div>
            {result ? <Feedback result={result} advance={advance} last={false}/> :
                step===1 ? <Fork chapter={chapter} choose={i => { setChoice(i); advance(); }}/> :
                step===5 ? <Ending chapter={chapter} index={index} choice={choice} replay={replay} startStage={startStage}/> :
                <>
                    {step===0 && carried && <div className="story-carried">
                        <span className="ll-label">From your last choice</span><SpokenLine text={carried}/>
                    </div>}
                    {step===2 && <p className="story-chosen"><SymbolMark symbol={chapter.symbols[choice]}/><Line>{route.action}</Line></p>}
                    {step===3 && <SpokenLine text={route.result}/>}
                    <Exercise key={card.id} original={card} finish={answer}/>
                </>}
        </section>
    </div>;
}

export default function Storybook() {
    const { course, profile } = useLearner();
    const { level } = useParams();
    const navigate = useNavigate();
    const [play, setPlay] = useState(0);
    const index = levels.indexOf(level);
    if (index<0) return <Navigate replace to={'/story/'+profile.level}/>;
    return <div className="ll-session ll-book">
        <div className="ll-row ll-spread ll-session-nav">
            <Link to="/" className="ll-link"><ChevronLeft size={18}/> World</Link>
            <div className="story-tools">
                <label className="story-selector">
                    <span aria-hidden="true">{level}<span> · {index+1}. {course.book[index].title}</span></span>
                    <ChevronDown size={16} aria-hidden="true"/>
                    <select value={level} aria-label="Story chapter" onChange={e => navigate('/story/'+e.target.value)}>
                        {course.book.map((item,i) => <option key={item.level} value={item.level}>
                            {item.level} · {i+1}. {item.title}</option>)}
                    </select>
                </label>
                <LensSwitch/>
            </div>
        </div>
        <Chapter key={level+play} chapter={course.book[index]} index={index} replay={() => setPlay(p=>p+1)}/>
    </div>;
}
