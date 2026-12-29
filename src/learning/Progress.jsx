import PortableGames from './components/PortableGames';
import { MixPlan } from './components/MixPlan';
import PatternList from './spelling/PatternList';
import { Link } from 'react-router-dom';
import { ChartNoAxesColumn, ChevronRight, MapPin, Milestone, TimerReset } from 'lucide-react';
import { growth, needsWork, dueItems, skills, skillEvidence, stages, modes } from './model';
import { readingBreakdown, readingLabels } from './reading';
import { messageStats } from './messages/drafts';
import { laterReviews, responseFormats } from './practiceEvidence';
import { useLearner } from './useLearner';
import { LevelSelector, Line } from './Elements';
import { characterAt } from './growth/steps';
import { Character } from './world/Avatar';
import './library.css';

function ReadingDetails({ profile, course }) {
    return <details className="ll-counts ll-reading">
        <summary>What did I read for?</summary>
        <p>These are the same reading cards, grouped by the main question. Story choices also count here.</p>
        <dl>{readingBreakdown(profile,course).map(row=>
            <div key={row.focus} className="ll-row ll-spread">
                <dt>{readingLabels[row.focus]}</dt><dd>{row.correct} of {row.attempts} correct</dd>
            </div>)}</dl>
        <p>Optional questions after feedback give you another way to use the passage. They carry no extra score.</p>
    </details>;
}

function DelayedChecks({ profile }) {
    const rows = laterReviews(profile);
    return <section className="ll-panel ll-later" aria-labelledby="later-heading">
        <h2 id="later-heading">After a day</h2>
        <p className="ll-subtle">Due cards you tried in Spaced review at {profile.level}, at least 24 hours after your last attempt on that card.</p>
        {rows.length ? rows.map(row => <div key={row.format} className="ll-later-row">
            <strong>{responseFormats[row.format]}</strong>
            <p>{row.correct} correct · {row.missed} missed
                {row.guided > 0 && <> · {row.guided} with help</>}
                {row.compare > 0 && <> · {row.compare} to compare</>}</p>
        </div>) : <p className="ll-empty">No reviews after a full day yet. Come back when a card is due and try it before looking at the answer.</p>}
        <details className="ll-counts">
            <summary>How we count reviews</summary>
            <p>These are results on familiar cards. The words can appear in other activities, and a story can take a different path.</p>
            <p>Hints, transcripts and reveals count as help. Vocabulary checks score the listed forms. A comparison or an unrecognised everyday translation stays unscored.</p>
            <p>We keep the last 100 qualifying reviews for this language. The one-day gap is a reporting rule. Older saves without review details don’t add results here.</p>
        </details>
    </section>;
}

