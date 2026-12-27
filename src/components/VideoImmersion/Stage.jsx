import { memo, useId } from 'react';
import Resident from '../../learning/town/Resident';

function Steam() {
    return (
        <g stroke="#fff6e6" strokeLinecap="round" strokeWidth="4" fill="none">
            {[-12, 2, 14].map((x, i) => (
                <path
                    className="scene-steam"
                    key={x}
                    style={{ animationDelay: -i * 0.37 + 's' }}
                    d={`M${x} -36q-9 -10 0 -20t0 -20`}
                />
            ))}
        </g>
    );
}

function Cup({ tea, milk }) {
    return (
        <g>
            <ellipse cy="11" rx="53" ry="10" fill="#875448" opacity=".27" />
            <ellipse cy="6" rx="51" ry="10" fill="#ffefce" />
            <path d="M24 -24C57 -35 51 0 19 -4" fill="none" stroke="#fff2d8" strokeWidth="7" />
            <path d="M-31 -28Q-31 14 0 8Q28 11 31 -28" fill={tea ? '#92c587' : '#f8f2d9'} />
            <ellipse cy="-28" rx="31" ry="8.5" fill="#fffbee" />
            <ellipse cy="-27" rx="26" ry="6" fill={tea ? '#9d962b' : milk ? '#c79862' : '#5a3728'} />
            {milk && <path d="M-14 -28Q-3 -33 8 -28T-3 -24" fill="#fff1cf" />}
            <Steam />
        </g>
    );
}

function Pastry({ mexican }) {
    if (mexican)
        return (
            <g>
                <ellipse cy="4" rx="54" ry="11" fill="#e6e9d9" />
                <path d="M-40 -6C-41 -54 42 -54 40 -6C37 12 -38 12 -40 -6" fill="#bc672e" />
                <path d="M-40 -10C-37 -51 39 -51 40 -10C30 3 -31 3 -40 -10" fill="#ffd585" />
                <path
                    d="M-33 -9C-25 -34 26 -34 33 -9 M-20 -6C-13 -22 13 -22 20 -6M-11 -34L-14 -26M10 -34L9 -26"
                    fill="none"
                    stroke="#d4813b"
                    strokeWidth="4"
                    strokeLinecap="round"
                />
            </g>
        );
    return (
        <g strokeLinejoin="round">
            <ellipse cy="8" rx="49" ry="11" fill="#814028" opacity=".25" />
            <ellipse cy="3" rx="49" ry="11" fill="#e6e9d9" />
            <path d="M-39 2Q-21 -6 16 0Q43 12 35 -9Q19 -35 -12 -30Q-43 -25 -39 2" fill="#cd6c27" />
            <path
                d="M-42 -1Q-29 -32 -8 -25L2 -14Q-27 -17 -42 -1M38 -2Q33 -22 19 -25L9 -15Q25 -16 38 -2"
                fill="#ffc061"
            />
            <path
                d="M-18 -26Q-5 -36 19 -27L11 -12Q3 -8 -10 -14Z"
                fill="#f69732"
                stroke="#cc6b27"
                strokeWidth="3"
            />
            <path d="M-10 -26Q1 -30 11 -25" fill="none" stroke="#ffdc84" strokeWidth="4" strokeLinecap="round" />
        </g>
    );
}

function Money() {
    return (
        <g>
            <ellipse cy="6" rx="50" ry="8" opacity=".25" fill="#633f32" />
            <g transform="rotate(-12)">
                <rect x="-40" y="-38" width="70" height="33" rx="2" fill="#206e65" />
                <rect x="-36" y="-34" width="62" height="25" fill="#9bce98" />
                <circle cx="-5" cy="-21" r="11" fill="#51a487" />
            </g>
            {[0, 1, 2].map((i) => (
                <g key={i} transform={`translate(${20 + i * 4} ${-i * 6})`}>
                    <ellipse rx="17" ry="6" fill="#bc7923" />
                    <ellipse cy="-4" rx="17" ry="6" fill="#ffd668" />
                </g>
            ))}
        </g>
    );
}

