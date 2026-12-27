import { Link } from 'react-router-dom';
import { topicName } from '../../services/AdaptiveLearningEngine';

export default function ErrorHeatmap({ profile, available }) {
    return <section className="bg-slate-900 rounded-2xl border border-white/10 p-4 sm:p-6">
        <h2 className="text-xl font-bold">Responses by topic</h2>
        <p className="text-slate-300 text-sm mt-2">These totals combine self-rated flashcards with Falling Words.
            Repeated tries count. Each row shows positive responses out of all attempts.</p>
        {profile.topics.length ? <>
            <ul className="mt-4 grid sm:grid-cols-2 gap-3">
                {profile.topics.map(({category,correct,attempts})=>
                    <li key={category} className="rounded-xl bg-slate-800 p-4 min-w-0">
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                            <strong className="break-words">{topicName(category)}</strong>
                            <span className="text-slate-200">{correct} of {attempts}</span>
                        </div>
                        <div className="mt-3 mb-1 bg-slate-700 rounded-full overflow-hidden h-2" aria-hidden="true">
                            <div className="bg-teal-300 h-full" style={{width:100*correct/attempts+'%'}}/>
                        </div>
                        {available.has(category) && <Link className="inline-flex py-3 text-teal-200 font-semibold hover:underline"
                            to={'/game/flashcards?topic='+encodeURIComponent(category)}>Practise {topicName(category)}</Link>}
                    </li>)}
            </ul>
            <p className="mt-4 text-slate-300 text-sm">After five attempts, we suggest revisiting topics below 60% positive responses.
                At 80% or above, try changing the task. These are practice suggestions.</p>
        </> : <p className="mt-4 text-slate-200">No topic entries yet. Try Flashcards or Falling Words to start.</p>}
    </section>;
}
