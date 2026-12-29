import { BookOpen, CircleHelp, Clock3, MapPin, TrainFront, Trees } from 'lucide-react';
import { hours, places } from './lines';

function Tree({x,y,size=1,leaf='#339070'}){
    return <g transform={`translate(${x} ${y}) scale(${size})`}>
        <ellipse cy="2" rx="32" ry="6" fill="#477e5f" opacity=".25"/>
        <path d="M0-128C-31-128-60-33-11-28C27-24 48-45 28-87C19-111 11-128 0-128" fill={leaf}/>
        <path d="M-4-101C16-61 34-49 18-35C7-23-8-26-23-34C-36-45-26-73-4-101" fill="#106255" opacity=".27"/>
        <path d="M0 0V-77M0-35l-17-18M0-53l14-15" stroke="#794937" strokeWidth="5" strokeLinecap="round" fill="none"/>
    </g>;
}

function Station(){
    return <g>
        <path d="M0 144H244V246H0" fill="#fff4d6"/>
        <path d="M0 227H244V246H0" fill="#d57543"/>
        <path d="M0 100H207L253 151H0" fill="#2c6371"/>
        <path d="M0 145H249V153H0" fill="#163f48"/>
        {[24,55,168,199].map(x=><g key={x} transform={`translate(${x} 171)`}>
            <rect width="19" height="39" rx="5" fill="#467787"/>
            <path d="M9.5 0V37M0 16H19" stroke="#fff1cf" strokeWidth="2"/>
            <path d="M-3 40H22" stroke="#d48349" strokeWidth="5"/>
        </g>)}
        <path d="M86 113V246H154V113L120 80Z" fill="#f8bf6b" stroke="#ed9057" strokeWidth="3"/>
        <path d="M74 116L120 76L166 116" stroke="#235469" strokeWidth="10" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M99 246V196A21 21 0 0 1 141 196V246" fill="#28545d" stroke="#fff4d6" strokeWidth="4"/>
        <circle cx="120" cy="135" r="21" fill="#fff7dc" stroke="#ba5841" strokeWidth="4"/>
        <path d="M112 144L120 133L133 129" stroke="#284848" strokeWidth="4" fill="none" strokeLinecap="round"/>
        <path d="M120 181V246M99 205H141" stroke="#ffe8b6" strokeWidth="3"/>
        <path d="M76 250H164M70 256H170" strokeWidth="6" stroke="#6a8584"/>
        <g transform="translate(190 91)">
            <circle r="26" fill="#fff" stroke="#24606b" strokeWidth="5"/>
            <TrainFront x={-16} y={-16} width="32" height="32" color="#245766" strokeWidth="2.5"/>
        </g>
    </g>;
}

function Bench(){
    return <g transform="translate(410 203)">
        <path d="M0 50H102" stroke="#78a865" strokeWidth="11" strokeLinecap="round"/>
        <path d="M13 5V49M89 5V49" stroke="#334e4c" strokeWidth="6" strokeLinecap="round"/>
        <path d="M0 8H102M0 21H102M0 34H102" stroke="#b95835" strokeWidth="10" strokeLinecap="round"/>
        <path d="M0 5H102M0 18H102M0 31H102" stroke="#f0a347" strokeWidth="3" strokeLinecap="round"/>
    </g>;
}

function Storybook(){
    return <g>
        <path d="M-48-18L-4-11H4L48-18V27L7 35H-7L-48 27Z" fill="#b6473d" stroke="#7d3e34" strokeWidth="3"/>
        <path d="M-43-24Q-19-30 0-16Q19-30 43-24V18Q22 16 0 28Q-16 17-43 18Z" fill="#fff5d7" stroke="#c88d59" strokeWidth="2"/>
        <path d="M0-15V27M12-9L35-14M12 0L35-4M12 9L28 6" stroke="#c88d59" strokeWidth="3" strokeLinecap="round" fill="none"/>
        <path d="M-22-15L-8-5L-21 12L-36-8Z" fill="#eb764c"/>
        <path d="M-22-15L-21 12L-36-8Z" fill="#e64b35"/>
        <path d="M21 20V38L30 30L39 34V18" fill="#157362"/>
    </g>;
}

