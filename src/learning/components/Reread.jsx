import { useEffect, useRef, useState } from 'react';
import { BookOpen } from 'lucide-react';
import { Line, Listen } from '../Elements';
import { stopExample } from '../courseAudio';
import { useLearner } from '../useLearner';
import { readingLabels } from '../reading';
import { reread } from '../data/reread';
import { Options } from './Input';

// A second question on a passage the learner has just discussed.
// Keep the choice here, outside the session's score and scheduler.
export default function Reread({ item }) {
    const { lang } = useLearner();
    const task = reread[item.unit];
    const [response,setResponse] = useState(null);
    const heading = useRef(null);
    useEffect(()=>{
        if (response) {
            stopExample();
            heading.current.focus({preventScroll:true});
            heading.current.scrollIntoView({block:'start'});
        }
    },[response]);
    if (item.kind!=='read' || item.isCheck || !task) return null;
    return <details className="ll-reread" onToggle={event=>{
        if (!event.currentTarget.open) stopExample();
    }}>
        <summary><BookOpen size={18} aria-hidden="true"/>Read again · {readingLabels[task.follow]}</summary>
        <div className="ll-reread-body">
            <p className="ll-subtle">Optional practice with the same passage. Your first result stays the same.</p>
            <div className="ll-passage">
                <div><Line>{item.text}</Line></div>
                <Listen text={item.text} compact/>
            </div>
            <h3>{task.question}</h3>
            {response===null ? <Options options={[task.answer,...task.other]} submit={setResponse}/> :
                <div className="ll-reread-note">
                    <h4 tabIndex={-1} ref={heading}>{response===task.answer ? 'You found it' : 'Look at this clue'}</h4>
                    {response!==task.answer && <p><strong>You chose</strong> {response}</p>}
                    <p><strong>{task.answer}</strong></p>
                    <blockquote><Line>{task[lang]}</Line></blockquote>
                    <p>{task.why}</p>
                </div>}
        </div>
    </details>;
}