function Cook({ cue }) {
    if (cue === 'book')
        return (
            <g>
                <path d="M-60 -55Q-25 -63 0 -47Q33 -66 60 -55V9Q29 2 0 15Q-34 0 -60 9Z" fill="#36777a" />
                <path d="M-55 -62Q-28 -63 0 -52Q27 -66 55 -61V3Q32 -5 0 8Q-22 -5 -55 3Z" fill="#fff3d9" />
                <path
                    d="M0 -52V8M-43 -42H-12M-43 -28H-12M-43 -14H-12M14 -42H43M14 -28H43M14 -14H40"
                    stroke="#bb8b65"
                    strokeWidth="4"
                />
            </g>
        );
    return (
        <g>
            <path d="M-59 -24H58" stroke="#57323d" strokeWidth="10" strokeLinecap="round" />
            <path d="M-44 -38H44L40 2Q39 8 32 8H-30Q-38 8 -40 2Z" fill="#b23f37" />
            <path d="M-35 -25V-2" stroke="#f99268" strokeWidth="8" strokeLinecap="round" />
            <ellipse cy="-38" rx="44" ry="8" fill="#fff3de" />
            <ellipse cy="-38" rx="40" ry="6" fill="#8b4832" />
            <path d="M21 -39L49 -93" stroke="#9d6736" strokeWidth="7" strokeLinecap="round" />
            {cue === 'herb' && (
                <path d="M28 -45Q-18 -38 -30 -56Q-12 -65 7 -52Q0 -72 12 -75Q33 -69 28 -45" fill="#4b8d4c" />
            )}
            <Steam />
        </g>
    );
}

function Bird({ x = 0, y = 0, colour = '#fef3cc' }) {
    return (
        <g transform={`translate(${x} ${y})`}>
            <g className="scene-wings">
                <path d="M-41 1L-17 -9L-24 -32L1 -13L43 -36L23 -7L39 -6L4 10Z" fill={colour} />
                <path d="M-19 -10L3 8L42 -36L1 -13Z" fill="#ddb783" />
                <path d="M-41 1L-22 -1L-17 -9Z" fill="#eb7347" />
            </g>
        </g>
    );
}

function Mystery({ cue }) {
    return (
        <g>
            <path d="M-112 0L-82 -21L24 -7L72 -18L112 0L29 12Z" fill="#efd89d" />
            <path d="M-82 -6L-59 -13L-3 -4M46 -7L77 -5" fill="none" stroke="#719995" strokeWidth="5" />
            {['box', 'pair', 'bird'].includes(cue) && (
                <g>
                    <path d="M-51 -20H53L45 -3H-46Z" fill="#3e5e57" />
                    <rect
                        x="-46"
                        y="-47"
                        width="91"
                        height="46"
                        fill="#b56136"
                        rx="7"
                        stroke="#e29b50"
                        strokeWidth="4"
                    />
                    <path d="M-42 -44H41V-24H-42" fill="#75422d" />
                    <rect x="-51" y="-25" width="102" height="26" rx="2" fill="#cd844b" />
                    <rect x="-7" y="-22" width="14" height="13" fill="#ffde8a" rx="2" />
                </g>
            )}
            {cue === 'bird' && <Bird y={-77} />}
            {cue === 'pair' && (
                <>
                    <Bird x={-37} y={-66} />
                    <Bird x={50} y={-101} colour="#b0e7dd" />
                </>
            )}
        </g>
    );
}

function Fountain() {
    return (
        <g transform="translate(280 203)">
            <ellipse cy="7" rx="83" ry="14" fill="#618f9c" />
            <ellipse rx="84" ry="14" fill="#d9ddc9" />
            <ellipse cy="-2" rx="75" ry="12" fill="#65bfc9" />
            <path d="M-21 2L-9 -47H9L21 2" fill="#d5d1b5" />
            <ellipse cy="-47" rx="44" ry="10" fill="#bec6b3" />
            <ellipse cy="-50" rx="40" ry="7" fill="#58b3cb" />
            <path
                className="scene-spray"
                d="M0 -50C-10 -165 -52 -126 -44 -12M0 -50C12 -166 51 -132 44 -8M0 -50V-136"
                fill="none"
                stroke="#f2fdff"
                strokeWidth="4"
                strokeDasharray="15 7"
                strokeLinecap="round"
            />
        </g>
    );
}

