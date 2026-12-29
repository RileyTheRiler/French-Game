import {useId} from 'react';

// All artwork is decorative. The heading names the event, and the actual
// number of passes is never illustrated until Lina has provided that clue.
function Curtain() {
    return <g>
        <path fill="#742e3a" d="M-4-2H105Q111 82 46 155L82 285H-4Z"/>
        <path fill="#ad423b" d="M0-2H93Q83 105 33 151L68 287H0Z"/>
        <path fill="#d95b44" d="M4 0H59Q46 103 24 143Q19 72 4 0M30 152Q47 179 48 280L23 288Z"/>
        <path fill="none" stroke="#ed9762" strokeWidth="3.5" d="M99-8Q103 94 41 152Q62 190 73 278"/>
        <path fill="#633342" d="M0 147Q29 147 45 137L51 156Q31 166 0 163Z"/>
        <path fill="#edb659" d="M0 141Q28 145 45 134L48 144Q32 155 0 152Z"/>
        <path fill="none" stroke="#f8cf78" strokeWidth="3" d="M41 142Q63 148 60 170"/>
        <path fill="#f7c266" d="M55 175L61 166L67 175L72 195Q61 201 51 195Z"/>
    </g>;
}

function Prop({symbol}) {
    if(symbol==='door')return <g>
        <path fill="#8c4a35" d="M171 222V131a53 53 0 0 1 106 0v91Z"/>
        <path fill="#f4b963" d="M180 222V132a44 44 0 0 1 88 0v90Z"/>
        <path fill="#276961" d="M187 222V132q0-33 32-36l27 9v122Z"/>
        <path fill="none" stroke="#529985" strokeWidth="4" d="M196 206V132q1-22 19-24l22 5v99Z"/>
        <circle cx="234" cy="164" r="6" fill="#ffdc80"/>
        <path fill="#f6d57d" d="M248 226L268 222L298 238H254Z"/>
    </g>;
    if(symbol==='sun')return <g strokeLinecap="round">
        <g stroke="#e9aa46" strokeWidth="5">
            {Array.from({length:12},(_,i)=><path key={i} transform={'rotate('+30*i+' 224 152)'} d="M224 84v-8"/>)}
        </g>
        <circle cx="224" cy="152" r="58" fill="#b56339"/>
        <circle cx="224" cy="148" r="58" fill="#edac45"/>
        <circle cx="224" cy="148" r="49" fill="#fff9d8"/>
        <g stroke="#477861" strokeWidth="4">
            {Array.from({length:12},(_,i)=><path key={i} transform={'rotate('+30*i+' 224 148)'} d="M224 105v4"/>)}
        </g>
        <path stroke="#164542" strokeWidth="8" d="M224 116v32"/>
        <circle cx="224" cy="148" r="7" fill="#c65c39"/>
    </g>;
    if(symbol==='song')return <g strokeLinecap="round">
        <path stroke="#123f43" strokeWidth="8" d="M224 156V221M197 221H251"/>
        <path fill="none" stroke="#216465" strokeWidth="8" d="M191 126v12a33 33 0 0 0 66 0v-12"/>
        <rect fill="#165453" x="201" y="83" width="46" height="73" rx="22"/>
        <rect fill="#428574" x="205" y="86" width="32" height="63" rx="15"/>
        {[102,114,126,138].map(y=><path key={y} stroke="#ffdf8a" strokeWidth="6" d={'M207 '+y+'h29'}/>)}
        <path fill="none" stroke="#cc5640" strokeWidth="5" d="M274 129q10 12 0 23m12-32q18 20 0 40M173 129q-10 12 0 23m-12-32q-18 20 0 40"/>
    </g>;
    return <g strokeLinejoin="round">
        <path fill="none" stroke="#a63744" strokeWidth="8" d="M195 150Q137 81 201 84T229 119Q216 110 240 91T274 94Q266 117 246 137"/>
        {[0,1].map(i=><g key={i} transform={i?'translate(249 173) rotate(-18)':'translate(201 160) rotate(23)'}>
            <path fill="#963447" d="M-7-37Q17-45 21-16L19 44Q0 61-19 45L-20-13Q-21-30-7-37"/>
            <path fill={i?'#e36556':'#f58f74'} d="M-7-38Q16-46 20-19L19 37Q-2 54-20 38L-20-17Q-20-33-7-38"/>
            <ellipse fill="#ffe3bf" cx="0" cy="-9" rx="14" ry="24"/>
            <path fill="none" stroke="#c44550" strokeWidth="5" d="M-15-16L16 10M15-17L-17 9"/>
            <path fill="none" stroke="#ffdbac" strokeWidth="3" d="M-14 32Q-1 39 13 32"/>
        </g>)}
    </g>;
}

