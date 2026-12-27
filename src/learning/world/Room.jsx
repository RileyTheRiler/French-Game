function Skyline({ lang }) {
    return <g>
        <path d="M216 158Q300 91 442 151T680 128V230H210Z" fill="#add6c7"/>
        <g fill="#fffbee">
            <path d="M237 102Q237 93 255 93Q270 68 286 89Q308 86 310 102Z"/>
            <path d="M480 114Q480 99 499 101Q515 76 532 95Q558 91 566 114Z"/>
        </g>
        {lang === 'fr' ?
            <g fill="#577e87" transform="translate(380 196)">
                <path d="M-47 0Q-9-32-3-105H3Q8-36 47 0L29 0Q0-32-29 0ZM-12-38H12L0-85Z" fillRule="evenodd"/>
                <path d="M0-121V-103M-18-60H18M-33-29H33" stroke="#577e87" strokeWidth="5"/>
            </g> :
            <g transform="translate(377 174)">
                <rect x="-29" y="-44" width="58" height="60" fill="#f8ca72"/>
                <path d="M-32-45A32 38 0 0 1 32-45Z" fill="#e58353"/>
                <path d="M0-93V-83M-29-44H29" stroke="#ffcb73" strokeWidth="6"/>
                {[-19,0,19].map(x => <rect key={x} x={x-5} y="-34" width="10" height="27" rx="5" fill="#a4604c"/>)}
            </g>}
        {Array.from({length: 9},(_,i) =>
            <g key={i} transform={`translate(${215+i*51} ${155+(i*17)%34})`}>
                <rect width="53" height="56" fill={['#f4ab83','#f7d9a6','#fdf0cc'][i%3]}/>
                <path d="M-3 0L5-17H44L55 0Z" fill={lang === 'fr' ? '#608c9a' : '#c75f38'} />
                <rect x="12" y="8" width="10" height="17" rx="2" fill="#b4897b"/>
                <rect x="31" y="8" width="10" height="17" rx="2" fill="#b4897b"/>
            </g>)}
        <path d="M204 218Q204 183 241 186Q263 146 306 180Q340 155 368 207Q405 178 464 203Q478 165 513 183Q548 137 595 177Q633 149 680 180V243H204Z" fill="#74ad80"/>
    </g>;
}

function Bookshelf() {
    return <g transform="translate(12 165)">
        <rect x="8" y="11" width="198" height="126" rx="9" fill="#b87449"/>
        <rect x="16" y="19" width="179" height="98" rx="3" fill="#8e573d"/>
        {[20,48,77,118,144,165].map((x,i) => <g key={x} transform={`translate(${x} 72) rotate(${i===2?15:0})`}>
            <rect x="0" y={i%2 ? -42 : -49} width="24" height="49" rx="3" fill={['#459a93','#ffce78','#db6048','#7ab3be','#ffe89d','#77936c'][i]} />
            <path d="M5-34H19M5-29H19M6-10H18" stroke="#fff7cf" strokeWidth="2.2" />
        </g>)}
        <rect x="8" y="68" width="190" height="8" fill="#eda763"/>
        {[18,108].map(x => <g key={x}>
            <rect x={x} y="83" width="82" height="39" rx="5" fill="#ecc088"/>
            <rect x={x+31} y="90" width="20" height="6" rx="3" fill="#b27143"/>
            <path d={`M${x+10} 106h62m-62 7h62`} stroke="#dca06a" strokeWidth="2"/>
        </g>)}
        <rect x="0" width="213" height="17" rx="6" fill="#ea9e60"/>
        <path d="M5 2H208" stroke="#ffd199" strokeWidth="5" strokeLinecap="round"/>
        <g transform="translate(28 -2)">
            {[0,1,2,3].map(i => <path key={i} d={`M${i*10} 0a${41-i*10} ${41-i*10} 0 0 1 ${82-i*20} 0`}
                stroke={['#df7053','#ffd071','#fdf0cc','#669993'][i]} strokeWidth="11" fill="none"/>)}
            <g transform="translate(112 0)">
                <path d="M-8 0H35L41-15H-14Z" fill="#547e91"/>
                <path d="M9-18V-56L38-18Z" fill="#fff2c5"/>
                <path d="M4-21V-48L-13-21Z" fill="#df6244"/>
            </g>
        </g>
    </g>;
}

function Plant() {
    return <g transform="translate(813 228)">
        <ellipse cy="82" rx="71" ry="12" fill="#9c5937" opacity=".25"/>
        {[-1,1].map(d => <g key={d} transform={`scale(${d} 1)`}>
            <path d="M0 15Q18-100 73-84Q98-51 12-37Q10-17 0 15Z" fill="#348374"/>
            <path d="M0 3Q50-60 87-28Q75-6 42-13Q14-15 0 3Z" fill="#589669"/>
            <path d="M0 12Q-1-69 63-79" stroke="#326c53" strokeWidth="4" fill="none"/>
        </g>)}
        <path d="M1-27Q-64-119 2-137Q49-112 1-27" fill="#72a872"/>
        <path d="M0 8L2-106" stroke="#357251" strokeWidth="5" />
        <path d="M-48 0L-35 69Q-34 87 0 84Q34 88 35 69L48 0" fill="#cd694b"/>
        <rect x="-54" y="-10" width="108" height="21" rx="7" fill="#ee8957"/>
        <path d="M-39 28L-25 42L-13 29L0 42L13 29L25 42L39 28" stroke="#ffd597" strokeWidth="6" fill="none"/>
    </g>;
}

