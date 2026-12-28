import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
    ArrowLeft,
    ArrowRight,
    Bike,
    CarFront,
    Footprints,
    LockKeyhole,
    MapPin,
    Package,
    TrainFront,
    MessageCircleMore
} from 'lucide-react';
import { useLearner } from '../useLearner';
import { LensSwitch, Line, Listen } from '../Elements';
import { growth, stages } from '../model';
import { signs } from '../data/signs';
import { residentsAt } from '../data/residents';
import { errands } from '../data/errands';
import { characterAt } from '../growth/steps';
import { Character } from './Avatar';
import { Townscape } from './Townscape';
import Landmark from './Landmark';
import { makeTrip, onMap, sites, visitPlace } from './travel';
import './map.css';

const action = ['Enter', 'Walk', 'Run', 'Cycle', 'Take the tram', 'Drive', 'Travel'];
const wheels = [Footprints, Footprints, Footprints, Bike, TrainFront, CarFront, CarFront];

function Details({ selected, current, go, busy }) {
    const { lang, profile, course } = useLearner();
    const highest = profile.highest;
    const stage = stages[selected];
    const here = current === selected;
    const locked = selected > highest;
    const sign = signs[lang][selected];
    const locals = selected ? residentsAt(lang, selected) : [];
    const chapter = course.book[selected - 1];
    const { count, goal, trail } = growth(profile);
    const Move = wheels[highest];
    const remaining = Math.max(0, goal - count);
    const taskName = highest ? 'situation' : 'word';
    const next = stages[highest + 1];
    const where = highest === 0 ? 'in the playroom' : 'at ' + stages[highest].level;
    const title = here ? 'Go inside' : action[highest] + ' here';
    const task = errands.find((t) => t.id === profile.carrying);
    return (
        <aside className="ll-panel map-details" aria-label="Selected place">
            <div aria-live="polite" aria-atomic="true">
                <div className="ll-kicker">
                    {locked ? <LockKeyhole size={15} /> : <MapPin size={15} />}
                    {here ? 'You’re here' : locked ? 'Opens at the ' + stage.name + ' stage' : stage.level} · {stage.place}
                </div>
                <div className="ll-row ll-spread map-name">
                    <h2>
                        <Line>{sign}</Line>
                    </h2>
                    <Listen key={selected} text={sign} compact />
                </div>
                <p className="ll-subtle">{stage.skill}</p>
            </div>
            {locked ? (
                <div className="map-locked">
                    <div className="ll-row">
                        <div className="map-face">
                            <Character stage={selected} portrait />
                        </div>
                        <strong>
                            {stage.name} · {stage.move}
                        </strong>
                    </div>
                    <p>{stage.freedom}</p>
                    <p>Next stop · {next.place}</p>
                    {remaining>0 && <span>
                        {remaining} more {taskName}
                        {remaining === 1 ? '' : 's'} {where}
                    </span>}
                    {trail?.current && <Link className="ll-link" to={'/grow/'+trail.current.id}>
                        Next kite scene · {trail.current.title}
                    </Link>}
                    <button type="button" className="ll-btn" onClick={() => go(highest)} disabled={busy}>
                        Continue growing <ArrowRight size={17} />
                    </button>
                    <Link to="/check-in" className="ll-link">
                        Check my level
                    </Link>
                </div>
            ) : (
                <button type="button" className="ll-btn" disabled={busy} onClick={() => go(selected)}>
                    <Move size={19} />
                    {busy ? 'On the way…' : title} <ArrowRight size={18} />
                </button>
            )}
            {!locked && <Link className="ll-link" to="/grow">{characterAt(profile).name} · Growth journal <ArrowRight size={17}/></Link>}
            {task && (
                <div className="map-cargo">
                    <div className="ll-row">
                        <Package size={17} /> <strong>{task.name}</strong>
                    </div>
                    <div className="ll-row">
                        <p>
                            <Line>{task[lang][0]}</Line>
                        </p>
                        <Listen text={task[lang][0]} compact />
                    </div>
                </div>
            )}
            {chapter && (
                <div className="map-activities">
                    <strong>
                        <MessageCircleMore size={17} /> {locked ? 'People to meet' : 'Around here'}
                    </strong>
                    {locals.map((local) => (
                        <p key={local.id}>
                            <Line>{local.name}</Line> · {local.title}
                        </p>
                    ))}
                    <span className="ll-label">The Paper Bird</span>
                    <p>{chapter.title}</p>
                </div>
            )}
            {!chapter && (
                <p className="ll-subtle">
                    Find familiar things in the playroom. Five different words unlock a walk to the bakery.
                </p>
            )}
        </aside>
    );
}

