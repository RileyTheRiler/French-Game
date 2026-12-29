import { useEffect, useState } from 'react';
import { pedalPosition } from './cycling';
import { appearance } from '../growth/appearance';

// The same articulated character appears in town, in the story and on the map.
function Face({ stage, moving, fraction=0, helmet }) {
    const size = appearance(stage,fraction).faceSize;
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
        {helmet && <g>
            <path d="M-29-7Q-34-41-2-42Q29-42 32-13L-24-3Z" fill={helmet} stroke="#163c3a" strokeWidth="2"/>
            <path d="M-12-34L-6-27M-2-35L5-29M9-34L15-29" stroke="#fff1b1" strokeWidth="4" strokeLinecap="round"/>
            <path d="M-26-6L-19 15L-3 27" fill="none" stroke="#254448" strokeWidth="3" strokeLinecap="round"/>
        </g>}
        {stage === 3 && !helmet && <g><path d="M-29-11Q-28-41-1-39Q23-40 26-17Z" fill="#327779" /><path d="M-29-11L24-19Q53-19 30-12L-27-7Z" fill="#1f535d" /><circle cy="-39" r="3" fill="#ffd874" /></g>}
        {stage === 2 && <g><path d="M-26-14Q-23-39 1-39Q21-38 27-17Z" fill="#e69238"/><path d="M-31-9Q0-19 31-10L29-21Q-2-26-33-19Z" fill="#ffce66"/></g>}
        {stage === 1 && <g fill="#bd5946">
            <path d="M-21-20Q-34-39-16-35Q-6-41 1-26L-10-19Z"/>
            {fraction>=.5 && <><path d="M-16-28Q-4-46 6-37L-1-24Z" fill="#ee7450"/><circle cx="-14" cy="-30" r="4" fill="#ffdc71"/></>}
        </g>}
        {stage===5 && <path fill="#ded6c9" opacity={fraction} d="M-23 4Q-33-10-24-19L-17-12Z M20-15L25 3L28-12Z"/>}
        <g className="blink" fill="#372c32"><ellipse cx="-8" cy="2" rx="2.75" ry="4.1"/><ellipse cx="14" cy="2" rx="2.75" ry="4.1"/></g>
        <ellipse cx="-15" cy="10" rx="6" ry="3" fill="#f18767" opacity=".7"/><ellipse cx="20" cy="10" rx="5" ry="3" fill="#f18767" opacity=".7" />
        <path d="M-2 12Q3 19 9 12" fill={moving ? '#7b4039' : 'none'} stroke="#743f37" strokeWidth="2.3" strokeLinecap="round"/>
        {(stage === 4 || stage === 6) && <g stroke="#2a474f" strokeWidth="2.6" fill="none"><circle cx="-9" cy="2" r="10"/><circle cx="14" cy="2" r="10"/><path d="M1 1H4M-19 1L-26-1M24 1H28"/></g>}
    </g>;
}

