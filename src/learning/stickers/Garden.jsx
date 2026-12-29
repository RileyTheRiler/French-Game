import { useId } from 'react';
import { Kite } from '../growth/Invitation';
import { PropDrawing } from '../world/Props';
import { objectLabel, placeLabel, places } from './lines';

const pins={on:[163,175],under:[163,290],behind:[430,191],front:[493,300]};

function Cottage({x,y,size,roof}) {
    return <g transform={`translate(${x} ${y}) scale(${size})`}>
        <path d="M-36 0V-53L0-86L36-53V0" fill="#fff0cc"/>
        <path d="M-11 0v-22a11 11 0 0 1 22 0V0M-28-42h10v15h-10M18-42h10v15H18" fill="#598787"/>
        <path d="M20-63v-21h11v30" fill="#c87954"/>
        <path d="M-44-51L0-93L44-51H29L0-79L-30-51Z" fill={roof}/>
    </g>;
}

function GardenSky({id}) {
    return <>
        <rect width="640" height="380" fill={`url(#${id}-sky)`}/>
        <g transform="translate(98 73)">
            {Array.from({length:12},(_,i)=><path key={i} d="M0-42v-10" strokeLinecap="round"
                stroke="#fff3a8" strokeWidth="5" transform={`rotate(${30*i})`}/>)}
            <circle r="33" fill="#ffcf62"/><circle r="28" fill="#ffdb77"/>
        </g>
        <path fill="#fffef1" d="M-10 85q9-26 38-16q12-30 42-14q11 6 16 20q31-1 35 17H-10ZM176 48q1-13 19-14q6-23 31-19q17 2 23 20q22-3 28 13Z"/>
        <path fill="#cce4c2" d="M-8 112Q56 84 135 126Q286 27 418 121T686 88V235H-8Z"/>
        <path fill="#82b9a1" d="M-10 129Q82 99 224 143Q361 68 489 133L670 89V241H-10Z"/>
        <g transform="translate(321 58) rotate(23) scale(.8)"><Kite/></g>
        <path d="M193 80q11-4 17 5q5-9 14-9m-65 12q8-3 12 3q3-6 10-6" fill="none"
            stroke="#42807e" strokeLinecap="round" strokeWidth="3"/>
        <Cottage x={247} y={165} size={0.5} roof="#c66047"/>
        <Cottage x={308} y={171} size={0.64} roof="#ce7641"/>
        <Cottage x={357} y={167} size={0.41} roof="#a0493c"/>
        <path fill="#489376" d="M0 189v-62q20-28 51 4q29-27 59 8q9-41 61-21q30-9 46 27q19-11 39 8q43-12 83 2q8-19 34-19q23-15 42 2q35-34 70-2q29-37 61-7q40-35 60 3q13-18 34-14v88Z"/>
        <path fill="#b6ce74" d="M0 172Q143 147 284 173Q416 194 640 147V237H0Z"/>
        <path fill="#f4d793" d="M0 205C310 197 388 178 265 154Q326 150 366 180Q482 202 640 177V266H0Z"/>
        <path fill={`url(#${id}-grass)`} d="M0 213Q164 185 347 217T640 199V380H0Z"/>
        <path d="M546 238q32-13 49-6m-265 14 24-3m-26 8h13M37 244l56-11m236 83 47-3m-30 10h19"
            stroke="#d8e482" strokeWidth="6" strokeLinecap="round" opacity=".75"/>
        <path fill="#539a60" d="M0 380V324q50-43 104 27q107-5 144 18q55-26 133-4q62-27 164-18q55-67 100-31v64Z"/>
    </>;
}

function Bench() {
    return <g>
        <ellipse cx="163" cy="336" rx="153" ry="19" fill="#376947" opacity=".38"/>
        {[62,246].map(x=><g key={x} transform={`translate(${x} 0)`}>
            <rect x="-2" y="119" width="18" height="210" rx="8" fill="#38635b"/>
            <path d="M-11 336h42m-20-86v82m-2-47 34-37" stroke="#244f49" fill="none" strokeWidth="13" strokeLinecap="round"/>
        </g>)}
        {[127,168].map(y=><g key={y} transform={`translate(0 ${y})`}>
            <rect x="36" width="255" height="36" rx="7" fill="#a75330"/>
            <rect x="36" width="255" height="30" rx="7" fill="#df8045"/>
            <path d="M45 4h237M87 19h42m70 4h23" stroke="#fbb573" strokeWidth="3.5" strokeLinecap="round"/>
            <circle cx="68" cy="15" r="4" fill="#84412d"/><circle cx="255" cy="15" r="4" fill="#84412d"/>
        </g>)}
        <rect x="25" y="219" width="277" height="19" rx="5" fill="#90442d"/>
        <path d="M36 211H291L301 223H25Z" fill="#f6ad5e"/>
        <path d="M35 224H292" stroke="#dc7740" strokeWidth="5" strokeLinecap="round"/>
    </g>;
}

