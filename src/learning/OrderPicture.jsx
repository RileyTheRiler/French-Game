// Use the same silhouettes for both versions of a toy. The written colour
// or salt detail remains visible independently of the illustration.
function Corn() {
    return <>
        <path d="M20 56C1 43 26 7 53 6c17 2 4 24-5 34Q32 58 20 56Z" fill="#ffcd51" stroke="#ae6417"/>
        <g fill="none" stroke="#d68019" strokeWidth="2">
            <path d="m19 44 9 7M20 33l17 13M24 24l19 15M31 17l18 15M39 11l16 13M47 8l11 10"/>
            <path d="M18 47Q25 24 49 8M25 50Q36 23 57 12"/>
        </g>
        <path d="M10 60C1 44 6 31 10 26c-1 13 8 18 10 24q21-6 32-14c-7 15-21 25-42 24Z" fill="#439552" stroke="#1b643e"/>
        <path d="M11 60q5-8 29-13-4 14-29 13Z" fill="#9dcf5c" stroke="#1b643e"/>
    </>;
}
function Fries() {
    return <>
        <g fill="#ffcc53" stroke="#a96016" strokeWidth="1.6">
            {[-12,3,14,21,-22].map((angle,i)=>
                <rect key={angle} x={[14,26,37,44,20][i]} y={[12,5,9,15,17][i]} width="8" height="34" rx="2" transform={`rotate(${angle} 31 35)`}/>)}
        </g>
        <path d="M8 29Q31 40 54 29L49 60H14Z" fill="#e65033" stroke="#922e25"/>
        <path d="M13 34l4 22" stroke="#ff9a6e" strokeWidth="3"/>
        <circle cx="32" cy="46" r="8" fill="#fff5cd"/>
        <path d="m28 46 3 3 5-6" fill="none" stroke="#ae3725" strokeWidth="2"/>
    </>;
}

function Salt({add}) {
    return <g transform="translate(61 28)" strokeWidth="1.7" stroke="#32525a">
        <path d="M6 7h12l4 21q-10 4-20 0Z" fill="#fffefa"/>
        <path d="M5 9C1 0 23-3 19 9Z" fill="#a2c5c7"/>
        <path d="M9 5h.3M13 4h.3M16 6h.3M8 14l-1 9" strokeLinecap="round"/>
        {!add && <path d="M1 27 23 2" stroke="#b12826" strokeWidth="3.5"/>}
    </g>;
}

function Penguin({colour}) {
    return <>
        <g fill="#ffa036" stroke="#854114" strokeWidth="1.5">
            <ellipse cx="32" cy="59" rx="10" ry="4"/>
            <ellipse cx="55" cy="59" rx="10" ry="4"/>
        </g>
        <path d="M23 22c0-25 42-25 42 0 0 10 12 17 9 25-3 3-7 0-10-4 2 19-41 22-40 0-8 11-15 5-7-8 4-5 6-9 6-13Z" fill={colour} stroke="#163b49"/>
        <path d="M31 28C20 17 34 7 44 19 54 7 68 17 56 28 78 64 9 64 31 28Z" fill="#fffdf3"/>
        <g fill="#143c44"><circle cx="36" cy="22" r="2.3"/><circle cx="52" cy="22" r="2.3"/></g>
        <path d="m38 26 6-3 6 3-6 5Z" fill="#ffa238"/>
        <path d="M28 33q14 6 32 0" fill="none" stroke="#f1b439" strokeWidth="5"/>
    </>;
}

function Guitar({colour}) {
    return <g transform="translate(7 -6) rotate(42 37 39)" stroke="#633c2f">
        <path d="M37 31c-19-7-20 7-17 11 4 7-6 8-6 18 0 23 46 23 46 0 0-10-10-11-6-18 3-4 2-18-17-11Z" fill={colour}/>
        <rect x="32" y="1" width="10" height="38" rx="2" fill="#b5753d"/>
        <rect x="30" y="-3" width="14" height="14" rx="3" fill="#ecb367"/>
        <path d="M28 2h18M28 7h18" strokeWidth="2"/>
        <circle cx="37" cy="48" r="9" fill="#293439" stroke="#ffe3a1" strokeWidth="3"/>
        <path d="M29 65h16" strokeWidth="4"/>
        <path d="M35 12v53M39 12v53" stroke="#fff3de" strokeWidth="1"/>
    </g>;
}

export default function OrderPicture({item,detail}) {
    const colour=detail?'#2672bb':'#de4131';
    return <svg aria-hidden="true" className="stall-picture" viewBox="0 0 88 68" strokeWidth="2" strokeLinejoin="round">
        <ellipse cx="44" cy="60" rx="38" ry="5" fill="#173f36" opacity=".1"/>
        {item==='corn'||item==='fries' ? <>
            {item==='corn'?<Corn/>:<Fries/>}
            <Salt add={detail===1}/>
        </>:item==='penguin'?<Penguin colour={colour}/>:<Guitar colour={colour}/>}
    </svg>;
}
