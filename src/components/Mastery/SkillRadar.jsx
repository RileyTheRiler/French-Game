// Distances represent share of words tried in each of the first six topics.
// Numbered spokes stay legible on a phone. Exact counts cover every topic.
function TopicChart({ topics }) {
    const point = (index, radius) => {
        const angle = 2*Math.PI*index/topics.length - Math.PI/2;
        return [140 + radius*Math.cos(angle),140 + radius*Math.sin(angle)];
    };
    const vertices = value => topics.map((topic,i)=>point(i,value(topic)).join(',')).join(' ');
    return <svg viewBox="0 0 280 280" className="w-full max-w-[260px] mx-auto" aria-hidden="true">
        {[25,50,75,100].map(r=><polygon key={r} points={vertices(()=>r)} stroke="#52617b" fill="none"/>)}
        {topics.map(({subject},i)=>{
            const [x,y] = point(i,100);
            const [tx,ty] = point(i,123);
            return <g key={subject}>
                <line x1={140} y1={140} x2={x} y2={y} stroke="#52617b"/>
                <text x={tx} y={ty} fill="#eef2ff" fontSize="15" fontWeight="bold"
                    textAnchor="middle" dominantBaseline="middle">{i+1}</text>
            </g>;
        })}
        <polygon points={vertices(t=>t.percentage)} stroke="#a5b4fc" strokeWidth="2" fill="#818cf8" fillOpacity=".35"/>
        {topics.map(({subject,percentage},i)=>{
            const [x,y] = point(i,percentage);
            return <circle key={subject} cx={x} cy={y} r={4} fill="#c7d2fe"/>;
        })}
    </svg>;
}

export default function SkillRadar({ data }) {
    const chart = data.length>=3 ? data.slice(0,6) : [];
    return <section className="min-w-0 p-4 md:p-6 rounded-2xl bg-slate-900 border border-white/10">
        <h2 className="text-xl font-bold">Words tried by topic</h2>
        <p className="mt-1 text-slate-300 text-sm">Each word counts once, even after several attempts.
            {chart.length>0 && ' The chart shows the share tried in the first '+chart.length+' topics.'}</p>
        {chart.length>0 && <TopicChart topics={chart}/>}
        <ol className="my-2">
            {data.map(({subject,tried,total},i)=><li key={subject} className="flex items-center justify-between gap-3 py-2 text-sm text-slate-200">
                <span className="flex items-center gap-2 min-w-0 break-words">
                    {i<chart.length && <span className="rounded-full bg-indigo-950 text-indigo-200 font-semibold px-2 py-1">{i+1}</span>}
                    {subject}
                </span>
                <span className="font-bold shrink-0">{tried} of {total}</span>
            </li>)}
        </ol>
    </section>;
}
