import { useState } from 'react';
import { Character, Cyclist, Vehicle } from '../world/Avatar';
import { useLearner } from '../useLearner';
import { Kite } from './Invitation';
import { appearance } from './appearance';

function Cottage({x,y,s,color,roof,bakery,flat}) {
    return <g transform={`translate(${x} ${y}) scale(${s})`}>
        <rect x="-47" y="-80" width="93" height="81" rx="3" fill={color}/>
        <path d="M25-80H46V1H25" fill="#943826" opacity=".14"/>
        <path d="M18-74V-107H31V-74" fill="#a4543f"/>
        <path d={flat?'M-53-77V-85H52V-77Z':'M-57-79L-38-107H27L54-79Z'} fill={roof}/>
        <rect x="-52" y="-80" width="104" height="5" rx="2" fill="#743c32" opacity=".68"/>
        {[-31,-8,16].map(px=><g key={px} transform={`translate(${px} -67)`}>
            <path d="M-7 21V6A7 7 0 0 1 7 6V21Z" fill="#3c696c" stroke="#fff1d2" strokeWidth="2"/>
            <path d="M0 0V20M-6 10H6" stroke="#ffdfaa" strokeWidth="1.7"/>
            <path d="M-10 23H10" stroke={roof} strokeWidth="3" strokeLinecap="round"/>
        </g>)}
        <path d="M-35-1V-27H-19V-1M-12-5V-27H24V-5" fill="#426363" stroke="#fff0c7" strokeWidth="3"/>
        {bakery && <>
            <path d="M-39-40H28L36-25H-45Z" fill="#fff3cd"/>
            {[-39,-17,5,27].map((px,i)=><path key={px} d={`M${px}-40h10l${i*3-5} 15q-6 8-12 0Z`} fill="#d55b40"/>)}
            {[-5,5,15].map(px=><ellipse key={px} cx={px} cy="-10" rx="5" ry="3" fill="#ffb751"/>)}
        </>}
    </g>;
}

