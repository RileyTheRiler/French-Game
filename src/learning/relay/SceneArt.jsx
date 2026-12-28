// The same little stage is redrawn for each possible action.
// The details are repeated in words so colour and imagery are optional.
const palettes = {
    picnic:['#fce4b6','#f5bd82'], dinner:['#c9e6d9','#85c0ad'],
    pickup:['#d4e8f4','#a3c4d5'], venue:['#eee0f1','#c4aad1'],
    vote:['#ffebc5','#f5bf78'], curtain:['#353e60','#655776']
};

function Sandwich({x,y}) {
    return <g transform={`translate(${x} ${y})`} strokeLinejoin="round" strokeLinecap="round">
        <path d="M1 43L68 16L91 56L66 74L4 57Z" fill="#b7582c"/>
        <path d="M3 43L89 43L85 54L65 67L4 52Z" fill="#ffefbc"/>
        <path d="M2 42Q-3 32 12 35L79 32Q102 38 87 49Q86 59 72 56Q61 71 53 55Q40 63 32 52Q24 59 18 49Q5 53 2 42Z" fill="#438354"/>
        <path d="M10 40L30 28L82 33L87 43L55 52L24 45Z" fill="#b93f32"/>
        <path d="M6 38L59 20L87 32L73 50L50 45L33 55L25 43Z" fill="#fcb134"/>
        <path d="M2 28L64 6L90 27L90 36Q82 46 66 49L2 36Z" fill="#da8342"/>
        <path d="M3 27L58 3Q64 0 70 6L90 28Q88 34 68 39L4 30Z" fill="#fff1bc" stroke="#dc8b4e" strokeWidth="3"/>
        <path d="M30 24L61 10Q65 9 69 14L80 26" fill="none" stroke="#f8d188" strokeWidth="3"/>
        <path d="M57 23l4 2m4-8l-3 3m-12 7l4 1m13 2l4-1" stroke="#d39953" strokeWidth="2"/>
    </g>;
}

function Picnic({a,b}) {
    return <>
        <g stroke="#ffedd0" strokeWidth="12" opacity=".55">
            {[0,1,2,3,4,5].map(i=><path key={i} d={`M${i*49} 85l-30 65`}/>)}
            <path d="M0 102h260M0 131h260"/>
        </g>
        <ellipse cx="134" cy="117" rx="113" ry="17" fill="#743c29" opacity=".2"/>
        <path d="M15 108H245Q240 124 211 125H48Q19 122 15 108" fill="#337169"/>
        <ellipse cx="130" cy="104" rx="115" ry="18" fill="#faf6dc" stroke="#428379" strokeWidth="4"/>
        {b?<g transform="translate(169 11)">
            <path d="M28 66L41 6L57 3" fill="none" stroke="#b74036" strokeWidth="5" strokeLinecap="round"/>
            <path d="M5 31H57L51 89Q31 95 11 89Z" fill="#fffcdf" stroke="#a36737" strokeWidth="2"/>
            <path d="M9 39H53L48 86Q30 92 14 86Z" fill="#f69726"/>
            <path d="M9 39H53L52 48H10Z" fill="#ffd47a"/>
            <path d="M15 37L19 79" fill="none" stroke="white" opacity=".8" strokeWidth="4" strokeLinecap="round"/>
            <path d="M34 59Q48 52 47 67Q42 80 34 76Q23 79 21 66Q21 55 34 59" fill="#c14a36"/>
            <path d="M34 59Q34 48 44 51Q43 58 34 59" fill="#337052"/>
        </g>:<g transform="translate(178 6)">
            <path d="M10 17H34V29Q45 35 44 46V94Q38 101 22 101Q1 100 0 94V46Q-1 35 10 29Z" fill="#eafaf9" stroke="#367f8d" strokeWidth="2.5"/>
            <path d="M3 44Q14 39 22 44Q30 49 41 44V92Q23 100 3 92Z" fill="#65c6dd"/>
            <rect x="7" y="6" width="30" height="14" rx="4" fill="#246374"/>
            <path d="M9 42V85" stroke="white" strokeWidth="4" strokeLinecap="round"/>
            <path d="M25 51Q44 77 25 78Q6 77 25 51" fill="#f3ffff"/>
        </g>}
        {!!a && <Sandwich x={75} y={24}/>}
        <Sandwich x={a?26:53} y={45}/>
    </>;
}

