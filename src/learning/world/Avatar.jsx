// Articulated SVG character. The proportions and silhouette change with
// each stage. The same character appears in the street and growth trail.
function Face({ stage, moving }) {
    const size = [1.04, 1, .92, .83, .79, .76, .75][stage];
    const hair = stage === 6 ? '#d4d7cb' : '#472d2d';
    const face = '#ffbc82';
    return <g transform={`scale(${size})`}>
        <path fill={hair} d="M-27 10Q-35-18-15-26Q9-38 25-19Q33-7 27 11Z" />
        <circle cx="-25" cy="5" r="7" fill={face} /><circle cx="25" cy="5" r="7" fill={face} />
        <rect x="-26" y="-23" width="52" height="49" rx="21" fill={face} />
        <path fill="#e89363" d="M-25 3Q-21 25 4 24Q17 24 24 15Q19 28-2 27Q-24 26-25 3" />
        <path fill={hair} d={stage === 0
            ? 'M-26-2Q-30-25-5-26Q14-27 22-15Q10-22-2-19Q-20-16-26-2'
            : 'M-26 4Q-37-11-24-23Q-27-32-15-31Q-9-42 0-34Q18-40 22-26Q35-23 27-1L22-12Q10-10 2-19Q-8-5-19-10L-22 3Z'} />
        {stage === 0 && <path d="M-10-20Q-12-37 1-36C14-34 8-22 2-26" stroke={hair} strokeWidth="5" fill="none" strokeLinecap="round" />}
        {stage === 3 && <g><path d="M-29-11Q-28-41-1-39Q23-40 26-17Z" fill="#327779" /><path d="M-29-11L24-19Q53-19 30-12L-27-7Z" fill="#1f535d" /><circle cy="-39" r="3" fill="#ffd874" /></g>}
        {stage === 2 && <g><path d="M-26-14Q-23-39 1-39Q21-38 27-17Z" fill="#e69238"/><path d="M-31-9Q0-19 31-10L29-21Q-2-26-33-19Z" fill="#ffce66"/></g>}
        {stage === 1 && <path d="M-21-20Q-34-39-16-35Q-6-41 1-26L-10-19Z" fill="#bd5946"/>}
        <g className="blink" fill="#372c32"><ellipse cx="-8" cy="2" rx="2.75" ry="4.1"/><ellipse cx="14" cy="2" rx="2.75" ry="4.1"/></g>
        <ellipse cx="-15" cy="10" rx="6" ry="3" fill="#f18767" opacity=".7"/><ellipse cx="20" cy="10" rx="5" ry="3" fill="#f18767" opacity=".7" />
        <path d="M-2 12Q3 19 9 12" fill={moving ? '#7b4039' : 'none'} stroke="#743f37" strokeWidth="2.3" strokeLinecap="round"/>
        {(stage === 4 || stage === 6) && <g stroke="#2a474f" strokeWidth="2.6" fill="none"><circle cx="-9" cy="2" r="10"/><circle cx="14" cy="2" r="10"/><path d="M1 1H4M-19 1L-26-1M24 1H28"/></g>}
    </g>;
}

