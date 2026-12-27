import { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { useLearner } from '../useLearner';
import { Line, Listen } from '../Elements';
import { normalize } from '../model';
import SpellingNote from '../components/SpellingNote';
import { Contact } from './Inbox';
import { firstLabels } from './drafts';

function Example({ text, title, gloss, slow }) {
    return <div className="fm-example">
        <div>
            <div className="ll-label">{title}</div>
            <p><Line>{text}</Line></p>
            {gloss && <p className="ll-subtle">{gloss}</p>}
        </div>
        <div className="ll-row"><Listen compact text={text}/>{slow && <Listen compact slow text={text}/>}</div>
    </div>;
}

export default function Comparison({ task, next, result, again }) {
    const { profile } = useLearner();
    const { text, match } = result;
    const heading = useRef(null);
    const matched = match==='matched';
    const title = matched ? 'You matched an example' : text ? 'Compare your reply' : 'One way to reply';
    const alternate = matched && task.also.find(form=>normalize(form)===normalize(text));
    useEffect(()=>{
        heading.current?.focus({preventScroll:true});
        heading.current?.scrollIntoView({block:'start'});
    },[]);
    return <div className="fm-comparison">
        <div>
            <h2 ref={heading} tabIndex={-1}>{title}</h2>
            <p className="ll-subtle">First visit · {firstLabels[profile.messages?.[task.id]?.first]}</p>
        </div>
        {text && <div>
            <div className="ll-label">Your reply</div>
            <div className="fm-example fm-draft"><p className="fm-yours"><Line>{text}</Line></p>
                {alternate && <Listen text={alternate} compact/>}
            </div>
            {match==='spelling' && <SpellingNote response={{match:'accent',input:text,item:task}}/>}
            {match==='compare' && <p className="ll-subtle">Other wording may work. Check the message, the details and who you’re addressing.</p>}
        </div>}
        <div className="fm-model">
            <Example text={task.answer} title={alternate?'Another possible reply':'Example reply'} slow/>
            <div className="fm-answer">
                <Contact person={task.person}/>
                <Example text={task.reply} title={task.person.name+' could say'} gloss={task.reaction}/>
            </div>
        </div>
        <div>
            <h3>What changed?</h3>
            <Example text={task.earlier} title={'From the mission · '+task.mission} gloss={task.meaning}/>
            <p>{task.note}</p>
        </div>
        <div className="ll-row">
            {next ? <Link className="ll-btn" to={'/messages/'+next.id}>Next message <ArrowRight size={18}/></Link> :
                <Link className="ll-btn" to="/messages">All messages <ArrowRight size={18}/></Link>}
            <button type="button" className="ll-btn secondary" onClick={again}><RotateCcw size={17}/> Write again</button>
        </div>
        <Link className="ll-link" to={'/mission/'+task.id}>Practise the original mission <ArrowRight size={17}/></Link>
    </div>;
}
