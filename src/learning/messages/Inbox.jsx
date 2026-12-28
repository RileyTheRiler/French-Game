import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, MailOpen, Mails } from 'lucide-react';
import { useLearner } from '../useLearner';
import { LevelSelector } from '../Elements';
import { chapters } from './festival';
import { firstLabels, messageStats } from './drafts';
import FestivalArt from './FestivalArt';
import Resident from '../town/Resident';

export function Contact({ person }) {
    return <div className="town-portrait"><Resident person={person} portrait/></div>;
}

export function Inbox({ messages }) {
    const { profile, language } = useLearner();
    const chapter = messages.filter(message=>message.level===profile.level);
    const stats = messageStats(profile,chapter);
    return <>
        <div className="ll-heading">
            <div>
                <div className="ll-kicker"><Mails size={18}/>{language.name} · Writing</div>
                <h1>Festival messages</h1>
            </div>
            <LevelSelector/>
        </div>
        <div className="fm-banner">
            <FestivalArt/>
            <div className="ll-kicker">{profile.level} · {language.city}</div>
            <h2>{chapters[profile.level]}</h2>
            <p>Neighbours need your help putting on the festival. Try a reply before opening a hint. Change a detail or adjust the tone to fit the new situation.</p>
            <span className="fm-count"><MailOpen size={18} aria-hidden="true"/> {stats.finished} of {chapter.length} exchanges reviewed</span>
        </div>
        <div className="fm-inbox">
            {chapter.map((task,i)=>{
                const result = profile.messages?.[task.id];
                return <Link key={task.id} className="ll-panel fm-envelope" to={'/messages/'+task.id}>
                    <div className="ll-row"><Contact person={task.person}/>
                        <div>
                            <span className="ll-label">{i+1} · {task.person.name}</span>
                            <h2>{task.title}</h2>
                        </div>
                    </div>
                    <p>{task.setting}</p>
                    <div className="fm-open">
                        <span>{result?.finished ? 'Try again' : result ? 'Continue practice' : 'Open message'}</span>
                        <ArrowRight size={19}/>
                    </div>
                    {result && <p className="ll-subtle">{firstLabels[result.first]}</p>}
                </Link>;
            })}
        </div>
        <details className="ll-counts">
            <summary>What happens to my answers?</summary>
            <p>A match means your wording fits one of the prepared examples. The game ignores punctuation and capitals. Other wording can be valid. Compare its meaning and tone with the example.</p>
            <p>Only your first result and whether you opened the comparison stay in this browser. You can practise as often as you like. Your draft isn’t saved and your level stays the same.</p>
        </details>
        <div className="ll-row ll-spread">
            <Link to="/practice" className="ll-link">All activities <ChevronRight size={18}/></Link>
            <Link to="/relay" className="ll-link">Play Festival relay <ArrowRight size={18}/></Link>
            <Link to="/progress" className="ll-link">Your progress <ChevronRight size={18}/></Link>
        </div>
    </>;
}
