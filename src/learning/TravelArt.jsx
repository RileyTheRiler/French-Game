// The landscape always shows both destinations. No visual cue gives
// away which plan is needed before the guest has spoken.
function Tree({x,y,size=1}) {
    return <g transform={`translate(${x} ${y}) scale(${size})`}>
        <path fill="#193f43" d="M-3 0h6v-40h-6z"/>
        <path fill="#185552" d="M0-72L-15-39H-9L-22-13H22L9-39H15Z"/>
        <path fill="#267267" d="M0-72L-15-39H-9L-22-13H0Z"/>
    </g>;
}

function Cabin({x,y,tiles='#e26a41'}) {
    return <g transform={`translate(${x} ${y})`}>
        <path fill="#ffe4af" d="M0 0V-25L15-44L30-25V0Z"/>
        <path fill="#dea56d" d="M30 0V-25H68V0Z"/>
        <path fill={tiles} d="M-4-23L14-47H54L72-23H28L15-40L2-23Z"/>
        <path fill="#30575b" d="M10 0V-17H20V0ZM38-17H45V-8H38ZM53-17H60V-8H53Z"/>
    </g>;
}

function Train() {
    return <g>
        <path fill="#325862" d="M0 131H209C226 131 255 144 258 152H0Z"/>
        <path fill="#fff3ce" d="M0 126H206C225 126 244 138 257 146Q261 150 251 150H0Z"/>
        <path fill="#dc593d" d="M0 126H208Q221 126 232 132H0ZM0 143H250L257 147H0Z"/>
        <path fill="#184656" d="M221 133H234L248 141H228Z"/>
        {Array.from({length:11},(_,i)=><rect key={i} fill="#2f5961" x={i*19+5} y="134" width="14" height="6" rx="2"/>)}
        <path stroke="#294b51" strokeWidth="2" d="M78 127V149M174 127V149"/>
    </g>;
}

function Tent() {
    return <g>
        <path d="M8 60L34 9L72 13L99 60Z" fill="#f29a37" stroke="#844621" strokeWidth="2.3" strokeLinejoin="round"/>
        <path d="M8 60L34 9L62 60Z" fill="#ffe18b"/>
        <path fill="#763d2c" d="M20 60L34 27L50 60Z"/>
        <path d="M35 10L2 60M72 14L106 60" stroke="#934728" strokeWidth="2"/>
        <path fill="#bf512b" d="M69 41L80 42L73 31L63 30Z"/>
        <path d="M8 60H99" stroke="#70381f" strokeWidth="3" strokeLinecap="round"/>
    </g>;
}

function Bike() {
    return <g strokeLinejoin="round" fill="none" strokeLinecap="round">
        {[24,84].map(x=><g key={x}>
            <circle cx={x} cy="45" r="19" stroke="#143e48" strokeWidth="4"/>
            <path d={`M${x-13} 32l26 26m0-26l-26 26M${x} 27v36m-18-18h36`} stroke="#72928a" strokeWidth="1.2"/>
        </g>)}
        <path d="M24 45L38 20L71 17L50 45ZM50 45L35 12M84 45L68 9" stroke="#ce482e" strokeWidth="4"/>
        <path d="M60 8H75M29 11H42M50 46L56 54H61" stroke="#173f44" strokeWidth="4"/>
        <circle cx="50" cy="45" r="4" fill="#205860"/>
    </g>;
}

export function TripIcon({icon}) {
    return <svg className="cast-pass" viewBox="0 0 108 72" width="89" height="60" aria-hidden="true">
        <path d="M6 62Q52 53 102 61Q110 69 55 69Q6 69 6 62" fill="#d5e1cb"/>
        {icon==='bike'?<Bike/>:icon==='tent'?<Tent/>:icon==='train'?
            <g transform="rotate(-9 54 36)">
                <path d="M9 16H99V29A8 8 0 0 0 99 45V57H9V45A8 8 0 0 0 9 29Z" stroke="#8f4821" strokeWidth="2.4" fill="#ffce71"/>
                <path stroke="#b96836" strokeWidth="2" d="M77 17V57" strokeDasharray="4 3"/>
                <path fill="#185154" d="M22 27H48Q61 27 69 42Q70 45 64 45H22Z"/>
                <path fill="#f6ffee" d="M26 31H33V37H26ZM36 31H43V37H36ZM46 31H55L61 37H46Z"/>
                <path stroke="#bb502d" strokeWidth="3" d="M21 49H68"/>
            </g>:
            <g>
                <rect x="28" y="7" width="52" height="35" rx="4" fill="#d4e2da" stroke="#185152" strokeWidth="3"/>
                <path stroke="#ca5c30" strokeWidth="4" d="M38 32L49 21L56 26L69 15" fill="none"/>
                <path fill="#d3763e" d="M13 44H95L85 55H23Z"/>
                {[26,54,82].map((x,i)=><g key={x} transform={`translate(${x} 38)`}>
                    <circle r="8" fill={['#743d29','#cd8659','#985230'][i]}/>
                    <path fill={['#167770','#355667','#c34031'][i]} d="M-13 24V16A13 9 0 0 1 13 16V24Z"/>
                </g>)}
            </g>}
    </svg>;
}

