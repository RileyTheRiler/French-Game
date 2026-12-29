import { memo } from 'react';

function Daisies({x,y,scale=1}) {
    return <g transform={`translate(${x} ${y}) scale(${scale})`}>
        <path d="M-17 3q1-16 12-24L1 1Q2-16 17-17L9 1Q15-7 23-5L16 3" fill="#36835b"/>
        {[-1,1].map(sign=><g key={sign} transform={`translate(${sign*9} ${sign===1?-16:-9}) rotate(${sign*17})`}>
            {[0,72,144,216,288].map(deg=><ellipse key={deg} cy="-6" rx="3.5" ry="5" fill={sign===1?'#fff5dc':'#ffdb8e'} transform={`rotate(${deg})`}/>)}
            <circle r="4" fill="#e9803a"/>
        </g>)}
    </g>;
}

function Town({lang}) {
    const warm=lang==='es';
    return <>
        <path fill="#9bcac1" d="M0 167Q64 109 163 134T344 120T535 126T720 120V295H0Z"/>
        <g>
            <rect x="277" y="96" width="78" height="94" rx="4" fill={warm?'#ec955a':'#ffdf9d'}/>
            <rect x="329" y="72" width="12" height="37" rx="1" fill="#f6dfac"/>
            <path d={warm?'M270 91H361V102H270Z':'M269 101L297 69H336L364 101Z'} fill={warm?'#bb614b':'#426375'}/>
            {[288,314,339].map(x=><path key={x} transform={`translate(${x} 113)`} d="M0 17V4Q5-3 10 4V17Z" fill="#68908a"/>)}
            <rect x="366" y="134" width="143" height="78" fill="#fff2ce"/>
            <path d="M352 137L383 113H481L496 137Z" fill="#da835d"/>
            <path d="M400 112V53L415 40L430 53V112Z" fill="#ffedc1"/>
            <path d={warm?'M396 56C395 22 434 22 434 56Z':'M396 56L415 10L434 56Z'} fill={warm?'#cf7640':'#386877'}/>
            <circle cx="415" cy="75" r="9" fill="white"/>
            <path d="M415 68V75L421 78" stroke="#829791" strokeWidth="2" fill="none" strokeLinecap="round"/>
        </g>
        <g transform="translate(-40 12)">
            <path d="M0 69H228V272H0Z" fill={warm?'#ffc873':'#ffe3aa'}/>
            <path d="M0 54L29 9H182L239 54V74H0Z" fill={warm?'#be5a39':'#425d6c'}/>
            <path d="M0 67H226V77H0Z" fill="#805a46" opacity=".31"/>
            <rect x="39" y="110" width="158" height="100" rx="6" fill="#326865" stroke="#e5ab72" strokeWidth="7"/>
            <rect x="48" y="120" width="141" height="78" rx="5" fill="#5b8883"/>
            <path d="M68 120H107L48 189V146ZM163 120H184L123 198H98Z" fill="#e6eee0" opacity=".18"/>
            <path d="M97 117V204M146 117V204" stroke="#34635f" strokeWidth="5"/>
            {Array.from({length:9},(_,i)=><path key={i} d="M0 0H24L27 35Q14 52 0 35Z" transform={`translate(${11+24*i} 83)`} fill={i%2?'#fff5dc':warm?'#1c8275':'#d9513e'}/>)}
            <circle cx="121" cy="53" r="29" fill="#fff1ce" stroke="#795045" strokeWidth="4"/>
            <g transform="translate(120 54) rotate(-23)">
                <rect x="-21" y="-10" width="42" height="20" rx="10" fill="#e59c42"/>
                <path d="M-13-8L-9 0M-3-9L1-2M7-9L11-2" fill="none" stroke="#fff1c4" strokeWidth="4" strokeLinecap="round"/>
            </g>
        </g>
        <path d="M0 217Q15 159 61 181Q88 128 167 171Q200 125 253 164Q301 118 371 162C394 139 445 141 463 172Q526 106 551 172Q619 130 656 172Q714 129 720 156V292H0Z" fill="#75aa75"/>
        <path d="M0 237Q32 166 126 220Q242 161 355 225Q373 171 444 199Q531 142 600 203Q672 160 720 205V300H0Z" fill="#4f9267"/>
        <path d="M0 269C80 251 156 274 272 265S484 271 543 251Q636 239 720 260V492H0Z" fill="#b5d58a"/>
        <path d="M0 293Q199 267 334 288Q443 303 537 283T720 294V358H0Z" fill="#9dc979"/>
    </>;
}

