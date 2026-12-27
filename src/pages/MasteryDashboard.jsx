import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useVocabulary } from '../context/VocabularyContext';
import { collectionActivity } from '../utils/analytics';
import RetentionHeatmap from '../components/Mastery/RetentionHeatmap';
import SkillRadar from '../components/Mastery/SkillRadar';
import PracticeHistory from '../components/Mastery/PracticeHistory';

export default function MasteryDashboard() {
    const { vocabulary, CATEGORIES } = useVocabulary();
    const data = useMemo(() => collectionActivity(vocabulary,CATEGORIES), [vocabulary,CATEGORIES]);
    return <main id="main-content" tabIndex={-1} className="min-h-screen bg-slate-950 text-white p-4 md:p-8 pb-24">
        <div className="max-w-5xl mx-auto space-y-6">
            <header>
                <Link to="/french" className="inline-flex gap-2 py-3 items-center text-teal-200 hover:underline">
                    <ArrowLeft size={17} aria-hidden="true"/> French collection
                </Link>
                <h1 className="text-3xl sm:text-4xl font-black mt-4 mb-2">Vocabulary practice</h1>
                <p className="text-slate-300">You’ve tried <strong className="text-white">{data.touched} of {data.total} words</strong> in this collection. These numbers describe practice. They can’t establish a CEFR level.</p>
            </header>
            <Link className="inline-flex gap-2 py-3 items-center text-teal-200 font-semibold hover:underline" to="/learn">
                Your practice plan <ArrowRight size={17} aria-hidden="true"/>
            </Link>
            <RetentionHeatmap data={data.dates}/>
            <div className="grid items-start grid-cols-1 md:grid-cols-2 gap-6">
                <SkillRadar data={data.topics}/>
                <div className="grid gap-6">
                    <PracticeHistory data={data}/>
                    <div className="p-5 rounded-2xl border border-white/10 bg-slate-900">
                        <p className="text-slate-200">Looking for French and Spanish course results? Each language has a separate progress report.</p>
                        <Link className="inline-flex gap-2 py-3 items-center text-teal-200 font-semibold hover:underline" to="/progress">
                            Course progress <ArrowRight size={17} aria-hidden="true"/>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    </main>;
}