function Baby({pose,moving,jacket,fraction,pull}) {
    const face=<Face stage={0} fraction={fraction} moving={moving}/>;
    if (pose==='reach') return <g className="bob">
        <path d="M-16-9Q-19-34 0-35Q20-37 18-7Z" fill={jacket}/>
        <path d="M-11-12L-27-6M6-9L20-6" fill="none" stroke="#254d5b" strokeWidth="13" strokeLinecap="round"/>
        <g fill="#ef9961"><ellipse cx="-29" cy="-7" rx="6" ry="8"/><ellipse cx="22" cy="-7" rx="6" ry="8"/></g>
        <path d="M15-25L30-29" fill="none" stroke="#42a099" strokeWidth="11" strokeLinecap="round"/>
        <g transform={`translate(32 -29) rotate(${moving?-52:-17})`}>
            <ellipse fill="#ffbc82" rx="8" ry="6"/><path stroke="#ffbc82" strokeWidth="4" strokeLinecap="round" d="M2-3L11-5"/>
        </g>
        <path d="M-11-24H13L5-13Z" fill="#ffdc71"/>
        <g transform={`translate(-1 ${-41-fraction*11}) rotate(-6)`}>{face}</g>
        <path d="M-13-21L-10-10" stroke="#42a099" strokeWidth="11" strokeLinecap="round"/>
        <circle cx="-10" cy="-7" r="6" fill="#ffbc82"/>
    </g>;
    if (pose==='stand') return <g className="bob">
        <path stroke="#254d5b" strokeWidth="12" strokeLinecap="round" d="M-18-15L-15-6M0-15L5-6"/>
        <g transform={`translate(0 ${12*(1-pull)})`}>
        <rect x="-24" y="-35" width="36" height="27" rx="9" fill={jacket}/>
        <path d="M-12-30L4-14L9-30" fill="#ffdc71"/>
        <path d={`M9-26L27 ${-22-12*(1-pull)}`} stroke={jacket} strokeWidth="12" strokeLinecap="round"/>
        <g transform="translate(-4 -51) rotate(4)">{face}</g>
        <path d={`M-16-23L3 ${-21-12*(1-pull)}`} stroke="#42a099" strokeWidth="11" strokeLinecap="round"/>
        </g>
        <rect x="4" y="-22" width="41" height="21" rx="4" fill="#c47b4c"/>
        <rect x="-1" y="-25" width="51" height="9" rx="4" fill="#f3b05e"/>
        <path d="M23-14V-5M18-9H28" stroke="#ffe2a3" strokeWidth="3" strokeLinecap="round"/>
        <g fill="#ffbc82"><circle cx="4" cy="-24" r="6"/><circle cx="28" cy="-25" r="6"/></g>
    </g>;
    return <g className="bob">
        <path d="M-16-17L-39-5L-49-12" stroke="#185e6a" fill="none" strokeWidth="14" strokeLinecap="round"/>
        <path d="M15-26Q-11-45-28-26Q-37-11-14-8L14-9" fill={jacket}/>
        <path d="M-16-19L-9-7L-23-5" stroke="#254d5b" fill="none" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" className="foot"/>
        <path d="M26-20L35-6" stroke="#ee9563" fill="none" strokeWidth="11" strokeLinecap="round"/>
        <g transform={`translate(15 ${-43-fraction*8}) rotate(6)`}>{face}</g>
        <path d="M-1-26L17-21L10-13L-7-22Z" fill="#ffdc71"/>
        <g className="arm"><path d="M3-20L7-8" stroke="#42a099" strokeWidth="12" strokeLinecap="round"/><ellipse cx="11" cy="-5" rx="9" ry="5" fill="#ffbc82"/></g>
    </g>;
}

function Keepsake({stage,fraction,bodyLength}) {
    if(stage===1 && fraction>=1/6 && fraction<2/6) return <g transform={`translate(22 ${bodyLength-5})`}>
        <g fill="#9d582f"><circle cy="10" r="10"/><circle cx="-7" cy="-6" r="4"/><circle cx="7" cy="-6" r="4"/></g>
        <circle r="9" fill="#c37a44"/><circle cy="3" r="4.5" fill="#ffdfab"/>
        <path stroke="#372c32" strokeWidth="2.4" strokeLinecap="round" d="M-4 0h.1M4 0h.1M0 3h.1"/>
        <path d="M-10 10Q-6 14 2 11" fill="none" stroke="#ffbc82" strokeWidth="7" strokeLinecap="round"/>
    </g>;
    if(stage===2 || (stage===1 && fraction>=5/6)) return <g>
        <path d="M-18 10Q-31 6-31 17V30Q-30 34-13 30L-14 13Z" fill="#e08c38"/>
        <path d="M-15 6L-16 28M-30 21L-19 20" fill="none" strokeWidth="4" strokeLinecap="round" stroke="#ffd574"/>
    </g>;
    if(stage===4 || stage===5) return <g fill="#f8d685">
        <path d="M-6 10L0 22L6 10" fill="none" stroke="#184651" strokeWidth="2"/>
        <rect x="-5" y="21" width="10" height="8" rx="1.5"/>
    </g>;
    if(stage===6) return <path fill="#fbd05c" d="M-13 16L-7 11L-2 17L-8 26Z"/>;
    return null;
}

