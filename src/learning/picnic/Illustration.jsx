import Resident from '../town/Resident';

function Guest({index,x,y,height}) {
    const width=height*150/186;
    return <svg x={x-width/2} y={y-height} width={width} height={height}>
        <Resident person={{index}}/>
    </svg>;
}

function Basket({x,y,scale=1}) {
    return <g transform={`translate(${x} ${y}) scale(${scale})`}>
        <ellipse rx="49" ry="6" fill="#584539" opacity=".23"/>
        <path d="M-25 -25C-32 -82 32 -82 25 -25" fill="none" stroke="#794832" strokeWidth="6"/>
        <g transform="translate(-23 -24) rotate(-23)">
            <rect x="-9" y="-48" width="18" height="62" rx="9" fill="#e69a44"/>
            <path d="M-6-38l9-4m-9 16 11-5m-11 17 11-6" stroke="#ffdf91" strokeWidth="4"/>
        </g>
        <circle cx="18" cy="-36" r="13" fill="#db472c"/>
        <path d="M20-47q2-16 17-11Q33-44 20-47" fill="#268159"/>
        <path d="M-46-34H46L39-4Q38 1 32 1H-32Q-38 1-39-4Z" fill="#d88440"/>
        <path d="M-40-18H40M-38-8H38" stroke="#f4b65d" strokeWidth="5"/>
        <rect x="-49" y="-36" width="98" height="9" rx="4" fill="#9d5633"/>
        <path d="M-20-36H22L3-6Z" fill="#fff5ce"/>
        <path d="M-8-34L3-21L11-34" fill="none" stroke="#d84e38" strokeWidth="5"/>
    </g>;
}

function Rain() {
    return <>
        <rect width="540" height="246" fill="#83b9cc"/>
        {[[24,36],[168,19],[427,45]].map(([x,y])=><path key={x}
            transform={`translate(${x} ${y})`} fill="#b9dbe0"
            d="M-70 3Q-60-23-31-13C-23-44 29-46 36-10Q66-19 80 3Z"/>)}
        {[9,93,401,492].map((x,i)=><g key={x} transform={`translate(${x} ${i%2?25:0})`}>
            <path d="M-34 180V93L0 61 34 93V180Z" fill="#edc499"/>
            <path d="M-44 96L0 54 44 96Z" fill="#436776"/>
            {[-19,6].map(dx=><path key={dx} transform={`translate(${dx} 104)`} d="M0 25V7Q7-6 14 7V25Z" fill="#fff3b1"/>)}
        </g>)}
        <path d="M0 131Q23 94 52 133Q71 120 102 140Q139 112 157 137Q179 74 226 118L309 145Q373 78 403 128Q425 111 456 134Q501 91 540 123V211H0Z" fill="#337e6c"/>
        <path d="M0 157Q174 141 345 160T540 151V246H0Z" fill="#64a86e"/>
        <path d="M0 194Q146 146 365 182Q456 197 540 177V226Q350 223 280 204Q147 176 0 229Z" fill="#dec398"/>
        <ellipse cx="93" cy="210" rx="70" ry="8" fill="#94c7c9"/>
        <ellipse cx="430" cy="220" rx="89" ry="10" fill="#94c7c9"/>
        <path d="M62 210H90M428 219H462M418 223H440M469 219H486" stroke="#e9f4ed" strokeWidth="2" strokeLinecap="round"/>
        <g className="pc-rain" stroke="#eff9ef" strokeWidth="2.2" strokeLinecap="round" opacity=".77">
            {Array.from({length:76},(_,i)=><path key={i} d={`M${(i*67)%578} ${(i*37)%199-19}l-4 9`}/>)}
        </g>
        <g transform="translate(408 144)" stroke="#875136" strokeLinecap="round" strokeWidth="6">
            <path d="M-43 50V25M42 50V25"/>
            <rect x="-52" y="-19" width="104" height="31" rx="4" fill="#b56239"/>
            <rect x="-57" y="18" width="114" height="9" rx="4" fill="#dc8a47"/>
        </g>
        <path d="M275 52V166q0 11-10 11t-11-11" stroke="#66493f" strokeWidth="5" strokeLinecap="round" fill="none"/>
        <Guest index={5} x={231} y={230} height={145}/>
        <Basket x={304} y={223} scale={.87}/>
        <path d="M274 18V32" stroke="#824f40" strokeWidth="6" strokeLinecap="round"/>
        <path d="M139 92Q167-1 276 28Q375 21 410 92Q381 76 352 93Q315 75 277 93Q238 75 199 93Q170 76 139 92Z" fill="#d84b35"/>
        <path d="M199 93Q204 36 274 27Q336 34 352 93Q311 75 277 93Q237 75 199 93Z" fill="#ffb940"/>
        <path d="M139 92Q156 22 274 27Q389 22 410 92" fill="none" stroke="#e45936" strokeWidth="2"/>
    </>;
}