function Museum({ bridge }) {
    return (
        <g>
            <rect x="111" y="102" width="336" height="97" fill="#c79b6b" />
            <path d="M93 104L173 51H397L468 104" fill="#597183" />
            <path d="M201 95L280 37L361 95" fill="#f1d398" />
            <path d="M105 118H450M112 180H448" stroke="#fbe1b0" strokeWidth="12" />
            {Array.from({ length: 8 }, (_, i) => (
                <rect key={i} x={134 + i * 39} y="127" width="18" height="45" rx="9" fill="#525568" />
            ))}
            <path d="M185 205L267 78L375 205Z" fill="#7fc5cd" stroke="#fff3cf" strokeWidth="4" />
            <path d="M285 205L267 78L375 205" fill="#518ea0" />
            <path
                d="M201 180H353M220 152H331M241 119H302M267 78L239 205M267 78L285 205L267 78L328 205"
                stroke="#ecf4ea"
                strokeWidth="3"
                fill="none"
            />
            {bridge && (
                <>
                    <path d="M0 193H560V260H0" fill="#418595" />
                    <path d="M119 253V180H446V253H402Q364 164 324 253H244Q196 164 154 253Z" fill="#d9bd91" />
                </>
            )}
        </g>
    );
}

function Skyline({ night }) {
    return (
        <g>
            <circle fill={night ? '#f4e1a3' : '#fff3ad'} cx="443" cy="49" r="35" />
            <path fill={night ? '#345472' : '#98c1bf'} d="M0 59H132V88H175V74H272V104H342V72H459V45H561V180H0Z" />
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                <g key={i} transform={`translate(${84 * i - 15} ${i % 2 ? 10 : -28})`}>
                    <rect
                        y="130"
                        width="81"
                        height="120"
                        fill={
                            (night ? ['#89504a', '#5f5871', '#865751'] : ['#ebba87', '#f3d8a7', '#da9069'])[i % 3]
                        }
                    />
                    <path d="M-5 132L5 103H72L86 132Z" fill={night ? '#293550' : '#59707b'} />
                    <path d="M6 117V94H16V117" fill="#855245" />
                    {[0, 1, 2].map((n) => (
                        <g key={n} fill={night ? '#fed988' : '#627787'}>
                            <rect x={10 + n * 24} y="144" width="13" height="21" rx="3" />
                            <rect x={10 + n * 24} y="180" width="13" height="21" rx="3" />
                        </g>
                    ))}
                </g>
            ))}
            <path d="M0 208H560V248H0" fill={night ? '#425672' : '#cdaa88'} />
        </g>
    );
}

function Plaza({ cue }) {
    return (
        <g>
            <path d="M62 83H498V205H62Z" fill="#c65652" />
            <path d="M50 89H510M46 120H514M50 194H510" stroke="#ffe6b2" strokeWidth="9" />
            <path d="M223 83Q233 65 245 67Q245 50 280 49Q315 50 315 67Q327 65 337 83Z" fill="#ffddab" />
            <path d="M280 53V22" stroke="#74423c" strokeWidth="4" />
            <path d="M282 21H313V37H282" fill="#fff5e4" />
            <path d="M282 21H292V37H282" fill="#257a62" />
            <path d="M303 21H313V37H303" fill="#c33934" />
            {[112, 181, 250, 319, 388].map((x) => (
                <path
                    key={x}
                    transform={`translate(${x} 0)`}
                    d="M0 195V155A30 30 0 0 1 60 155V195Z"
                    fill="#57556b"
                    stroke="#f8cd8f"
                    strokeWidth="7"
                />
            ))}
            <path
                d="M224 167H336M221 175H339M212 183H348M209 191H351M201 199H359"
                stroke="#f7d59e"
                strokeWidth="7"
            />
            {cue === 'bridge' && (
                <>
                    <path d="M0 192H560V246H0Z" fill="#387f94" />
                    <path d="M145 245V175H415V245H366Q351 167 304 245H261Q219 172 196 245Z" fill="#d8a06c" />
                </>
            )}
            {cue === 'pastry' && (
                <g transform="translate(280 216)">
                    <Pastry mexican />
                </g>
            )}
        </g>
    );
}

