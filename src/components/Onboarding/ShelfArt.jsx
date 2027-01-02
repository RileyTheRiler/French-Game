// Small, self-contained book covers shared by setup and the bookshop.
function Cloud({ x, y, scale = 1 }) {
    return <path transform={`translate(${x} ${y}) scale(${scale})`}
        d="M0 13Q1 5 10 6C12-3 25-2 28 7Q39 5 40 13Z" fill="#fffbed" opacity=".8"/>;
}

function Sprig({ x, y, scale = 1, angle = 0, color = '#28695e', light = '#60a583' }) {
    return <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${scale})`}>
        <path d="M0 0Q-5-26 5-59" fill="none" stroke={color} strokeWidth="2"/>
        <path d="M-1-8Q-21-9-24-26Q-8-26-1-8M0-29Q-17-33-17-48Q-4-48 0-29M3-46Q0-60 12-70Q18-55 3-46" fill={color}/>
        <path d="M-1-17Q4-33 21-33Q16-18-1-17M2-37Q8-50 23-50Q18-37 2-37" fill={light}/>
    </g>;
}

function Conifer({ x,y,s = 1, color = '#1f6154' }) {
    return <g transform={`translate(${x} ${y}) scale(${s})`}>
        <rect x="-2" y="-19" width="4" height="19" fill="#784831"/>
        <path fill={color} d="M0-71C-4-71-14-31-10-19Q-8-10 0-10C19-10 9-51 3-67Z"/>
        <path fill="#fff5a2" opacity=".19" d="M0-71Q-13-34-7-21L-1-28Z"/>
    </g>;
}

function Birds({x=50,y=30}) {
    return <path d="M0 8Q5 7 8 12Q11 6 16 6M22 1Q27 0 29 4Q31 0 35 0" transform={`translate(${x} ${y})`} fill="none" stroke="#28544e" strokeWidth="1.75" strokeLinecap="round"/>;
}

function FirstBook() {
    return <>
        <rect width="240" height="152" fill="#fbe6ab"/>
        <circle cx="121" cy="68" r="52" fill="#ffcf72"/>
        <Cloud x={24} y={38}/><Cloud x={168} y={19} scale={1.24}/>
        <path fill="#97be83" d="M0 83Q34 61 85 81T174 80Q210 63 240 65V152H0Z"/>
        <path fill="#588d69" d="M0 68Q22 65 77 103L174 106Q213 75 240 83V152H0Z"/>
        <Sprig x={41} y={122} angle={-25} scale={1.05}/>
        <Sprig x={187} y={117} angle={27} scale={1.25}/>
        <ellipse cx="120" cy="134" rx="98" ry="9" fill="#285445" opacity=".4"/>
        <path d="M37 73L103 64L120 73L143 67L204 74L221 130L137 137Q120 145 104 137L20 130Z" fill="#153f43"/>
        <path d="M37 70L112 70L120 77L136 70L204 70L219 126L135 134Q120 143 105 134L21 126Z" fill="#d74e2e"/>
        <path d="M43 69L120 72L198 69L212 122L120 132L28 122Z" fill="#ffd89a"/>
        <path d="M120 129Q91 112 32 117L47 63Q99 59 120 76Z" fill="#fffcdf"/>
        <path d="M120 129Q149 112 208 117L193 63Q141 59 120 76Z" fill="#fff6d6"/>
        <path d="M120 129Q104 112 110 70L120 76Q125 72 134 70Q121 91 120 129" fill="#f6c982"/>
        <g fill="none" stroke="#bc8953" strokeWidth="2" strokeLinecap="round" opacity=".78">
            {[0,1,2,3].map(i=><path key={i} d="M140 82Q160 75 182 77" transform={`translate(${i} ${i*8})`}/>)}
        </g>
        <path d="M155 108L162 135L171 130L183 132L173 105Q164 104 155 108" fill="#e56138"/>
        <path d="M55 103L70 85L79 95L93 80L104 108Z" fill="#528c70"/>
        <circle cx="80" cy="78" r="5" fill="#f7be43"/>
        <path d="M115 58Q99 33 107 12Q123 18 115 58M116 58Q121 24 146 24Q147 48 116 58" fill="#156554"/>
        <path d="M117 65Q121 48 134 35" fill="none" stroke="#367955" strokeWidth="2"/>
        <g fill="#e2633f"><path d="M76 46Q57 44 61 30Q77 29 76 46M76 46Q75 29 88 34Q90 47 76 46"/>
        <circle cx="192" cy="55" r="4"/></g>
        <g fill="#fff4c0"><circle cx="17" cy="109" r="4"/><circle cx="195" cy="45" r="3"/><circle cx="57" cy="50" r="3"/></g>
    </>;
}

function Cottage() {
    return <>
        <rect width="240" height="152" fill="#b5e0dc"/>
        <circle cx="67" cy="48" r="26" fill="#fff2b0"/>
        <Cloud x={25} y={41}/><Cloud x={165} y={24} scale={1.21}/>
        <Birds x={91} y={19}/>
        <path d="M0 74Q48 37 105 69Q184 38 240 53V152H0Z" fill="#8bbcaf"/>
        <path d="M0 66Q58 95 126 78T240 70V152H0Z" fill="#b3cb73"/>
        <Conifer x={65} y={97} s={.81}/><Conifer x={180} y={100} s={1.1} color="#428268"/>
        <Conifer x={199} y={108} s={.83}/>
        <path d="M87 72H165V111H87Z" fill="#fff6d8"/><path d="M87 72L107 41L130 72V111H87Z" fill="#ffe2aa"/>
        <path d="M144 56V33H154V53" fill="#da7240"/><path d="M142 32H156V37H142Z" fill="#94452d"/>
        <path d="M108 40H152L176 74H125Z" fill="#d85534"/>
        <path d="M80 74L107 39L133 74" fill="none" stroke="#9e412d" strokeWidth="6" strokeLinejoin="round"/>
        <path d="M121 51H159M127 60H166M132 68H171" stroke="#e9874e" strokeWidth="2.5"/>
        <path d="M99 110V90A9 9 0 0 1 117 90V111" fill="#287873"/>
        <circle cx="108" cy="65" r="5" fill="#377a71"/>
        <path d="M141 83H154V97H141Z" fill="#244f52"/><path d="M147 83V98M141 90H154" stroke="#fcdc90" strokeWidth="2"/>
        <path d="M0 79Q65 110 110 105Q191 98 240 83V152H0Z" fill="#679e60"/>
        <path d="M101 105C161 114 143 123 67 152H165C181 138 194 114 116 105Z" fill="#ffe0a5"/>
        <path d="M0 107Q27 91 62 119Q87 117 98 135L58 152H0ZM240 105Q226 91 206 115Q185 111 172 152H240Z" fill="#286854"/>
        <Sprig x={26} y={137} scale={1.23} angle={-18}/><Sprig x={209} y={155} angle={21} scale={1.1}/>
        {[21,45,57,79,173,197,225].map((x,i)=><g key={x} transform={`translate(${x} ${[112,132,115,127,116,132,109][i]})`}>
            <circle r="5" fill={i%2?'#ff8b67':'#ffce61'}/><circle r="2" fill="#fff2c4"/>
        </g>)}
    </>;
}

function Nook() {
    return <>
        <rect width="240" height="152" fill="#f3c9a0"/>
        <path d="M56 116V59a51 51 0 0 1 102 0v57" fill="#96ccca" stroke="#fff4cc" strokeWidth="7"/>
        <circle cx="124" cy="38" r="15" fill="#ffe997"/>
        <Cloud x={73} y={33} scale={.65}/>
        <path d="M56 73L88 53L108 65L149 47L158 54V111H56Z" fill="#4a8d85"/>
        <path d="M56 86Q88 60 158 85V113H56Z" fill="#316861"/>
        <path d="M107 10V103M58 54H157" stroke="#fff3cd" strokeWidth="4"/>
        <path d="M0 113H240V152H0Z" fill="#d38259"/>
        <ellipse cx="113" cy="137" rx="96" ry="12" fill="#ffc16a"/>
        <path d="M92 121L86 141M149 119L155 141" stroke="#603b37" strokeWidth="6"/>
        <path d="M82 112L76 78Q74 55 96 53H128Q152 54 151 81L149 112Z" fill="#a64d37"/>
        <rect x="73" y="106" width="93" height="26" rx="12" fill="#b84e3b"/>
        <rect x="82" y="101" width="70" height="16" rx="8" fill="#ffab70"/>
        <path d="M89 81Q104 81 110 75L122 97L100 105Z" fill="#fbd86e"/>
        <path d="M78 120L72 99M155 120L162 99" stroke="#e46b4c" strokeWidth="23" strokeLinecap="round"/>
        <path d="M123 102L119 84L135 88L151 78L149 96L137 104Z" fill="#20544d"/>
        <path d="M121 83L135 86L150 77" stroke="#fffae6" strokeWidth="4" fill="none"/>
        <path d="M189 0V39" stroke="#6b3f36" strokeWidth="3"/>
        <circle cx="189" cy="43" r="9" fill="#fff9cd"/>
        <path d="M167 43L179 22H199L211 43Z" fill="#27595a"/>
        <Sprig x={32} y={108} scale={1.2} angle={-11} />
        <path d="M16 98H48L43 128H22Z" fill="#f7edc4"/>
        <path d="M15 102H49" stroke="#dd6844" strokeWidth="5"/>
        <path d="M182 103H221M187 103L183 132M216 103L220 132" fill="none" stroke="#714b3f" strokeWidth="5"/>
        <path d="M198 88H212Q220 88 215 96H205" fill="none" stroke="#fffbe0" strokeWidth="3"/>
        <path d="M188 85H211Q211 101 200 101Q188 101 188 85" fill="#fffbe0"/>
        <path d="M198 80Q191 76 199 68" stroke="#fff2db" strokeWidth="2" fill="none"/>
    </>;
}

function Paris() {
    return <>
        <rect width="240" height="152" fill="#f5ac94"/>
        <circle cx="107" cy="73" r="44" fill="#ffe493"/>
        <Cloud x={34} y={36}/><Cloud x={173} y={49} scale={1.2}/>
        <Birds x={79} y={29}/>
        <path fill="#b26e72" d="M0 94V67H24V58H38V75H60V66H76V82H93V76H104V88H165V64H192V71H205V56H227V66H240V111H0Z"/>
        <path d="M142 11V25M142 24Q141 71 116 96M142 24Q144 71 168 96M131 65H153M123 81H161" stroke="#354d5c" strokeWidth="4" fill="none"/>
        <path d="M116 95L125 80H159L169 95H158Q142 77 126 95Z" fill="#354d5c"/>
        <path d="M0 94Q33 74 61 95L88 85L112 97H144L181 94Q194 72 211 81L240 60V114H0Z" fill="#466770"/>
        <rect y="106" width="240" height="46" fill="#5997a4"/>
        <path d="M0 116V96H240V119H209Q187 90 155 119H146Q109 85 76 119H65Q39 92 8 119Z" fill="#2c4556"/>
        <path d="M0 97H240M56 125H116M79 132H141M17 141H87M141 145H178" stroke="#ffdd99" strokeWidth="3"/>
        <path d="M150 128H212L204 137H163Z" fill="#a23c38"/>
        <path d="M162 128V119H195L204 128Z" fill="#fff3d4"/>
        <path d="M167 123H194" stroke="#26505d" strokeWidth="3" strokeDasharray="6 3"/>
        <Sprig x={14} y={160} angle={12} color="#1e3c4d" light="#356270" scale={1.35}/>
        <Sprig x={232} y={156} angle={-4} color="#1e3c4d" light="#356270" scale={1.34}/>
    </>;
}

function Cafe() {
    return <>
        <rect width="240" height="152" fill="#f8cc8d"/>
        <path d="M25 35H213V134H25Z" fill="#22685e"/>
        <path d="M37 57H128V111H37ZM149 57H197V104H149Z" fill="#193e42"/>
        <path d="M38 109L99 57H121L59 109ZM150 84L178 57H189L149 94Z" fill="#faeeaf" opacity=".17"/>
        <path d="M83 47V111M143 130V54H202V130" stroke="#76aa7b" strokeWidth="4" fill="none"/>
        <circle cx="158" cy="111" r="3" fill="#fec86c"/>
        <circle cx="103" cy="75" r="7" fill="#ffe1a3"/>
        <path d="M92 75L99 60H107L114 75Z" fill="#eba144"/>
        {Array.from({ length: 10 }, (_,i) => {
            const x = 10 + i * 22;
            return <g key={x}>
                <path d={`M${x} 47L${24+i*19.2} 15h19.3L${x+22} 47v5a11 11 0 0 1-22 0Z`}
                    fill={i%2?'#fff1c8':'#da5340'}/>
                <rect x={x} y="46" width="22" height="4" fill="#753930" opacity=".2"/>
            </g>;
        })}
        <path d="M20 15H220" stroke="#923b34" strokeWidth="6"/>
        <path d="M0 130H240V152H0Z" fill="#f4b77a"/>
        <Sprig x={21} y={115} angle={-8} scale={.65}/>
        <Sprig x={219} y={125} angle={12} scale={.85}/>
        <path d="M5 108H36L31 137H10ZM201 111H238L233 141H206Z" fill="#b84837"/>
        <path d="M48 104L55 141M53 123H76L73 141M132 104L125 141M126 123H105L108 141" stroke="#ffc25b" fill="none" strokeWidth="5"/>
        <path d="M89 111V141M77 141H101" stroke="#3b4241" strokeWidth="4"/>
        <ellipse cx="89" cy="111" rx="33" ry="5" fill="#ffefbc"/>
        <path d="M91 98h14q-1 13-7 13t-7-13M72 106Q77 90 85 106Z" fill="#ef8345"/>
        <path d="M102 100Q113 99 104 105" fill="none" stroke="#ef8345" strokeWidth="2"/>
    </>;
}

function Mystery() {
    return <>
        <rect width="240" height="152" fill="#6ba6b7"/>
        <circle cx="128" cy="40" r="24" fill="#ffedbc"/>
        <path d="M30 50H70L87 29L109 60V108H98V45H105V58L133 42L153 63L168 60L189 25L204 63V113H30Z" fill="#42768d"/>
        <path d="M0 14L64 45V102L105 90H137L171 106V36L240 3V152H0Z" fill="#234260"/>
        <path d="M13 46H28V72H13ZM41 53H51V76H41ZM185 57H197V79H185ZM213 41H228V68H213Z" fill="#f9a760"/>
        <path d="M0 152L104 96H136L229 152Z" fill="#568899"/>
        <path d="M7 152L100 105L67 142H120L144 152Z" fill="#ffc563"/>
        <path d="M85 130V61L79 54Q84 39 91 54L85 61M75 132H96" stroke="#132e43" strokeWidth="5" fill="none"/>
        <circle cx="85" cy="59" r="38" fill="#ffe791" opacity=".17"/>
        <path d="M73 48H97L93 71H77Z" fill="#ffde7e" stroke="#1b374a" strokeWidth="4"/>
        <path d="M71 48L85 34L100 48Z" fill="#17344d"/>
        <path d="M161 145Q146 140 156 112Q145 106 151 85L162 96L176 95L186 84Q194 107 181 114Q198 137 185 146Z" fill="#142b42"/>
        <path d="M180 142Q207 147 207 131Q208 114 218 118" stroke="#142b42" strokeWidth="8" strokeLinecap="round" fill="none"/>
        <path d="M157 103L164 105M179 103L172 105" stroke="#ffd679" strokeWidth="3" />
    </>;
}

function Travel() {
    return <>
        <rect width="240" height="152" fill="#a3d8d5"/>
        <circle cx="62" cy="42" r="21" fill="#ffda74"/>
        <Cloud x={117} y={34} />
        <path d="M0 84Q33 78 54 88L112 57L144 75L213 32L240 40V100H0Z" fill="#5b9e8a"/>
        <path d="M0 88H240V152H0Z" fill="#3c9098"/>
        <path d="M0 100H40M25 124H100M114 93H129M58 132H121" stroke="#faffd8" strokeWidth="2"/>
        <path d="M68 69V109H43ZM72 80L90 109H72Z" fill="#fff6d7"/>
        <path d="M39 112H96L89 119H45Z" fill="#d55c3b"/>
        <path d="M104 152L133 127L175 108L160 86L198 60L240 68V152Z" fill="#cc8255"/>
        <path d="M103 152L133 125L176 120L198 86L240 69V152Z" fill="#eaa766"/>
        {[132,159,187].map((x,i)=><g key={x} transform={`translate(${x} ${79-i*10})`}>
            <rect width="31" height="28" fill={i%2?'#fdc76c':'#fff1bd'}/>
            <path d="M-5 0L16-16L36 0Z" fill="#c74b35"/>
            <path d="M7 8H14V16H7ZM20 8H26V16H20Z" fill="#33746a"/>
        </g>)}
        <Birds x={91} y={22}/>
        <Conifer x={216} y={102} s={1.18}/>
        <Conifer x={232} y={97} s={.78}/>
        <path d="M0 141Q8 124 48 148L60 152H0ZM125 152Q148 126 186 137Q217 104 240 114V152Z" fill="#236456"/>
        <Sprig x={15} y={164} angle={-4} />
        <Sprig x={205} y={169} angle={20} />
    </>;
}

function Fantasy() {
    return <>
        <rect width="240" height="152" fill="#423c72"/>
        <circle cx="174" cy="56" r="33" fill="#feae71"/>
        <ellipse cx="174" cy="56" rx="53" ry="9" stroke="#ffe0a2" strokeWidth="3" transform="rotate(-22 174 56)" fill="none"/>
        <path d="M142 62Q138 36 168 25Q192 20 204 44Z" fill="#feae71"/>
        <path d="M0 120Q12 84 54 109Q76 86 119 120Q157 102 172 110Q201 72 240 99V152H0Z" fill="#7162a1"/>
        <path d="M0 151Q13 130 44 135Q92 103 170 138Q218 109 240 122V152H0Z" fill="#ab87ba"/>
        <path d="M38 85L62 107L73 102L86 133L99 108L111 114L129 85Z" fill="#292e55"/>
        <ellipse cx="84" cy="85" rx="46" ry="9" fill="#61b69f"/>
        <path d="M68 84V57H78V45H90V57H99V84Z" fill="#ffdfab"/>
        <path d="M61 60L70 36L79 60ZM74 46L84 17L94 46ZM87 59L98 35L107 59Z" fill="#d95a55"/>
        <path d="M81 84V72A4 4 0 0 1 89 72V84" fill="#59385c"/>
        <Conifer x={52} y={83} s={.51}/><Conifer x={113} y={86} s={.43}/>
        <path d="M66 89Q65 128 37 152H53Q75 130 71 90Z" fill="#9ad7e7"/>
        {[[15,59],[36,25],[116,19],[128,44],[169,101],[208,86],[23,94],[61,12],[223,16]].map(([x,y])=>
            <path key={x} d={`M${x} ${y}l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z`} fill="#ffecb3"/>)}
    </>;
}

const art = { A1: FirstBook, A2: Cottage, B1: Nook, 'B2+': Paris, cafe: Cafe, mystery: Mystery, travel: Travel, fantasy: Fantasy };

export default function ShelfArt({ id }) {
    const Illustration = art[id] ?? FirstBook;
    return <svg viewBox="0 0 240 152" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid slice">
        <Illustration/>
    </svg>;
}
