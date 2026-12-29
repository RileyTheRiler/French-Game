// Small paper-cut scenes for the six original books. Titles and access
// information stay in the adjacent button text at every reading size.
const ink = '#183a49';
const paper = '#fff5d9';
const poppy = '#c9503a';

function Breakfast() {
    return <>
        <ellipse cx="142" cy="106" rx="105" ry="12" fill="#974625" opacity=".35"/>
        <path d="M205 59q39-6 25 16-6 10-27 8" stroke={paper} strokeWidth="9" fill="none"/>
        <path d="M130 51h82q0 52-41 52t-41-52" fill={paper}/>
        <path d="M131 58q7 41 50 43-46 10-50-43" fill="#afd3c7"/>
        <ellipse cx="171" cy="51" rx="41" ry="9" fill={paper}/>
        <ellipse cx="171" cy="52" rx="34" ry="5" fill="#633828"/>
        <path d="M168 37q-9-7 0-13t-3-14m14 24q8-5 1-13" fill="none" stroke="#fff8d6" strokeWidth="4"/>
        <g transform="translate(61 68) rotate(-8 47 20)">
            <path d="M0 42Q6-3 46-3t48 45Q85 45 69 32q-21-19-45 0Q9 44 0 42" fill="#b25321"/>
            <path d="M5 37q3-28 24-33l2 21zm84 0Q87 9 65 4l-2 21z" fill="#ffb239"/>
            <path d="M15 10q6-9 20-9l4 19-16 9zm64 0Q73 1 59 1l-4 19 16 9z" fill="#f79429"/>
            <path d="M29 1Q33-9 47-9T65 1l-8 23H37z" fill="#ffc654"/>
            <path d="M37 0q7-6 16-3" stroke="#ffeb99" strokeWidth="4" fill="none"/>
        </g>
    </>;
}

function Paris() {
    return <>
        <circle cx="197" cy="42" r="27" fill="#ffdfa2"/>
        <path d="M0 86V68h29v14h13V48h24v20h18V57h28v24h23v-7h71V57h21v12h17V52h34v17h42v48H0" fill="#b3808f"/>
        <path d="M0 98h45V73h38v10h45v29h61V85h62V71h50v23h19v36H0" fill="#6a6278"/>
        <path d="M156 13h8l1 29 5 22q6 24 30 44h-20q-20-39-40 0h-20q24-20 30-44l5-22z" fill={ink}/>
        <path d="M160 4v13m-10 25h20m-28 29h36m-45 13h54" stroke={ink} strokeWidth="4"/>
        <path d="m160 42-3 23h6zm-5 33-2 5h14l-2-5" fill="#f3c1af"/>
        <path d="M93 27q7-1 10 5 3-6 10-5m-31 9q5 0 7 4 2-4 7-4" stroke={ink} strokeWidth="2" fill="none"/>
    </>;
}

function Cat() {
    return <>
        <path d="M64 111Q35 84 28 38q30 6 45 51Q62 50 89 28q22 35 2 73" fill="#357f6a"/>
        <path d="M224 111Q197 78 240 57q8 22-3 37 5-32 46-18-3 21-24 37" fill="#43875e"/>
        <path d="M100 140Q68 103 86 70l-1-36 28 17q17-7 38 0l28-17-2 38q20 38-15 68" fill={ink}/>
        <path d="M91 45l13 11-12 5zm81 0-13 11 12 5z" fill="#ed9882"/>
        {[113,150].map(x=><g key={x}>
            <circle cx={x} cy="78" r="13" fill="#fdec9d"/>
            <ellipse cx={x+5} cy="74" rx="5" ry="9" fill="#101d2b"/>
            <circle cx={x+6} cy="70" r="2" fill="white"/>
        </g>)}
        <path d="M126 89h10l-5 6z" fill="#f5a895"/>
        <path d="M106 92 64 87m41 12-42 6m93-13 37-6m-36 12 41 7m-67-11q-6 10-11 4m11-4q6 10 11 4" stroke={paper} strokeWidth="2" fill="none"/>
        <g transform="translate(213 36) rotate(25)">
            <path d="M0 4Q-32-3-19-16-11-21 0 2 12-20 21-17 33-4 0 4M0 4Q-20 5-14 14-5 22 0 5 8 23 16 13 21 4 0 4" fill="#2165b8"/>
            <path d="M-1 9V0m0 0-5-8m5 8 6-8" stroke={ink} strokeWidth="2"/>
        </g>
    </>;
}