export default function Valley({lang}) {
    const rail=lang==='fr';
    return <svg className="cast-stage" width="480" height="262" viewBox="0 0 480 262" aria-hidden="true">
        <path d="M0 0H480V262H0Z" fill="#a5dadf"/>
        <circle cx="333" cy="70" r="45" fill="#ffefae"/>
        <path d="M48 51Q48 39 61 39Q75 13 94 39Q114 34 119 51ZM356 75Q360 59 378 61Q391 36 415 55Q437 55 443 75Z" fill="#fffae4"/>
        <path d="M0 124L86 72L122 84L189 26L260 97L283 80L341 109L408 76L480 103V211H0Z" fill="#71adb0"/>
        <path d="M152 58L189 26L229 66L201 53L188 65L174 53Z" fill="#f3f6e3"/>
        <path d="M0 85Q181 96 238 156Q403 108 480 112V234H0Z" fill="#4e9283"/>
        <path d="M0 113Q150 98 320 199L480 174V262H0Z" fill="#9fbc6c"/>
        <path d="M0 192Q144 221 241 180T480 138V262H0Z" fill="#6d9e63"/>
        <path d="M0 184Q135 156 183 196T400 236L480 262H0Z" fill="#8ac9c4"/>
        <path d="M28 197H112M82 207H159M158 226H212" stroke="#e6f1d5" strokeWidth="3" strokeLinecap="round"/>
        <g transform="translate(284 145) scale(.85)">
            <Cabin x={26} y={-5}/>
            <Cabin x={94} y={-12} tiles="#9c4938"/>
            <Cabin x={72} y={11} tiles="#c44f34"/>
            <Tree x={6} y={10} size={.68}/>
            <Tree x={182} y={9} size={.8}/>
        </g>
        <path fill="#356065" fillRule="evenodd" d="M0 151H275V199H0ZM7 199V194A27 27 0 0 1 61 194V199ZM76 199V194A27 27 0 0 1 130 194V199ZM145 199V194A27 27 0 0 1 199 194V199ZM214 199V194A27 27 0 0 1 268 194V199Z"/>
        <path stroke="#ffdf9c" strokeWidth="4" d="M0 153H285"/>
        {rail?<Train/>:<g transform="translate(101 121)">
            <path fill="#fff1c6" d="M0 26V6Q0 0 7 0H53L70 16V26Z"/>
            <path fill="#155363" d="M5 5H23V15H5ZM26 5H43V15H26ZM47 5H52L63 15H47Z"/>
            <path fill="#e07340" d="M0 18H70V27H0Z"/>
            <circle cx="13" cy="26" r="6" fill="#193e44"/><circle cx="56" cy="26" r="6" fill="#193e44"/>
        </g>}
        <path d="M98 262Q173 210 240 198Q383 146 480 162V262Z" fill="#c4cf77"/>
        <path d="M181 262Q244 217 337 201T359 162Q369 170 361 176Q429 202 349 219T268 262Z" fill="#ffdaa0"/>
        <Tree x={30} y={241} size={1.25}/><Tree x={73} y={254} size={.87}/>
        <Tree x={453} y={203} size={1.65}/><Tree x={405} y={216} size={1.08}/>
        <path d="M0 233Q84 212 196 262H0ZM279 262Q339 223 480 211V262Z" fill="#4f8755"/>
        <ellipse cx="392" cy="242" rx="76" ry="9" fill="#345f4d"/>
        <g transform="translate(326 164) scale(1.24)">{rail?<Bike/>:<Tent/>}</g>
        <path d="M246 46q8-6 16 1q4-11 13-10M284 32q6-3 11 1q4-7 10-7" stroke="#28656d" strokeLinecap="round" strokeWidth="3" fill="none"/>
    </svg>;
}
