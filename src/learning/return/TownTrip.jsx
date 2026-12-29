import { Apple, Clock3, Croissant } from 'lucide-react';
import { Line, Listen } from '../Elements';
import { useLearner } from '../useLearner';
import { signs } from '../data/signs';
import Landmark from '../world/Landmark';
import Resident from '../town/Resident';
import { clocks, names } from './lines';
import { dropoff } from './meeting';

function Kite({stop}) {
    const flying=stop==='bakery';
    return <g transform={flying?'translate(130 44) rotate(-20)':
        stop==='market'?'translate(526 183) rotate(17) scale(.74)':'translate(447 66) rotate(16)'}>
        <path d="M0 37C-8 82 42 48 13 99" stroke="#9b402e" strokeWidth="2.5" fill="none"/>
        {[[-1,49],[13,66],[20,82]].map(([x,y])=>
            <path key={y} transform={`translate(${x} ${y}) rotate(22)`} fill="#d54931" d="M-10 -5L10 5V-5L-10 5Z"/>)}
        <path d="M0 -26L29 -1L0 39L-29 -1Z" fill="#e55033" stroke="#9c3026" strokeWidth="2"/>
        <path d="M0 -26L-29 -1H0V39L29 -1H0Z" fill="#ba352c"/>
        <path d="M0 -26V39M-29 -1H29" stroke="#ffb783" strokeWidth="2"/>
    </g>;
}

function Tree({x,y,s=1}) {
    return <g transform={`translate(${x},${y}) scale(${s})`}>
        <ellipse cx="1" cy="2" rx="23" ry="7" fill="#4f8745" opacity=".25"/>
        <path d="M-3 0L-6 -48H6L3 0Z" fill="#855631"/>
        <path d="M3 -17C30 -18 23 -44 15 -49C20 -70 -11 -78 -14 -53C-27 -42 -27 -14 3 -17" fill="#3e8463"/>
        <path d="M-12 -48Q-1 -73 10 -54Q3 -46 -12 -48M-12 -41Q-2 -51 3 -39Z" fill="#72aa5e"/>
    </g>;
}

const trails={
    bakery:'M320 146C306 231 210 196 204 247S260 327 128 337',
    market:'M320 146C334 231 430 196 436 247S380 327 512 337'
};

function Valley({stop}) {
    return <svg viewBox="0 0 640 392" className="kt-valley" aria-hidden="true">
        <path fill="#c5e7eb" d="M0 0H640V392H0Z"/>
        <circle cx="76" cy="55" r="34" fill="#ffe39a"/>
        <g fill="#fff9eb">
            <path d="M29 88Q22 66 45 68Q56 43 83 70Q108 64 108 88Z"/>
            <path d="M475 56Q471 33 500 34C513 0 553 1 560 31Q591 24 600 56Z"/>
        </g>
        <path fill="#9bc1a0" d="M0 132Q98 77 160 114Q260 43 401 108Q515 51 640 109V266H0Z"/>
        <path fill="#bcd998" d="M0 129C146 170 159 100 344 128S513 160 640 112V392H0Z"/>
        <path fill="#9acc89" d="M0 189Q92 243 155 177T301 181Q328 175 399 195T640 169V392H0Z"/>
        <path fill="#c9df95" d="M0 292Q133 263 252 288T487 291T640 298V392H0Z"/>
        <path d="M330 161Q284 211 320 248T322 314T289 392" fill="none"
            stroke="#67bbb0" strokeWidth="52"/>
        <path d="M311 202Q300 225 331 254T331 308T313 363M299 324Q277 368 282 387" fill="none"
            stroke="#9dd5c6" strokeWidth="5" strokeLinecap="round"/>
        <path d="M265 308L375 335" stroke="#775538" strokeWidth="30"/>
        <path d="M265 308L375 335" stroke="#db995b" strokeWidth="26" strokeDasharray="9 2"/>
        <path d="M0 335Q166 356 267 310M373 335Q541 359 640 322" stroke="#ffe4a4" strokeWidth="19" fill="none"/>
        {Object.entries(trails).map(([id,d])=><g key={id} fill="none" strokeLinecap="round">
            <path d={d} stroke="#ffebb9" strokeWidth="26"/>
            <path d={d} stroke={stop===id?'#a44825':'#c4a575'} strokeWidth={stop===id?7:4} strokeDasharray="3 13"/>
        </g>)}
        {[[17,190],[53,177,.7],[184,167],[227,165,.62],[571,170,.72],[607,187],[412,179,.6],
            [26,321,.7],[608,322,.92],[280,287,.69],[362,265,.74],[245,389,.8],[449,388,.64]].map(([x,y,s])=>
            <Tree x={x} y={y} s={s} key={x}/>)}
        <g fill="#fff0aa">{[78,156,493,512].map(x=><g key={x} transform={`translate(${x} 180)`}>
            <circle r="4"/><circle cx="14" cy="8" r="3"/><circle cx="-8" cy="14" r="4"/></g>)}</g>
        <Kite stop={stop}/>
    </svg>;
}

function Badge({who,place}) {
    return <span className="kt-pin" data-where={place} data-who={who}>
        <Resident portrait person={{index:who==='Lina'?5:6}}/>
    </span>;
}

// These are proposed routes, so a wrong hour can still be repaired before
// anyone leaves. The map cannot supply the missing detail during recall.
function routes(state) {
    const {phase,plan,answer,conflict}=state;
    if(phase==='done'||conflict) return {Sam:dropoff(state),Lina:answer};
    if(phase==='check') return {Lina:answer};
    if(phase==='confirm'||phase==='invite') return {Sam:plan};
    return {};
}

export default function TownTrip({state}) {
    const {lang}=useLearner();
    const plans=routes(state);
    const arrived=state.phase==='done';
    const stop=arrived?plans.Sam.place:null;
    return <section aria-label="Meeting map" className="kt-map">
        <div className="kt-scenery" aria-hidden="true">
            <Valley stop={stop}/>
            {['station','bakery','market'].map((id,i)=><span className={'kt-site kt-'+id} key={id}>
                <Landmark index={[3,1,2][i]}/>
            </span>)}
            {['Sam','Lina'].map(who=><Badge key={who} who={who} place={plans[who]?.place||'station'}/>)}
        </div>
        <div className="kt-signs">
            {[1,2].map(i=><div key={i} role="group" aria-label={i===1?'Bakery':'Market'}>
                {i===1?<Croissant size={19} aria-hidden="true"/>:<Apple size={19} aria-hidden="true"/>}
                <Line>{signs[lang][i]}</Line><Listen compact text={signs[lang][i]}/>
            </div>)}
        </div>
        <div className="kt-itinerary">
            {Object.entries(plans).filter(([,item])=>item.place||item.time).map(([who,{place,time}])=>
                <p key={who}><strong>{who}</strong><span>{names[place]||'Place?'}</span>
                    <span><Clock3 size={16} aria-hidden="true"/>{clocks[time]||'Time?'}</span></p>)}
            {!Object.keys(plans).length && <p>{state.phase==='news'?'Sam has a new plan.':'Lina is waiting for your message.'}</p>}
            {state.phase==='invite' && !state.plan.time && !state.plan.place &&
                <p>Fly it by the bakery or show it at the market.</p>}
        </div>
    </section>;
}
