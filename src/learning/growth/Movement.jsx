import { memo, useEffect, useRef, useState } from 'react';
import { Character, Cyclist, Vehicle } from '../world/Avatar';
import { Prop } from '../world/Props';
import Resident from '../town/Resident';
import { Kite } from './Invitation';
import { Park } from './Postcard';
import { arc, ballAt, ease, poseAt } from './motion';
import { appearance } from './appearance';

const Scenery=memo(Park);
const ground=226;

function Toy({name,x,y,size,spin=0}) {
    return <g transform={`translate(${x} ${y}) rotate(${spin})`}>
        <svg x={-size/2} y={-size/2} width={size} height={size}>
            <Prop name={name}/>
        </svg>
    </g>;
}

function Friend({index,x,height=125}) {
    const w=height*150/186;
    return <svg x={x-w/2} y={ground-height+6} width={w} height={height}>
        <Resident person={{index}}/>
    </svg>;
}

function Person({hero,x,y=ground,facing=1,scale=1,motion}) {
    const {height}=appearance(hero.stage,hero.fraction);
    return <g transform={`translate(${x} ${y}) scale(${scale})`}>
        <svg x="-58" y={-height} width="116" height={height+8} overflow="visible">
            <Character stage={hero.stage} fraction={hero.fraction} facing={facing} motion={motion}/>
        </svg>
    </g>;
}

function Steps() {
    return <g>
        <path d="M211 226V214H242V202H273V190H381V226Z" fill="#b5754d"/>
        <path d="M208 214H243M239 202H275M270 190H384" fill="none" stroke="#fcce85" strokeWidth="5" strokeLinecap="round"/>
        <path d="M243 216H380M273 204H380" stroke="#955636" strokeWidth="2"/>
        <path d="M315 190V204M350 204V216M300 216V226" stroke="#995c34" strokeWidth="2"/>
    </g>;
}

function Stand() {
    return <g transform="translate(405 224)">
        <path stroke="#7d5133" strokeWidth="6" d="M-39-95V1M39-95V1"/>
        <path d="M-44-99H44L52-74H-52Z" fill="#fff3cd"/>
        {[-42,-17,8,33].map((x,i)=><path key={x} d={`M${x}-99h10l${i*4-5} 25q-8 12-15 0Z`} fill="#df6141"/>)}
        <path d="M-46-35H46V1H-46Z" fill="#ad6039"/>
        <path d="M-46-26H46M-46-12H46" stroke="#f1ae61" strokeWidth="8"/>
        {[-26,0,26].map(n=><Toy key={n} name="apple" x={n} y={-47} size={33}/>)}
    </g>;
}

function Foldout({p,ticket}) {
    const open=ease((p-.12)/.65);
    return <g transform={`translate(${171+open*151} ${185-60*open}) scale(${.09+open}) rotate(${-8*open})`}>
        {ticket?<g>
            {[0,1,2,3,4,5].map(i=><g key={i} transform={`translate(${(i%2)*76-38} ${(Math.floor(i/2)-1)*39})`}>
                <rect x="-34" y="-17" width="68" height="34" rx="6" fill="#fff2c0" stroke="#a76332" strokeWidth="2"/>
                <path d="M-12-17V17" stroke="#bb6d37" strokeWidth="2" strokeDasharray="3 4"/>
                <path d="M-4-7H22M-4 0H13M-4 7H23" stroke="#c76e3d" strokeWidth="3" strokeLinecap="round"/>
                <circle cx="-24" r="6" fill="#468370"/>
            </g>)}
        </g>:<g strokeLinejoin="round">
            <path d="M-84-50L-25-63L22-47L84-63V47L22 63L-25 46L-84 61Z" fill="#fff2ca" stroke="#99643e" strokeWidth="3"/>
            <path d="M-25-62L22-46V62L-25 46Z" fill="#f3d9a5"/>
            <path d="M-78-7Q-37-35-13-3T78-29" fill="none" stroke="#88ccc3" strokeWidth="12"/>
            <path d="M-55 27L-34 7L-29-28L42 25L54-22" fill="none" stroke="#317060" strokeWidth="4" strokeDasharray="5 6" strokeLinecap="round"/>
            <circle cx="-55" cy="27" r="8" fill="#317060"/>
            <path d="M54-6Q29-33 54-39Q79-33 54-6" fill="#d64e31"/>
            <circle cx="54" cy="-27" r="5" fill="#ffefb5"/>
        </g>}
    </g>;
}

function Launch({p}) {
    const x=310+112*p;
    const y=188-134*Math.sin(p*Math.PI/2);
    return <>
        <path fill="none" d={`M299 198Q${x-42} ${y+62} ${x} ${y}`} stroke="#765132" strokeWidth="1.7"/>
        <g transform={`translate(${x} ${y}) rotate(${18+6*Math.sin(p*8)}) scale(${.48+.38*p})`}><Kite/></g>
    </>;
}

