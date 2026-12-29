import { characterAt } from '../growth/steps';
import Invitation from '../growth/Invitation';
import { visitPlace } from './travel';
import { StoryInvite } from '../story/PaperBird';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, ChevronRight, Footprints, MailOpen, LockKeyhole, Map, Milestone, Sparkles } from 'lucide-react';
import { growth, stages } from '../model';
import { useLearner } from '../useLearner';
import { LensSwitch } from '../Elements';
import { Character } from './Avatar';
import Nursery from './Nursery';
import Street from './Street';
import './world.css';

function Identity({ stage, grown }) {
    const { profile, language } = useLearner();
    const current = stages[stage];
    const next = stages[stage+1];
    const { count, goal, label, ready, trail } = growth(profile);
    const hero=characterAt(profile);
    return <aside className="ll-identity">
        <div className="ll-panel ll-grow">
            <div className="ll-who">
                <div className="ll-portrait"><Character stage={stage} fraction={hero.fraction} portrait /></div>
                <div><span className="ll-label">{grown?'Growing up in the story':'Your character'}</span>
                    <h2>{hero.name}</h2><p>{hero.age===hero.name ? hero.action : <>{hero.age} <span>·</span> {hero.action}</>}</p></div>
            </div>
            <div>
                {trail && <div className="ll-goal-name ll-story-count">
                    <strong>The red kite</strong><span>{trail.finished} / {trail.list.length} scenes</span>
                </div>}
                <div className="ll-goal-name"><strong>{stage ? 'Local missions' : 'First words'}</strong>
                    <span>{Math.min(goal, count)} / {goal}</span></div>
                <div className="ll-meter" role="progressbar" aria-label={label} aria-valuenow={Math.min(count, goal)}
                    aria-valuemin={0} aria-valuemax={goal}>
                    {Array.from({length: goal}, (_,i) => <span key={i} data-active={i<count}/>)}
                </div>
                <p className="ll-subtle">
                    {!stage ? 'Find five different objects to take your first steps.' :
                        ready ? 'You’ve completed the growth trail. Keep exploring at any level.' :
                            count>=goal ? 'Your missions are done. Finish the kite scenes to grow.' :
                                `Finish the kite scenes and handle ${goal} local situations at ${current.level}. Each takes four tasks, including a reply and a task where you make your own line.`}
                </p>
            </div>
            <Link to="/grow" className="ll-next-up">
                <div><Footprints size={21}/></div>
                <p><span>Growth journal</span>{trail?.current?.title ?? (next ? 'Up next · '+next.name : 'Revisit your story')}</p>
                <ChevronRight size={18}/>
            </Link>
        </div>
        <Link to="/check-in" className="ll-check-link">
            <Milestone size={25}/><div>
                <strong>{profile.placement ? 'Check your level again' : `Already know some ${language.name}?`}</strong>
                <span>Find your starting stage <ArrowRight size={16}/></span>
            </div>
        </Link>
    </aside>;
}

const ages=['8–12 mo','1–6 yrs','6–12 yrs','12–18 yrs','Tram','Drive','Guide'];

function Trail({ stage, visit }) {
    const {profile}=useLearner();
    const hero=characterAt(profile);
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
                    <div className="ll-stage-figure"><Character stage={i} fraction={i===stage?hero.fraction:0}/></div>
                    <span className="ll-stage-state">{i===stage ? <Sparkles size={15}/> : i<stage ?
                        <Check size={14}/> : <LockKeyhole size={13}/>}</span>
                    <strong>{i===stage && hero.name==='Preschooler'?'Preschool':s.name}</strong><span>{ages[i]}</span>
                </button>)}
            </div>
            <div className="ll-stage-info" aria-live="polite">
                <span><strong>{info.place}</strong> · {active===stage && !stage?hero.action+'. Find familiar things together.':info.freedom}</span>
                {selected===null && <Link to="/grow/moves" className="ll-link"><Footprints size={17}/> Play in the park</Link>}
                {selected !== null && active<=stage && <button className="ll-link" type="button" onClick={() => visit(active)}>Visit <ArrowRight size={17}/></button>}
                {active>stage && <Link to="/grow" className="ll-link">See the steps <ChevronRight size={17}/></Link>}
            </div>
        </div>
        <p className="ll-subtle ll-footnote">Ages belong to the story. You can choose any level in <Link to="/practice">Practice</Link> whenever you like.</p>
    </section>;
}

export default function World() {
    const { language, profile, update } = useLearner();
    const stage = profile.highest;
    const place = profile.position;
    const atHome = place === 0;
    const [grown, setGrown] = useState(false);
    function visit(index) {
        setGrown(false);
        update(p => visitPlace(p,index));
        window.scrollTo(0, 0);
    }
    return <>
        <div className="ll-heading ll-world-title">
            <div>
                <div className="ll-kicker">
                    <Link to="/map" className="ll-map-link"><Map size={16}/> {language.city} map <ChevronRight size={14}/></Link>
                    <span>/</span> {atHome ? 'Home' : characterAt(profile).name}
                </div>
                <h1>{atHome ? 'The playroom' : stages[place].place}
                    <svg aria-hidden="true" viewBox="0 0 34 34"><path d="M6 14L9 4M14 18L25 8M18 26L30 24" stroke="#ed9136" strokeWidth="4.5" strokeLinecap="round"/></svg>
                </h1>
            </div>
            <Link to="/picnic" className="ll-picnic-call">
                <MailOpen size={21}/><span>{profile.picnic && !profile.picnic.settled ?
                    'Sam needs your help' : profile.picnic ? 'Revisit Lina’s picnic' : 'Help Lina save the picnic'}</span>
                <ChevronRight size={17}/>
            </Link>
            <LensSwitch/>
        </div>
        <div className="ll-world" data-baby={!stage}>
            {atHome || !stage ? <div className="ll-street-wrap"><Nursery grown={grown} setGrown={setGrown} goOut={() => visit(stage || 1)}/><Invitation/><StoryInvite level="A1" practice/></div> :
                <Street place={place} visit={visit}/>}
            <Identity stage={stage} grown={grown}/>
        </div>
        <Trail stage={stage} visit={visit}/>
    </>;
}
