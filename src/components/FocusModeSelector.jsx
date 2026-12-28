import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, ChevronLeft, Headphones, Zap } from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import { focusModes } from '../data/focus';

const icons = {grammarHour:BookOpen,listeningLab:Headphones,vocabSprint:Zap};

export default function FocusModeSelector() {
    const { focusModeStats } = useProgress();
    return <main id="main-content" tabIndex={-1} data-explicit-words="" className="max-w-2xl mx-auto p-4 sm:p-8">
        <Link className="inline-flex items-center gap-1 py-3 text-teal-200" to="/french">
            <ChevronLeft size={17}/>All French games
        </Link>
        <h1 className="text-3xl font-bold mt-4">Focus Training</h1>
        <p className="text-slate-300 mt-2 mb-7">Choose a skill to practise. Review the examples before you leave.</p>
        <div className="grid gap-4">
            {focusModes.map(mode=>{
                const Icon=icons[mode.id];
                const completed=focusModeStats[mode.id]?.completed||0;
                return <Link key={mode.id} to={'/focus/'+mode.id}
                    className="p-5 rounded-2xl border border-slate-600 bg-slate-900 hover:border-teal-200 focus-visible:outline-2 focus-visible:outline-teal-200">
                    <div className="flex items-center gap-3">
                        <span className="p-2 rounded-xl bg-teal-200/10 text-teal-200"><Icon size={23}/></span>
                        <div>
                            <h2 className="text-xl font-bold">{mode.name}</h2>
                            <p className="text-sm text-teal-200 font-semibold">{mode.length}</p>
                        </div>
                        <ArrowRight className="shrink-0 ml-auto" size={18}/>
                    </div>
                    <p className="text-slate-200 mt-3">{mode.intro}</p>
                    {completed>0&&<p className="text-sm mt-3 text-slate-300">{completed} {completed===1?'round':'rounds'} completed</p>}
                </Link>;
            })}
        </div>
    </main>;
}