function Transit({hero,x,vehicle,group=false,direction=1}) {
    if(vehicle===3) return <svg x={x-85} y={ground-156} width="170" height="161">
        <Cyclist distance={x-98} fraction={hero.fraction}/>
    </svg>;
    return <g transform={`translate(${x} 0) scale(${direction} 1)`}>
        {group && <g>
            <Person x={-51} hero={{stage:1,fraction:.9}} y={ground-48} scale={.78}/>
            <Person x={51} hero={{stage:2,fraction:0}} y={ground-44} scale={.81}/>
        </g>}
        <Person hero={hero} x={0} y={ground-(vehicle===3?17:23)}/>
        <svg x="-87" y={ground-82} width="174" height="85" overflow="visible"><Vehicle stage={vehicle}/></svg>
    </g>;
}

function Action({move,t}) {
    const {id}=move;
    const motion=poseAt(id,t);
    const {x,lift,progress:p,vehicle}=motion;
    const ball=ballAt(t);
    return <svg viewBox="0 0 500 272" aria-hidden="true">
        {(id==='hello'||id==='more') && <Friend index={5} x={398}/>}
        {id==='crawl' && <Toy name="cat" x={401} y={205} size={63}/>}
        {id==='reach' && <Toy name="ball" size={54} x={311-139*p} y={205} spin={-364*p}/>}
        {id==='my-turn' && <>
            <path d="M408 226V161H467V226" stroke="#fffbea" strokeWidth="6" fill="#a9dbc966" strokeLinejoin="round"/>
            {[420,432,444,456].map(n=><path key={n} d={`M${n} 166V226`} stroke="#fffbea" strokeWidth="2"/>)}
            <ellipse cx={ball.x} cy="227" rx={18-ball.height*.075} ry="4" fill="#784834" opacity=".23"/>
            <Toy name="ball" size={48} x={ball.x} y={208-ball.height} spin={ball.spin}/>
        </>}
        {id==='where' && <Steps/>}
        {id==='list' && <Stand/>}
        {id==='promise' && <Friend index={7} x={391} height={109}/>}
        {id==='plans' && <svg x={165+172*p} y={ground-145} width="140" height="132"><Cyclist friend distance={172*p}/></svg>}
        {id==='bargain' && <Friend index={7} x={431-78*p}/>}
        {id==='coach' && <Person x={164+200*p} hero={{stage:2,fraction:.4}} scale={.87} motion={motion}/>}
        {id==='closing' && <Person x={282} hero={{stage:1,fraction:.51}} scale={.93}/>}
        {vehicle?<Transit x={x} vehicle={vehicle} hero={move} group={id==='pitch'}/>:
            <Person hero={move} x={x} y={ground-lift} motion={motion}/>}
        {id==='yesterday' && <g transform={`translate(${325-182*p} ${211-89*arc(p)-25*p}) rotate(${120*p-20})`}>
            <rect x="-9" y="-22" width="18" height={44*(1-ease((p-.84)/.16))} rx="8" fill="#f3b35f" stroke="#92492a" strokeWidth="2"/>
            {p<.9 && <path d="M-5-7L5-12M-5 3L5-2M-5 13L5 8" stroke="#fff2b0" strokeWidth="3" strokeLinecap="round"/>}
        </g>}
        {(id==='directions'||id==='permission') && <Foldout p={p} ticket={id==='permission'}/>}
        {id==='agreement' && <g transform={`translate(${x+48+86*p**6} ${167+39*p**6})`}>
            <rect x="-21" y="-19" width="42" height="39" rx="3" fill="#e69049" stroke="#713e2e" strokeWidth="2"/>
            <path d="M-21-9H21M0-19V20" stroke="#ffe0a2" strokeWidth="5"/>
        </g>}
        {id==='closing' && <Launch p={p}/>}
    </svg>;
}

// Replay the move locally. A hidden tab cannot accumulate animation ticks
// and switching languages or leaving the route cancels the frame callback.
function Performance({move,run}) {
    const [t,setTime]=useState(0);
    const start=useRef(null);
    useEffect(()=>{
        if(!run) return;
        const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
        let frame;
        function step(time) {
            start.current??=time;
            const elapsed=motion.matches?1:Math.min(1,(time-start.current)/2050);
            setTime(elapsed);
            if(elapsed<1) frame=requestAnimationFrame(step);
        }
        frame=requestAnimationFrame(step);
        return ()=>cancelAnimationFrame(frame);
    },[run]);
    return <Action move={move} t={t}/>;
}

export default function Movement({move,run,lang}) {
    return <div className="kite-art mp-park" aria-hidden="true" data-move={move.id} data-run={run}>
        <Scenery es={lang==='es'} stage={move.stage} scene={move.id} flying={false}/>
        <Performance move={move} key={run} run={run}/>
    </div>;
}
