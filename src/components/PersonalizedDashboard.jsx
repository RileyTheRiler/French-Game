import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen, Mic, Zap } from 'lucide-react';
import { useLearningPath } from '../context/LearningPathContext';
import { useProgress } from '../context/ProgressContext';
import { useVocabulary } from '../context/VocabularyContext';
import { SpokenForm } from './FrenchForm';
import { preferenceActivities } from '../data/preferenceActivities';
import { topicName } from '../services/AdaptiveLearningEngine';
import ErrorHeatmap from './PersonalizedDashboard/ErrorHeatmap';

const panel = 'bg-slate-900 rounded-2xl border border-white/10 p-4 sm:p-6 min-w-0';
const link = 'inline-flex items-center gap-2 font-semibold text-teal-200 py-3 hover:underline';

const actions = [
    { icon:Mic, title:'Pronunciation coach', text:'Listen and compare your own voice.', path:'/pronunciation' },
    { icon:BookOpen, title:'Study session', text:'Review cards when they come due.', path:'/study-session' },
    { icon:Zap, title:'Daily Mix', text:'Combine several ways to practise.', path:'/game/daily-mix' }
];

function WordsToPolish({ vocabulary }) {
    const { stats } = useProgress();
    const words = vocabulary.map(word=>({
        word,
        misses: stats.errorPatterns?.[word.id]?.count || 0,
        flagged: stats.weakWords?.[word.id]?.strength < 80
    })).filter(r=>r.misses>0 || r.flagged).sort((a,b)=>b.misses-a.misses).slice(0,5);
    return <section className={panel} data-explicit-words="">
        <h2 className="text-xl font-bold mb-3">Words to revisit</h2>
        {words.length ? <ul>
            {words.map(({word,misses})=><li className="py-2 border-t border-white/10" key={word.id}>
                <SpokenForm text={word.french}/>
                <div className="flex flex-wrap gap-2 justify-between text-slate-200 text-sm break-words">
                    <span>{word.english}</span>
                    <span>{misses ? misses+(misses===1?' recorded miss':' recorded misses') : 'Flagged for practice'}</span>
                </div>
            </li>)}
        </ul> : <p className="text-slate-300">No words have been flagged in this collection yet.</p>}
        <Link className={link} to="/game/flashcards?focus=suggested">Review suggested cards <ArrowRight size={17}/></Link>
        <p className="text-slate-300 text-sm">Due words come first, then new ones. Within each group we prioritise topics to revisit and previous misses. Snoozed words stay out.</p>
    </section>;
}

export default function PersonalizedDashboard() {
    const { vocabulary } = useVocabulary();
    const { stats } = useProgress();
    const shortcuts = preferenceActivities(stats.learningProfile);
    const { skillProfile, milestones, insights } = useLearningPath();
    const { weakAreas, strongAreas, attempts, correct, totalWordsStudied, totalWords } = skillProfile;
    const available = new Set(vocabulary.map(word=>word.category || 'General'));
    return <main id="main-content" tabIndex={-1} className="max-w-5xl mx-auto p-4 sm:p-8 text-white space-y-6 pb-24">
        <header>
            <Link to="/french" className={link}><ArrowLeft size={17} aria-hidden="true"/> French collection</Link>
            <h1 className="text-3xl sm:text-4xl font-black mt-4 mb-2">Your practice plan</h1>
            <p className="text-slate-300">Suggestions from this device’s French collection. For a starting level, use the separate <Link to="/check-in" className="underline text-teal-200">course check</Link>.</p>
        </header>
        <section className={panel}>
            <h2 className="text-xl font-bold">Your shortcuts</h2>
            <p className="text-slate-300 text-sm mt-2">Pick activities you enjoy. Your practice results are tracked separately.</p>
            {shortcuts.length>0&&<div className="grid gap-3 sm:grid-cols-2 mt-4">
                {shortcuts.map(({title,to,reason})=><Link className="block rounded-xl p-4 bg-slate-800 hover:bg-slate-700" to={to} key={to}>
                    <span className="block text-slate-300 text-sm">{reason}</span>
                    <strong className="text-teal-200">{title}</strong>
                </Link>)}
            </div>}
            <Link to="/profile-quiz" className={link}>Practice preferences <ArrowRight size={17}/></Link>
        </section>
        <section className={panel}>
            <h2 className="text-xl font-bold">Your activity</h2>
            <dl className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[['Words tried',totalWordsStudied],['Words available',totalWords],['Topic attempts',attempts],['Marked positive',correct]]
                    .map(([label,count])=><div key={label}>
                        <dt className="text-sm text-slate-300">{label}</dt>
                        <dd className="text-2xl font-bold text-teal-200">{count}</dd>
                    </div>)}
            </dl>
            <div className="flex flex-wrap gap-x-6">
                <Link to="/mastery" className={link}>See vocabulary history <ArrowRight size={17}/></Link>
                <Link to="/placement" className={link}>French vocabulary check <ArrowRight size={17}/></Link>
            </div>
        </section>
        <div className="grid md:grid-cols-2 gap-6 items-start">
            <section className={panel}>
                <h2 className="text-xl font-bold mb-4">What to try</h2>
                {weakAreas.length>0 && <p className="mb-4 text-amber-100">Try again · {weakAreas.slice(0,3).map(topicName).join(', ')}</p>}
                {strongAreas.length>0 && <p className="mb-4 text-teal-200">Try a new context · {strongAreas.map(topicName).join(', ')}</p>}
                {insights.map(({title,message})=><div key={title} className="mt-3 rounded-xl bg-slate-800 p-4">
                    <h3 className="font-bold">{title}</h3>
                    <p className="text-slate-200 text-sm mt-1">{message}</p>
                </div>)}
            </section>
            <WordsToPolish vocabulary={vocabulary}/>
        </div>
        <ErrorHeatmap profile={skillProfile} available={available}/>
        <section className={panel}>
            <h2 className="text-xl font-bold mb-4">Practice milestones</h2>
            <ul className="grid sm:grid-cols-2 gap-4">
                {milestones.map(({title,current,target})=><li key={title}>
                    <div className="flex justify-between gap-2 flex-wrap text-sm">
                        <span>{title}</span>
                        <span className="text-teal-200">{current} of {target}</span>
                    </div>
                    <progress className="w-full accent-teal-400" value={current} max={target} aria-label={title}/>
                </li>)}
            </ul>
        </section>
        <nav className="grid sm:grid-cols-3 gap-3" aria-label="More French practice">
            {actions.map(({title,path,icon:Icon,text})=><Link className={panel+' hover:border-teal-300'} key={path} to={path}>
                <Icon className="text-teal-200 mb-3" aria-hidden="true"/>
                <strong>{title}</strong>
                <p className="text-slate-300 text-sm mt-1">{text}</p>
            </Link>)}
        </nav>
    </main>;
}
