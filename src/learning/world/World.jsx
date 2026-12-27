import { StoryInvite } from '../story/PaperBird';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, ChevronRight, Footprints, LockKeyhole, MapPin, Milestone, Sparkles } from 'lucide-react';
import { growth, stages } from '../model';
import { useLearner } from '../useLearner';
import { LensSwitch } from '../Elements';
import { Character } from './Avatar';
import Nursery from './Nursery';
import Street from './Street';
import './world.css';

function Identity({ stage }) {
    const { profile, language } = useLearner();
    const current = stages[stage];
    const next = stages[stage+1];
    const { count, goal, label, ready } = growth(profile);
    return <aside className="ll-identity">
        <div className="ll-panel ll-grow">
            <div className="ll-who">
                <div className="ll-portrait"><Character stage={stage} portrait /></div>
                <div><span className="ll-label">Your character</span>
                    <h2>{current.name}</h2><p>{current.level} <span>·</span> {current.move}</p></div>
            </div>
            <div>
                <div className="ll-goal-name"><strong>{stage ? 'Local missions' : 'First words'}</strong>
                    <span>{Math.min(goal, count)} / {goal}</span></div>
                <div className="ll-meter" role="progressbar" aria-label={label} aria-valuenow={Math.min(count, goal)}
                    aria-valuemin={0} aria-valuemax={goal}>
                    {Array.from({length: goal}, (_,i) => <span key={i} data-active={i<count}/>)}
                </div>
                <p className="ll-subtle">
                    {!stage ? 'Find five different objects to take your first steps.' :
                        ready ? 'You’ve completed the growth trail. Keep exploring at any level.' :
                            `Handle ${goal} situations at ${current.level}. Practise four tasks in each, including a response and a production task.`}
                </p>
            </div>
            {next && <div className="ll-next-up">
                <div><Footprints size={21}/></div>
                <p><span>Up next · {next.name}</span>{next.move} · {next.place}</p>
            </div>}
        </div>
        <Link to="/check-in" className="ll-check-link">
            <Milestone size={25}/><div>
                <strong>{profile.placement ? 'Check your level again' : `Already know some ${language.name}?`}</strong>
                <span>Find your starting stage <ArrowRight size={16}/></span>
            </div>
        </Link>
    </aside>;
}

function Trail({ stage, visit }) {
    const [selected, setSelected] = useState(null);
    const active = selected ?? stage;
    const info = stages[active];
    return <section className="ll-trail" aria-labelledby="trail-title">
        <div className="ll-row ll-spread">
            <h2 id="trail-title">Growing up</h2>
            <Link className="ll-link" to="/progress">View progress <ChevronRight size={17}/></Link>
        </div>
        <div className="ll-panel ll-stages">
            <div className="ll-trail-items">
                {stages.map((s, i) => <button key={s.name} type="button" data-unlocked={i<=stage} aria-pressed={i===active}
                    aria-current={i===stage ? 'step' : undefined} onClick={() => setSelected(i)}>
                    <div className="ll-stage-figure"><Character stage={i}/></div>
                    <span className="ll-stage-state">{i===stage ? <Sparkles size={15}/> : i<stage ?
                        <Check size={14}/> : <LockKeyhole size={13}/>}</span>
                    <strong>{s.name}</strong><span>{s.level}</span>
                </button>)}
            </div>
            <div className="ll-stage-info" aria-live="polite">
                <span><strong>{info.place}</strong> · {info.freedom}</span>
                {selected !== null && active<=stage && <button className="ll-link" type="button" onClick={() => visit(active)}>Visit <ArrowRight size={17}/></button>}
                {active>stage && <span>Unlock at {info.level} in the world</span>}
            </div>
        </div>
        <p className="ll-subtle ll-footnote">Each stage is part of your character’s story. Choose any level in <Link to="/practice">Practice</Link> whenever you like.</p>
    </section>;
}

export default function World() {
    const { language, profile, update } = useLearner();
    const stage = profile.highest;
    const [atHome, setAtHome] = useState(!stage);
    const [place, setPlace] = useState(Math.min(stage, profile.position || stage));
    function visit(index) {
        setAtHome(index===0);
        setPlace(index);
        update(p => ({ ...p, position:index, visits:{ ...p.visits, [index]:(p.visits[index]||0)+1 } }));
        window.scrollTo(0, 0);
    }
    return <>
        <div className="ll-heading ll-world-title">
            <div>
                <span className="ll-kicker"><MapPin size={15}/> {language.city} <span>/</span> {atHome ? 'Home' : stages[place].level}</span>
                <h1>{atHome ? 'The playroom' : stages[place].place}
                    <svg aria-hidden="true" viewBox="0 0 34 34"><path d="M6 14L9 4M14 18L25 8M18 26L30 24" stroke="#ed9136" strokeWidth="4.5" strokeLinecap="round"/></svg>
                </h1>
            </div>
            <LensSwitch/>
        </div>
        <div className="ll-world">
            {atHome || !stage ? <div className="ll-street-wrap"><Nursery goOut={() => visit(stage || 1)}/><StoryInvite level="A1"/></div> :
                <Street place={place} visit={visit}/>}
            <Identity stage={stage}/>
        </div>
        <Trail stage={stage} visit={visit}/>
    </>;
}