function Bench() {
    return <g>
        <ellipse cx="216" cy="371" rx="179" ry="21" fill="#42734b" opacity=".3"/>
        {[75,333].map(x=><g key={x} transform={`translate(${x} 0)`}>
            <path d="M-6 369L0 276L6 170M25 367L12 273" fill="none" stroke="#285658" strokeLinecap="round" strokeWidth="14"/>
            <rect x="-19" y="363" width="29" height="9" rx="4.5" fill="#244946"/>
        </g>)}
        {[148,182,216].map((y,i)=><g key={y}>
            <rect x="51" y={y} width="319" height="30" rx="6" fill={i===0?'#db7c41':'#cb6a3e'}/>
            <rect x="51" y={y} width="319" height="24" rx="5" fill={i===2?'#df8e4f':'#ef9f55'}/>
            {[81,340].map(x=><circle key={x} cx={x} cy={y+12} r="4" fill="#8c503b"/>)}
        </g>)}
        <path d="M57 247H363L389 269H31Z" fill="#ffc68a"/>
        <rect x="31" y="265" width="358" height="18" rx="5" fill="#a04e35"/>
        <path d="M54 257H377M37 268H383" fill="none" stroke="#e49861" strokeWidth="4" strokeLinecap="round"/>
        {[50,363].map(x=><path key={x} d="M-3 215Q25 214 27 265" fill="none" stroke="#34504c" strokeWidth="11" strokeLinecap="round" transform={`translate(${x} 0)`}/>)}
    </g>;
}

// A second pass over the toy gives the trunk a real foreground edge.
// Keep the button's pointer target intact, even where the trunk overlaps.
function Trunk() {
    return <>
        <path d="M468 345C504 302 501 251 495 189Q491 150 432 112L447 91L501 128L485 4H533L542 144Q564 122 587 73L609 83Q592 141 537 189Q516 314 568 345Q520 356 468 345Z" fill="#845141"/>
        <path d="M480 340Q510 306 506 195L496 94L514 86L528 180C511 222 504 307 527 349Z" fill="#ac6a43"/>
        <path d="M507 267C497 230 531 211 519 247Q510 268 518 286" stroke="#79463b" fill="none" strokeWidth="4" strokeLinecap="round"/>
    </>;
}

export function NearTree() {
    return <svg className="gd-trunk" viewBox="0 0 720 492" aria-hidden="true" focusable="false">
        <Trunk/>
    </svg>;
}

function AppleTree() {
    return <>
        <ellipse cx="563" cy="350" rx="147" ry="25" fill="#629b62"/>
        <Trunk/>
        <path d="M434-12Q426 62 448 77C404 121 465 153 490 137Q506 181 556 155Q619 200 644 130C692 148 742 120 743 74V-12Z" fill="#277965"/>
        <path d="M397-12C387 38 407 71 456 69C427 111 481 145 533 108Q562 141 602 106Q634 142 668 105Q717 121 740 77V-12Z" fill="#41935f"/>
        <path d="M379-11C365 38 399 48 429 36Q461 94 521 58Q527 105 596 68Q606 92 645 59Q712 79 735 29V-11Z" fill="#7fb259"/>
        {[[561,40],[461,73],[659,103],[706,32],[597,134]].map(([x,y],i)=><g key={x} transform={`translate(${x} ${y}) rotate(${i%2?17:-16})`}>
            <path d="M0 2Q-4-15 0-19" fill="none" stroke="#644132" strokeWidth="3.4"/>
            <path d="M0-10Q7-24 19-17Q16-8 0-10" fill="#d1d665"/>
            <path d="M0-4C-19-14-19 21 0 17C15 20 22-13 0-4" fill={i%2?'#fc7752':'#f45c43'}/>
            <ellipse cx="-6" cy="1" rx="4" ry="2.5" fill="#ffc499"/>
        </g>)}
        <path d="M404 358Q411 315 435 337Q442 300 464 328Q475 314 491 353M604 348Q629 318 651 341Q649 300 680 309Q699 267 728 305V360Z" fill="#43875e"/>
    </>;
}

function Orchard({lang}) {
    return <svg className="gd-orchard" viewBox="0 0 720 492" aria-hidden="true" focusable="false">
        <rect width="720" height="492" fill="#98d9de"/>
        <circle cx="274" cy="33" r="56" fill="#ffedb4"/>
        <path d="M183 56Q184 38 211 41C221 13 253 26 252 39Q286 39 281 56Z" fill="#fef9eb"/>
        <path d="M320 14Q331 12 335 24Q340 12 352 12M283 64Q291 62 294 70Q298 61 306 61" stroke="#3e7272" strokeLinecap="round" strokeWidth="3" fill="none"/>
        <Town lang={lang}/>
        <path d="M0 416C170 362 297 410 425 396Q601 375 720 394V492H0Z" fill="#f7dca6"/>
        <path d="M0 426C170 372 295 418 429 405Q613 384 720 404V427Q603 413 448 435C260 460 160 399 0 457Z" fill="#eec892"/>
        {[[139,439,14],[178,433,6],[392,466,18],[413,456,8],[601,419,18],[506,417,7],[266,473,11],[107,482,26]].map(([x,y,w])=>
            <ellipse key={x} cx={x} cy={y} rx={w} ry="3" fill="#ddac7c"/>)}
        <AppleTree/>
        <Bench/>
        <path d="M-20 299Q9 266 14 324Q47 292 52 343Q96 322 117 395Q40 389-20 426ZM600 515Q619 457 657 463Q680 421 712 458L752 426V519Z" fill="#579a68"/>
        <Daisies x={39} y={371} scale={1.28}/>
        <Daisies x={684} y={463} scale={1.41}/>
        <Daisies x={451} y={334} scale={.81}/>
        <Daisies x={700} y={337}/>
        <Daisies x={361} y={381} scale={.65}/>
    </svg>;
}

export default memo(Orchard);
