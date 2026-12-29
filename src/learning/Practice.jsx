import { MixPlan } from './components/MixPlan';
import { People } from './town/People';
import { StoryInvite } from './story/PaperBird';
import { Link } from 'react-router-dom';
import { BriefcaseBusiness, ArrowUpRight, AudioLines, Clapperboard, Blocks, BookOpenText, Bookmark, BookMarked, Boxes, ChevronRight, Clock3,
    Gamepad2, GitBranch, Headphones, LetterText, ListChecks, Lightbulb, Mails, MessagesSquare, MessageCircleMore, Mic, PenLine, ScanText, SpellCheck, Sticker, TimerReset, Users } from 'lucide-react';
import { useLearner } from './useLearner';
import { modes, stages, dueItems, needsWork } from './model';
import { LevelSelector } from './Elements';
import './library.css';

const icons = {
    mixed: Boxes, review: TimerReset, recall: LetterText, falling: Gamepad2, build: Blocks,
    verbs: PenLine, grammar: ListChecks, listen: Headphones, speak: Mic,
    talk: MessageCircleMore, story: GitBranch, read: BookOpenText, fix: SpellCheck, everyday: ScanText
};

export default function Practice() {
    const { course, profile, language, lang } = useLearner();
    const level = profile.level;
    const due = dueItems(profile, course.reviewBank).length;
    const errors = needsWork(profile, course.reviewBank).length;
    return <div className="ll-library">
        <div className="ll-heading">
            <div><div className="ll-kicker"><Gamepad2 size={18}/> {language.name} practice</div><h1>Choose an activity</h1></div>
            <LevelSelector/>
        </div>
        <div className="ll-practice-row">
            <MixPlan/>
            <div className="ll-panel ll-shortcuts">
                <Link to="/practice/review"><Clock3/> Due now <b>{due}</b></Link>
                <Link to="/practice/errors"><BookMarked/> Revisit mistakes <b>{errors}</b></Link>
                <Link to="/lessons"><BookOpenText/> Grammar lessons <ChevronRight size={16}/></Link>
                <Link to="/spelling"><PenLine/> Spelling in context <ChevronRight size={16}/></Link>
                <Link to="/work"><BriefcaseBusiness/> At work <ChevronRight size={16}/></Link>
                <Link to="/scenes"><Clapperboard/> Listening scenes <ChevronRight size={16}/></Link>
                <Link to="/practice/saved"><Bookmark/> Saved cards <b>{profile.saved.length}</b></Link>
            </div>
        </div>
        <div className="ll-section-head"><h2>Activities</h2><span className="ll-subtle">{level} · Change level at any time</span></div>
        <div className="ll-modes">
            {Object.entries(modes).map(([key, [title, copy]], i) => {
                const Icon = icons[key];
                return <Link key={key} to={'/practice/' + key} className="ll-mode">
                    <div className={'ll-mode-icon ll-colour-' + (i%4)}><Icon/></div>
                    <div><strong>{title}</strong><p>{copy}</p></div>
                </Link>;
            })}
            <div className="ll-mode ll-sticker-mode">
                <div className="ll-mode-icon ll-colour-1"><Sticker/></div>
                <div>
                    <Link to="/stickers" className="ll-sticker-solo">
                        <strong>Lina’s sticker book</strong><p>Describe a hiding spot and find one.</p>
                    </Link>
                    <Link to="/stickers/together" className="ll-link"><Users size={17}/> Play together</Link>
                </div>
            </div>
            <Link to="/book-exchange" className="ll-mode">
                <div className="ll-mode-icon ll-colour-0"><BookOpenText/></div>
                <div><strong>The book exchange</strong><p>Pass on a change of plan, solo or with a partner.</p></div>
            </Link>
            <Link to="/lantern-night" className="ll-mode">
                <div className="ll-mode-icon ll-colour-1"><Lightbulb/></div>
                <div><strong>Lantern Night</strong><p>Two players, one screen. Can a friend follow directions without answer choices?</p></div>
            </Link>
            <Link to="/messages" className="ll-mode">
                <div className="ll-mode-icon ll-colour-2"><Mails/></div>
                <div><strong>Festival messages</strong><p>Use a familiar phrase in a new situation.</p></div>
            </Link>
            <Link to="/relay" className="ll-mode">
                <div className="ll-mode-icon ll-colour-3"><MessagesSquare/></div>
                <div><strong>Festival relay</strong><p>Find a missing detail alone or with a partner.</p></div>
            </Link>
        </div>
        <StoryInvite level={level}/>
        <People lang={lang} place={stages.findIndex(s=>s.level===level)}/>
        <div className="ll-section-head"><h2>Everyday missions</h2><span className="ll-subtle">{stages.find(s => s.level===level).skill}</span></div>
        <div className="ll-missions">
            {course.units.filter(u => u.level === level).map(unit => <Link key={unit.id} className="ll-unit-link" to={'/mission/' + unit.id}>
                <div><strong>{unit.title}</strong><p>{unit.goal}</p></div><ChevronRight/>
            </Link>)}
        </div>
        <div className="ll-collection">
            <Link to="/evidence" className="ll-btn secondary"><BookOpenText size={19}/> How practice works</Link>
            <Link to="/sounds" className="ll-btn secondary"><AudioLines size={19}/> Explore sounds</Link>
            {lang==='fr' && <Link to="/french" className="ll-btn secondary">Original French collection <ArrowUpRight size={19}/></Link>}
        </div>
    </div>;
}
