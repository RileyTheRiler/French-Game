import { signs } from '../data/signs';

function Tree({ x }) {
    return <g transform={`translate(${x} 285)`}>
        <ellipse rx="45" ry="8" fill="#664f41" opacity=".18"/>
        <path d="M-7 0L-6-79H5L8 0" fill="#865338"/>
        <g fill="#57875a"><circle cy="-94" r="35"/><circle cx="-19" cy="-68" r="28"/><circle cx="20" cy="-68" r="28"/></g>
        <g fill="#79ac6e"><circle cy="-99" r="30"/><circle cx="-20" cy="-76" r="25"/><circle cx="22" cy="-81" r="25"/></g>
        <g fill="#a0c173"><circle cx="-11" cy="-98" r="20"/><circle cx="16" cy="-92" r="12"/></g>
        <circle cx="-2" cy="-64" r="5" fill="#f6b550"/>
        <circle cx="18" cy="-83" r="5" fill="#ffe09e"/>
    </g>;
}

function Window({ x, y, tall }) {
    const h = tall ? 64 : 40;
    return <g transform={`translate(${x} ${y})`}>
        <rect x="-26" y="-2" width="52" height={h+6} rx={tall ? 4: 18} fill="#fff3d3"/>
        <rect x="-21" y="3" width="42" height={h-2} rx={tall ? 2: 15} fill="#47787e"/>
        <path d={`M-19 8H18L-19 ${h*.85}Z`} fill="#78aeb0"/>
        <path d={`M0 0V${h}M-24 19H24`} stroke="#fff4dc" strokeWidth="4"/>
        <rect x="-31" y={h} width="62" height="7" rx="2" fill="#fff0c8"/>
    </g>;
}

function Canopy({ market }) {
    return <g>
        {Array.from({length:12},(_,i) => <path key={i}
            d={`M${80+i*25} 158H${105+i*25}L${95+i*27} 187Q${81+i*27} 211 ${68+i*27} 187Z`}
            fill={i%2 ? '#fff0ce' : market ? '#2c8972' : '#df6542'}/>)}
        <path d="M66 188H394" stroke="#592822" opacity=".12" strokeWidth="4"/>
        {[-1,1].map(d => <g key={d} transform={`translate(${230+d*96} 246)`}>
            <rect x="-39" y="-6" width="78" height="28" rx="3" fill="#bc7344"/>
            {[-28,-14,0,14,28].map((x,i) => market ?
                <circle key={x} cx={x} cy="-9" r="9" fill={['#eb5b3c','#eeab44','#a7ba51','#e85149','#ffc54b'][i]}/> :
                <g key={x} transform={`translate(${x} 0) rotate(15)`}>
                    <rect x="-6" y="-30" width="13" height="36" rx="7" fill="#efa043"/>
                    <path d="M-5-19L2-24M-5-10L2-15" stroke="#ffdd8c" strokeWidth="3"/></g>)}
            <rect x="-42" y="-2" width="84" height="7" fill="#e8a762"/>
        </g>)}
    </g>;
}

function Roof({ index, roof }) {
    if (index===3) return <g fill={roof}>
        <rect x="63" y="52" width="334" height="20" rx="10" />
        <path d="M165 53Q230-26 295 53" />
        <circle cx="230" cy="63" r="37"/>
        <circle cx="230" cy="63" r="28" fill="#fff7df"/>
        <path d="M230 43V64L244 71" stroke="#24484c" strokeWidth="5" fill="none" strokeLinecap="round"/>
    </g>;
    if (index===5 || index===6) return <g>
        <path d="M230 12L54 72H406Z" fill={roof}/>
        <path d="M51 73H409" stroke="#fff4d9" strokeWidth="11"/>
        <path d="M230 26L152 57H307Z" fill="#f9d392"/>
        <circle cx="230" cy="45" r="8" fill={roof}/>
        {[98,158,302,362].map(x => <g key={x}>
            <rect x={x-9} y="155" width="18" height="111" fill="#fff4d9"/>
            <path d={`M${x-15} 260h30m-30-98h30`} stroke="#f1cb96" strokeWidth="10"/>
        </g>)}
    </g>;
    return <g>
        <rect x="116" y="28" width="28" height="35" fill="#a56245"/>
        <path d="M55 74L101 28H360L405 74Z" fill={roof}/>
        <path d="M55 73H405" stroke="#6c4e3e" strokeOpacity=".4" strokeWidth="7"/>
        {index===4 && [110,169,228,287].map(x => <path key={x} d={`M${x} 35H${x+50}L${x+62} 62H${x+9}Z`} fill="#a0c7c9"/>)}
    </g>;
}

export default function Block({ index, lang, interactive=true }) {
    const wall = ['#f3bd7d','#ffcf8a','#f8ac8a','#f4dbac','#ef9c74','#e7b477','#bd584e'][index];
    const roof = ['#a84636','#446774','#39736b','#2a5a68','#405b63','#468789','#7f414c'][index];
    return <svg className="ll-building" viewBox="0 0 460 380" aria-hidden={!interactive}>
        <path d="M0 104H51V125H109V89H355V115H405V97H460V282H0Z" fill="#a4c4ac"/>
        <rect y="263" width="460" height="118" fill="#e9c8a0"/>
        <path d="M0 302H460" stroke="#cb9672" strokeWidth="8"/>
        <path d="M0 343H460" stroke="#8c9691" strokeWidth="76"/>
        <path d="M0 366H460" stroke="#f6e7c4" strokeWidth="5" strokeDasharray="23 23"/>
        <rect x="77" y="65" width="306" height="203" rx="3" fill={wall}/>
        <rect x="72" y="258" width="316" height="12" fill="#985f45"/>
        {[126,330].map(x => <g key={x}>
            <Window x={x} y={84}/>
            <Window x={x} y={186} tall/>
        </g>)}
        <rect x="189" y="159" width="82" height="110" rx="31" fill="#ffecbc"/>
        <rect x="196" y="167" width="68" height="102" rx="30" fill={roof}/>
        <rect x="196" y="203" width="68" height="66" fill={roof}/>
        <rect x="206" y="194" width="48" height="38" rx="4" fill="#9ecbcb"/>
        <circle cx="251" cy="243" r="5" fill="#ffe99c"/>
        <path d="M187 270H273" stroke="#fff0bd" strokeWidth="6"/>
        <Roof index={index} roof={roof}/>
        <rect x="108" y="117" width="244" height="42" rx="12" fill="#a05636" opacity=".35"/>
        <rect x="108" y="113" width="244" height="42" rx="10" fill="#fff5d7" stroke="#e6b16a" strokeWidth="4"/>
        {interactive ? <foreignObject x="106" y="102" width="248" height="64">
            <button type="button" lang={lang} data-pronounce={signs[lang][index]}
                aria-haspopup="dialog" className="ll-sign sound-word">{signs[lang][index]}</button>
        </foreignObject> : <text x="230" y="143" textAnchor="middle" fill="#2e554b" fontFamily="Fraunces,serif" fontSize="27" fontWeight="700">{signs[lang][index]}</text>}
        {(index===1 || index===2) && <Canopy market={index===2}/>}
        <Tree x={43}/>
        <path d="M416 278V168M409 265H423M402 278H430" stroke="#345057" strokeWidth="8"/>
        <path d="M405 171L399 132H433L427 171Z" fill="#fff1aa" stroke="#345057" strokeWidth="5"/>
        <path d="M395 133L416 112L437 133Z" fill="#345057"/>
    </svg>;
}
