import { useMemo, useRef, useLayoutEffect } from 'react';
import { practiceCalendar } from '../../utils/analytics';

const shades = ['bg-slate-800','bg-emerald-900','bg-emerald-700','bg-emerald-500','bg-emerald-400'];

export default function RetentionHeatmap({ data }) {
    const grid = useMemo(() => practiceCalendar(data), [data]);
    const days = grid.flat().filter(day=>day.count).reverse();
    const scroller = useRef(null);
    useLayoutEffect(()=>{
        scroller.current.scrollLeft = scroller.current.scrollWidth;
    },[grid]);
    return <section className="min-w-0 bg-slate-900 rounded-2xl p-4 md:p-6 border border-white/10">
        <h2 className="text-xl font-bold">Practice calendar</h2>
        <p className="mt-1 mb-4 text-slate-300 text-sm">Recorded attempts over 52 weeks, including this week. Scroll to see earlier dates.</p>
        <div ref={scroller} tabIndex={0} role="group" aria-label="Practice by day, from oldest to newest"
            className="overflow-x-auto py-2 focus-visible:outline-2 focus-visible:outline-teal-300">
            <div className="flex gap-1 min-w-max" aria-hidden="true">
                {grid.map(week => <div key={week[0].date} className="flex flex-col gap-1">
                    {week.map(day=><div key={day.date} title={`${day.date} · ${day.count} attempts`}
                        className={`size-3 rounded-sm ${shades[day.intensity]}`}/>)}
                </div>)}
            </div>
        </div>
        <div className="flex justify-end gap-2 items-center text-sm text-slate-300 my-2" aria-hidden="true">
            Fewer {shades.map(shade=><span key={shade} className={'size-3 rounded-sm '+shade}/>)} More
        </div>
        {days.length ? <details>
            <summary className="cursor-pointer py-3 font-semibold text-teal-200">Dates and attempt counts</summary>
            <ul className="grid gap-2 sm:grid-cols-2 md:grid-cols-3 text-slate-200 text-sm">
                {days.map(({date,count})=><li key={date}><time dateTime={date}>{date}</time> · {count} {count===1?'attempt':'attempts'}</li>)}
            </ul>
        </details> : <p className="text-slate-300 text-sm">No dated attempts in these weeks yet.</p>}
    </section>;
}