export function Character({ stage = 0, moving = false, portrait = false, facing = 1 }) {
    const bodyLength = [0, 21, 27, 36, 44, 47, 44][stage];
    const legLength = [0, 15, 22, 31, 37, 39, 34][stage];
    const shoulder = -legLength - bodyLength;
    const jacket = ['#2a8884','#ed663e','#367f82','#eb6751','#38627b','#bf563e','#3c7963'][stage];
    const height = [86,94,107,124,136,140,130][stage];
    return <svg viewBox={portrait ? '0 0 100 100' : `0 0 116 ${height + 8}`} className={'character' + (moving ? ' moving' : '')} aria-hidden="true">
        {portrait ? <g transform="translate(50 52) scale(1.33)">
            <path d="M-25 41Q-24 17 0 16Q24 17 25 41" fill={jacket}/><Face stage={stage}/>
        </g> : <g transform={`translate(58 ${height}) scale(${facing} 1)`}>
            <ellipse cx="0" cy="0" rx={stage ? 28 : 40} ry="5" fill="#513830" opacity=".21"/>
            {!stage ? <g className="bob">
                <path d="M-16-17L-39-5L-49-12" stroke="#185e6a" fill="none" strokeWidth="14" strokeLinecap="round"/>
                <path d="M15-26Q-11-45-28-26Q-37-11-14-8L14-9" fill={jacket}/>
                <path d="M-16-19L-9-7L-23-5" stroke="#254d5b" fill="none" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" className="foot"/>
                <path d="M26-20L35-6" stroke="#ee9563" fill="none" strokeWidth="11" strokeLinecap="round"/>
                <g transform="translate(15 -48) rotate(6)"><Face stage={0} moving={moving}/></g>
                <path d="M-1-26L17-21L10-13L-7-22Z" fill="#ffdc71"/>
                <g className="arm"><path d="M3-20L7-8" stroke="#42a099" strokeWidth="12" strokeLinecap="round"/><ellipse cx="11" cy="-5" rx="9" ry="5" fill="#ffbc82"/></g>
            </g> : <>
                {[-1,1].map(dir => <g key={dir} transform={`translate(${dir * 8} ${-legLength})`}>
                    <g className={dir < 0 ? 'arm' : 'foot'}>
                        <path d={`M0 0L0 ${legLength - 7}`} stroke="#284356" strokeWidth="12" strokeLinecap="round"/>
                        <rect x="-6" y={legLength - 9} width="17" height="9" rx="4" fill="#563735"/>
                        <path d={`M-5 ${legLength-2}H10`} stroke="#ffdf9a" strokeWidth="3"/>
                    </g>
                </g>)}
                <g className="bob" transform={`translate(0 ${shoulder})`}>
                    <rect x="-17" y="0" width="34" height={bodyLength + 6} rx="9" fill={jacket}/>
                    <path d="M-8 3L0 16L9 3Z" fill="#ffe3a0" />
                    {[1,-1].map(dir => <g key={dir} transform={`translate(${dir*15} 7)`}><g className={dir < 0 ? 'foot' : 'arm'}>
                        <path d={`M0 0L${dir*5} ${bodyLength*.65}`} stroke={jacket} strokeWidth="12" strokeLinecap="round"/>
                        <circle cx={dir*5} cy={bodyLength*.65 + 3} r="6" fill="#ffbc82"/>
                    </g></g>)}
                    {stage === 2 && <path d="M-18 13L-29 10L-30 33L-12 32Z" fill="#e08c38" />}
                    <g transform={`translate(0 ${-22 + stage})`}><Face stage={stage} moving={moving}/></g>
                </g>
            </>}
        </g>}
    </svg>;
}

export function Vehicle({ stage }) {
    const bike = stage === 3;
    const tram = stage === 4;
    return <svg className={'vehicle' + (bike ? ' bike' : '')} viewBox="0 0 180 88" aria-hidden="true">
        {[34, 146].map(x => <g key={x}><circle cx={x} cy="62" r={bike ? 23 : 19} fill={bike ? 'none' : '#263f48'} stroke="#233b43" strokeWidth="5"/><circle cx={x} cy="62" r="7" fill="#fff5e3"/></g>)}
        {bike ? <path d="M34 62L66 29L88 62H34M88 62L124 22H64L88 62M146 62L119 10H132M53 17H72" fill="none" stroke="#d96136" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round"/>
            : <g><rect x="4" y={tram ? 6 : 16} width="172" height={tram ? 56 : 46} rx={tram ? 8 : 19} fill={tram ? '#c65134' : '#227374'}/>
                <path d="M10 39H170" stroke="#ffdb7b" strokeWidth="8"/><circle cx="165" cy="29" r="8" fill="#fff1a3"/>
                <rect x="8" y="51" width="165" height="10" rx="4" fill="#785241"/></g>}
    </svg>;
}
