import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, ChartNoAxesColumn, ChevronDown, Ear, ExternalLink, Footprints, LibraryBig, MessagesSquare, Users,
    PenLine, TimerReset } from 'lucide-react';
import { useLearner } from './useLearner';
import { LevelSelector } from './Elements';
import { exampleMission, practiceGuide } from './practiceGuide';
import { festival } from './messages/festival';
import './library.css';
import './guide.css';

const icons = { retrieve:PenLine, spacing:TimerReset, feedback:MessagesSquare, relay:Users, reading:BookOpen, voice:Ear, growth:Footprints, progress:ChartNoAxesColumn };

function Notebook() {
    return <svg viewBox="0 0 300 226" className="ll-guide-art" aria-hidden="true">
        <circle cx="146" cy="111" r="104" fill="#32685e"/>
        <ellipse cx="153" cy="188" rx="119" ry="15" fill="#113e37"/>
        <g transform="rotate(-9 115 110)">
            <rect x="51" y="24" width="147" height="166" rx="14" fill="#d55c36"/>
            <rect x="54" y="20" width="141" height="164" rx="12" fill="#f3a955"/>
            <rect x="65" y="16" width="131" height="162" rx="9" fill="#ffe1a0"/>
            <rect x="65" y="10" width="131" height="162" rx="9" fill="#fffdf0"/>
            {[28,51,74,97,120,143].map(y=><g key={y}>
                <circle cx="76" cy={y} r="5" fill="#c6a567"/>
                <rect x="50" y={y-3} width="29" height="6" rx="3" fill="#efb44b"/>
            </g>)}
            <path d="M92 37h68M92 48h44" stroke="#226b5c" strokeWidth="6" strokeLinecap="round"/>
            <path d="M92 70h84M92 84h69M92 98h84M92 112h78M92 126h52" stroke="#aecfc3" strokeWidth="4" strokeLinecap="round"/>
            <path d="M146 141l-34 2 52-28-12 38z" fill="#ef9851"/>
            <path d="M146 141l18-26-26 23-5 15z" fill="#bc5633"/>
            <path d="M164 115l-26 23-26 5z" fill="#ffcd69"/>
        </g>
        <g transform="rotate(32 224 118)">
            <rect x="211" y="39" width="24" height="135" rx="3" fill="#d3843c"/>
            <rect x="211" y="39" width="15" height="135" fill="#ffce6b"/>
            <path d="M211 174h24l-12 31z" fill="#ffe3a9"/>
            <path d="M219 194h8l-4 11z" fill="#132f2c"/>
            <rect x="211" y="28" width="24" height="23" rx="6" fill="#f47e62"/>
            <rect x="209" y="44" width="28" height="11" rx="2" fill="#c3e1d3"/>
        </g>
        <path d="M174 25h63a17 17 0 0 1 17 17v18a17 17 0 0 1-17 17h-19l-26 15 3-15h-21a17 17 0 0 1-17-17V42a17 17 0 0 1 17-17Z" fill="#9ce0b6"/>
        {[186,205,224].map(x=><circle key={x} cx={x} cy="51" r="5" fill="#154940"/>)}
        <path d="M28 66l3 9 10 4-10 4-3 10-4-10-10-4 10-4zM264 142l4 14 14 4-14 5-4 12-4-12-13-5 13-4z" fill="#ffcc68"/>
    </svg>;
}

function Example() {
    const { course, profile } = useLearner();
    const mission = exampleMission(course,profile);
    const message = festival[mission.id];
    return <section className="ll-guide-example" aria-labelledby="example-heading">
        <div>
            <div className="ll-label">Try it at {profile.level}</div>
            <h2 id="example-heading">Can you use it somewhere else?</h2>
            <div className="ll-guide-steps">
                <div>
                    <h3>{mission.title}</h3>
                    <p>{mission.goal}</p>
                    <Link to={'/mission/'+mission.id}>Start the mission <ArrowRight size={17}/></Link>
                </div>
                <div>
                    <h3>{message.title}</h3>
                    <p>{message.goal}</p>
                    <Link to={'/messages/'+mission.id}>Write a new reply <ArrowRight size={17}/></Link>
                </div>
            </div>
        </div>
        <Notebook/>
    </section>;
}

function Topic({topic}) {
    const Icon = icons[topic.id];
    return <details className="ll-guide-topic">
        <summary>
            <span className="ll-guide-icon"><Icon size={21}/></span>
            <span><strong>{topic.title}</strong><span>{topic.lead}</span></span>
            <ChevronDown size={20} aria-hidden="true"/>
        </summary>
        <div className="ll-guide-copy">
            <p>{topic.finding}</p>
            <p>{topic.practice}</p>
            <p className="ll-guide-limit">{topic.limit}</p>
            <Link to={topic.link} className="ll-link">{topic.action} <ArrowRight size={16}/></Link>
            <div className="ll-guide-sources">
                <strong>Sources</strong>
                {topic.sources.map(([label,href])=><a key={href} href={href} target="_blank" rel="noreferrer">
                    {label} <ExternalLink size={13} aria-hidden="true"/><span className="sr-only"> (opens in a new tab)</span>
                </a>)}
            </div>
        </div>
    </details>;
}

export default function Guide() {
    const { language } = useLearner();
    return <div className="ll-guide">
        <div className="ll-heading">
            <div><div className="ll-kicker"><LibraryBig size={18}/>{language.name} · Practice guide</div>
                <h1>How practice works</h1></div>
            <LevelSelector/>
        </div>
        <Example/>
        <div className="ll-guide-layout">
            <section aria-labelledby="evidence-heading">
                <h2 id="evidence-heading">What the research says</h2>
                <div className="ll-panel ll-guide-list">{practiceGuide.map(topic=><Topic key={topic.id} topic={topic}/>)}</div>
            </section>
            <aside className="ll-panel ll-guide-aside">
                <h2>How to check for yourself</h2>
                <ol>
                    <li>Write a reply before opening a clue.</li>
                    <li>Compare it with an example. What would the other person understand?</li>
                    <li>Another day, change one detail and try saying it from memory.</li>
                </ol>
                <p>The studies here inform the exercises. We haven’t tested the game itself in a controlled learning study.</p>
                <a href="https://github.com/RileyTheRiler/French-Game/blob/main/docs/LEARNING_EVIDENCE.md" target="_blank" rel="noreferrer">
                    Read the full review and study plan <ExternalLink size={15} aria-hidden="true"/><span className="sr-only"> (opens in a new tab)</span>
                </a>
            </aside>
        </div>
    </div>;
}
