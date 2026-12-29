import { album } from '../data/album';

// A pair of illustrations for each stop. Keep words in the adjacent label
// so enlarging the text does not crop a caption or turn it into an image.
const gold = '#ffbf52';
const paper = '#fff3cf';
const ink = '#1a334c';
const roof = '#34516b';
const red = '#d6483f';

function Bakery({ second }) {
    return <>
        <rect width="168" height="108" fill="#e37d54"/>
        <path d="M12 0v108 M27 0v108 M0 85h168 M0 100h168" stroke={paper} strokeWidth="6" opacity=".56"/>
        <ellipse cx="85" cy="60" rx="70" ry="44" fill="#a34736"/>
        <ellipse cx="84" cy="54" rx="71" ry="44" fill={paper}/>
        <ellipse cx="84" cy="54" rx="61" ry="36" fill="#b3ded2" stroke="#378888" strokeWidth="3"/>
        {second ? <g transform="rotate(-26 84 54)">
            <path d="M6 65Q-2 35 81 35T161 57Q149 78 30 73Q12 73 6 65" fill="#9e4217"/>
            <path d="M6 59Q-3 33 81 32T161 52Q154 70 30 67Q12 66 6 59" fill={gold}/>
            {[32,58,84,110,136].map(x=><path key={x} d={`M${x} 37q15 4 18 22-16-6-18-22`} fill="#bb571d"/>)}
            <path d="M15 50Q18 43 29 42 M55 36l14-1 M83 35h9" stroke="#ffef9e" strokeWidth="4"/>
        </g> : <g transform="translate(32 29) rotate(-10 52 24)">
            <path d="M-6 51Q-3-6 52-6T111 49Q97 65 75 35Q51 15 28 36Q8 66-6 51" fill="#923319"/>
            <path d="M-5 48Q-1 15 25 10L30 30Q5 55-5 48M109 47Q108 13 79 8L73 30Q95 53 109 47" fill="#ec8728"/>
            <path d="M8 10Q16-2 34 0L42 24L21 38Z M97 9Q88-4 68 0L60 25L81 37Z" fill="#fda239"/>
            <path d="M30-3Q48-14 74-4L64 26Q49 22 41 28Z" fill={gold}/>
            <path d="M38-1Q50-5 62-2M15 12L23 8M80 7L87 12" fill="none" stroke="#ffe99e" strokeWidth="5"/>
        </g>}
    </>;
}

function Castle({ river = false }) {
    return <g transform={river ? 'translate(15 7) scale(.72)' : undefined}>
        <path d="M9 48H159V92H9Z" fill="#f2bc6d"/>
        <path d="M7 49L18 31H150L161 49Z" fill={roof}/>
        <path d="M65 33H103V92H65Z M12 39h27v53H12zM129 39h27v53h-27z" fill={paper}/>
        <path d="M58 34L84 12L110 34Z M8 39L25 3L42 39Z M126 39L143 3L160 39Z" fill={ink}/>
        {[21,31,48,57,74,84,94,111,120,138,148].map(x=><path key={x}
            d={`M${x} 54v10m0 6v9`} stroke={roof} strokeWidth="5"/>)}
        <path d="M74 92V76a10 10 0 0 1 20 0v16Z" fill={ink}/>
        <circle cx="84" cy="41" r="5" fill={gold}/>
    </g>;
}

function River({ second }) {
    return <>
        <rect width="168" height="108" fill={second?'#ffc078':'#85d8e4'}/>
        <circle cx="130" cy="24" r="16" fill="#fff4ba"/>
        <path d="M0 54Q35 32 80 51T168 45V75H0Z" fill="#39a797"/>
        {second ? <>
            <path d="M32 67Q61 53 64 6Q67 52 95 67H77Q65 47 52 67Z
                     M49 38H79V43H49ZM54 24H74V29H54Z" fill={ink}/>
            <path d="M64 11V4" stroke={ink} strokeWidth="3"/>
            <path d="M108 64V44H129V52H150V40H168V68" fill={paper}/>
        </> : <Castle river/>}
        <path d="M0 65H168V108H0Z" fill="#147fa3"/>
        {second ? <path d="M0 62H168V87H161Q143 60 119 87H108Q85 60 61 87H50Q27 60 6 87H0Z" fill="#b45a3b"/> :
            <path d="M0 78Q65 54 168 68" strokeWidth="11" stroke="#338363" fill="none"/>}
        <path d="M3 97H46M124 90H154M107 99H131" stroke="#78dada" strokeWidth="3"/>
        <path d="M60 89H107L96 100H69Z" fill={ink}/>
        <path d="M82 87V54L62 87Z" fill={paper}/>
        <path d="M85 87V64L101 87Z" fill={red}/>
    </>;
}