export function Character({ stage = 0, moving = false, portrait = false, facing = 1, fraction: progress = 0, motion, showBall = true }) {
    const {bodyLength,legLength,pose,height,fraction} = appearance(stage,progress);
    const shoulder = -legLength - bodyLength;
    const jacket = ['#2a8884','#ed663e','#367f82','#eb6751','#38627b','#bf563e','#3c7963'][stage];
    return <svg viewBox={portrait ? '0 0 100 100' : `0 0 116 ${height + 8}`} data-pose={pose} data-growth={fraction.toFixed(3)}
        className={'character' + (moving && !motion ? ' moving' : '')} aria-hidden="true">
        {portrait ? <g transform="translate(50 52) scale(1.33)">
            <path d="M-25 41Q-24 17 0 16Q24 17 25 41" fill={jacket}/><Face stage={stage} fraction={fraction}/>
        </g> : <g transform={`translate(58 ${height}) scale(${facing} 1)`}>
            <ellipse cx="0" cy="0" rx={stage ? 28 : 40} ry="5" fill="#513830" opacity=".21"/>
            {!stage ? <Baby pose={pose} moving={moving} jacket={jacket} fraction={fraction} pull={motion?.pull??1}/> : <>
                {showBall && !motion && stage===1 && fraction>=2/6 && fraction<3/6 && <g transform="translate(30 -11)">
                    <circle r="11" fill="#ed6041"/>
                    <path d="M-10-4Q3-2 4 10M5-10Q1 3-10 5" fill="none" stroke="#ffe599" strokeWidth="4"/>
                </g>}
                {[-1,1].map(dir => <g key={dir} transform={`translate(${dir * 8} ${-legLength})`}>
                    <g className={dir < 0 ? 'arm' : 'foot'}
                        transform={motion ? `rotate(${motion.stride*dir+(dir===1?motion.kick:0)})` : undefined}>
                        <path d={`M0 0L0 ${legLength - 7}`} stroke="#284356" strokeWidth="12" strokeLinecap="round"/>
                        <rect x="-6" y={legLength - 9} width="17" height="9" rx="4" fill="#563735"/>
                        <path d={`M-5 ${legLength-2}H10`} stroke="#ffdf9a" strokeWidth="3"/>
                    </g>
                </g>)}
                <g className="bob" transform={`translate(0 ${shoulder})`}>
                    <rect x="-17" y="0" width="34" height={bodyLength + 6} rx="9" fill={jacket}/>
                    <path d="M-8 3L0 16L9 3Z" fill="#ffe3a0" />
                    {[1,-1].map(dir => <g key={dir} transform={`translate(${dir*15} 7)`}><g className={dir < 0 ? 'foot' : 'arm'}
                        transform={motion ? `rotate(${-motion.stride*dir})` : undefined}>
                        <path d={`M0 0L${dir*5} ${bodyLength*.65}`} stroke={jacket} strokeWidth="12" strokeLinecap="round"/>
                        <circle cx={dir*5} cy={bodyLength*.65 + 3} r="6" fill="#ffbc82"/>
                    </g></g>)}
                    <Keepsake stage={stage} fraction={fraction} bodyLength={bodyLength}/>
                    <g transform={`translate(0 ${-22 + Math.min(stage,4)})`}><Face stage={stage} moving={moving} fraction={fraction}/></g>
                </g>
            </>}
        </g>}
    </svg>;
}

function Leg({distance,side}) {
    const {footX,footY,kneeX,kneeY}=pedalPosition(distance,side);
    return <g>
        <path d={`M88 133L${footX} ${footY}`} stroke="#5b4130" strokeWidth="4"/>
        <path d={`M65 88L${kneeX} ${kneeY}L${footX} ${footY}`} fill="none" strokeWidth="12"
            stroke={side?'#294459':'#1b3842'} strokeLinejoin="round" strokeLinecap="round"/>
        <g transform={`translate(${footX} ${footY})`}>
            <rect x="-7" y="-5" width="21" height="10" rx="4" fill="#61362a"/>
            <path d="M-5 4H12" stroke="#fdd780" strokeWidth="3" strokeLinecap="round"/>
        </g>
    </g>;
}