export default function Stage({symbol}) {
    const beams=useId();
    return <svg className="cast-stage" viewBox="0 0 448 280" focusable="false" aria-hidden="true">
        <defs>
            <linearGradient id={beams} x1="0" y1="0" x2="0" y2="100%">
                <stop stopColor="#113942"/><stop offset="1" stopColor="#307873"/>
            </linearGradient>
        </defs>
        <rect width="448" height="280" fill={'url(#'+beams+')'}/>
        <path fill="#bf6942" d="M0 199h448v81H0Z"/>
        <path fill="#e29b59" d="M0 210h448v46H0Z"/>
        <path fill="none" stroke="#bd7745" strokeWidth="2" d="M102 212L49 254M154 212L119 254M204 212L193 254M244 212L255 254M294 212L329 254M346 212L399 254"/>
        <path fill="#f5d37b" opacity=".28" d="M151 18L340 224L114 224L180 18ZM268 18L108 224L334 224L297 18Z"/>
        <ellipse cx="224" cy="224" rx="116" ry="19" fill="#ffdf8a"/>
        <ellipse cx="224" cy="224" rx="72" ry="9" fill="#bd7745" opacity=".54"/>
        {[[138,103,6],[292,64,5],[314,116,11],[152,171,8],[123,133,3],[325,174,5]].map(([x,y,r])=>
            <path key={x} transform={'translate('+x+' '+y+') scale('+r/10+')'} fill="#ffdf89" d="M0-12Q1 0 9 0Q1 1 0 12Q-1 1-9 0Q-1 0 0-12"/>)}
        <Prop symbol={symbol}/>
        <Curtain/>
        <g transform="translate(448) scale(-1 1)"><Curtain/></g>
        <path fill="#762d37" d="M0 0H448V34Q369 88 306 33Q224 78 142 33Q79 88 0 34Z"/>
        <path fill="#b44037" stroke="#f1b456" strokeWidth="4" d="M-4 26Q79 80 142 26Q224 69 306 26Q369 80 452 26V-5H-4Z"/>
        <path d="M10 1Q76 58 158 0M164 1Q224 47 284 1M290 0Q372 58 438 1" fill="#d95b44"/>
        {Array.from({length:9},(_,i)=><circle key={i} cx={84+35*i} cy="267" r="5" fill="#ffe38e"/>)}
    </svg>;
}

export function Passes({people}) {
    return <svg className="cast-pass" width="80" height="56" viewBox="0 0 80 56" aria-hidden="true" focusable="false">
        {Array.from({length:people},(_,i)=><g key={i}
            transform={people===1?'translate(40 28) rotate(-8)':i?'translate(46 34) rotate(-7)':'translate(32 20) rotate(10)'}>
            <path d="M-25-15H25Q29-15 29-11V-5A5 5 0 0 0 29 5V11Q29 15 25 15H-25Q-29 15-29 11V5A5 5 0 0 0-29-5V-11Q-29-15-25-15Z"
                fill={i?'#91dac7':'#ffd079'} stroke="#604227" strokeWidth="1.9"/>
            <path d="M15-14V15" stroke="#795338" strokeWidth="1.6" strokeDasharray="3 2"/>
            <path d="M-5-10L-2-3L6-3L0 2L2 10L-5 6L-12 10L-10 2L-16-3L-8-3Z" fill={i?'#15564d':'#964020'}/>
        </g>)}
    </svg>;
}