// Only the listener’s public choice moves the book. Neither the initial plan
// nor its update can leak onto the other player’s private screen.
function View({place}){
    return <svg className="bs-scene" aria-hidden="true" viewBox="0 0 608 362">
        <rect width="608" height="362" fill="#b8e3e8"/>
        <circle cx="461" cy="75" r="44" fill="#ffd471"/>
        <g fill="#fff9df">
            <path d="M19 53Q25 32 45 37Q64 5 88 30Q117 26 124 53"/>
            <path d="M336 81Q351 58 367 65Q383 35 407 62Q430 60 435 81"/>
        </g>
        <path d="M0 170Q156 120 290 145Q480 63 608 109V290H0Z" fill="#8bbca0"/>
        <path d="M0 197Q167 114 341 188Q540 123 608 130V296H0Z" fill="#75a279"/>
        <path d="M0 242Q320 190 608 227V362H0Z" fill="#c2d981"/>
        <path d="M0 254Q264 249 274 239L333 240Q407 248 566 255L461 285Q390 275 347 278L408 362H211L272 279Q124 277 0 307" fill="#f5d9a0"/>
        <path d="M283 239L300 220H316L326 238" fill="#f5d9a0"/>
        <Tree x={272} y={226} size={.62} leaf="#4b9e68"/>
        <Tree x={352} y={226} size={.75}/>
        <Station/>
        <Tree x={390} y={241} size={1.07} leaf="#38825f"/>
        <Tree x={558} y={249} size={1.56}/>
        <Tree x={600} y={266} size={.85} leaf="#146854"/>
        <Tree x={497} y={229} size={.68} leaf="#52a05f"/>
        <Bench/>
        <g fill="none" strokeWidth="3" stroke="#365a5c" strokeLinecap="round">
            <path d="M223 48q10-8 18 1q8-9 17-1M278 73q8-8 15 0q7-8 13 0"/>
        </g>
        {[[208,315],[29,328],[175,300],[440,325],[550,290],[583,347],[52,314],[466,298]].map(([x,y])=>
            <g key={x} transform={`translate(${x} ${y})`}>
                <path d="M0 10V0M0 9L-7 4M0 9L7 3" strokeWidth="3" strokeLinecap="round" stroke="#388465"/>
                <circle r="6" fill="#fffdf3"/><circle r="2.8" fill="#ec9139"/>
            </g>)}
        <g className="bs-parcel" data-place={place??'middle'}>
            <ellipse cy="47" rx="51" ry="7" fill="#795732" opacity=".2"/>
            <Storybook/>
        </g>
    </svg>;
}

export function Plan({plan,title}) {
    const {place,time}=plan;
    const Icon=place==='park'?Trees:place==='station'?TrainFront:CircleHelp;
    return <div className="bs-plan">
        <h3>{title}</h3>
        <p><Icon aria-hidden="true" size={18}/>{places[place]||'Place unclear'}</p>
        <p><Clock3 aria-hidden="true" size={18}/>{hours[time]||'Time unclear'}</p>
    </div>;
}

export default function Square({plan}) {
    return <div className="bs-map">
        <View place={plan?.place}/>
        <div className="bs-strip">
            <span><TrainFront size={18}/>Train station</span>
            <span><Trees size={18}/>Park</span>
        </div>
        <div className="bs-today">
            {plan?
                <><MapPin size={19}/><span>{places[plan.place]||'Place unclear'} · {hours[plan.time]||'Time unclear'}</span></>:
                <><BookOpen size={19}/><span>Afternoon collection</span></>}
        </div>
    </div>;
}