function Library() {
    return <>
        <rect width="540" height="246" fill="#ffdb9f"/>
        <rect x="200" y="12" width="140" height="140" rx="58" fill="#b7dfdd" stroke="#fffae1" strokeWidth="10"/>
        <path d="M270 12V140M200 71H340" stroke="#fffae1" strokeWidth="7"/>
        {[18,358].map(x=><g key={x} transform={`translate(${x} 15)`}>
            <rect width="164" height="157" rx="5" fill="#955239"/>
            {[0,1,2].map(n=><g key={n} transform={`translate(7 ${n*49+6})`}>
                <rect width="150" height="42" fill="#693b35"/>
                {Array.from({length:12},(_,i)=>{
                    const h=21+(i*19+n*17)%19;
                    return <rect key={i} x={i*12+4} y={42-h} width="10" height={h} rx="2"
                        fill={['#458f86','#ffe0ac','#f86842','#79bdb1','#eaa742'][(i+n*3)%5]}/>;
                })}
            </g>)}
        </g>)}
        <path d="M0 147H540V246H0Z" fill="#c47d50"/>
    </>;
}

function Market() {
    return <>
        <rect width="540" height="246" fill="#ffdf99"/>
        <rect y="53" width="540" height="105" fill="#397f71"/>
        <path d="M0 160V95Q42 36 76 108Q108 61 161 105Q214 65 249 90Q326 35 381 105Q438 43 480 94Q502 46 540 79V160Z" fill="#6ba577"/>
        <path d="M0 153H540V246H0Z" fill="#bc7a48"/>
        <path d="M13 21V171M527 21V171" stroke="#904633" strokeWidth="13"/>
        {Array.from({length:15},(_,i)=><path key={i} transform={`translate(${i*36} 0)`}
            d="M0 0H36V42C36 64 0 64 0 42Z" fill={i%2?'#fff5cd':'#ed6040'}/>)}
    </>;
}

export default function Illustration({place}) {
    const guests=place==='library'?[2,5,8,1]:[2,5,8,1,7,3];
    return <svg className="pc-scene" aria-hidden="true" viewBox="0 0 540 246">
        {!place?<Rain/>:<>
            {place==='library'?<Library/>:<Market/>}
            {guests.map((person,i)=><Guest key={person} index={person}
                x={270+(i-(guests.length-1)/2)*(place==='library'?102:83)} y={203} height={i%2?135:122}/>)}
            <path d="M66 207V240M474 207V240" stroke="#713f2c" strokeWidth="18"/>
            <path d="M42 183H498L518 213H22Z" fill="#fff0bd"/>
            <rect x="22" y="207" width="496" height="14" rx="4" fill="#d44f31"/>
            {[48,108,168,228,288,348,408,468].map(x=><rect key={x} x={x} y="207" width="25" height="14" fill="#fff8d8"/>)}
            {[86,170,368,453].map(x=><g key={x} transform={`translate(${x} 194)`}>
                <ellipse rx="33" ry="6" fill="#f3fbef" stroke="#61a49e" strokeWidth="2"/>
                <rect x="-22" y="-9" width="44" height="9" rx="4" fill="#428a52"/>
                <path d="M-24-9L12-22L23-9Z" fill="#f9b851"/>
            </g>)}
            <Basket x={269} y={199} scale={.74}/>
        </>}
    </svg>;
}
