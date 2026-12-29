function Paper({ x, y, angle = 0, size = 1, on = true, colour = '#ff9655' }) {
    return (
        <g className={on ? 'shine' : 'shade'} transform={`translate(${x} ${y}) rotate(${angle}) scale(${size})`}>
            {on && <circle r="51" cy="26" fill="url(#light)" />}
            <path
                d="M0 45v21m-3-3v6m6-6v6"
                stroke={on ? '#ffcf7c' : '#478188'}
                strokeWidth="2"
                strokeLinecap="round"
            />
            <rect x="-12" y="0" width="24" height="53" rx="4" fill={on ? '#d9844f' : '#457685'} />
            <path d="M-11 5C-28 10-28 42-11 48H11C28 42 28 10 11 5Z" fill={on ? colour : '#577e89'} />
            <ellipse cx="0" cy="26.5" rx="13.5" ry="22" fill={on ? '#ffd06f' : '#7198a0'} />
            <ellipse cx="0" cy="27" rx="6.4" ry="20" fill={on ? '#ffe7a1' : '#88a9ab'} />
            <path
                d="M-19 14Q0 19 19 14M-23 25Q0 30 23 25M-20 37Q0 42 20 37"
                fill="none"
                stroke={on ? '#cf6136' : '#456579'}
                opacity=".4"
                strokeWidth="1.8"
            />
        </g>
    );
}

function House({ x, y, w, wall, roof, on }) {
    return (
        <g transform={`translate(${x} ${y})`}>
            <rect width={w} height="144" fill={wall} />
            <path d={`M-5 2L${w / 2} -24L${w + 4} 2Z`} fill={roof} />
            {[11, w - 27].map((dx) => (
                <g key={dx}>
                    {[12, 44].map((dy, i) => (
                        <g key={dy}>
                            <rect
                                x={dx}
                                y={dy}
                                width="16"
                                height="22"
                                rx="5"
                                fill={i === 0 || on ? '#ffd781' : '#224354'}
                            />
                            <path d={`M${dx + 8} ${dy}v22M${dx} ${dy + 9}h16`} stroke={wall} strokeWidth="2.4" />
                        </g>
                    ))}
                </g>
            ))}
            <rect x={w / 2 - 10} y="38" width="20" height="53" rx="10" fill="#162936" />
        </g>
    );
}
export function Night({ lit = false }) {
    return (
        <svg aria-hidden="true" className="ln-night" viewBox="0 0 660 242" preserveAspectRatio="xMidYMid slice">
            <defs>
                <linearGradient id="sky" x1="0" y1="0" x2=".09" y2="1">
                    <stop stopColor="#142b43" />
                    <stop offset=".63" stopColor="#3b7483" />
                    <stop offset="1" stopColor="#f5ae80" />
                </linearGradient>
                <radialGradient id="light">
                    <stop stopColor="#fff293" stopOpacity=".77" />
                    <stop offset="1" stopColor="#ffb77a" stopOpacity="0" />
                </radialGradient>
            </defs>
            <rect width="660" height="242" fill="url(#sky)" />
            <path d="M504 20a27 27 0 1 0 30 35A27 27 0 0 1 504 20" fill="#ffe5a0" />
            {[16, 65, 107, 161, 182, 246, 277, 320, 357, 391, 433, 478, 521, 571, 613, 635].map((x, i) => (
                <g key={x} fill="#ffedba" opacity=".92" transform={`translate(${x} ${((i * 41 + 14) % 85) + 9})`}>
                    {i % 3 === 0 ? <path d="M0-5L1-1L4 0L1 1L0 5L-1 1L-4 0L-1-1Z" /> : <circle r="1.5" />}
                </g>
            ))}
            <path d="M0 137Q80 79 181 143T371 154T512 129T660 118V242H0" fill="#2e5e6a" />
            <path d="M0 166Q92 121 188 180T359 184T502 161T660 145V242H0" fill="#21475a" />
            <House x={-7} y={132} w={105} wall="#906467" roof="#3b4354" on={lit} />
            <House x={93} y={155} w={78} wall="#b78169" roof="#673e4a" on={lit} />
            <House x={164} y={176} w={71} wall="#58838a" roof="#244154" on={lit} />
            <House x={438} y={168} w={82} wall="#875460" roof="#322f4b" on={lit} />
            <House x={512} y={132} w={78} wall="#b97359" roof="#663b45" on={lit} />
            <House x={584} y={151} w={86} wall="#52828a" roof="#273b4e" on={lit} />
            <path d="M0 204C118 224 200 199 294 211S469 193 660 207V242H0" fill="#142e3c" />
            <path d="M198 247Q251 201 327 208T454 244" fill="#385363" />
            <path d="M259 241Q283 211 324 211Q370 213 412 241" fill={lit ? '#88705d' : '#526170'} />
            <path d="M-2 2Q178 107 331 102Q515 103 662 2" stroke="#101e2e" fill="none" strokeWidth="3.5" />
            <Paper x={54} y={33} angle={13} size={0.87} on />
            <Paper x={145} y={72} angle={3} size={0.79} on={lit} />
            <Paper x={236} y={94} angle={5} size={0.66} on={lit} />
            <Paper x={331} y={101} angle={-5} size={1.41} on={lit} />
            <Paper x={425} y={96} angle={-9} size={0.71} on={lit} />
            <Paper x={522} y={69} angle={-4} size={0.81} on={lit} />
            <Paper x={610} y={34} angle={-11} size={0.96} on />
            <g fill="#133741">
                <path d="M0 214Q15 161 55 205Q83 178 110 227L158 235V242H0" />
                <path d="M660 183Q657 159 628 198Q592 168 566 223Q516 207 470 242H660" />
            </g>
        </svg>
    );
}