export function Park({es,flying,scene,stage}) {
    const rain=scene==='plans';
    const evening=stage>=4;
    const sky=rain?'#b6d2d6':evening?'#ffcd9d':'#a7ded9';
    return <svg viewBox="0 0 500 272" preserveAspectRatio="xMidYMax slice">
        <rect width="500" height="272" fill={sky}/>
        {!rain && <g transform={evening?'translate(154 90)':'translate(156 64)'}>
            <circle r="45" fill="#ffedaa" opacity=".28"/>
            <circle r="33" fill="#ffdc79"/>
            <circle r="26" fill="#ffec94"/>
            {Array.from({length:10},(_,i)=><path key={i} d="M0-38V-44" transform={`rotate(${i*36})`} fill="none" stroke="#fff3bc" strokeWidth="3.3" strokeLinecap="round"/>)}
        </g>}
        <g fill="#fffbed" opacity={rain?.64:.91}>
            <path d="M-5 73Q4 58 26 61Q25 37 52 41Q75 6 94 49Q114 45 119 61Q143 62 148 73Z"/>
            <path d="M216 48Q220 35 237 35Q245 13 266 28Q284 26 285 40Q299 39 300 48Z"/>
            <path d="M324 99Q330 83 351 86Q365 48 392 76Q411 65 422 83Q448 73 465 99Z"/>
        </g>
        <path fill={evening?'#d99272':'#79b9a2'} d="M0 123Q67 65 187 109Q277 59 387 129Q454 56 500 115V210H0Z"/>
        <path fill={evening?'#c88064':'#61a185'} d="M0 97Q82 51 228 154Q322 99 383 130Q453 89 500 112V183H0Z"/>
        {Array.from({length:11},(_,i)=>{
            const x=i*49;
            return <g key={i} transform={`translate(${x} ${120+(i%3)*9})`}>
                <path d="M-12 42V-8H20V42Z" fill={['#f5d399','#fce5b5','#ffe6d3'][i%3]}/>
                <path d="M-16-8L-11-18H16L24-8Z" fill={i%2?'#ca6544':'#457573'}/>
                <path d="M-4 0V11M8 0V11M-4 18V29M8 18V29" stroke="#638781" strokeWidth="5"/>
            </g>;
        })}
        <path fill="#337866" d="M0 133H500V188H0Z"/>
        <Cottage x={386} y={172} s={.70} color="#f4b184" roof="#336262" flat={es}/>
        <Cottage x={65} y={178} s={1.04} color={es?'#f8bc6f':'#ffe4ac'} roof="#d75838" bakery flat={es}/>
        {[[147,174,.73],[324,170,.62],[463,187,1.34]].map(([x,y,s])=><g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
            <path d="M-6 2L-2-50H2L6 2Z" fill="#7d5840"/>
            <path d="M-27-67C-40-130 19-128 22-82C49-28-34-22-27-67" fill="#33816e"/>
            <path d="M-31-68Q-30-118 6-108Q-16-99-9-67Q-7-35-24-49Q-36-54-31-68" fill="#5caa7c"/>
            <path d="M0-12V-76M0-42L13-60M0-54L-13-72" stroke="#6b4d37" strokeWidth="4" fill="none" strokeLinecap="round"/>
        </g>)}
        <path fill="#95c477" d="M0 172Q100 163 240 173T500 171V272H0Z"/>
        <path fill="#75b272" d="M0 191Q209 169 500 185V272H0Z"/>
        <path d="M-5 197Q100 189 181 197T509 192V247Q333 253 177 239T-5 246Z" fill="#f3ce8e"/>
        <path d="M0 216Q122 198 220 213T500 211V242Q340 246 178 234T0 239Z" fill="#f8dfa7"/>
        {flying ? <>
            <path fill="none" stroke="#675740" strokeWidth="1.4" d="M338 45Q296 79 298 110Q304 150 264 179"/>
            <path d="M263 160V182" stroke="#995034" strokeWidth="5" strokeLinecap="round"/>
            <g transform="translate(338 45) rotate(24) scale(.93)"><Kite/></g>
        </> : <g>
            <path d="M111 81Q217 121 335 67" stroke="#78623d" strokeWidth="1.9" fill="none"/>
            {[[144,91],[174,95],[205,96],[236,94],[266,89],[296,81]].map(([x,y],i)=><path key={i} transform={`translate(${x} ${y}) rotate(${10-i*7})`}
                d="M-8 0H8L0 19Z" fill={['#ec5c38','#ffda7e','#185e6a'][i%3]}/>)}
        </g>}
        {scene==='why' && <path d="M246 230Q239 222 256 219Q264 210 284 219Q314 226 289 231Z" fill="#74c9c0"/>}
        <g fill="#2a846c">
            <path d="M-1 271V221Q46 255 20 206Q73 214 47 252Q83 216 122 267L131 272Z"/>
            <path d="M500 274V204Q448 201 467 257Q395 199 369 273Z"/>
        </g>
        {[[24,234],[71,260],[132,254],[330,259],[418,245],[472,207],[484,229]].map(([x,y],i)=>
            <g key={x} transform={`translate(${x} ${y})`}>
                <path d="M0 0L3 15" stroke="#307e60" strokeWidth="2.6"/>
                <path fill={i%2?'#ffe386':'#fff4d6'} d="M-6 1Q-12-4-5-5Q-4-12 2-6Q11-9 7 0Q11 7 2 6Q-5 11-6 1"/>
                <circle r="3" fill="#db643b"/>
            </g>)}
    </svg>;
}

// The character walks between four stops along the path. Keep a single
// scale for the figure across scenes as the body proportions change.
export default function Postcard({hero,scene,steps=0}) {
    const {lang}=useLearner();
    const [moving,setMoving]=useState(false);
    const {stage,fraction}=hero;
    const vehicle=stage>=3 && stage<=5;
    const {height}=appearance(stage,fraction);
    const flying=stage>1 || (stage===1 && fraction>=4/6);
    return <div className="kite-art" aria-hidden="true">
        <Park es={lang==='es'} stage={stage} flying={flying} scene={scene}/>
        <div className={'kite-walker'+(vehicle?' rides':'')+(scene==='why'?' jumps':'')}
            onTransitionStart={e=>{if(e.propertyName==='left') setMoving(true);}}
            onTransitionEnd={e=>{if(e.propertyName==='left') setMoving(false);}}
            onTransitionCancel={()=>setMoving(false)}
            style={{left:(20+steps*14)+'%',aspectRatio:116/(height+8)}}>
            {stage===3 ? <Cyclist riding={moving} fraction={fraction}/>:<>
                <Character stage={stage} fraction={fraction} moving={moving&&!vehicle}/>
                {vehicle && <Vehicle stage={stage}/>}
            </>}
        </div>
    </div>;
}