function Route({ cue, mexican }) {
    if (cue === 'fountain') return <Fountain />;
    if (mexican && cue !== 'light' && cue !== 'turn') return <Plaza cue={cue} />;
    if (cue === 'museum' || cue === 'bridge' || cue === 'arrived') return <Museum bridge={cue === 'bridge'} />;
    if (cue === 'light' || cue === 'turn')
        return (
            <g>
                <path d="M277 79V214" stroke="#264655" strokeWidth="10" />
                {cue === 'turn' ? (
                    <>
                        <circle cx="277" cy="78" r="43" fill="#2a758c" stroke="#fffbde" strokeWidth="5" />
                        <path
                            d="M251 78H303M283 60L303 78L283 96"
                            fill="none"
                            stroke="#fff4d9"
                            strokeWidth="9"
                            strokeLinecap="round"
                        />
                    </>
                ) : (
                    <>
                        <rect x="255" y="39" width="44" height="107" rx="14" fill="#244052" />
                        {['#fd7251', '#f8bd63', '#6dc682'].map((color, i) => (
                            <circle key={color} cx="277" cy={61 + i * 31} r="12" fill={color} />
                        ))}
                    </>
                )}
            </g>
        );
    return (
        <>
            <path d="M214 205Q275 142 280 17Q283 149 351 205H315Q287 128 247 205Z" fill="#3c5661" />
            <path d="M251 111H310M228 165H326" stroke="#273b49" strokeWidth="7" />
            {cue === 'pastry' && (
                <g transform="translate(279 205)">
                    <Pastry />
                </g>
            )}
        </>
    );
}

function Bulletin({ cue }) {
    const sport = cue === 'sport';
    const clock = cue === 'clock';
    return (
        <g transform="translate(167 110)">
            <rect x="-123" y="-83" width="246" height="165" rx="12" fill="#fff4db" />
            <rect
                x="-114"
                y="-74"
                width="228"
                height="147"
                rx="7"
                fill={sport ? '#3d8a75' : cue === 'storm' ? '#475678' : '#64b3c7'}
            />
            {sport ? (
                <g>
                    <path d="M-108 -68H108V67H-108ZM0 -68V68" stroke="#cee0c9" strokeWidth="3" fill="none" />
                    <circle r="43" fill="none" stroke="#cee0c9" strokeWidth="3" />
                    <circle r="27" fill="#fff6dd" />
                    <path
                        d="M0 -11L12 -2L7 10H-7L-12 -2ZM-8 -26L-16 -17L-25 -9Q-23 -20 -8 -26M25 -11L17 -15L9 -26Q23 -21 25 -11M-9 25L1 17L12 24Q3 29 -9 25"
                        fill="#263847"
                    />
                </g>
            ) : clock ? (
                <g>
                    <circle r="52" fill="#fff2d3" stroke="#293950" strokeWidth="8" />
                    <path d="M0 -36V0L27 9" stroke="#b34037" strokeWidth="8" fill="none" strokeLinecap="round" />
                </g>
            ) : cue === 'talks' ? (
                <g>
                    <path d="M-90 -47H20V14H-43L-69 37V14H-90Z" fill="#fff1cc" />
                    <path d="M5 -16H89V30H64V53L42 30H5Z" fill="#e9785b" />
                </g>
            ) : (
                <g>
                    <g transform={cue === 'south' ? 'translate(56 18)' : 'translate(-18 -17)'}>
                        <circle r="30" fill="#fbd05c" />
                        {Array.from({ length: 10 }, (_, i) => (
                            <path
                                d="M0 -38V-45"
                                transform={`rotate(${36 * i})`}
                                stroke="#ffe594"
                                strokeWidth="6"
                                key={i}
                            />
                        ))}
                    </g>
                    {cue !== 'south' && (
                        <path
                            className="scene-cloud"
                            d="M-53 12C-71 -12 -49 -29 -26 -21Q-3 -60 23 -26Q58 -30 60 -3C92 3 86 28 62 28H-56Q-79 20 -53 12"
                            fill="#fff9ec"
                        />
                    )}
                    {cue === 'storm' && <path d="M9 12L-10 41H5L-2 65L30 33H17L31 12Z" fill="#ffd25b" />}
                </g>
            )}
        </g>
    );
}

function Props({ clip, cue }) {
    if (clip.setting === 'kitchen') return <Cook cue={cue} />;
    if (clip.setting === 'studio') return <Mystery cue={cue} />;
    if (cue === 'payment') return <Money />;
    if (cue === 'pastry') return <Pastry mexican={clip.lang === 'es'} />;
    if (clip.setting === 'party')
        return (
            <g>
                <path
                    d="M-31 5L-39 -55H-4L-9 5M11 5L5 -50H38L33 5"
                    fill="#eeab5b"
                    stroke="#fff0d8"
                    strokeWidth="4"
                />
                <circle cx="-11" cy="-50" r="14" fill="#ffcf67" />
                <path
                    d="M22 -19L34 -77L57 -69"
                    fill="none"
                    stroke="#7abca6"
                    strokeWidth="5"
                    strokeLinecap="round"
                />
            </g>
        );
    return <Cup milk={cue === 'latte'} tea={cue === 'tea'} />;
}