function Dinner({a,b}) {
    const chairs=a?[[61,34],[130,24],[199,34],[61,95],[130,102],[199,95]]:[[130,24],[44,64],[216,64],[130,105]];
    return <>
        {b?<g>
            <circle cx="23" cy="47" r="13" fill="#fff0b0"/>
            {[0,1,2,3,4,5,6,7,8,9].map(n=><path key={n} d={`M${n*26} 0v9q13 16 26 0V0`} fill={n%2?'#ee7259':'#fff4d4'}/>)}
            <path d="M246 92Q213 82 226 52Q242 53 246 77Q244 30 264 25V91Z" fill="#30826a"/>
        </g>:<>
            <path d="M0 0h260v82H0Z" fill="#ffdfac"/>
            <path d="M20 0h50v44H20ZM194 0h46v44h-46Z" fill="#b1d6e0" stroke="#faf3dd" strokeWidth="6"/>
            <path d="M44 0V44M217 0V44" stroke="#faf3dd" strokeWidth="5"/>
        </>}
        {chairs.map(([x,y])=><g key={x+'-'+y} transform={`translate(${x-19} ${y-13})`}>
            <rect width="38" height="33" rx="10" y="5" fill="#653f38"/>
            <rect width="38" height="33" rx="10" fill="#d76440" stroke="#fff1c8" strokeWidth="2"/>
        </g>)}
        <ellipse cx="130" cy="73" rx="77" ry="40" fill="#784730"/>
        <ellipse cx="130" cy="68" rx="77" ry="40" fill="#f9c67f" stroke="#ae6b40" strokeWidth="3"/>
        {chairs.map(([x,y])=><g key={x+'x'+y} transform={`translate(${130+(x-130)*.67} ${68+(y-65)*.64})`}>
            <ellipse rx="15" ry="11" fill="#fff6de" stroke="#b77b4c" strokeWidth="1.5"/>
            <ellipse rx="10" ry="7" fill="#ffe2c4"/>
        </g>)}
        <ellipse cx="130" cy="66" rx="13" ry="10" fill="#358168"/>
        <circle cx="124" cy="64" r="6" fill="#ff7760"/><circle cx="135" cy="65" r="5" fill="#ea5747"/>
    </>;
}

function Pickup({a,b}) {
    return <>
        <path d="M11 88V52H36V42H72V90M184 89V64H239V34H260V91" fill="#82afbc"/>
        {b?<g>
            <rect x="106" y="45" width="103" height="54" fill="#ffedc5"/>
            <path d="M92 48L156 12L222 48Z" fill="#b55745" stroke="#943d35" strokeWidth="3"/>
            {[116,140,165,190].map(i=><rect key={i} x={i} y="52" width="10" height="44" fill="#b8875b"/>)}
        </g>:<g>
            <path d="M94 98V34Q158 3 222 34V98" fill="#245866"/>
            <path d="M100 54Q158 18 216 54V98H100Z" fill="#8ad0d7"/>
            {[121,146,171,196].map(i=><rect key={i} x={i} y="27" width="5" height="72" fill="#245866"/>)}
            <path d="M90 64H226" stroke="#245866" strokeWidth="6"/>
        </g>}
        <circle cx="59" cy="47" r="37" fill="#fff9e6" stroke="#203c51" strokeWidth="6"/>
        <path d="M59 19V47" stroke="#264959" strokeWidth="5" strokeLinecap="round"/>
        <path d={a?'M59 47l12 20':'M59 47H82'} stroke="#ae402e" strokeWidth="7" strokeLinecap="round"/>
        <g transform="translate(82 73)">
            <rect x="0" y="0" width="94" height="46" rx="10" fill="#ed9344"/>
            <path d="M74 6H103Q109 6 113 12L125 29L129 44H65Z" fill="#ffbe57"/>
            <path d="M91 11H103L115 29H91Z" fill="#28536b"/>
            <path d="M9 10H43V29H9ZM50 10H81V29H50Z" fill="#446c77"/>
            <circle cx="23" cy="46" r="12" fill="#263e4d"/><circle cx="106" cy="46" r="12" fill="#263e4d"/>
            <path d="M23 45h1M106 45h1" stroke="#fff6da" strokeWidth="10" strokeLinecap="round"/>
        </g>
    </>;
}

