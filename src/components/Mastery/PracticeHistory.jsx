import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { attemptLabels } from '../../utils/analytics';

export default function PracticeHistory({ data }) {
    return <section className="min-w-0 bg-slate-900 rounded-2xl p-4 md:p-6 border border-white/10">
        <h2 className="text-xl font-bold">Words you returned to</h2>
        <div className="my-5">
            <span className="text-4xl font-black text-teal-200">{data.returned}</span>
            <p className="mt-2 text-slate-200">Words with at least 24 hours between two consecutive recorded attempts.</p>
            <p className="mt-2 text-sm text-slate-300">A return counts regardless of the result. It tells you which words you revisited.</p>
        </div>
        <h3 className="font-bold">Saved attempts by activity</h3>
        {data.attempts ? <dl className="mb-4">
            {Object.entries(attemptLabels).filter(([id])=>data.formats[id]).map(([id,label])=>
                <div key={id} className="flex justify-between gap-2 py-3 border-b border-white/10">
                    <dt className="text-slate-200">{label}</dt>
                    <dd className="font-bold">{data.formats[id]}</dd>
                </div>)}
        </dl> : <p className="mt-2 text-slate-300">Try a card to start your history.</p>}
        <p className="text-slate-300 text-sm my-4">This collection keeps up to 50 entries per word. Older entries may have no activity type. Self-ratings show your own judgment.</p>
        <Link className="inline-flex items-center gap-2 py-3 text-teal-200 font-semibold hover:underline" to="/game/srs-review">
            Open spaced review <ArrowRight size={18} aria-hidden="true"/>
        </Link>
    </section>;
}