function Train() {
    return <>
        <path d="m0 76 77-47 67 41 61-49 61 38 54-25v70H0" fill="#579790"/>
        <path d="m176 44 29-23 27 18-16-2-10 8-8-7z" fill={paper}/>
        <path d="M0 56q122-1 240 28t80-9v65H0" fill="#33706a"/>
        <path d="M0 102h320" stroke={ink} strokeWidth="5"/>
        <path d="M0 48h177q42-1 72 22l31 19q9 8-5 8H0z" fill={paper}/>
        <path d="M0 80h203l64 17H0z" fill={poppy}/>
        <path d="M206 56q42 4 60 26l-44-5q-11-4-16-21" fill={ink}/>
        {[12,51,97,136,174].map(x=><rect key={x} x={x} y="57" width="24" height="16" rx="4" fill={ink}/>)}
        <path d="M82 49v47m45-49 23-12h-36" fill="none" stroke={ink} strokeWidth="3"/>
    </>;
}

function Market() {
    return <>
        <path d="M66 0v114M253 0v114" stroke={ink} strokeWidth="8"/>
        <path d="M53 75h214v39H53z" fill="#93513e"/>
        <path d="M77 91V70l62-14 35 16v19z" fill="#fff3aa"/>
        <path d="m77 70 97 2v19H77z" fill="#ffbf46"/>
        <circle cx="104" cy="78" r="5" fill="#dc8130"/>
        <circle cx="140" cy="85" r="7" fill="#dc8130"/>
        {[[176,81],[223,80],[197,62]].map(([x,y])=>
            <g key={x} transform={`translate(${x} ${y})`}>
                <path d="M0-12q-19-9-19 10c0 12 8 19 19 16 12 3 19-7 19-16 0-12-9-18-19-10" fill={poppy}/>
                <path d="M0-12q0-17 14-14-1 13-14 14" fill="#25583d"/>
                <path d="M-10-6q-5 3-3 9" stroke="#ffac87" strokeWidth="3" fill="none"/>
            </g>)}
        <path d="M43 91h234v13H43z" fill="#e69d53"/>
        {Array.from({length:10},(_,i)=>
            <path key={i} d={`M${i*32} 0h32v24a16 16 0 0 1-32 0z`} fill={i%2?paper:'#dd5f48'}/>)}
    </>;
}

function Letter() {
    return <>
        <ellipse cx="158" cy="108" rx="78" ry="7" fill="#673754" opacity=".33"/>
        <path d="m93 54 64-43 66 43v52H93z" fill="#a6454d"/>
        <g transform="rotate(-8 161 64)">
            <rect x="111" y="20" width="97" height="74" rx="3" fill={paper}/>
            <path d="M128 36h27m-27 13h63m-63 10h63m-63 10h44" stroke="#617488" strokeWidth="4"/>
        </g>
        <path d="M93 54l65 39 65-39v52H93" fill="#df6e59"/>
        <path d="M93 106l57-40q8-6 16 0l57 40" fill="#f88e68"/>
        <circle cx="158" cy="83" r="12" fill="#ab3441"/>
        <path d="m158 90-6-7q-4-8 6-5 10-3 6 5z" fill={paper}/>
    </>;
}

const covers = {
    story1: [Breakfast, '#ffc76b', '#ec9551'],
    story2: [Paris, '#f6b6a8', '#38596d'],
    story3: [Cat, '#c1dfa6', '#639759'],
    story4: [Train, '#aad8e1', '#e9ad56'],
    story5: [Market, '#a8d4cf', '#7a4239'],
    story6: [Letter, '#a5a2ce', '#8974a6']
};

export default function StoryCover({id}) {
    const [Scene,sky,ground] = covers[id];
    return <svg aria-hidden="true" viewBox="0 0 320 127" className="w-full h-auto" strokeLinecap="round">
        <path fill={sky} d="M0 0h320v127H0z"/>
        <path fill={ground} d="M0 87h320v40H0z"/>
        <Scene/>
    </svg>;
}