export function Cyclist({distance=0,fraction=0,facing=1,riding=false,friend=false}) {
    const [rolling,setRolling]=useState(0);
    useEffect(()=>{
        if(!riding || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        let last,frame;
        function tick(time) {
            if(last!==undefined) setRolling(p=>p+Math.min(50,time-last)*.215);
            last=time;
            frame=requestAnimationFrame(tick);
        }
        frame=requestAnimationFrame(tick);
        return ()=>cancelAnimationFrame(frame);
    },[riding]);
    const d=distance+rolling;
    const colour=friend?'#397a72':'#d85335';
    const coat=friend?'#e7af45':'#ed7352';
    return <svg viewBox="0 0 180 170" className="vehicle bike" aria-hidden="true">
        <g transform={facing<0?'translate(180) scale(-1 1)':undefined}>
            <ellipse cx="92" cy="164" rx="78" ry="5" fill="#674c31" opacity=".18"/>
            {[34,146].map(x=><g key={x} transform={`translate(${x} 139) rotate(${d/23*180/Math.PI})`}>
                <circle r="23" stroke="#213e45" strokeWidth="5.5" fill="none"/>
                <path d="M-20 0H20M0-20V20M-14-14L14 14M14-14L-14 14" stroke="#fff0cb" strokeWidth="1.8"/>
                <circle r="5" fill="#775447"/>
            </g>)}
            <Leg distance={d} side={0}/>
            <path d="M34 139L69 103L88 133L34 139M69 103L63 92M69 103L125 97L88 133M146 139L119 85H132"
                stroke={colour} strokeWidth="6" strokeLinecap="round" fill="none" strokeLinejoin="round"/>
            <path d="M56 93H73M115 84H128" stroke="#254346" strokeWidth="7" strokeLinecap="round"/>
            <circle cx="88" cy="133" r="8" fill="#7a4337"/>
            <path d="M59 83Q56 59 81 53L101 68L75 94Z" fill={coat}/>
            <path d="M58 84Q53 74 68 58L75 64L65 86Z" fill="#286762"/>
            <path d="M84 67L96 85L118 82" stroke={coat} strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
            <circle cx="120" cy="82" r="6.4" fill="#ffbc82"/>
            <Leg distance={d} side={1}/>
            <g transform="translate(88 40) rotate(8)"><Face stage={3} fraction={fraction} helmet={friend?'#e98945':'#317d7f'}/></g>
        </g>
    </svg>;
}

export function Vehicle({ stage }) {
    const tram=stage===4;
    return <svg className="vehicle" viewBox="0 0 180 88" aria-hidden="true" overflow="visible">
        <ellipse cx="90" cy="81" rx="84" ry="5" fill="#674c31" opacity=".18"/>
        {[34,146].map(x=><g key={x}>
            <circle cx={x} cy="62" r="19" fill="#263f48" stroke="#233b43" strokeWidth="4"/>
            <circle cx={x} cy="62" r="10" fill="#c6d9cd"/>
            <circle cx={x} cy="62" r="5" fill="#527075"/>
        </g>)}
        {tram ? <g>
            <path d="M20 6V-77H160V6M58 8V-76M124 8V-76" fill="none" stroke="#963e31" strokeWidth="6"/>
            <path d="M66-100L90-80L115-100L96-105H77Z" fill="none" stroke="#415553" strokeWidth="3" strokeLinejoin="round"/>
            <path d="M6-71Q7-86 24-86H158Q175-86 175-71Z" fill="#b84733"/>
            <path d="M15-68H168" stroke="#ffcb74" strokeWidth="5"/>
            <path d="M19-52H160V14H19Z" fill="#fffef3" opacity=".11"/>
            <path d="M30-26L45-46M33-17L47-36M136-37L149-54" stroke="#fff9db" strokeWidth="4" opacity=".78"/>
            <rect x="4" y="2" width="172" height="60" rx="9" fill="#c65134"/>
            <path d="M-8 84H187" stroke="#765c48" strokeWidth="4"/>
        </g> : <g>
            <path d="M112 17L122-12H135L151 24" fill="#c1ecea" stroke="#387374" strokeWidth="5" strokeLinejoin="round"/>
            <path d="M4 23Q5 13 16 13H147Q172 13 176 39V57H4Z" fill="#227374"/>
            <path d="M8 29H18" stroke="#ff8c63" strokeWidth="9" strokeLinecap="round"/>
        </g>}
        <path d="M7 39H173" stroke="#ffdb7b" strokeWidth="7"/>
        <circle cx="164" cy="26" r="8" fill="#fff1a3"/>
        <rect x="4" y="51" width="172" height="10" rx="5" fill="#784c3c"/>
    </svg>;
}
