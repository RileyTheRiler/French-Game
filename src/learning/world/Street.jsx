import { characterAt } from '../growth/steps';
import Invitation from '../growth/Invitation';
import { Neighbour, People } from '../town/People';
import { StoryInvite } from '../story/PaperBird';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, ChevronRight, Home, Package, PackageCheck } from 'lucide-react';
import { useLearner } from '../useLearner';
import { Line, Listen } from '../Elements';
import { growth, situationHandled, stages } from '../model';
import { errands } from '../data/errands';
import { Character, Cyclist, Vehicle } from './Avatar';
import Block from './Block';
import { Prop } from './Props';
import './street.css';

function Errand({ place }) {
    const { profile, lang, update } = useLearner();
    const [help, setHelp] = useState(false);
    const [receipt, setReceipt] = useState(null);
    const active = errands.find(task => task.id === profile.carrying);
    const task = receipt ?? active ?? errands.find(t => t.from === place && t.to <= profile.highest);
    if (!task) return null;
    const here = place === task.to;
    function take() {
        setHelp(false);
        update(p => ({ ...p, carrying: task.id }));
    }
    function handOver() {
        update(p => ({ ...p, carrying: null, journeys: { ...p.journeys, [task.id]: true } }));
        setReceipt(task);
    }
    const message = task[lang][receipt ? 1 : 0];
    return <section className="ll-parcel">
        <div className="ll-row">{receipt ? <PackageCheck /> : <Package/>}
            <strong>{receipt ? 'Delivery complete' : task.name}</strong>
            {profile.journeys[task.id] && !active && !receipt && <span>Delivered before</span>}
        </div>
        <div className="ll-row"><p><Line>{message}</Line></p><Listen text={message} compact/></div>
        {help && !receipt && <p>{task.help}</p>}
        <div className="ll-row">
            {receipt ? <button type="button" onClick={() => setReceipt(null)} className="ll-btn secondary">Done</button> :
                <>
                    {active ? here ? <button type="button" className="ll-btn" onClick={handOver}>Hand it over <Check size={18}/></button>
                        : <b>In your bag · Find the right stop</b> :
                        <button type="button" className="ll-btn" onClick={take}>Pick up</button>}
                    <button className="ll-link" type="button" onClick={() => setHelp(!help)}>{help ? 'Hide translation' : 'Translate'}</button>
                </>}
        </div>
    </section>;
}

function LocalMissions({ place }) {
    const { course, profile } = useLearner();
    const { level, skill } = stages[place];
    const units = course.units.filter(u => u.level === level);
    const { perUnit } = growth(profile, place);
    return <div className="ll-local" id="local-missions" tabIndex={-1}>
        <div className="ll-local-title"><span className="ll-label">{level} · Local missions</span><h2>{skill}</h2></div>
        {units.map(unit => {
            const group = perUnit?.[unit.id] ?? [];
            const done = situationHandled(group);
            return <Link key={unit.id} to={'/mission/' + unit.id} className="ll-unit-link">
                <div><strong>{unit.title}</strong><p>{unit.goal}</p></div>
                {done ? <span className="ll-done"><Check aria-label="Handled" size={18}/></span> : <ChevronRight/>}
            </Link>;
        })}
    </div>;
}

