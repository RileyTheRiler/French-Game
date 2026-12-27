function Window({ x, y, wide = false }) {
    return (
        <g transform={`translate(${x} ${y})`}>
            <rect
                x={wide ? -12 : -6}
                width={wide ? 24 : 12}
                height="16"
                rx="3"
                fill="#39717a"
                stroke="#fff5d3"
                strokeWidth="2"
            />
            <path d={wide ? 'M-11 6H11 M0 1V16' : 'M-5 6H5 M0 1V16'} stroke="#f9e9c9" strokeWidth="1.6" />
        </g>
    );
}

function Awning({ colour }) {
    return (
        <>
            {Array.from({ length: 8 }, (_, i) => (
                <path
                    key={i}
                    d={`M${18 + 10 * i} 44h10l${(i - 3) * 1.4} 11q-5.7 7-11.4 0Z`}
                    fill={i % 2 ? '#fff2d4' : colour}
                />
            ))}
            <rect x="16" y="64" width="24" height="9" rx="2" fill="#bc733e" />
            <rect x="76" y="64" width="24" height="9" rx="2" fill="#bc733e" />
            {[21, 28, 34, 81, 88, 95].map((x, i) => (
                <g key={x}>
                    {colour === '#d65b39' ? (
                        <rect
                            x={x - 3}
                            y="57"
                            width="6"
                            height="10"
                            fill="#ffb636"
                            rx="3"
                            transform={`rotate(16 ${x} 62)`}
                        />
                    ) : (
                        <circle cx={x} cy="63" r="4" fill={['#e65031', '#83aa3c', '#f7cb4d'][i % 3]} />
                    )}
                </g>
            ))}
        </>
    );
}

export default function Landmark({ index }) {
    const wall = ['#f3ad58', '#ffc373', '#f6a261', '#e8b579', '#eda274', '#f2bc77', '#da7050'][index];
    const roof = ['#bf5035', '#3c6873', '#337962', '#2d6170', '#43576d', '#317579', '#8b3d40'][index];
    const civic = index >= 5;
    return (
        <svg viewBox="0 0 116 89" className="map-landmark" aria-hidden="true">
            <ellipse cx="58" cy="77" rx="54" ry="9" fill="#38683e" opacity=".23" />
            <path
                d="M17 75 Q-1 73 7 60 Q10 49 20 56 Q28 65 17 75 M97 74Q116 76 111 62Q108 48 98 54Z"
                fill="#408c60"
            />
            <rect x="19" y="33" width="78" height="43" rx="3" fill={wall} />
            <path d="M19 33H97V41L19 37Z" fill="#87522e" opacity=".3" />
            {index === 0 ? (
                <>
                    <path d="M18 41L58 13L98 41H16" fill="#ffdc94" />
                    <rect x="77" y="10" width="11" height="19" rx="1" fill="#ad653d" />
                    <path
                        d="M12 40L58 8L105 40"
                        stroke={roof}
                        fill="none"
                        strokeWidth="11"
                        strokeLinejoin="round"
                        strokeLinecap="round"
                    />
                    <circle cx="58" cy="31" r="7" fill="#407679" stroke="#fff3d3" strokeWidth="3" />
                </>
            ) : civic ? (
                <>
                    <path d="M10 29L58 7L106 29Z" fill={roof} />
                    <path d="M28 26L58 13L87 26Z" fill="#e2965b" />
                    <rect x="9" y="29" width="98" height="8" fill="#fff0be" rx="2" />
                    {[21, 38, 78, 95].map((x) => (
                        <g key={x}>
                            <rect x={x - 4} y="37" width="8" height="37" fill="#fff2cd" />
                            <path d={`M${x - 6} 39h12m-12 31h12`} stroke="#ffe1a0" strokeWidth="4" />
                        </g>
                    ))}
                    {index === 6 ? (
                        <>
                            <path
                                d="M58 14L60 20L67 20L62 24L63 30L58 26L53 30L54 24L49 20L56 20Z"
                                fill="#ffeb96"
                            />
                            <path d="M45 38Q58 44 71 38V55Q61 53 58 46Q55 54 45 55Z" fill="#a52233" />
                        </>
                    ) : (
                        <path d="M58 16V2h16L70 6L74 10H58" fill="#c85236" stroke="#9e4327" strokeWidth="1.4" />
                    )}
                </>
            ) : (
                <>
                    <path d="M11 35L24 15H91L105 35Z" fill={roof} />
                    <rect x="10" y="34" width="96" height="5" fill={roof} rx="2" />
                    {index === 3 && (
                        <g>
                            <circle cx="58" cy="23" r="20" fill={roof} />
                            <circle cx="58" cy="23" r="15" fill="#fff6dc" />
                            <path
                                d="M58 14V24L66 29"
                                fill="none"
                                stroke="#284955"
                                strokeWidth="3.2"
                                strokeLinecap="round"
                            />
                        </g>
                    )}
                    {index === 4 &&
                        [21, 42, 63].map((x) => (
                            <path
                                key={x}
                                d={`M${x} 30l13-18h10v18Z`}
                                fill="#a1d4d0"
                                stroke={roof}
                                strokeWidth="3"
                            />
                        ))}
                </>
            )}
            <path d="M47 76V57A11 11 0 0 1 69 57V76Z" fill={roof} stroke="#fff2cf" strokeWidth="3" />
            <circle cx="64" cy="65" r="1.8" fill="#ffcf55" />
            {!civic && [32, 84].map((x) => <Window key={x} x={x} y={index === 0 ? 47 : 44} wide={index === 4} />)}
            {(index === 1 || index === 2) && <Awning colour={index === 1 ? '#d65b39' : '#22816c'} />}
            <rect x="15" y="73" width="86" height="4" rx="2" fill="#fcddac" />
            <rect x="12" y="77" width="92" height="3" rx="1.5" fill="#a36e42" />
        </svg>
    );
}
