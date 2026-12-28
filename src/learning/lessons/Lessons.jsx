import { useState, useEffect, useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, BookOpen, ChevronLeft, ChevronRight, CircleHelp, LampDesk, Lightbulb,
    MessageCircle, MessagesSquare, PenLine, School, Speech, Tags } from 'lucide-react';
import { useLearner } from '../useLearner';
import { stopExample } from '../courseAudio';
import { LensSwitch } from '../Elements';
import Explanation from '../../pronunciation/Explanation';
import { lessonBooks, topicSlugs } from './library';
import { ModelLine, StepTitle } from './Shared';
import PracticeForm from './PracticeForm';
import MessageTask from './MessageTask';
import '../session.css';
import './lessons.css';

const icons = { articles:Tags, identity:Speech, present:PenLine, questions:CircleHelp, relatives:MessagesSquare, subjunctive:MessageCircle };
const titleFor = type => type === 'advanced' ? 'Grammar Deep Dive' : 'Grammar lessons';

function Contents({ lessons, legacy }) {
    const { language } = useLearner();
    const heading = useRef(null);
    useEffect(() => {
        heading.current.focus({ preventScroll:true });
        window.scrollTo(0,0);
    },[]);
    return <div className="gl-index">
        <Link className="ll-link" to={legacy ? '/french' : '/practice'}>
            <ChevronLeft size={18}/>{legacy ? 'French collection' : 'Practice'}
        </Link>
        <header className="gl-heading">
            <div>
                <p className="ll-kicker"><BookOpen size={18}/> {language.name} · Form and meaning</p>
                <h1 tabIndex="-1" ref={heading}>{titleFor(legacy)}</h1>
                <p>Listen to an example, try a form from memory, then use it in a message.</p>
            </div>
            <div className="gl-sticker" aria-hidden="true">
                <span/><span/><LampDesk size={60} strokeWidth={1.6}/>
            </div>
        </header>
        <div className="gl-topics">
            {lessons.map(lesson => {
                const topic = topicSlugs[lesson.id];
                const Icon = icons[topic];
                return <Link key={topic} className="ll-panel gl-topic" to={'?topic=' + topic} aria-label={lesson.title}>
                    <span className="gl-symbol"><Icon size={25}/></span>
                    <span className="gl-copy">
                        <span className="ll-label">{lesson.difficulty ?? (lesson.level === 1 ? 'First steps' : 'Everyday use')}</span>
                        <strong>{lesson.title}</strong>
                        <span className="ll-subtle">{lesson.description}</span>
                    </span>
                    <ChevronRight className="gl-chevron" size={20}/>
                </Link>;
            })}
        </div>
        <div className="gl-links">
            {legacy ? <>
                {legacy === 'advanced' ?
                    <Link className="ll-link" to="/learn/grammar"><School size={18}/> Foundational lessons</Link> :
                    <Link className="ll-link" to="/grammar-deep-dive"><BookOpen size={18}/> Grammar Deep Dive</Link>}
                <Link className="ll-link" to="/game/grammar">Grammar Drill <ArrowRight size={17}/></Link>
            </> : <>
                <Link className="ll-link" to="/practice/grammar">Practise at my level <ArrowRight size={17}/></Link>
                <Link className="ll-link" to="/evidence"><Lightbulb size={18}/> How practice works</Link>
            </>}
        </div>
    </div>;
}

function Reader({ lesson, index, go }) {
    const { lang } = useLearner();
    const section = lesson.sections[index];
    const end = index === lesson.sections.length - 1;
    return <article className="ll-panel gl-page">
        <p className="ll-label">Examples · {index + 1} of {lesson.sections.length}</p>
        <StepTitle>{section.title}</StepTitle>
        <p><Explanation item={section.rule} lang={lang}/></p>
        <div className="gl-models">
            {section.examples.map(([phrase, meaning]) => <ModelLine key={phrase} text={phrase} meaning={meaning}/>)}
        </div>
        {section.tip && <div className="gl-tip"><Lightbulb size={21}/><p><Explanation item={section.tip} lang={lang}/></p></div>}
        <div className="gl-actions">
            {index ? <button className="ll-link" type="button" onClick={() => go(index - 1)}><ChevronLeft size={17}/> Previous</button> :
                <Link to="?" className="ll-link">Other topics</Link>}
            <button type="button" className="ll-btn" onClick={() => go(index + 1)}>
                {end ? 'Practise the forms' : 'Next section'} <ArrowRight size={18}/>
            </button>
        </div>
    </article>;
}

function Lesson({ lesson, legacy, onComplete }) {
    const [page, setPage] = useState(0);
    const [answers, setAnswers] = useState([]);
    const quiz = page - lesson.sections.length;
    const message = quiz === lesson.quiz.length;
    const slug = topicSlugs[lesson.id];
    const Icon = icons[slug];
    useEffect(() => () => stopExample(), []);
    function go(to) {
        stopExample();
        setPage(to);
    }
    function next(result) {
        setAnswers(previous => [...previous, result]);
        go(page + 1);
    }
    function restart() {
        setAnswers([]);
        go(0);
    }
    return <section className="gl-lesson">
        <div className="gl-top">
            <Link className="ll-link" to="?"><ChevronLeft size={18}/>{titleFor(legacy)}</Link>
            {!legacy && <LensSwitch/>}
        </div>
        <h1><span className="gl-symbol"><Icon size={25}/></span>{lesson.title}</h1>
        <ol className="gl-route" aria-label="Lesson steps">
            {['Examples', 'Practice', 'Message'].map((label, index) =>
                <li aria-current={index === (quiz < 0 ? 0 : message ? 2 : 1) ? 'step' : undefined} key={label}>{label}</li>)}
        </ol>
        {quiz < 0 ? <Reader key={page} lesson={lesson} index={page} go={go}/> :
            message ? <MessageTask task={lesson.transfer} answers={answers} restart={restart} legacy={legacy} onComplete={onComplete}/> :
            <PracticeForm key={page} item={lesson.quiz[quiz]} number={quiz + 1} total={lesson.quiz.length} next={next}/>}
    </section>;
}

export default function Lessons({ legacy, onComplete }) {
    const { lang } = useLearner();
    const [params] = useSearchParams();
    const list = lessonBooks[lang].filter(lesson => !legacy || Boolean(lesson.difficulty) === (legacy === 'advanced'));
    const selected = list.find(lesson => topicSlugs[lesson.id] === params.get('topic'));
    return <div data-explicit-words="" className="gl-book">
        {selected ? <Lesson key={selected.id} lesson={selected} legacy={legacy} onComplete={onComplete}/> :
            <Contents lessons={list} legacy={legacy}/>}
    </div>;
}