export default function Progress() {
    const { language, profile, course, lang, installation } = useLearner();
    const evidence = skillEvidence(profile);
    const guided = Object.values(profile.records).filter(r => r.level===profile.level).reduce((n,r) => n+(r.assisted||0),0);
    const weak = needsWork(profile, course.reviewBank);
    const due = dueItems(profile, course.reviewBank).length;
    const drafts = messageStats(profile,course.units.filter(unit=>unit.level===profile.level));
    const stage = stages[profile.highest];
    const progress = growth(profile);
    const hero=characterAt(profile);
    const next = course.reviewBank.map(item => profile.records[item.id]?.srs.dueDate).filter(Boolean).sort((a,b)=>a-b)[0];
    return <>
        <div className="ll-heading">
            <div><div className="ll-kicker"><ChartNoAxesColumn size={18}/> {language.name}</div><h1>Your progress</h1>
                <Link to="/evidence" className="ll-link">How practice works <ChevronRight size={17}/></Link>
            </div>
            <LevelSelector/>
        </div>
        <div className="ll-progress-grid">
            <div className="ll-stack">
                <section className="ll-panel">
                    <h2>{profile.level} skills</h2>
                    <p className="ll-subtle">Up to 12 different cards per skill. We use your first answer or a later answer after a day, without hints.</p>
                    {evidence.length ? evidence.map(s => <div className="ll-skill" key={s.skill}>
                        <div className="ll-row ll-spread"><strong>{skills[s.skill]}</strong>
                            <span>{s.correct} of {s.attempts} correct</span></div>
                        <meter min="0" max={s.attempts} value={s.correct} aria-label={skills[s.skill]}/>
                        {s.skill==='reading' && <ReadingDetails profile={profile} course={course}/>}
                    </div>) : <p className="ll-empty">Try a few cards at {profile.level} without help to see your results here.</p>}
                    <p className="ll-subtle">{guided} unscored attempts at {profile.level}, including help, writing to compare and self-assessed speaking.</p>
                    <details className="ll-counts">
                        <summary>Which answers count?</summary>
                        <p>We look at the latest 100 scored attempts in this language after leaving out same-card retries within 24 hours and use the most recent one per card. Older saves may include quick retries.</p>
                        <p>Your practice level helps you choose tasks. These scores describe those tasks and can’t measure your overall proficiency.</p>
                    </details>
                </section>
                <DelayedChecks profile={profile}/>
                <PatternList/>
                <section className="ll-panel">
                    <h2>What to revisit</h2>
                    <p className="ll-subtle">A missed card stays here until you answer it correctly without help, at least a day after your last try. Cards from all levels appear here.</p>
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
                <MixPlan/>
                <section className="ll-panel ll-drafts" aria-labelledby="drafts-title">
                    <h2 id="drafts-title">Festival messages</h2>
                    <p className="ll-subtle">Your first try on each {profile.level} writing task. Revising a draft leaves the first result in place.</p>
                    {drafts.matched+drafts.compare+drafts.guided+drafts.spelling>0 && <>
                        <dl>
                            {[['Matched an example',drafts.matched],['Spelling to check',drafts.spelling],
                                ['Other wording',drafts.compare],['Opened help first',drafts.guided]].map(([label,n])=>
                                <div className="ll-row ll-spread" key={label}><dt>{label}</dt><dd>{n}</dd></div>)}
                        </dl>
                        <p className="ll-subtle">Other wording may also work. Compare the meaning and tone yourself.</p>
                    </>}
                    <Link to="/messages" className="ll-link">Write a reply <ChevronRight size={17}/></Link>
                </section>
                <section className="ll-panel ll-current">
                    <div className="ll-row">
                        <div className="ll-portrait"><Character stage={profile.highest} fraction={hero.fraction} portrait/></div>
                        <div><div className="ll-kicker"><MapPin size={14}/>{language.city}</div><h2>{hero.name}</h2></div>
                    </div>
                    <p>{progress.count} {progress.label} · {Object.keys(profile.journeys).length} deliveries</p>
                    <p className="ll-subtle">{hero.age} · {hero.action}</p>
                    {progress.trail && <p>{progress.trail.finished} of {progress.trail.list.length} kite scenes at {stage.place.toLowerCase()}</p>}
                    <Link to="/grow" className="ll-link">Growth journal <ChevronRight size={17}/></Link>
                    <p className="ll-subtle">{profile.placement ? `Last starting check · ${profile.placement.level} (${new Date(profile.placement.date).toLocaleDateString()}).` :
                        'Find a starting stage with a short check.'} Story ages are fictional. A check-in suggests a practice level.</p>
                    <Link to="/check-in" className="ll-btn secondary"><Milestone size={18}/> Check my level</Link>
                </section>
                <section className="ll-panel ll-current">
                    <h3>Spaced review</h3>
                    <p>{due ? due+' ready to review' : next ? 'Next review · '+new Date(next).toLocaleString() : 'Your first practice cards will appear here.'}</p>
                    <Link className="ll-link" to="/practice/review"><TimerReset size={18}/> Review cards</Link>
                </section>
                <section className="ll-panel ll-current">
                    <h3>{installation.installed ? 'LingoLift is installed' : 'Take LingoLift with you'}</h3>
                    <div role="status">{installation.message}</div>
                    {!installation.installed && !installation.waiting && (installation.install ?
                        <button type="button" className="ll-btn" onClick={installation.install}>Install LingoLift</button> :
                        <p className="ll-subtle">To install, look for Install app or Add to Home Screen in the browser menu. On iPhone and iPad, use Share in Safari.</p>)}
                    <p className="ll-subtle">Downloaded updates take effect when you close all LingoLift tabs and app windows, then reopen the game.</p>
                    <Link to="/sounds#offline-audio" className="ll-link">Manage offline audio <ChevronRight size={17}/></Link>
                </section>
                <PortableGames offline={installation.offline}/>
            </div>
        </div>
        <p className="ll-footnote ll-subtle">Your {language.name} progress is stored in this browser, separately from {lang==='fr' ? 'Spanish' : 'French'}. {lang==='fr' &&
            <>Find older decks and statistics in the <Link to="/french">original French collection</Link>.</>}</p>
    </>;
}
