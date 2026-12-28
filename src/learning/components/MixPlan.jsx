import { ArrowRight, ChevronDown, Compass, Mountain, Sprout } from 'lucide-react';
import { Link } from 'react-router-dom';
import { recommendation } from '../course';
import { mixOverview, modes } from '../model';
import { useLearner } from '../useLearner';
import './mix.css';

function Results({ row, base }) {
    return <span>{row.correct} of {row.attempts} correct at {base}</span>;
}

function Adjustment({ row, base }) {
    const support = row.reason==='support';
    const Icon = support ? Sprout : Mountain;
    return <li className="mix-adjustment" data-change={row.reason}>
        <div className="mix-symbol"><Icon size={21} aria-hidden="true"/></div>
        <div><strong>{modes[row.kind][0]}</strong><Results row={row} base={base}/></div>
        <span className="mix-band">Try {row.level}</span>
    </li>;
}

export function MixPlan() {
    const { course, profile } = useLearner();
    const { base, changes } = mixOverview(profile,course.reviewBank);
    const { mode, copy } = recommendation(course,profile);
    const main = mode==='mixed';
    const here = changes.length>0;
    const showChoice = here || course.reviewBank.some(item=>item.level!==base&&profile.records[item.id]);
    return <div className="ll-practice-plan" data-primary={main}>
        {!main && <Link className="ll-suggest" to={'/practice/' + mode}>
            <div><span className="ll-label">Suggested practice</span><h2>{modes[mode][0]}</h2><p>{copy}</p></div>
            <span className="ll-icon"><ArrowRight aria-hidden="true"/></span>
        </Link>}
        <section className="mix-plan" aria-labelledby="next-mix-heading">
            {main && <div className="mix-intro"><span className="ll-label">Daily mix · {base}</span>
                {!here && <PracticeCards/>}
            </div>}
            <div className="mix-title">
                <h2 id="next-mix-heading">Your next mix</h2>
                <span>8 cards</span>
            </div>
            {here ? <ul>{changes.map(row=><Adjustment key={row.kind} base={base} row={row}/>)}</ul> :
                <p>{main ? 'Find a detail by ear, build a sentence and try a reply. ' : ''}New cards start at {base}. Reviews can bring back earlier topics from any level.</p>}
            <details>
                <summary>How the mix changes <ChevronDown size={17} aria-hidden="true"/></summary>
                <p>Each activity gets its own check. We use up to 12 different cards at {base}. Hints, transcripts, self-ratings and quick retries stay out.</p>
                <p>After at least three cards, fewer than half correct can bring in a simpler example. At least 85% on four or more cards from two or more topics can add a challenge.</p>
                <p>Reviews and missed cards can come from other levels. {showChoice && <>Choose “{base} only” to keep this round at {base}. Your other reviews will still be waiting.</>}</p>
            </details>
            <div className="mix-actions">
                <Link to="/practice/mixed" className="ll-btn">Start my mix <ArrowRight size={17} aria-hidden="true"/></Link>
                {showChoice && <Link to="/practice/mixed?range=selected" className="ll-btn secondary">{base} only</Link>}
            </div>
        </section>
    </div>;
}

// This explanation belongs to the plan at the start of the round. An answer
// on card 1 must not rewrite the reason for card 8.
export function CardReason({ mix, step }) {
    const { item, reason, sample } = mix.steps[step];
    const { base, fixed } = mix;
    const activity = modes[item.kind][0];
    const details = {
        due:'This card was due for review when the round started. Try it before opening a clue.',
        retry:'You missed this card on your last try. This is another chance to recall it.',
        focus:`Practise this activity again at your chosen level.`,
        support:`Try a simpler example at ${item.level}. Your chosen level is still ${base}.`,
        stretch:`Try a harder example at ${item.level}. Your chosen level is still ${base}.`,
        new:`This ${base} card is new to you here. It’s part of a mix of different activities.`,
        return:`You’ve seen this ${base} card before. It’s back to give you another way to practise.`
    };
    return <details className="mix-reason">
        <summary>
            <Compass size={17} aria-hidden="true"/> Why this card?
            <ChevronDown size={16} aria-hidden="true"/>
            {fixed && <span>{base} only</span>}
        </summary>
        <div>
            {sample && <p><strong>{activity} · <Results row={sample} base={base}/></strong></p>}
            <p>{details[reason]}</p>
            {sample && <p>We use recent cards answered without help and leave out quick retries.</p>}
        </div>
    </details>;
}

function PracticeCards() {
    return <svg viewBox="0 0 222 128" aria-hidden="true" className="mix-art">
        <ellipse cx="113" cy="119" rx="95" ry="8" fill="#0b3b35"/>
        <g transform="rotate(-17 74 75)">
            <rect x="23" y="26" width="79" height="92" rx="12" fill="#f29070"/>
            <path fill="#ffdfb7" d="M37 55q0-10 11-10h27q11 0 11 10v13q0 10-11 10H57L45 89V78q-8-1-8-10Z"/>
            <path stroke="#a04027" d="M48 57h23m-23 9h14" strokeLinecap="round" strokeWidth="4"/>
        </g>
        <g transform="rotate(15 151 79)">
            <rect x="123" y="22" width="77" height="91" rx="12" fill="#83d7cd"/>
            <rect x="123" y="22" width="77" height="85" rx="12" fill="#abebda"/>
            <path stroke="#1c6b61" d="M151 60v13m9-22v30m9-36v42m9-31v20m9-16v11" strokeLinecap="round" strokeWidth="5"/>
        </g>
        <rect x="75" y="15" width="79" height="101" rx="12" fill="#f5b643"/>
        <rect x="75" y="10" width="79" height="100" rx="12" fill="#fff4d6"/>
        <path stroke="#306b64" d="M115 71q-1 20 10 24t13-7" strokeWidth="2.5" fill="none"/>
        <path d="M115 25 140 45 115 79 90 45Z" fill="#f47950"/>
        <path d="M115 25 140 45H115V79L90 45H115Z" fill="#fbb440"/>
        <path stroke="#fff8e5" d="M115 25v54M90 45h50" strokeWidth="2"/>
        <path d="m110 80 7 3 6-6 2 10-8-3-5 5Z" fill="#ef8863"/>
        <path stroke="#ffd684" d="m34 17-7-9M23 24l-12-2m174-8 5-9m5 17 10-4" strokeWidth="4" strokeLinecap="round"/>
    </svg>;
}
