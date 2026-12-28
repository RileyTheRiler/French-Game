import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, BookOpen, BriefcaseBusiness, Check, ChevronLeft, ChevronRight, ClipboardList, Eye,
    HeartPulse, Laptop, Mail, MessageSquare, Scale } from 'lucide-react';
import { useLearner } from '../useLearner';
import { LensSwitch, Line } from '../Elements';
import { ModelLine, StepTitle } from '../lessons/Shared';
import { stopExample } from '../courseAudio';
import Resident from '../town/Resident';
import Decisions from './Decisions';
import { cases } from './content';
import '../session.css';
import '../lessons/lessons.css';
import './work.css';

const icons = { business:BriefcaseBusiness, tech:Laptop, medical:HeartPulse, legal:Scale };

function Contents({ legacy, jobs }) {
    const { language } = useLearner();
    const title = useRef(null);
    useEffect(() => {
        title.current.focus({preventScroll:true});
        window.scrollTo(0,0);
    },[]);
    return <div className="gl-index wk-index">
        <Link className="ll-link" to={legacy ? '/french' : '/practice'}>
            <ChevronLeft size={18}/>{legacy ? 'French collection' : 'Practice'}
        </Link>
        <header className="gl-heading">
            <div>
                <p className="ll-kicker"><BriefcaseBusiness size={18}/> {language.name} · Behind the festival</p>
                <h1 tabIndex="-1" ref={title}>{legacy ? 'Professional Suite' : 'At work'}</h1>
                <p>Write to a team, then talk through a decision. Every message and meeting is a simulation.</p>
            </div>
            <div className="wk-art" aria-hidden="true">
                <div><i/><i/><i/></div><span/><Check size={30}/>
            </div>
        </header>
        <div className="gl-topics">
            {jobs.map(job => {
                const Icon = icons[job.id];
                return <Link key={job.id} to={'?case=' + job.id} className="ll-panel gl-topic" aria-label={job.title}>
                    <span className="gl-symbol"><Icon size={25}/></span>
                    <span className="gl-copy">
                        <span className="ll-label">{job.title}</span>
                        <strong>{job.name}</strong>
                        <span className="ll-subtle">{job.description}</span>
                    </span>
                    <ChevronRight className="gl-chevron" size={20}/>
                </Link>;
            })}
        </div>
        <p className="ll-subtle wk-note">Try a reply before opening the choices. Feedback covers the details, tone and purpose of this request. Other wording can work.</p>
    </div>;
}

function Speaker({ job }) {
    return <div className="wk-speaker">
        <div className="wk-face"><Resident person={job.speaker} portrait/></div>
        <div><strong><Line>{job.speaker.name}</Line></strong><p>{job.role}</p></div>
    </div>;
}

function CaseFile({ job }) {
    return <article className="ll-panel gl-page">
        <p className="ll-label">Festival assignment</p>
        <StepTitle>What needs to happen?</StepTitle>
        <Speaker job={job}/>
        <p>{job.situation}</p>
        <div className="wk-tasks">
            {[
                ['words',BookOpen,'Vocabulary','Recall five useful terms'],
                ['email',Mail,'Email builder','Choose four lines for your reader'],
                ['meeting',MessageSquare,'Meeting simulator','Try a spoken reply before you choose']
            ].map(([task,Icon,name,detail]) =>
                <Link to={'?case=' + job.id + '&task=' + task} key={task} aria-label={name}>
                    <Icon size={24}/><span><b>{name}</b><small>{detail}</small></span><ChevronRight size={18}/>
                </Link>)}
        </div>
        <p className="ll-subtle">Play in any order. Nothing is sent to anyone.</p>
    </article>;
}

function Vocabulary({ job }) {
    const [revealed, setRevealed] = useState([]);
    const showing = revealed.length === job.words.length;
    return <article className="ll-panel gl-page">
        <p className="ll-label">Vocabulary</p>
        <StepTitle>Can you say it?</StepTitle>
        <p>Try each term from memory, then listen to one way to use it.</p>
        <div className="wk-words">
            {job.words.map(({ term, meaning, example },i) => {
                const shown = revealed.includes(term);
                return <div key={term}>
                    <button className="wk-word" aria-expanded={shown} aria-controls={'wk-example-'+i}
                        onClick={() => {
                            stopExample();
                            setRevealed(shown ? revealed.filter(word => word !== term) : [...revealed,term]);
                        }}><span>{meaning}</span>{shown ? 'Hide' : 'Reveal'} <Eye size={17}/></button>
                    <div id={'wk-example-'+i} hidden={!shown}>
                        {shown && <><ModelLine text={term}/><ModelLine text={example}/></>}
                    </div>
                </div>;
            })}
        </div>
        <div className="gl-actions">
            <button type="button" className="ll-link" onClick={() => {
                stopExample();
                setRevealed(showing ? [] : job.words.map(row=>row.term));
            }}>{showing ? 'Hide all terms' : 'Reveal all terms'}</button>
            <Link to={'?case='+job.id+'&task=email'} className="ll-btn">Build the email <ArrowRight size={17}/></Link>
        </div>
    </article>;
}

function Assignment({ job, task, legacy, reward }) {
    const exercise = task === 'email' || task === 'meeting';
    useEffect(() => () => stopExample(),[]);
    return <div className={'gl-lesson' + (exercise ? ' wk-wide' : '')}>
        <div className="gl-top">
            <Link className="ll-link" to={task ? '?case=' + job.id : '?'}>
                <ChevronLeft size={18}/>{task ? 'Case file' : 'All assignments'}
            </Link>
            {!legacy && <LensSwitch/>}
        </div>
        <div className="wk-title"><ClipboardList size={23}/>{job.title}</div>
        <h1>{job.name}</h1>
        {exercise ? <Decisions job={job} meeting={task === 'meeting'} reward={reward} legacy={legacy} speaker={<Speaker job={job}/>}/> :
            task === 'words' ? <Vocabulary job={job}/> : <CaseFile job={job}/>}
    </div>;
}

export default function Work({ legacy, reward }) {
    const [params] = useSearchParams();
    const { lang } = useLearner();
    const jobs = cases[lang];
    const job = jobs.find(row => row.id === params.get('case'));
    const view = params.get('task');
    const task = ['words','email','meeting'].includes(view) ? view : null;
    return <div className="gl-book" data-explicit-words="">
        {job ? <Assignment key={job.id+task} job={job} task={task} legacy={legacy} reward={reward}/> :
            <Contents legacy={legacy} jobs={jobs}/>}
    </div>;
}