// The toys and character are independent pieces above the scenery.
export default function Room({ lang }) {
    return <svg viewBox="0 0 900 510" preserveAspectRatio="xMidYMax slice" className="ll-scenery" aria-hidden="true">
        <defs>
            <pattern id="room-print" width="66" height="62" patternUnits="userSpaceOnUse">
                <path d="M6 2Q1 14 6 19Q11 13 6 2M10 21Q19 22 21 10Q11 14 10 21M3 21Q2 13-7 10Q-6 20 3 21" fill="#eaf3d7" opacity=".64"/>
                <circle cx="37" cy="44" r="3" fill="#769c85" opacity=".35"/>
            </pattern>
            <linearGradient id="room-floor" x2="0" y2="1">
                <stop stopColor="#df995f"/><stop offset="1" stopColor="#ffdc9c"/>
            </linearGradient>
            <linearGradient id="room-wall" x2="1" y2="1">
                <stop stopColor="#8ec5ad"/><stop offset=".5" stopColor="#c1dfb9"/><stop offset="1" stopColor="#8ec6b1"/>
            </linearGradient>
            <linearGradient id="room-sky" x2="0" y2="1">
                <stop stopColor="#80cce6"/><stop offset="1" stopColor="#fff7c9"/>
            </linearGradient>
            <clipPath id="room-window"><rect x="242" y="-97" width="416" height="313" rx="146"/></clipPath>
        </defs>
        <rect width="900" height="291" fill="url(#room-wall)"/>
        <rect width="900" height="273" fill="url(#room-print)"/>
        <rect y="281" width="900" height="230" fill="url(#room-floor)"/>
        <path d="M0 272H900" stroke="#fff6d8" strokeWidth="22"/>
        <path d="M0 283H900M0 319H900M0 375H900M0 450H900M90 319V375M800 319V375M857 450V510M198 450V510M45 375V450M701 375V450" fill="none" stroke="#be7a4b" strokeWidth="3" opacity=".4"/>
        <path d="M0 322H900M0 379H900M0 454H900" stroke="#fff7b1" opacity=".42" strokeWidth="3"/>
        <path d="M262 215H656L900 468V510H439Z" fill="#fff9c5" opacity=".35"/>
        <g clipPath="url(#room-window)">
            <rect x="229" width="445" height="216" fill="url(#room-sky)"/>
            <Skyline lang={lang}/>
            <path d="M243 0V215H656V0M450 0V215M239 77H658" stroke="#fff7df" strokeWidth="12" fill="none"/>
        </g>
        <rect x="237" y="216" width="429" height="18" rx="8" fill="#629577" opacity=".5"/>
        <rect x="229" y="209" width="442" height="15" rx="6" fill="#fff7df" />
        {[0,1].map(side => <g key={side} transform={side ? 'translate(900) scale(-1 1)' : undefined}>
            <path d="M200-10H319Q322 74 262 135Q292 178 285 218Q239 236 202 217Q219 167 224 137Q212 114 200-10" fill="#d97c55"/>
            <path d="M207-10H302Q306 73 253 135Q277 175 272 217Q232 227 202 217Q219 167 224 137Q211 90 207-10" fill="#f4a16b"/>
            <path d="M258-9Q263 77 237 127M246 149Q259 192 251 222M223 217L232 162" stroke="#faca8b" strokeWidth="10" fill="none"/>
            <path d="M222 137Q239 148 265 132" stroke="#ffda7a" strokeWidth="14" fill="none" strokeLinecap="round"/>
        </g>)}
        <g transform="translate(704 24) rotate(5)">
            <rect width="106" height="99" rx="6" fill="#a76546"/>
            <rect x="6" y="6" width="94" height="87" rx="4" fill="#fff5d3"/>
            <circle cx="67" cy="33" r="16" fill="#ffb354"/>
            <path d="M14 81L41 32L77 81Z" fill="#588b8e"/><path d="M41 81L74 49L92 81Z" fill="#84b880"/>
        </g>
        <path d="M-12 12Q82 101 221 19" stroke="#916848" fill="none" strokeWidth="3"/>
        {['#fde1a1','#d66753','#4f9999','#ffc154','#f8e4b2','#d66753'].map((fill,i) =>
            <path d="M-15 1L0 37L16 1Z" key={fill+i} transform={`translate(${i*35+7} ${29+[0,17,25,28,23,11][i]}) rotate(${30-i*10})`} fill={fill}/>)}
        <Bookshelf/><Plant/>
        <ellipse cx="450" cy="395" rx="398" ry="108" fill="#b27042" opacity=".34"/>
        <ellipse cx="450" cy="388" rx="396" ry="108" fill="#438c87"/>
        <ellipse cx="450" cy="386" rx="380" ry="97" fill="#83c3ad" stroke="#e9f2c6" strokeWidth="4" strokeDasharray="11 7"/>
        <ellipse cx="450" cy="386" rx="353" ry="85" fill="#abe1c6"/>
        <path d="M189 397Q450 518 711 397Q450 548 189 397M206 354Q450 233 694 354Q450 257 206 354" fill="#e4f1bd" opacity=".67"/>
        {[[170,381],[344,410],[553,356],[703,389],[282,347],[630,428]].map(([x,y]) =>
            <path key={x} d="M-18 0L-5-2L0-9L6-2L18 0L6 2L0 9L-6 2Z" fill="#fff2be" opacity=".75" transform={`translate(${x} ${y})`}/>)}
    </svg>;
}
