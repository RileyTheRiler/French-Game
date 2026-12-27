// An evening in the festival square. All text stays outside the illustration.
function Stall({x, y, colour, trim, scale=1}) {
    return <g transform={`translate(${x} ${y}) scale(${scale})`}>
        <rect x="-47" y="0" width="94" height="54" fill="#844d38"/>
        <rect x="-40" y="6" width="80" height="40" fill="#ffdb8d"/>
        <path d="M-39 6V40L33 6Z" fill="#fff1ba"/>
        <path d="M-47 34H47V71H-47Z" fill={colour}/>
        <rect x="-52" y="31" width="104" height="7" rx="3" fill="#d69252"/>
        <path d="M-59 0L0-54L59 0Z" fill={colour}/>
        <path d="M-34 0L0-54L-13 0ZM13 0L0-54L34 0Z" fill={trim}/>
        <path d="M0-51V-77" stroke="#fff1ba" strokeWidth="2"/>
        <path d="M1-78Q10-81 26-71Q15-66 1-66Z" fill={colour}/>
        {Array.from({length:5},(_,i)=><path key={i} d={`M${-60+24*i} 0h24v2a12 12 0 0 1-24 0Z`} fill={i%2 ? trim : colour}/>)}
        <g fill="#724533">
            <rect x="-33" y="23" width="23" height="8" rx="2"/>
            <rect x="14" y="20" width="11" height="11" rx="2"/>
            <rect x="26" y="24" width="11" height="7" rx="1"/>
        </g>
    </g>;
}

export default function FestivalArt() {
    return <svg viewBox="0 0 450 246" className="fm-art" aria-hidden="true">
        <circle cx="329" cy="107" r="95" fill="#3c7165"/>
        <circle cx="324" cy="98" r="67" fill="#ffe5ab"/>
        <circle cx="348" cy="84" r="62" fill="#3c7165"/>
        <path d="M68 246Q87 165 195 173T334 166T454 145V260Z" fill="#568b6e"/>
        <path d="M132 190V110L164 85L196 110V178H258V96L296 58L343 96V200L333 153L384 118L440 157V250H117Z" fill="#113e39"/>
        <g fill="#f1ba70">
            {[[149,115],[166,115],[279,112],[294,112],[309,112],[379,148],[396,148]].map(([x,y])=>
                <rect key={x} x={x} y={y} width="6" height="11" rx="2"/>)}
        </g>
        <Stall x={163} y={193} colour="#f2a94d" trim="#ffefc0" scale={.79}/>
        <Stall x={369} y={174} colour="#49ac96" trim="#ffecbd" scale={1.13}/>
        <Stall x={249} y={165} colour="#ed755c" trim="#fff0bd" scale={1.26}/>
        <path d="M0 0Q174 108 450 4" stroke="#cfd6a4" strokeWidth="2" fill="none"/>
        {Array.from({length:15},(_,i)=>{
            const t=(i+1)/16;
            return <g key={i} transform={`translate(${348*t+102*t*t} ${216*t-212*t*t})`}>
                <circle cy={6} r="11" fill="#ffd46a" opacity=".14"/>
                <circle cy={6} r="4.7" fill="#ffe08e"/>
                <circle cy={5} cx={1} r="2" fill="#fff6c1"/>
            </g>;
        })}
        <path d="M48 248Q48 219 76 224Q90 187 117 221Q123 200 157 219T220 244Q260 223 280 250" fill="#1c5749"/>
        <path d="M314 246Q318 220 336 232Q357 198 377 220Q384 188 404 202T450 190V254Z" fill="#154535"/>
        {[[56,80],[110,149],[214,90],[402,76],[362,102]].map(([x,y])=>
            <path key={x} transform={`translate(${x} ${y})`} fill="#fbda8d" d="M0-7L1-1L5 0L1 1L0 7L-1 1L-5 0L-1-1Z"/>)}
    </svg>;
}