function Tree() {
    return <g>
        <ellipse cx="492" cy="298" rx="124" ry="29" fill="#367752" opacity=".48"/>
        <path d="M454 183Q453 121 404 75L434 71Q457 93 473 122Q478 86 472 51L511 47Q502 106 508 132Q547 106 562 68L590 84Q568 131 528 156Q520 190 529 222Q536 268 586 286Q546 289 521 280L531 310Q493 303 479 287Q459 299 404 289Q453 266 454 229Z" fill="#824631"/>
        <path d="M468 184Q463 142 439 104Q475 123 484 156Q486 109 496 105Q496 145 506 196T473 269Q494 219 468 184" fill="#ac6540"/>
        <path d="M469 176q-1 28 6 42m42-19q-2 46 24 70m-58-10q-6 18-28 25" fill="none" stroke="#683a2d" strokeWidth="5" strokeLinecap="round"/>
        <ellipse cx="501" cy="194" rx="11" ry="18" fill="#62362b" transform="rotate(-14 501 194)"/>
        <ellipse cx="501" cy="194" rx="6" ry="12" fill="#a56741"/>
        <path fill="#21644f" d="M382 84C329 48 373-6 420 2Q450-54 541-22Q608-47 670 29V103Q650 165 579 126Q536 159 491 111Q444 130 410 109Q380 113 382 84"/>
        <path fill="#318561" d="M367 52Q341 11 399 4Q434-46 522-14Q582-51 667 4V80Q624 139 581 103Q559 126 531 102Q506 128 465 83Q410 111 393 85Q370 86 367 52"/>
        <path fill="#64a85b" d="M393 7Q398-44 512-24Q551-29 565 30Q548 59 515 54Q501 82 460 65Q442 96 410 65Q373 77 355 53Q345 14 393 7"/>
        <path d="M389 34q9-9 19-8m57 9 9-9m35 12 9-3m60 26q12-14 24-10m11 35 11-8"
            stroke="#b8d86e" fill="none" strokeWidth="9" strokeLinecap="round"/>
    </g>;
}

function Flowers() {
    return <g>
        {[[21,269],[58,362],[96,369],[295,308],[344,354],[572,335],[612,305],[624,260]].map(([x,y],i)=>
            <g transform={`translate(${x} ${y}) rotate(${i%2?15:-15}) scale(${i%3?.8:1})`} key={x}>
                <path fill="#397947" d="M0 23Q-20 23-19 10Q-7 9-2 20V2H2V20Q6 8 17 10Q21 18 0 23"/>
                <path d="M-6 3Q-19 0-11-7Q-8-10-6-8Q-3-20 4-14Q8-12 6-6Q19-6 15 3Q13 7 6 6Q5 17-3 13Q-8 11-6 3" fill={i%3?'#fff5d9':'#ff8653'}/>
                <circle r="5" fill="#ffbb38"/>
            </g>)}
    </g>;
}

function Sticker({thing,place,id,placed,offset=0}) {
    const [x,y]=pins[place];
    const angle={on:-7,under:6,behind:5,front:-6}[place];
    return <g transform={`translate(${x+offset} ${y}) rotate(${angle})`}>
        <g className={placed?'sb-landed':undefined}>
            {placed && <circle r="53" fill="#ffdf73" stroke="#18453a" strokeWidth="4" strokeDasharray="9 6"/>}
            <g filter={`url(#${id}-paper)`}><PropDrawing name={thing}/></g>
        </g>
    </g>;
}

function Landscape({items,attempt,thing}) {
    const id=useId().replace(/[^a-z0-9_-]/gi,'');
    const moving=attempt && items[attempt]!==thing;
    function stickers(place) {
        const highlight=attempt===place;
        const item=items[place];
        const both=moving&&highlight&&item;
        const dx=place==='behind'?0:43;
        return <>
            {item&&(!moving||item!==thing)&&<Sticker id={id} thing={item} place={place} placed={highlight&&!moving}
                offset={both?(place==='behind'?-82:-dx*.5):0}/>}
            {moving&&highlight&&<Sticker key={place} id={id} thing={thing} place={place} placed offset={both?dx:0}/>}
        </>;
    }

    return <svg className="sb-garden" aria-hidden="true" viewBox="0 0 640 380">
        <defs>
            <linearGradient id={id+'-sky'} x2="0" y2="1">
                <stop stopColor="#83d3df"/><stop offset=".62" stopColor="#fff6ca"/>
            </linearGradient>
            <linearGradient id={id+'-grass'} x2="0" y2="1">
                <stop stopColor="#b0cb60"/><stop offset="1" stopColor="#7fb04e"/>
            </linearGradient>
            <filter id={id+'-paper'} x="-36%" y="-40%" width="172%" height="184%" colorInterpolationFilters="sRGB">
                <feMorphology in="SourceAlpha" operator="dilate" radius="5" result="edge"/>
                <feFlood floodColor="#fff9e4"/>
                <feComposite in2="edge" operator="in"/>
                <feDropShadow dx="1" dy="5" stdDeviation="2" floodColor="#543113" floodOpacity=".31"/>
                <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
        </defs>
        <GardenSky id={id}/>
        <Bench/>
        {stickers('on')}{stickers('under')}{stickers('behind')}
        <Tree/>
        {stickers('front')}
        <Flowers/>
    </svg>;
}

export function Garden({picture,showAll,attempt,choose,description}) {
    const {thing,items}=picture;
    return <div className="sb-scene">
        <div role="img" aria-label={description}>
            <Landscape items={showAll?items:{}} attempt={attempt} thing={thing}/>
        </div>
        {choose && <div role="group" aria-label={'Place the '+objectLabel[thing]+' sticker'}>
            {places.map((place,i)=>{
                const [x,y]=pins[place];
                return <button type="button" key={place} className="sb-pin" data-tried={attempt===place}
                    style={{left:x/640*100+'%',top:y/380*100+'%'}}
                    aria-label={`${i+1} · ${placeLabel[place]}`}
                    onClick={()=>choose(place)}>{i+1}</button>;
            })}
        </div>}
    </div>;
}
