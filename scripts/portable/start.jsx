import { useLayoutEffect, useRef, useState } from 'react';
import balloon from '../../public/lingolift.svg';
import { ArrowLeft, ArrowRight, ChevronDown, Languages } from 'lucide-react';
import { Learner } from './offline';
import { languages } from '../../src/learning/model.js';
import { stopExample } from '../../src/learning/courseAudio.js';
import { moves } from '../../src/learning/growth/moves.js';
import Movement from '../../src/learning/growth/Movement';
import GrowthPreview from '../../src/learning/growth/GrowthPreview';
import Lantern from '../../src/learning/lantern/Lantern';
import { Night } from '../../src/learning/lantern/Night';
import SpanishNasals from '../../src/learning/SpanishNasals';
import SoundPanel from '../../src/pronunciation/SoundPanel';
import SoundLens from '../../src/pronunciation/SoundLens';
import '../../src/learning/lingolift.css';

function ListenArt() {
    return (
        <svg aria-hidden="true" viewBox="0 0 450 220" preserveAspectRatio="xMidYMid slice">
            <rect width="450" height="220" fill="#ffe5ab" />
            <circle cx="225" cy="112" r="96" fill="#ffd170" />
            <path d="M0 143Q109 110 151 160T352 126T452 115V222H0" fill="#e89946" opacity=".4" />
            <path fill="none" stroke="#234d4b" strokeWidth="17" d="M135 150v-35a90 90 0 0 1 180 0v35" />
            <path
                fill="none"
                stroke="#f7fbdd"
                strokeLinecap="round"
                strokeWidth="5"
                d="M146 84a85 85 0 0 1 93-53"
            />
            {[0, 1].map((i) => (
                <g key={i} transform={i ? 'translate(450 0) scale(-1 1)' : ''}>
                    <rect x="118" y="119" width="37" height="55" rx="17" fill="#347e70" />
                    <rect x="140" y="107" width="24" height="76" rx="12" fill="#163e40" />
                    <rect x="149" y="111" width="14" height="68" rx="7" fill="#399583" />
                    <path d="m79 76 7 14 14 5-14 6-7 13-5-13-15-6 14-5Z" fill="#fff9d8" />
                </g>
            ))}
            {[20, 43, 88, 51, 30, 65, 20].map((h, i) => (
                <path
                    key={i}
                    strokeLinecap="round"
                    strokeWidth="10"
                    d={'M' + (177 + 16 * i) + ' ' + (125 - h / 2) + 'v' + h}
                    stroke={i === 2 || i === 5 ? '#ad492a' : '#20554c'}
                />
            ))}
        </svg>
    );
}
function Cover({ lang, go }) {
    const cards = [
        [
            'grow',
            'Follow the ball',
            'One player',
            'Point to a ball, ask for it and find out where it went.',
            <Movement move={moves[0]} lang={lang} run={0} />
        ],
        [
            'hear',
            lang === 'fr' ? 'Three ways to read x' : 'Which n is it?',
            'One player',
            lang === 'fr'
                ? 'Compare the same last letter when you count and tell the time.'
                : 'Try the two n letters in one word. Predict what happens in the next.',
            <ListenArt />
        ],
        [
            'lamp',
            'Lantern Night',
            'Two players',
            'One friend knows the new plan. Can you meet in time to light up the square?',
            <Night lit />
        ]
    ];
    return (
        <div className="pk-cover">
            <p className="pk-tag">Offline edition</p>
            <h1>Three short games</h1>
            <p>Choose a language above. Try your own words before revealing a model.</p>
            <div className="pk-games">
                {cards.map(([id, title, size, desc, pic]) => (
                    <div className={'pk-item pk-' + id} key={id}>
                        <div className="pk-art" aria-hidden="true">
                            {pic}
                        </div>
                        <button
                            className="pk-body"
                            type="button"
                            data-game={id}
                            aria-label={title}
                            aria-describedby={id + '-people ' + id + '-intro'}
                            onClick={() => go(id)}
                        >
                            <span className="pk-name">{title}</span>
                            <span id={id + '-intro'} className="pk-desc">
                                {desc}
                            </span>
                            <span id={id + '-people'} className="pk-people">
                                {size}
                                <ArrowRight size={18} aria-hidden="true" />
                            </span>
                        </button>
                    </div>
                ))}
            </div>
            <p className="pk-note">
                No sign-in or microphone. Nothing is saved here. To explore the full town,{' '}
                <a href="https://french-game-beryl.vercel.app/" target="_blank" rel="noreferrer">
                    play online
                </a>
                .
            </p>
        </div>
    );
}
function Growth({ index, setIndex }) {
    const jump = (pos) => {
        stopExample();
        setIndex(pos);
    };
    return (
        <>
            <h1>Follow the ball</h1>
            <p>
                At the first moment, listen to the family. Choose <b>Hide the words</b> before moving on. At
                moments 6 and 7, try saying what the character needs.
            </p>
            <div className="pk-buttons" aria-label="Find the ball" role="group">
                {[
                    [0, '1 · Point'],
                    [5, '6 · Ask'],
                    [6, '7 · Find']
                ].map(([i, t]) => (
                    <button type="button" key={t} aria-pressed={index === i} onClick={() => jump(i)}>
                        {t}
                    </button>
                ))}
            </div>
            <div className="ll-panel pk-growth">
                <h2>Growing up</h2>
                <GrowthPreview index={index} move={moves[index]} change={setIndex} />
            </div>
            <p className="pk-note">
                Use the slider to explore all 21 moments, from baby to mentor. The ages belong to the character.
                They cannot measure your language level.
            </p>
        </>
    );
}
function Sounds({ lang }) {
    const fr = lang === 'fr';
    const [word, setWord] = useState(fr ? 'six' : 'pingüino');
    return (
        <>
            <h1>{fr ? 'How does x sound?' : 'Which n is it?'}</h1>
            {fr ? (
                <p>
                    Choose the last letter. Open <b>Hear {word} three ways</b>. Can you predict what the other
                    number will sound like in the same situations?
                </p>
            ) : (
                <p>
                    Use <b>Show the first n</b> and <b>Show the second n</b> to compare tongue positions. Open the
                    question below the guide to try another word.
                </p>
            )}
            {fr && (
                <div className="pk-buttons" role="group" aria-label="Choose a number">
                    {['six', 'dix'].map((item) => (
                        <button
                            type="button"
                            key={item}
                            aria-pressed={item === word}
                            onClick={() => {
                                stopExample();
                                setWord(item);
                            }}
                        >
                            Show <span lang="fr">{item}</span>
                        </button>
                    ))}
                </div>
            )}
            <div className="ll-panel ll-lookup">
                <SoundPanel key={word} word={word} lang={lang} />
                {!fr && <SpanishNasals />}
            </div>
            <p className="pk-note">
                A tap on a letter group explains its sound. The speaker buttons play the whole word or phrase. How
                it sounds can vary with the speaker.
            </p>
        </>
    );
}
export default function Game() {
    const [lang, setLang] = useState('fr');
    const [route, navigate] = useState('start');
    const [index, update] = useState(0);
    const [view, inspect] = useState(false);
    const main = useRef(null),
        last = useRef(route);
    const home = () => {
        stopExample();
        inspect(false);
        update(0);
        navigate('start');
    };
    const language = languages[lang];
    const active = route !== 'start';
    useLayoutEffect(() => {
        if (route === last.current) return;
        const before = last.current;
        last.current = route;
        window.scrollTo(0, 0);
        const focus = main.current.querySelector(active ? 'h1' : '[data-game="' + before + '"]');
        if (focus) {
            if (active) focus.tabIndex = -1;
            focus.focus({ preventScroll: active });
        }
    }, [route, active]);
    return (
        <Learner.Provider
            value={{
                lang,
                language,
                inspect: view,
                toggle: () => inspect((v) => !v),
                route,
                profile: { highest: 0, records: {} },
                home
            }}
        >
            <div className="ll-app pk-base" data-explicit-words="">
                <header className="pk-header">
                    <div className="pk-brand">
                        <img alt="" width="33" height="36" src={balloon} />
                        LingoLift
                    </div>
                    {route === 'lamp' ? (
                        <span className="pk-lang">{language.name} · Shared screen</span>
                    ) : (
                        <label className="pk-lang">
                            <Languages size={18} aria-hidden="true" />
                            <select
                                aria-label="Learning language"
                                value={lang}
                                onChange={(e) => {
                                    stopExample();
                                    inspect(false);
                                    setLang(e.target.value);
                                }}
                            >
                                <option value="fr">French</option>
                                <option value="es">Spanish</option>
                            </select>
                            <ChevronDown size={16} aria-hidden="true" />
                        </label>
                    )}
                </header>
                <SoundLens key={lang + route} lang={lang} enabled={view} onToggle={() => inspect((v) => !v)} />
                <main ref={main} className={active ? 'pk-inner' : 'pk-index'}>
                    {active && route !== 'lamp' && (
                        <button type="button" className="ll-link pk-home" onClick={home}>
                            <ArrowLeft size={18} />
                            All games
                        </button>
                    )}
                    {route === 'start' && <Cover lang={lang} go={navigate} />}
                    {route === 'grow' && <Growth index={index} setIndex={update} />}
                    {route === 'hear' && <Sounds key={lang} lang={lang} />}
                    {route === 'lamp' && <Lantern />}
                </main>
            </div>
        </Learner.Provider>
    );
}
