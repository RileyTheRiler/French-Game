// Shared silhouettes for the shopfront, conversation scene and speaker chip.
const looks = [
    ['#b66941','#452c29','#398080','#fff5d9','baker'],
    ['#f8b380','#7e422b','#d26445','#fff6de','bun'],
    ['#89523a','#36292b','#416084','#fade8d','cap'],
    ['#f4af78','#603332','#247967','#ffce68','market'],
    ['#bf8254','#422d2e','#fff2d8','#377566','glasses'],
    ['#8b4c36','#261f26','#e3b452','#fff5da','short'],
    ['#d89568','#342735','#376184','#ec9367','station'],
    ['#f2b982','#7a4428','#bf5656','#fed475','bun'],
    ['#94513b','#372534','#573f71','#acdacc','painter'],
    ['#e2a174','#d4ccbc','#417068','#fbd17b','short'],
    ['#7d4734','#d8d0c8','#8e4648','#f6e7c2','glasses'],
    ['#efb280','#43303a','#3a6573','#fdc55a','actor']
];

function Hat({ style, colour, trim }) {
    if(style==='baker') return <g fill="#fff8e5" stroke="#eadbc1" strokeWidth="1.5">
        <path d="M48 40L44 25Q24 17 42 9Q47 6 55 10Q62-3 74 7Q88-3 94 10Q118 4 112 21Q112 26 104 27L101 40Z"/>
        <path d="M47 30H102V40H47ZM61 30L58 21M88 30L91 22"/>
    </g>;
    if(style==='market') return <g>
        <path d="M40 39Q40 5 75 5T109 39" fill="#edac47"/>
        <path d="M41 27Q77 19 108 29L110 37H39Z" fill={colour}/>
        <ellipse cx="75" cy="40" rx="53" ry="9" fill="#ffda86"/>
    </g>;
    if(style==='station'||style==='cap') return <g>
        <path d="M40 41Q17 16 72 12T108 41Z" fill={colour}/>
        <path d="M45 32H107V40H45Z" fill={trim}/>
        <path d="M45 38H107Q98 51 51 46Z" fill="#294356"/>
        {style==='station' && <circle cx="75" cy="27" r="6" fill="#ffdb83"/>}
    </g>;
    if(style==='painter'||style==='actor') return <g>
        <path d="M38 40Q17 31 35 20Q66 2 105 23Q131 40 98 40Z" fill={style==='actor'?'#bc4846':'#df8753'}/>
        <path d="M70 14L72 7" stroke="#913f34" strokeWidth="5" strokeLinecap="round"/>
        <path d="M45 35H105V41H45Z" fill={style==='actor'?trim:colour}/>
    </g>;
    return null;
}

export default function Resident({ person, portrait=false, talking=false, wave=false }) {
    const [skin,hair,coat,trim,style]=looks[person.index];
    const apron=['baker','bun','market','painter'].includes(style);
    return <svg className={'town-person'+(wave?' waving':'')+(talking?' speaking':'')}
        viewBox={portrait?'20 0 110 110':'0 0 150 186'} aria-hidden="true">
        {!portrait && <g>
            <ellipse cx="75" cy="177" rx="42" ry="7" fill="#62462c" opacity=".18"/>
            {[58,91].map(x=><g key={x}>
                <rect x={x-10} y="132" width="21" height="41" rx="7" fill="#304251"/>
                <path d={`M${x-12} 174q0-14 12-14t13 14q-12 6-25 0`} fill="#503338"/>
                <path d={`M${x-11} 174h22`} stroke="#efbe86" strokeWidth="3"/>
            </g>)}
        </g>}
        {['bun','market','station','glasses'].includes(style) &&
            <rect x="42" y="25" width="66" height="78" rx="29" fill={hair}/>}
        {style==='bun' && <circle cx="88" cy="18" r="17" fill={hair}/>}
        <g stroke={coat} fill="none" strokeWidth="18" strokeLinecap="round">
            <path d="M55 98Q41 100 36 128"/>
            <g className="town-wave">
                <path d="M92 98Q106 109 118 99"/>
                <path d="M118 99L124 87"/>
                <path d="M123 87L126 81" stroke={skin} strokeWidth="16"/>
            </g>
        </g>
        <circle cx="36" cy="132" r="9" fill={skin}/>
        <path d="M43 143L49 99Q52 81 74 81T101 99L107 143Q74 152 43 143" fill={coat}/>
        <path d="M60 87L75 111L89 87" fill={trim}/>
        <path d="M66 80L66 91Q74 101 84 91V80" fill={skin}/>
        {apron ? <g>
            <path d="M55 92V109M94 92V109" stroke={trim} strokeWidth="8" strokeLinecap="round"/>
            <path d="M55 104H94L102 146H48Z" fill={trim}/>
            <path d="M62 120H88Q90 138 75 138T62 120" fill={coat} opacity=".7"/>
            {style==='painter' && <g><circle cx="87" cy="112" r="4" fill="#e5824c"/><circle cx="64" cy="132" r="3" fill="#fbdd78"/></g>}
        </g> : <g>
            <path d="M75 110V142" stroke="#242827" strokeWidth="2" opacity=".2"/>
            {[115,127,139].map(y=><circle key={y} cx="75" cy={y} r="2.8" fill={trim}/>)}
            {style==='actor'&&<path d="M59 92L91 108V92L59 108Z" fill="#db6251"/>}
        </g>}
        <path d="M43 60Q32 20 67 18T109 61Z" fill={hair}/>
        <g fill={skin}><circle cx="44" cy="61" r="9"/><circle cx="106" cy="61" r="9"/>
            <rect x="45" y="26" width="60" height="62" rx="27"/></g>
        <path d="M47 66Q55 87 79 84Q96 81 103 68Q98 89 74 89Q54 89 47 66" fill="#763e34" opacity=".18"/>
        <path d="M43 61Q29 23 59 19Q65 10 79 18Q92 12 100 26Q115 25 106 61L99 44Q77 45 70 34Q61 47 50 47Z" fill={hair}/>
        <Hat style={style} colour={coat} trim={trim}/>
        <g fill="#252433" className="blink"><ellipse cx="62" cy="57" rx="3.2" ry="4.7"/>
            <ellipse cx="87" cy="57" rx="3.2" ry="4.7"/></g>
        <g fill="#e67453" opacity=".64"><ellipse cx="55" cy="68" rx="6" ry="3.5"/>
            <ellipse cx="94" cy="68" rx="6" ry="3.5"/></g>
        <path className="town-smile" d="M68 71Q75 79 82 71" stroke="#572d33" fill={talking?'#633632':'none'} strokeWidth="3" strokeLinecap="round"/>
        {['glasses','painter'].includes(style)&&<g fill="none" stroke="#263748" strokeWidth="3">
            <circle cx="62" cy="58" r="11"/><circle cx="88" cy="58" r="11"/>
            <path d="M73 58H77M51 57L43 53M99 57L107 53"/></g>}
    </svg>;
}
