// Small, text-free postcards. The same landmarks appear on the reply screen.
function Trees({x,y,size=1}) {
    return <g transform={`translate(${x} ${y}) scale(${size})`}>
        <path fill="#1b7665" d="M-20 0q-6-13 4-33t18-18q8-1 17 21T16 1Q-2 9-20 0"/>
        <path fill="none" stroke="#194a40" strokeWidth="3" strokeLinecap="round" d="M0 20v-47m0 20-11-11m11 5 9-9"/>
    </g>;
}
function Town() {
    return <g>
        <path fill="#d8a97c" d="M0 72h16V42h32v51H0m102-11V56h36v27Z"/>
        <path fill="#fff8db" d="M0 50h20v32H0m39-48h38v47H39m72-17V46h17V24h10v53h-27"/>
        <path fill="#e99556" d="M66 81V52h40v29m181-26h18v25h-18m40-40h44v40h-44"/>
        <path fill="#419984" d="M47 43h6v12h-6m13-12h6v12h-6m16 9h7v12h-7m14-12h7v12h-7m245-27h8v14h-8m16-14h8v14h-8"/>
        <path fill="#bb5944" d="m34 35 22-13 25 13Zm27 19 11-10h28l12 10Zm263-13 18-12h23l13 12Z"/>
    </g>;
}

function Park() {
    return <>
        <path fill="#99c78d" d="M0 58Q48 47 133 72T400 53v87H0Z"/>
        <path fill="#eec887" d="M0 126c91-41 142-12 185-35 14-8 12-13-29-17 120-1 73 18 35 31s-55 19-71 35H0Z"/>
        <path fill="#70ab7e" d="M205 140q88-78 195-68v68Z"/>
        <Trees x={28} y={53} size={1.06}/><Trees x={61} y={69} size={.78}/>
        <Trees x={351} y={39} size={1.46}/><Trees x={383} y={55} size={.94}/>
        <path fill="none" stroke="#714326" strokeWidth="5" d="M259 94V52m54 36V48"/>
        <path stroke="#ae553c" strokeWidth="9" d="m249 58 73-5m-73 18 73-5"/>
        <path stroke="#f7be71" strokeWidth="7" d="m243 79 84-7"/>
        <ellipse fill="#c48c4b" cx="137" cy="123" rx="29" ry="4"/>
        <circle fill="#fff9d9" cx="133" cy="100" r="23"/>
        <path fill="#df5d3c" d="M111 93q13 6 25-15-14-3-25 15m2 19q25 8 40-24l-6-6q-9 23-37 19Zm29 9q13-5 14-19-6 12-19 21Z"/>
        <path fill="#fff2ba" d="m74 89 4-9 3 9Zm222 26 5-11 2 10Zm28 5 3-9 4 8Z"/>
        <path fill="none" stroke="#174b42" strokeWidth="3.5" strokeLinecap="round" d="M98 35q5-3 10 4 1-9 8-11m17-11q6 0 7 5 2-4 7-5"/>
    </>;
}
function Harbour({bridge}) {
    return <>
        <Town/>
        <path fill="#7ebc9f" d="M-3 55q45 40 116 12 40-16 97 10l3 13H-3ZM289 73q25-33 66-16t50-2v39H289Z"/>
        <path fill="#61b9b7" d="M0 81q95-7 194 0t206-4v63H0Z"/>
        <path stroke="#fff1bb" strokeWidth="3" strokeLinecap="round" d="M46 112h36m-76 15h36m135-9h47m15-13h28m84-4h45m-82 24h41"/>
        {bridge ? <>
            <path fill="#f0b573" fillRule="evenodd" d="M0 69q205-48 400 0v34h-74q-15-52-77 6h-85q-40-63-86-5H0"/>
            <path stroke="#b4513d" strokeWidth="7" fill="none" d="M0 66q205-48 400 0"/>
            <path stroke="#194b40" strokeWidth="2" fill="none" d="M-7 4q203 60 412-7"/>
            <path fill="#c74739" d="m35 15 20 4-16 16Zm123 18 23 1-15 17Zm129-4 24-4-6 19Z"/>
            <path fill="#ffa919" d="m69 22 24 3-17 18Zm135 12h23l-13 18Zm125-13 25-6-8 21Z"/>
            <path fill="#00766a" d="m108 28 23 3-13 17Zm137 5 24-2-11 19Z"/>
            <Trees x={367} y={84} size={1.2}/><Trees x={24} y={94} size={1.14}/>
        </> : <>
            <Trees x={371} y={67} size={.85}/>
            <path stroke="#693b2a" strokeWidth="3" d="M202 15v84"/>
            <path fill="#fff8dc" d="M196 23q-37 26-52 64l52-3Zm12 6 2 56h39Z"/>
            <path fill="#e36041" d="m202 12 28 5-28 5Zm-72 80h135l-16 17H151Z"/>
            <path fill="#164f50" d="M143 103h112l-10 9h-87Z"/>
            <path fill="#f2c28a" d="m0 85 100 9 17 11-117-6Z"/>
            <path stroke="#85472a" strokeWidth="9" d="M31 76v40m63-33v42"/>
        </>}
    </>;
}
function Station() {
    return <>
        <path fill="#648963" d="M0 39q63-23 166 24L400 30v80H0Z"/>
        <path fill="#f3b76d" d="M-1 24h263q38 0 60 45l6 12H0Z"/>
        <path fill="#fff2ce" d="M0 31h283q22 10 40 42H0Z"/>
        <path fill="#1e5355" d="M0 40h45v21H0Zm57 0h37v21H57Zm47 0h37v21h-37Zm86 0h37v21h-37Zm47 0h37v21h-37Zm49 0q11 1 25 21h-25Z"/>
        <path fill="#d55c3b" d="M0 70h322l7 14H0Zm151-35h30v50h-30Z"/>
        <path fill="#ead49a" d="M0 85h400v55H0Z"/><path stroke="#fff0bc" strokeWidth="5" d="M0 93h400"/>
        <path stroke="#395053" strokeWidth="8" d="M368 0v99M0 6h400"/>
        <path d="M111 10v15m0 45v31" stroke="#243f3d" strokeWidth="5"/>
        <circle fill="#fffbea" stroke="#214944" strokeWidth="4" cx="111" cy="50" r="23"/>
        <path d="M111 37v13l10 4" stroke="#18423f" strokeWidth="4" fill="none" strokeLinecap="round"/>
        <ellipse fill="#ca985d" cx="244" cy="126" rx="55" ry="5"/>
        <path d="M234 81V64h23v17" stroke="#59382d" fill="none" strokeWidth="6"/>
        <rect x="202" y="73" width="85" height="51" rx="9" fill="#0d665c"/>
        <path d="M218 73v51m51-51v51" stroke="#f6ad5d" strokeWidth="7"/>
        <path d="m229 89 22-5 3 13-22 5Z" fill="#fff2cf"/>
    </>;
}

export default function WalkScene({story}) {
    return <svg className="walk-scene" aria-hidden="true" viewBox="0 0 400 140" width="400" height="140" preserveAspectRatio="xMidYMid slice">
        <rect fill="#b4e0dd" width="400" height="140"/>
        <circle fill="#fff2ab" cx="262" cy="41" r="28"/>
        <path fill="#fffced" d="M9 27q2-10 14-9 4-12 17-10t14 13q9-3 15 6Zm258 17q6-8 13-7 5-10 16-9t14 10q10-2 14 6Z"/>
        {story==='ball'?<Park/>:story==='train'?<Station/>:<Harbour bridge={story==='river'}/>}
    </svg>;
}
