import { useId } from 'react';

function Baguette({ crust }) {
    return <g transform="rotate(-20 75 47)">
        <path d="M5 53 Q3 36 25 32 Q80 26 132 32 C156 35 147 61 128 62 Q71 68 19 63 Q8 62 5 53Z" fill={crust}/>
        {[25,52,80,107].map(x => <g key={x} transform={'translate(' + x + ' 0)'}>
            <path d="M0 54 Q2 35 23 32 Q11 34 8 49Z" fill="#9a4826"/>
            <path d="M0 54 Q9 34 23 32 Q19 47 0 54Z" fill="#ffe1a0" stroke="none"/>
            <path d="M4 57 Q16 52 21 41" stroke="#ad522a" strokeWidth="1.5" fill="none"/>
        </g>)}
    </g>;
}

function Croissant({ crust }) {
    return <g fill={crust}>
        <path d="M39 28 C15 30 5 67 19 77 Q26 80 46 56Z"/>
        <path d="M111 28 C135 30 145 67 131 77 Q124 80 104 56Z"/>
        <path d="M60 17 C47 13 24 27 25 43 L45 66 Q54 67 65 54Z"/>
        <path d="M90 17 C103 13 126 27 125 43 L105 66 Q96 67 85 54Z"/>
        <path d="M44 21 Q75 2 106 21 Q104 47 89 60 L61 60 Q48 48 44 21Z"/>
        <g fill="none" stroke="#ffe0a2" strokeWidth="4">
            <path d="M53 24 Q74 12 96 24 M54 31 Q66 24 76 25 M33 37 Q35 29 41 28 M112 31 L117 39"/>
        </g>
        <path d="M54 40 Q72 32 95 39 Q88 55 74 68 Q63 59 54 40Z"/>
        <path d="M63 43 Q72 39 85 42" stroke="#ffe0a2" fill="none" strokeWidth="3"/>
        <path d="M15 61 L27 67 M19 52 L32 60 M135 61 L123 67 M131 52 L118 60" fill="none" strokeWidth="2"/>
    </g>;
}

function Loaf({ crust }) {
    return <g>
        <path d="M14 56 C12 9 121 -3 135 50 C151 92 16 93 14 56Z" fill={crust}/>
        <path d="M26 48 C42 21 101 14 124 39 Q91 30 26 48Z" fill="#fedca1" stroke="none"/>
        <path d="M17 57 Q60 77 131 53" fill="none" opacity=".6" strokeWidth="2"/>
        {[40,68,92].map((x,i) => <g key={x} transform={'translate(' + x + ' ' + (i===1?10:17) + ')'}>
            <path d="M0 41 Q-11 21 8 4 Q3 22 17 34Z" fill="#9f4823" stroke="none"/>
            <path d="M2 36 Q-5 20 8 4 Q7 23 17 34Z" fill="#fff0bc" stroke="none"/>
        </g>)}
    </g>;
}

export default function CounterArt({ kind }) {
    const id = useId();
    const Item = kind === 'baguette' ? Baguette : kind === 'croissant' ? Croissant : Loaf;
    return <svg viewBox="0 0 150 94" aria-hidden="true" focusable="false">
        <defs>
            <linearGradient id={id} x1="25%" x2="46%" y1="0%" y2="100%">
                <stop offset="0%" stopColor="#f4b049"/>
                <stop offset="50%" stopColor="#e58929"/>
                <stop offset="100%" stopColor="#a14320"/>
            </linearGradient>
        </defs>
        <ellipse cx="76" cy="79" rx="60" ry="7" fill="#c67b3a" opacity=".24"/>
        <g stroke="#80401e" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
            <Item crust={'url(#' + id + ')'}/>
        </g>
        {[[18,82],[24,80],[123,85],[130,81],[133,86]].map(([x,y]) =>
            <circle key={x} cx={x} cy={y} r={1.6} fill="#b56227"/>)}
    </svg>;
}