function Venue({a,b}) {
    const seats=a?[[130,63],[185,73],[209,95],[185,117],[130,124],[75,117],[51,95],[75,73]]:
        [[61,81],[105,81],[150,81],[194,81],[61,117],[105,117],[150,117],[194,117]];
    return <>
        {b?<g>
            <rect x="83" y="12" width="93" height="42" rx="6" fill="#45334c"/>
            <rect x="88" y="35" width="83" height="15" rx="2" fill="#fff5db"/>
            <path d="M92 54V64M168 54V64" stroke="#45334c" strokeWidth="5"/>
            {[102,112,127,137,147,160].map(x=><path key={x} d={`M${x} 34v9`} stroke="#45334c" strokeWidth="5"/>)}
        </g>:<g>
            <rect x="79" y="9" width="102" height="47" rx="4" fill="#fffae6" stroke="#45334c" strokeWidth="4"/>
            <path d="M97 46L115 20L131 36L141 27L161 46Z" fill="#549888"/>
            <circle cx="153" cy="21" r="6" fill="#ffb356"/>
        </g>}
        {seats.map(([x,y])=><g key={x+'-'+y} transform={`translate(${x-15} ${y-11})`}>
            <rect x="-2" y="7" width="34" height="16" rx="5" fill="#714163"/>
            <rect x="1" width="28" height="17" rx="5" fill="#c86077" stroke="#713459" strokeWidth="2"/>
        </g>)}
    </>;
}

function Vote({a,b}) {
    return <>
        <g transform="translate(24 9) rotate(-6 59 59)">
            {a?<g>
                <path d="M10 58C10 22 61 24 61 58M56 58C56 22 107 24 107 58" fill="#2c776c"/>
                <circle cx="35" cy="17" r="14" fill="#aa623f"/>
                <circle cx="82" cy="17" r="14" fill="#d58b55"/>
            </g>:<>
                <rect x="19" y="7" width="77" height="55" rx="6" fill="#fffaf0" stroke="#b65c39" strokeWidth="3"/>
                <path d="M22 13L58 42L93 13" fill="#ffdb9c" stroke="#b65c39" strokeWidth="3"/>
            </>}
            <rect x="2" y="55" width="112" height="63" rx="9" fill="#327984"/>
            <rect x="-3" y="51" width="122" height="17" rx="6" fill="#174e58"/>
            <path d="M43 90l10 10 21-22" fill="none" stroke="#fff1ba" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/>
        </g>
        <g transform="translate(153 25) rotate(6 40 48)">
            <rect width="79" height="96" rx="6" fill="#fff8e4" stroke="#bb6d45" strokeWidth="3"/>
            <path d="M12 19h53M12 31h40M12 43h47" stroke="#9e6843" strokeWidth="4" strokeLinecap="round"/>
            <circle cx="48" cy="69" r="21" fill={b?'#257568':'#b44832'}/>
            <path d={b?'M37 69l7 7 15-16':'M48 56v13h10'} fill="none" stroke="#fffae7" strokeWidth="5" strokeLinecap="round"/>
        </g>
    </>;
}

function Curtain({a,b}) {
    return <>
        <rect x="33" width="194" height="108" fill={a?'#192039':'#463d5d'}/>
        {!a&&<>
            <path d="M113 0L45 105H215L146 0Z" fill="#f3bf85" opacity=".3"/>
            <path d="M113 0L86 105H175L146 0Z" fill="#fff19c" opacity=".18"/>
        </>}
        <ellipse cx="130" cy="107" rx="91" ry="15" fill={a?'#35304d':'#cc9371'}/>
        {[false,true].map(right=><g key={String(right)} transform={right?'translate(260) scale(-1 1)':''}>
            <path d="M0 0H82Q81 55 27 80Q49 86 55 139H0Z" fill="#c85453"/>
            <path d="M0 0H52Q53 49 24 79Q27 81 30 139H0Z" fill="#963d4b"/>
            <path d="M0 80L32 75" stroke="#ffd476" strokeWidth="9"/>
        </g>)}
        {b?<g>
            <path d="M62 65l50-6 28-29-3 36 63-17-47 40-30 6-25-23Z" fill="#fff1cf"/>
            <path d="M98 72l39-6-14 29Z" fill="#e2b388"/>
            <path d="M66 54l-9-5M148 29l4-9M199 68l9-2" stroke="#fff1cf" strokeWidth="3" strokeLinecap="round"/>
        </g>:<g stroke="#fff4da" strokeWidth="4" strokeLinecap="round" fill="none">
            <path d="M103 61h14l16-15v41l-16-14h-14Z"/>
            <path d="M146 58l16 16M146 74l16-16"/>
        </g>}
    </>;
}

const art={picnic:Picnic,dinner:Dinner,pickup:Pickup,venue:Venue,vote:Vote,curtain:Curtain};
export default function SceneArt({scene, pair=[1,1]}) {
    const Graphic=art[scene.id];
    const [sky,floor]=palettes[scene.id];
    return <svg className="relay-art" viewBox="0 0 260 144" aria-hidden="true">
        <path fill={sky} d="M0 0H260V144H0Z"/>
        <path fill={floor} d="M0 85H260V144H0Z"/>
        <Graphic a={pair[0]} b={pair[1]}/>
    </svg>;
}