function Person({ look, slot, active, playing, standing }) {
    const offset = slot === 0 ? 111 : slot === 1 ? 450 : 409;
    const width = standing ? 174 : 220;
    return (
        <g transform={`translate(${offset} ${standing ? 23 : 36}) scale(${slot === 1 ? -1 : 1} 1)`}>
            <svg x={-width / 2} y="0" width={width} height={width * 1.24} viewBox="0 0 150 186">
                <Resident person={{ index: look }} talking={active && playing} wave={active && playing} />
            </svg>
            {active && (
                <g
                    className="scene-speaks"
                    transform="translate(52 43) rotate(-17)"
                    stroke="#fffce3"
                    strokeWidth="6"
                    strokeLinecap="round"
                >
                    <path d="M11 -7L20 -17M16 5L32 3M12 15L23 23" />
                </g>
            )}
        </g>
    );
}

function Stage({ clip, line = 0, playing = false }) {
    const sky = useId();
    const { setting, cast } = clip;
    const { speaker, cue } = clip.transcript[line];
    const outside = ['street', 'route'].includes(setting);
    const news = ['news', 'weather'].includes(setting);
    const night = ['party', 'studio', 'news'].includes(setting);
    const cafe = ['cafe', 'terrace'].includes(setting);
    const solo = cast.length === 1;
    const guest = clip.transcript.slice(line).find((turn) => turn.speaker !== 0)?.speaker ?? 1;
    const people = solo ? [0] : setting === 'terrace' ? [line >= 3 && line <= 7 ? 2 : 0, 1] : [0, guest];
    return (
        <svg aria-hidden="true" className="scene-stage" viewBox="0 0 560 246" data-playing={playing}>
            <defs>
                <linearGradient id={sky} x1="0%" x2="0%" y1="0%" y2="100%">
                    <stop stopColor={night ? '#282e55' : '#71bebf'} />
                    <stop offset="100%" stopColor={night ? '#d17c6a' : '#fce7b4'} />
                </linearGradient>
            </defs>
            <path d="M0 0H560V246H0Z" fill={`url(#${sky})`} />
            <Skyline night={night} />
            {outside && <Route cue={cue} mexican={clip.lang === 'es'} />}
            {news && (
                <>
                    <path d="M0 0H560V246H0" fill="#173753" opacity=".48" />
                    <Bulletin cue={cue} />
                </>
            )}
            {(cafe || setting === 'kitchen') && (
                <g>
                    <path
                        d="M0 0V235H560V0H524V183H393V0H366V183H194V0H167V183H36V0"
                        fill={cafe ? '#654a43' : '#31747a'}
                    />
                    {Array.from({ length: 14 }, (_, i) => (
                        <path
                            key={i}
                            d={`M${i * 40} 0h40v22q-20 24 -40 0Z`}
                            fill={i % 2 === 0 ? '#fff0cd' : cafe ? '#c45041' : '#2f8f89'}
                        />
                    ))}
                </g>
            )}
            {night && !news && (
                <g>
                    <path d="M-2 4Q253 99 564 -5" stroke="#36273c" strokeWidth="4" fill="none" />
                    {Array.from({ length: 10 }, (_, i) => (
                        <circle
                            key={i}
                            cx={24 + 57 * i}
                            cy={53 - 2 * (i - 4.3) ** 2}
                            r="7"
                            fill={i % 2 ? '#ffd375' : '#fff7b7'}
                        />
                    ))}
                </g>
            )}
            {people.map((actor, i) => (
                <Person
                    key={i}
                    look={cast[actor][1]}
                    standing={outside}
                    slot={solo ? 2 : i}
                    active={speaker === actor}
                    playing={playing}
                />
            ))}
            {!outside && (
                <g>
                    <path d="M0 195H560V246H0Z" fill={news ? '#123050' : '#914e37'} />
                    <path d="M0 193H560V228H0Z" fill={news ? '#479199' : '#e2a35f'} />
                    <path d="M0 193H560" stroke="#ffe0a2" strokeWidth="5" />
                    {!news && (
                        <g transform={`translate(${solo ? 176 : 280} 212)`}>
                            <Props clip={clip} cue={cue} />
                        </g>
                    )}
                </g>
            )}
        </svg>
    );
}

export default memo(Stage);
