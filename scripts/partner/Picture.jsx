import { PropDrawing } from '../../src/learning/world/Props.jsx';
import { places } from './pages.mjs';

function Train() {
    return <>
        <path fill="#fdf0ca" d="M0 25H440V145H0z"/>
        <path fill="#de6644" d="M0 25H440V35H0zM0 98H440V132H0z"/>
        {Array.from({length:10},(_,i)=><g key={i} transform={`translate(${i*50-37} 45)`}>
            <rect width="38" height="42" rx="8" fill="#346077"/>
            <path fill="#8ec4d1" d="M4 19 17 4h14L4 32zm25 19 6-6V19L15 38Z"/>
        </g>)}
        <path d="M173 25H240V145H173Z" fill="#6d929a"/>
        {[178,208].map(x=><rect key={x} x={x} y="41" width="26" height="95" rx="6" fill="#2e5865"/>)}
        <path d="M0 130H440V150H0zM24 0H39V162H24zM414 0H429V162H414Z" fill="#224951"/>
        <path d="M0 0H440V15H0Z" fill="#385b61"/>
        <path stroke="#365861" strokeWidth="8" d="M262 5v27"/>
        <circle r="27" cx="262" cy="47" fill="#fff8dc" stroke="#1b4645" strokeWidth="6"/>
        <path stroke="#1b4645" strokeWidth="4" d="M262 31V47l-11 6" strokeLinecap="round" fill="none"/>
        <path d="M0 160H440" stroke="#fff3cf" strokeWidth="5" strokeDasharray="24 7"/>
    </>;
}

function Market() {
    return <>
        <path d="M0 109Q40 21 110 67T260 70T440 23V151H0Z" fill="#92bd85"/>
        <path d="M0 129Q66 53 129 112T276 101T440 77V145H0Z" fill="#487e61"/>
        <path d="M20 129q24-70 72-37q15-46 84 12l-2 34H12Z" fill="#2c6e5e"/>
        {Array.from({length:9},(_,i)=><g key={i} transform={`translate(${i*20+7} 105)`}>
            <circle cy="-6" r="13" fill="#cf5738"/><circle cx="9" r="10" fill="#ffc552"/>
        </g>)}
        <path d="M0 108H193v35H0Z" fill="#bc7545"/>
        <path d="M0 122H193" stroke="#895734" strokeWidth="4"/>
        <path d="M10 0H22V165H10zM420 0H432V165H420z" fill="#714833"/>
        {Array.from({length:11},(_,i)=><path key={i} d={`M${40*i} 0h40v32q-20 28-40 0Z`} fill={i%2?'#ffefbb':'#c34d36'}/>)}
        <path d="M0 29H440" stroke="#8c422c" strokeWidth="4" opacity=".25"/>
        <path d="M0 163H440M0 204H440M220 147v87m-99-87-37 87m233-87 37 87" stroke="#c88965" strokeWidth="3" opacity=".46"/>
    </>;
}

function Table() {
    return <>
        <ellipse cy="210" rx="93" ry="12" fill="#57442b" opacity=".18"/>
        {[ -65,65 ].map(x=><g key={x}>
            <path d={`M${x-8} 128h16v82h-16Z`} fill="#865633"/>
            <path d={`M${x-5} 145v61`} stroke="#c68e4f" strokeWidth="4"/>
        </g>)}
        <rect y="128" x="-88" width="176" height="21" rx="5" fill="#965633"/>
        <rect y="118" x="-92" width="184" height="18" rx="5" fill="#e4a456" stroke="#694932" strokeWidth="3"/>
        <path d="M-86 122H86" stroke="#ffdf96" strokeWidth="3"/>
    </>;
}

function Case() {
    return <>
        <ellipse cy="208" rx="88" ry="14" fill="#685033" opacity=".24"/>
        <path d="M-21 114v-13q0-9 9-9h24q9 0 9 9v13" fill="none" stroke="#193a46" strokeWidth="11"/>
        <path d="M-50 196v9M49 196v9" fill="none" stroke="#193a46" strokeWidth="15" strokeLinecap="round"/>
        <rect x="-72" y="108" width="144" height="93" rx="19" fill="#164449" stroke="#123637" strokeWidth="3"/>
        <rect x="-69" y="110" width="135" height="84" rx="16" fill="#228278"/>
        <path d="M-42 109v88M41 109v88" stroke="#f2b657" strokeWidth="11"/>
        <path d="M-42 115v68M41 115v68" stroke="#ffda86" strokeWidth="3"/>
        <path d="m-45 112-3 34 21 4 4-22-11-16Z" fill="#fff4cf" stroke="#774c33" strokeWidth="2"/>
        <path d="M-13 127h26" stroke="#153b39" strokeWidth="7" strokeLinecap="round"/>
        <circle cx="16" cy="164" r="13" fill="#fff0ae"/>
        <path d="M5 170 16 155 25 170" fill="#277779"/>
    </>;
}

function Item({name,x,y}) {
    return <g transform={`translate(${x} ${y})`}>
        <ellipse cy="29" rx="36" ry="7" opacity=".19" fill="#482b11"/>
        <circle r="36" fill="#fffdf3" stroke="#2d514d" strokeWidth="2"/>
        <g transform="scale(.72)"><PropDrawing name={name}/></g>
    </g>;
}

export default function Picture({turn,scene}) {
    const {item,place,english}=turn;
    const station=scene==='station';
    const table=station?110:328, bag=station?316:130;
    const caption=`The ${english} is ${places[place].toLowerCase()}.`;
    return <figure>
        <svg viewBox="0 0 440 240" role="img" aria-label={caption} xmlns="http://www.w3.org/2000/svg">
            <rect width="440" height="240" fill="#bfe5e7"/>
            <rect y="139" width="440" height="101" fill={station?'#eccd99':'#f6c59c'}/>
            {station?<Train/>:<Market/>}
            <g transform={`translate(${table} 0)`}><Table/></g>
            {place==='on' && <Item name={item} x={table} y={88}/>}
            {place==='under' && <Item name={item} x={table} y={184}/>}
            {place==='behind' && <Item name={item} x={bag+(station?78:-78)} y={144}/>}
            <g transform={`translate(${bag} 0)`}><Case/></g>
            {place==='front' && <Item name={item} x={bag} y={192}/>}
        </svg>
        <details><summary>Read this picture</summary>{caption}</details>
    </figure>;
}
