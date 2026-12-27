import { roads } from './travel';

function Tree({ x, y, size = 1, tone = 0 }) {
    const [edge, shade, leaf] = [
        ['#366954', '#529961', '#89b958'],
        ['#44776a', '#6aad75', '#b8cf64'],
        ['#27655a', '#3d8d71', '#68b489'],
        ['#977039', '#df9440', '#f9c56a']
    ][tone];
    return (
        <g transform={`translate(${x} ${y}) scale(${size})`}>
            <ellipse cy="4" rx="15" ry="5" fill="#426b3d" opacity=".24" />
            <rect x="-2.5" y="-20" width="5" height="24" fill="#94623d" rx="2" />
            <path d="M-1-10C-22-10-20-25-13-31C-12-48 10-49 13-32C24-21 13-10-1-10" fill={edge} />
            <path d="M-2-14C-18-13-22-27-10-34C-10-49 11-46 12-31C22-20 10-13-2-14" fill={shade} />
            <circle cx="-4" cy="-34" r="9" fill={leaf} />
            <circle cx="-11" cy="-28" r="5" fill={leaf} />
        </g>
    );
}

function Grove({ x, y, size = 1, colour = 0 }) {
    return (
        <g transform={`translate(${x} ${y}) scale(${size})`}>
            <ellipse rx="41" ry="18" fill="#a0c578" />
            <Tree x={-25} y={2} size={0.87} tone={1} />
            <Tree x={8} y={-9} size={1.15} tone={colour} />
            <Tree x={27} y={10} size={0.89} tone={2} />
            <Tree x={-7} y={14} size={0.7} tone={colour === 3 ? 0 : 3} />
        </g>
    );
}

function Cottage({ x, y, roof = '#d3784a', size = 1 }) {
    return (
        <g transform={`translate(${x} ${y}) scale(${size})`}>
            <ellipse rx="25" ry="8" fill="#365533" opacity=".17" />
            <path d="M-18 0V-18H18V0Z" fill="#ffe6aa" />
            <path d="M0-18H19V0H0Z" fill="#e8ba7b" />
            <path d="M-22-17L-12-33H10L22-17Z" fill={roof} />
            <path d="M-23-17L-10-33L3-17" fill="#fff0c2" stroke={roof} strokeWidth="4" strokeLinejoin="round" />
            <rect x="-14" y="-14" width="8" height="14" rx="2" fill="#52706a" />
            <rect x="6" y="-14" width="7" height="8" fill="#517975" />
        </g>
    );
}

function Bridge({ x, y, angle }) {
    return (
        <g transform={`translate(${x} ${y}) rotate(${angle})`}>
            <rect x="-51" y="-16" width="102" height="36" rx="6" fill="#ad6541" />
            {Array.from({ length: 11 }, (_, i) => (
                <rect x={i * 9 - 49} key={i} y="-15" width="8" height="30" fill="#ebaf6a" />
            ))}
            {[-14, 14].map((d) => (
                <g key={d}>
                    <rect x="-51" width="102" y={d - 4} height="6" rx="2" fill="#864c37" />
                    {[-48, -24, 0, 24, 48].map((n) => (
                        <rect key={n} x={n - 3} y={d - 11} width="6" height="12" fill="#985a38" rx="2" />
                    ))}
                </g>
            ))}
        </g>
    );
}

const water = 'M382-31 Q328 62 370 160 T407 261 Q420 330 444 367 Q479 406 405 441 Q324 503 311 612';
const trail =
    'M-10 375 Q119 360 124 500 T245 600 M-30 94 C61 106 59 181 192 149 M82-40 Q60 11 173 72 T311 147 M827 120 Q635 89 524 146 M500-10 Q425 59 444 169 T610 194 Q747 206 805 152 M699 384 L813 335 M583 600 Q502 538 572 470 T524 352 M229 326 C394 422 106 380 42 476';
const trees = [
    [8, 45, 1.4],
    [53, 70, 0.9],
    [265, 46, 0.85],
    [315, 92, 1.05],
    [471, 31, 0.8, 3],
    [720, 99, 1.35],
    [776, 64, 1],
    [794, 220, 1.15],
    [692, 205, 0.74, 3],
    [495, 230, 0.78],
    [20, 244, 0.98],
    [89, 309, 1.2, 3],
    [2, 371, 0.72],
    [310, 273, 0.77],
    [372, 249, 0.9],
    [298, 418, 0.88],
    [62, 462, 0.84],
    [17, 551, 1.15],
    [222, 552, 1.22, 3],
    [270, 584, 0.9],
    [563, 432, 0.83, 3],
    [525, 563, 0.92],
    [680, 578, 1],
    [782, 493, 1.31],
    [769, 354, 0.72]
];

