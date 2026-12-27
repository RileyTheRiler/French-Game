import { Link } from 'react-router-dom';
import { ChartNoAxesColumn, ChevronRight, MapPin, Milestone, TimerReset } from 'lucide-react';
import { growth, needsWork, dueItems, skills, skillEvidence, stages, modes } from './model';
import { useLearner } from './useLearner';
import { LevelSelector, Line, Suggestion } from './Elements';
import { Character } from './world/Avatar';
import './library.css';

export default function Progress() {
    const { language, profile, course, lang, installation } = useLearner();
    const evidence = skillEvidence(profile);
    const guided = Object.values(profile.records).filter(r => r.level===profile.level).reduce((n,r) => n+(r.assisted||0),0);
    const weak = needsWork(profile, course.reviewBank);
    const due = dueItems(profile, course.reviewBank).length;
    const stage = stages[profile.highest];
    const progress = growth(profile);
    const next = course.reviewBank.map(item => profile.records[item.id]?.srs.dueDate).filter(Boolean).sort((a,b)=>a-b)[0];
    return <>
        <div className="ll-heading">
            <div><div className="ll-kicker"><ChartNoAxesColumn size={18}/> {language.name}</div><h1>Your progress</h1></div>
            <LevelSelector/>
        </div>
        <div className="ll-progress-grid">
            <div className="ll-stack">
                <section className="ll-panel">
                    <h2>{profile.level} skills</h2>
                    <p className="ll-subtle">Correct answers in your last 12 independent attempts per skill, drawn from up to 100 recent answers.</p>
                    {evidence.length ? evidence.map(s => <div className="ll-skill" key={s.skill}>
                        <div className="ll-row ll-spread"><strong>{skills[s.skill]}</strong>
                            <span>{s.correct} of {s.attempts} correct</span></div>
                        <meter min="0" max={s.attempts} value={s.correct} aria-label={skills[s.skill]}/>
                    </div>) : <p className="ll-empty">Complete a few activities at {profile.level} to see where you’re confident and what to revisit.</p>}
                    <p className="ll-subtle">{guided} guided attempts, including hints and self-assessed speaking, are recorded separately.</p>
                </section>
                <section className="ll-panel">
                    <h2>What to revisit</h2>
                    <p className="ll-subtle">Missed items from all levels stay here until you retrieve them twice in a row.</p>
                    {weak.slice(0,5).map(item => {
                        const record = profile.records[item.id];
                        return <div key={item.id} className="ll-weak">
                            <div><span className="ll-label">{item.level} · {modes[item.kind][0]}</span>
                                <p>{item.answer && item.kind!=='read' && item.kind!=='listen' ? <Line>{item.answer}</Line> : item.prompt}</p></div>
                            <span>{record.misses} {record.misses===1 ? 'miss' : 'misses'}</span>
                        </div>;
                    })}
                    {weak.length ? <Link to="/practice/errors" className="ll-link">Practise {weak.length} items <ChevronRight size={18}/></Link> :
                        <p className="ll-empty">No mistakes to revisit right now.</p>}
                </section>
            </div>
            <div className="ll-stack">
                <Suggestion/>
                <section className="ll-panel ll-current">
                    <div className="ll-row">
                        <div className="ll-portrait"><Character stage={profile.highest} portrait/></div>
                        <div><div className="ll-kicker"><MapPin size={14}/>{language.city}</div><h2>{stage.name}</h2></div>
                    </div>
                    <p>{progress.count} {progress.label} · {Object.keys(profile.journeys).length} deliveries</p>
                    <p className="ll-subtle">{stage.freedom}</p>
                    <p className="ll-subtle">{profile.placement ? `Last starting check · ${profile.placement.level} (${new Date(profile.placement.date).toLocaleDateString()}).` :
                        'Find a starting stage with a short check.'} World stages are game milestones. A check-in gives a practice suggestion, not a certificate.</p>
                    <Link to="/check-in" className="ll-btn secondary"><Milestone size={18}/> Check my level</Link>
                </section>
                <section className="ll-panel ll-current">
                    <h3>Spaced review</h3>
                    <p>{due ? due+' ready to review' : next ? 'Next review · '+new Date(next).toLocaleString() : 'Your first practice cards will appear here.'}</p>
                    <Link className="ll-link" to="/practice/review"><TimerReset size={18}/> Review cards</Link>
                </section>
                <section className="ll-panel ll-current">
                    <h3>{installation.installed ? 'LingoLift is installed' : 'Take LingoLift with you'}</h3>
                    {!installation.installed && (installation.install ?
                        <button type="button" className="ll-btn" onClick={installation.install}>Install LingoLift</button> :
                        <p className="ll-subtle">To install, look for Install app or Add to Home Screen in the browser menu. On iPhone and iPad, use Share in Safari.</p>)}
                    <Link to="/sounds#offline-audio" className="ll-link">Manage offline audio <ChevronRight size={17}/></Link>
                </section>
            </div>
        </div>
        <p className="ll-footnote ll-subtle">Your {language.name} progress is stored in this browser, separately from {lang==='fr' ? 'Spanish' : 'French'}. {lang==='fr' &&
            <>Find older decks and statistics in the <Link to="/french">original French collection</Link>.</>}</p>
    </>;
}