function Portrait() {
    return <>
        <rect width="168" height="108" fill="#97503b"/>
        <rect x="31" y="7" width="106" height="94" rx="5" fill={ink} stroke={gold} strokeWidth="6"/>
        <path d="M41 94Q48 70 84 72T127 94" fill="#286cc3"/>
        <path d="M57 72L84 94L111 72L93 65H71Z" fill={paper}/>
        <path d="M52 76Q32 69 49 59Q32 43 60 36H107Q136 42 119 59Q135 72 114 76" fill="#d7b49c"/>
        <ellipse cx="84" cy="53" rx="23" ry="24" fill="#ed9c64"/>
        <circle cx="75" cy="53" r="2.8" fill={ink}/><circle cx="93" cy="53" r="2.8" fill={ink}/>
        <path d="M76 64Q84 70 92 64" stroke={ink} strokeWidth="3" fill="none"/>
        <path d="M58 40L52 18L72 28L84 12L96 28L116 18L110 40Z" fill={gold}/>
        <circle cx="84" cy="32" r="5" fill={red}/>
    </>;
}

function Museum({ second }) {
    return <>
        <rect width="168" height="108" fill="#8bd1de"/>
        <path d="M0 50H168V108H0Z" fill="#efa35d"/>
        <path d="M0 49L9 29H159L168 49Z" fill={roof}/>
        {Array.from({length:11},(_,i)=><path key={i} stroke="#793f30" strokeWidth="7" d={`M${9+i*15} 57v15`}/>)}
        <path d="M0 78H168V108H0Z" fill={paper}/>
        {second ? <g transform="translate(84 53)">
            <circle r="49" fill={gold}/>
            <circle r="43" fill={paper} stroke={ink} strokeWidth="6"/>
            {Array.from({length:12},(_,i)=><path key={i} transform={`rotate(${i*30})`} stroke={ink} strokeWidth="3" d="M0-39v7"/>)}
            <path d="M-20-15L0 0L25-20" stroke={ink} strokeWidth="6" fill="none"/>
            <circle r="5" fill={red}/>
        </g> : <>
            <path d="M8 91L87 13L158 91Z" fill="#67d2d2"/>
            <path d="M87 13L110 91H158Z" fill="#1a738a"/>
            <path d="M8 91L87 13L158 91ZM87 13L110 91M32 91L93 34M60 91L99 55M87 91L105 72M65 34L109 91M45 55L72 91M25 74L39 91" fill="none" stroke={ink} strokeWidth="3"/>
        </>}
    </>;
}

function Holiday({ second }) {
    return second ? <>
        <rect width="168" height="108" fill={ink}/>
        {[[46,37,gold],[119,54,'#ff8f82'],[88,19,'#81ebdf']].map(([x,y,colour],i)=>
            <g key={x} transform={`translate(${x} ${y}) scale(${i === 2 ? .54 : 1})`}>
                {Array.from({length:12},(_,j)=><path key={j} transform={`rotate(${j*30})`} stroke={colour}
                    strokeWidth="4" strokeLinecap="round" d="M0 10v12m0 9v1"/>)}
                <circle r="4" fill={paper}/>
            </g>)}
        <path d="M0 108V84H25V94H35V76H51V90H74V69H88V88H111V96H134V84H151V78H168V108Z" fill="#050f21"/>
        <path d="M10 91v5m31-13v6m40-12v5m17 12v6m47-7v5" stroke={gold} strokeWidth="5"/>
    </> : <>
        <rect width="168" height="108" fill="#77c8dd"/>
        <path d="M0 14Q84 58 168 14" stroke={ink} strokeWidth="3" fill="none"/>
        {[8,35,62,89,116,143].map((x,i)=><path key={x} d={`M${x} ${21+Math.min(i,5-i)*7}l8 20 10-20Z`} fill={['#2462a4',paper,red][i%3]}/>)}
        <g transform="rotate(-10 82 74)">
            <path d="M44 99V58H124V99Z" fill={red} stroke={ink} strokeWidth="4"/>
            <path d="M46 62L57 94L70 62L84 94L98 62L112 94L122 62" stroke={gold} strokeWidth="4" fill="none"/>
            <ellipse cx="84" cy="59" rx="40" ry="8" fill={paper} stroke={ink} strokeWidth="4"/>
        </g>
        <path d="M14 20L61 50M154 8L104 42" stroke={ink} strokeWidth="5"/>
        <circle cx="61" cy="50" r="7" fill={gold}/><circle cx="104" cy="42" r="7" fill={gold}/>
    </>;
}

export default function AlbumPhoto({ id, label }) {
    const second = album.find(stop=>stop.id===id).labels[1] === label;
    return <svg aria-hidden="true" viewBox="0 0 168 108" className="album-photo">
        {id === 'c1' && <Bakery second={second}/>}
        {id === 'c2' && <River second={second}/>}
        {id === 'c3' && (second ? <>
            <rect width="168" height="108" fill="#91d3cd"/>
            <Castle/>
            <path d="M0 90H168V108H0Z" fill="#30886a"/>
            <path d="M73 90H95L119 108H49Z" fill={paper}/>
        </> : <Portrait/>)}
        {id === 'c4' && <Museum second={second}/>}
        {id === 'c5' && <Holiday second={second}/>}
    </svg>;
}