export default function TownMap() {
    const { language, lang, profile, update, inspect } = useLearner();
    const navigate = useNavigate();
    const current = profile.position;
    const [selected, setSelected] = useState(current);
    const [travelling, setTravelling] = useState(null);
    const segments = useRef([]);
    const token = useRef(null);
    const layout = useRef(null);
    const paper = useRef(null);
    const frame = useRef(null);
    const [x, y] = sites[current];
    const busy = travelling !== null;
    useEffect(() => () => cancelAnimationFrame(frame.current), []);

    function select(event, index) {
        setSelected(index);
        // With the phone navigation fixed at the foot of the viewport, show
        // the place name and action together while keeping the map in view.
        if (event.detail && window.matchMedia('(max-width:860px)').matches) {
            requestAnimationFrame(() => {
                const details = layout.current?.querySelector('.map-details');
                if (!details) return;
                const bottom = details.querySelector('.ll-btn').getBoundingClientRect().bottom;
                const nav = document.querySelector('.ll-nav');
                const edge =
                    nav && getComputedStyle(nav).position === 'fixed'
                        ? nav.getBoundingClientRect().top
                        : window.innerHeight;
                const shift = bottom + 12 - edge;
                const room = details.getBoundingClientRect().top - 8;
                if (shift > 0 && room > 0) window.scrollBy({ top: Math.min(room, shift) });
            });
        }
    }

    function go(to) {
        if (busy || to > profile.highest) return;
        function arrive() {
            update((p) => visitPlace(p, to));
            navigate('/', { replace: true });
        }
        if (current === to || window.matchMedia('(prefers-reduced-motion:reduce)').matches) {
            arrive();
            return;
        }
        paper.current?.scrollIntoView({ block: 'nearest' });
        setTravelling(to);
        const location = makeTrip(segments.current, current, to);
        const travelTime = [0, 1150, 850, 650, 510, 430, 385][profile.highest] * Math.sqrt(Math.abs(to - current));
        const start = performance.now();
        function show(now) {
            const fraction = Math.max(0, (now - start) / travelTime);
            if (!token.current) return;
            if (fraction >= 1) return arrive();
            const point = location((1 - Math.cos(Math.PI * fraction)) / 2);
            Object.assign(token.current.style, onMap(point.x, point.y));
            frame.current = requestAnimationFrame(show);
        }
        frame.current = requestAnimationFrame(show);
    }

    return (
        <>
            <div className="ll-heading ll-world-title map-header">
                <div>
                    <Link className="ll-link" to="/">
                        <ArrowLeft size={17} /> Back to world
                    </Link>
                    <h1>{language.city} map</h1>
                </div>
                <LensSwitch />
            </div>
            <div className="ll-map-layout" ref={layout}>
                <section className="ll-room map-board" aria-label="Explore the town">
                    <div className="map-canvas" ref={paper}>
                        <Townscape segments={segments} highest={profile.highest} />
                        {sites.map(([x, y], index) => {
                            const locked = index > profile.highest;
                            return (
                                <button
                                    key={index}
                                    type="button"
                                    className="map-pin"
                                    style={onMap(x, y)}
                                    aria-label={
                                        signs[lang][index] +
                                        ' · ' +
                                        stages[index].place +
                                        (locked ? ' · locked' : '')
                                    }
                                    aria-pressed={selected === index}
                                    aria-current={index === current ? 'location' : undefined}
                                    data-locked={locked}
                                    disabled={busy}
                                    onClick={(event) => select(event, index)}
                                >
                                    <Landmark index={index} />
                                    {locked && (
                                        <span className="map-lock">
                                            <LockKeyhole size={14} />
                                        </span>
                                    )}
                                    <span className="map-tag">
                                        <Line interactive={false}>{signs[lang][index]}</Line>
                                    </span>
                                </button>
                            );
                        })}
                        <div
                            className="map-token"
                            ref={token}
                            aria-hidden="true"
                            style={onMap(x, y + 56)}
                            data-moving={busy}
                        >
                            <Character stage={profile.highest} fraction={characterAt(profile).fraction} portrait />
                        </div>
                    </div>
                    <div className="map-caption" role="status">
                        {busy
                            ? 'On the way to ' + stages[travelling].place.toLowerCase() + '…'
                            : inspect
                              ? 'Choose a sign to hear its sounds. Turn off word sounds to select a place.'
                              : 'Choose a place to explore.'}
                    </div>
                </section>
                <Details selected={selected} current={current} go={go} busy={busy} />
            </div>
        </>
    );
}