export default function Street({ place, visit }) {
    const { profile, lang } = useLearner();
    const stage = profile.highest;
    const { move } = stages[stage];
    const hero=characterAt(profile);
    const [journey, setJourney] = useState(null);
    const [facing, setFacing] = useState(1);
    const [onFoot, setOnFoot] = useState(false);
    const [offset, setOffset] = useState(0);
    const left = useRef(null);
    const right = useRef(null);
    const timer = useRef();
    const footTimer = useRef();
    const [steps, setSteps] = useState(false);
    const vehicle = stage>=3 && !onFoot;
    const maxHop = vehicle ? stage : 1;
    const stop = journey?.to ?? place;
    const vehicleType = stage === 3 ? 'bike' : stage === 4 ? 'tram' : 'car';

    function travel(to) {
        const distance = Math.abs(to-place);
        if (to<0 || to>stage || !distance || distance>maxHop || journey) return;
        const pace = [0, 1300-400*hero.fraction, 880-185*hero.fraction, 650, 530, 450, 420];
        const time = (onFoot?860:pace[stage]) * Math.sqrt(distance);
        const duration = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : time;
        setFacing(to<place ? -1 : 1);
        setOffset(0);
        setJourney({ to, duration });
        timer.current = setTimeout(() => {
            setJourney(null);
            visit(to);
        }, duration);
    }

    function moveOnStreet(event) {
        if (journey) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width * 100 - 50;
        setFacing(x < offset ? -1 : 1);
        setSteps(true);
        // Leave room for the resident at the edge of the pavement.
        const space = (vehicle ? 150 : 108) / bounds.width * 100;
        setOffset(Math.min(Math.max(0, 43-space), Math.max(-34, x)));
        clearTimeout(footTimer.current);
        footTimer.current = setTimeout(() => setSteps(false), 420);
    }

    useEffect(() => {
        function keys(event) {
            if (event.altKey || event.ctrlKey || event.metaKey || event.repeat ||
                event.target.closest?.('select,input,textarea,[role="dialog"]')) return;
            if (event.key === 'ArrowLeft') left.current?.click();
            if (event.key === 'ArrowRight') right.current?.click();
        }
        document.addEventListener('keydown', keys);
        return () => {
            document.removeEventListener('keydown', keys);
            clearTimeout(timer.current);
            clearTimeout(footTimer.current);
        };
    }, []);
    return <div className="ll-street-wrap">
        <section aria-label="Explore the neighbourhood" className="ll-room">
            <div className="ll-street-view">
                <div className="ll-clouds" aria-hidden="true" />
                <div className="ll-blocks" style={{ transform:`translateX(${-100*(stop+.5)/stages.length}%)`,
                    transitionDuration: (journey?.duration || 0)+'ms' }}>
                    {stages.map((s,i) => <Block key={s.name} index={i} lang={lang} interactive={place===i && !journey}/>)}
                </div>
                <div className="ll-road" onPointerDown={moveOnStreet} aria-hidden="true">
                    <div className={'ll-walker' + (vehicle ? ' with-' + vehicleType : '')} style={{ left:(50+offset)+'%' }}>
                        {vehicle && stage===3 ? <Cyclist facing={facing} fraction={hero.fraction} riding={Boolean(steps||journey)}/> : <>
                            <Character stage={stage} fraction={hero.fraction} facing={facing} moving={Boolean(steps || journey) && !vehicle}/>
                            {vehicle && <div style={{transform:'scaleX('+facing+')'}}><Vehicle stage={stage}/></div>}
                        </>}
                        {profile.carrying && <span><Package size={19}/></span>}
                    </div>
                </div>
                {!journey && <Neighbour place={place} lang={lang}/>}
                <div className="ll-route" role="status">
                    {journey ? `Heading to ${stages[journey.to].place.toLowerCase()}…` : stages[place].place}
                </div>
            </div>
            <div className="ll-stops">
                <button ref={left} type="button" className="ll-btn secondary" onClick={() => travel(place-1)} disabled={Boolean(journey)}>
                    {place===1 ? <Home size={18}/> : <ArrowLeft size={18}/>} {stages[place-1].place}
                </button>
                {stage>=3 ? <button type="button" className="ll-link" disabled={Boolean(journey)} onClick={() => setOnFoot(!onFoot)}>
                    {vehicle ? 'Get off' : move}
                </button> : <b>{move}</b>}
                <button ref={right} type="button" aria-label={place===stage ? 'End of accessible street' : stages[place+1]?.place}
                    className="ll-btn secondary" onClick={() => travel(place+1)} disabled={Boolean(journey) || place===stage}>
                    {place===stage ? 'End of route' : stages[place+1]?.place} <ArrowRight size={18}/>
                </button>
            </div>
            {vehicle && <label className="ll-dest">{move} to
                <select disabled={Boolean(journey)} value={stop} onChange={e => travel(Number(e.target.value))}>
                    {stages.slice(0,stage+1).map((s,i) => <option key={s.place} value={i}>{s.place}</option>)}
                </select>
            </label>}
            <p className="ll-subtle ll-walk-tip">Tap the street to move. Use the arrows to change stops.</p>
        </section>
        <Invitation/>
        {stage<3 && <div className="ll-other-role">
            <span className="ll-label">Town practice · {stages[place].level}</span>
            <p>Take another role to try longer conversations and missions. Your character’s own lines grow with the kite story.</p>
        </div>}
        {place===1 && <Link to="/garden" className="ll-garden-link">
            <Prop name="bear"/>
            <span><strong>Hide and seek</strong>Find a toy in the bakery garden, then hide one for Lina.</span>
            <ArrowRight size={22}/>
        </Link>}
        <StoryInvite level={stages[place].level}/>
        <Errand place={place} key={place}/>
        <People place={place} lang={lang}/>
        <LocalMissions place={place}/>
    </div>;
}