export function Townscape({ segments, highest }) {
    return (
        <>
            <svg className="map-land" viewBox="0 0 800 580" preserveAspectRatio="none" aria-hidden="true">
                <rect width="800" height="580" fill="#c4dc91" />
                <path
                    d="M-40-20H816V96C716 18 591 70 557 41C441 132 310 34 185 79Q90 113-20 165Z"
                    fill="#b2d285"
                />
                <path
                    d="M0 209Q137 186 298 224C439 268 696 195 800 177V300Q598 278 405 367C268 456 64 331 0 479Z"
                    fill="#bcd788"
                />
                <path d="M-40 510Q94 406 282 522C392 586 646 429 809 489V588H-40Z" fill="#b4ce76" />
                <g fill="#aec86b">
                    {Array.from({ length: 108 }, (_, i) => (
                        <g key={i} transform={`translate(${(i * 93) % 797} ${(i * i * 21) % 579})`}>
                            <ellipse rx="4" ry="2" />
                            <ellipse cx="8" cy="-4" rx="3" ry="1.4" />
                            {i % 3 === 0 && <circle cy="-8" r="3.4" fill="#fff3cb" />}
                        </g>
                    ))}
                </g>
                <path d={trail} stroke="#ecdfa9" strokeWidth="17" fill="none" />
                <path d={water} fill="none" stroke="#a2bf67" strokeWidth="81" />
                <path d={water} fill="none" stroke="#fff0ba" strokeWidth="72" />
                <path d={water} fill="none" stroke="#67b7c7" strokeWidth="60" />
                <path d={water} fill="none" stroke="#83cdd6" strokeWidth="49" />
                <path
                    d={water}
                    transform="translate(12 0)"
                    fill="none"
                    stroke="#b5eef0"
                    strokeDasharray="6 15 21 34"
                    strokeWidth="3"
                    strokeLinecap="round"
                />
                <g fill="#fff2d4" transform="translate(424 246) rotate(-18)">
                    <ellipse cx="-5" cy="5" rx="16" ry="6" fill="#327e8d" opacity=".48" />
                    <path d="M-24 1L-14 9H8L15 1Z" fill="#ae4d3d" />
                    <path d="M-8-1V-32L-23-1ZM-5-1V-28L9-1Z" />
                </g>
                <g fill="none" strokeLinecap="round" strokeLinejoin="round">
                    {roads.map((path, i) => (
                        <g key={path}>
                            <path d={path} stroke="#cdad70" strokeWidth="34" />
                            <path
                                ref={(el) => {
                                    segments.current[i] = el;
                                }}
                                d={path}
                                stroke="#ffe7b1"
                                strokeWidth="29"
                            />
                            <path
                                d={path}
                                stroke={i < highest ? '#448776' : '#bf9664'}
                                strokeWidth="5"
                                strokeDasharray="4 13"
                            />
                        </g>
                    ))}
                </g>
                <Bridge x={367} y={156} angle={4} />
                <Bridge x={429} y={325} angle={-11} />
                <Bridge x={353} y={514} angle={1} />
                {[
                    [49, 140],
                    [290, 118],
                    [486, 293],
                    [770, 278],
                    [690, 149],
                    [71, 372],
                    [207, 424],
                    [543, 383],
                    [573, 378],
                    [173, 554],
                    [628, 566],
                    [756, 545]
                ].map(([x, y], i) => (
                    <Cottage
                        x={x}
                        y={y}
                        key={x}
                        size={i % 2 ? 0.82 : 1}
                        roof={['#c66040', '#567d79', '#ce8943'][i % 3]}
                    />
                ))}
                {trees.map(([x, y, size, colour]) => (
                    <Grove key={x} x={x} y={y} size={size} colour={colour} />
                ))}
            </svg>
            <svg className="map-compass" viewBox="-36 -36 72 72" aria-hidden="true">
                <g>
                    <circle r="31" fill="#fff0c8" stroke="#ecd398" strokeWidth="5" />
                    <path d="M-22 0H22M0-22V22" stroke="#d3ad71" strokeWidth="3" />
                    <g transform="rotate(24)">
                        <path d="M-8 0L0-26L8 0Z" fill="#cc5438" />
                        <path d="M-8 0L0 26L8 0Z" fill="#245b50" />
                    </g>
                </g>
            </svg>
        </>
    );
}
