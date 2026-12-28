import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { preferenceActivities } from '../data/preferenceActivities';
import './recognition.css';
import {
    Headphones, Eye, BookOpen, Compass, Timer, Coffee,
    Brain, MessageSquare, Calendar, Shuffle,
    ArrowLeft, ArrowRight, Check
} from 'lucide-react';
import { useProgress } from '../context/ProgressContext';

const QUESTIONS = [
    {
        id: 'modality',
        question: 'What would you like to practise first?',
        subtitle: 'You can use both kinds of practice.',
        options: [
            {
                id: 'audio',
                value: true,
                label: 'Listening & Speaking',
                icon: Headphones,
                description: 'I want to hear phrases and try saying them.',
            },
            {
                id: 'visual',
                value: false,
                label: 'Reading & Writing',
                icon: Eye,
                description: 'I want to read phrases and try writing them.',
            }
        ],
        field: 'preferAudio'
    },
    {
        id: 'structure',
        question: 'How would you like to choose activities?',
        subtitle: 'Choose a plan or explore the available topics.',
        options: [
            {
                id: 'structured',
                value: true,
                label: 'Structured Lessons',
                icon: BookOpen,
                description: 'Step-by-step curriculum with clear progression',
            },
            {
                id: 'exploration',
                value: false,
                label: 'Free Exploration',
                icon: Compass,
                description: 'Jump around topics based on interest',
            }
        ],
        field: 'preferStructured'
    },
    {
        id: 'pressure',
        question: 'How do you feel about timed challenges?',
        subtitle: 'Choose a timed or a self-paced shortcut.',
        options: [
            {
                id: 'pressure',
                value: true,
                label: 'Bring the Challenge',
                icon: Timer,
                description: 'Time limits keep me focused and motivated',
            },
            {
                id: 'relaxed',
                value: false,
                label: 'Keep It Relaxed',
                icon: Coffee,
                description: 'I prefer to take my time without pressure',
            }
        ],
        field: 'preferPressure'
    },
    {
        id: 'focus',
        question: 'Which area would you like to work on?',
        subtitle: 'Choose a focus for your practice plan.',
        options: [
            {
                id: 'grammar',
                value: true,
                label: 'Understanding Grammar',
                icon: Brain,
                description: 'I want to know the rules and patterns',
            },
            {
                id: 'vocabulary',
                value: false,
                label: 'Building Vocabulary',
                icon: MessageSquare,
                description: 'Give me words I can use right away',
            }
        ],
        field: 'preferGrammar'
    },
    {
        id: 'schedule',
        question: 'How would you like to study?',
        subtitle: 'Changing your weekly goal is optional.',
        options: [
            {
                id: 'daily',
                value: true,
                label: 'Daily Practice',
                icon: Calendar,
                description: 'I can commit to studying every day',
            },
            {
                id: 'flexible',
                value: false,
                label: 'Flexible Schedule',
                icon: Shuffle,
                description: 'A few times a week works better for me',
            }
        ],
        field: 'preferDaily'
    }
];

export default function LearningProfileQuiz() {
    const navigate=useNavigate();
    const {stats,setLearningProfile,updateWeeklyGoal}=useProgress();
    const [answers,setAnswers]=useState(()=>Object.fromEntries(
        QUESTIONS.map(q=>[q.field,stats.learningProfile?.[q.field]??null])
    ));
    const [setGoal,chooseGoal]=useState(false);
    const count=QUESTIONS.filter(q=>typeof answers[q.field]==='boolean').length;
    const complete=count===QUESTIONS.length;
    const sessions=answers.preferDaily?7:3;
    const shortcuts=preferenceActivities(answers);
    function save() {
        if(!complete) return;
        setLearningProfile(answers);
        if(setGoal) updateWeeklyGoal(sessions);
        navigate('/learn');
    }
    return <main className="rc-wrap" id="main-content" data-explicit-words="" tabIndex={-1}>
        <Link className="rc-link" to="/learn"><ArrowLeft size={17}/>Your practice plan</Link>
        <div>
            <h1>Your practice preferences</h1>
            <p>These choices add shortcuts to your French practice plan. You can change them at any time and all activities stay available.</p>
        </div>
        {QUESTIONS.map((question,index)=><section key={question.id} className="rc-card" aria-labelledby={'pick-'+question.id}>
            <div>
                <p className="rc-kicker">{index+1} of {QUESTIONS.length}</p>
                <h2 id={'pick-'+question.id}>{question.question}</h2>
                <p>{question.subtitle}</p>
            </div>
            <div className="rc-options rc-preferences">
                {question.options.map(option=>{
                    const selected=answers[question.field]===option.value;
                    return <button key={option.id} className="rc-choice" type="button" aria-pressed={selected}
                        onClick={()=>setAnswers(prev=>({...prev,[question.field]:option.value}))}>
                        <span><option.icon size={21}/>{selected&&<Check size={18}/>}</span>
                        <strong>{option.label}</strong>
                        <span>{option.description}</span>
                    </button>;
                })}
            </div>
        </section>)}
        <section className="rc-card">
            <h2>Your shortcuts</h2>
            <p role="status">{count} of {QUESTIONS.length} preferences chosen</p>
            {!!shortcuts.length&&<ul className="rc-links">
                {shortcuts.map(row=><li key={row.field}>{row.reason} <ArrowRight size={15}/> <b>{row.title}</b></li>)}
            </ul>}
            {typeof answers.preferDaily==='boolean'&&<label className="rc-opt">
                <input type="checkbox" checked={setGoal} onChange={event=>chooseGoal(event.target.checked)}/>
                <span>Also set my weekly practice goal to {sessions} sessions.</span>
            </label>}
            <button type="button" className="rc-btn" disabled={!complete} onClick={save}>Save preferences<ArrowRight size={17}/></button>
            <Link to="/learn" className="rc-link">Leave without saving</Link>
        </section>
    </main>;
}
