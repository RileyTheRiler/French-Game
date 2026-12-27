import { useState, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, BookOpen, ChevronLeft, Eye, Languages, Lightbulb } from 'lucide-react';
import { useLearner } from '../useLearner';
import { Line, Listen } from '../Elements';
import { stopExample } from '../courseAudio';
import { AccentButtons } from '../components/Input';
import { messagesFor } from './content';
import { chapters } from './festival';
import { inspectDraft, rememberDraft, sameAsSource } from './drafts';
import { Inbox, Contact } from './Inbox';
import Comparison from './Comparison';
import '../library.css';
import '../session.css';
import '../town/people.css';
import './messages.css';

function Exchange({ task, next, position, total }) {
    const { language, lang, update } = useLearner();
    const [text,setText] = useState('');
    const [help,setHelp] = useState({});
    const [feedback,setFeedback] = useState(null);
    const [result,setResult] = useState(null);
    const field = useRef(null);
    const goal = useRef(null);
    const hint = useRef(null);

    function log(first, finished=false) {
        update(profile=>rememberDraft(profile,task.id,first,finished));
    }

    function request(which) {
        log('guided');
        setHelp(previous=>({...previous,[which]:true}));
        if (which!=='translation') {
            requestAnimationFrame(()=>hint.current?.scrollIntoView({block:'nearest'}));
        }
    }

    function showComparison(match, first) {
        stopExample();
        log(first,true);
        setResult({ match,text:text.trim() });
    }

    function check(event) {
        event.preventDefault();
        if (!/\p{L}/u.test(text)) return;
        const match = inspectDraft(task,text);
        if (match==='matched') return showComparison(match,match);
        log(match);
        setFeedback(match==='spelling' ? 'Your wording is close to an example. Check the accents or special letters.' :
            sameAsSource(task,text) ? 'That’s the phrase from the mission. What needs to change here?' :
                'I can’t check that wording automatically. It may work. Try the cue or compare with an example.');
        setHelp(previous=>({...previous,cue:true}));
        field.current.focus();
        requestAnimationFrame(()=>hint.current?.scrollIntoView({block:'nearest'}));
    }

    function insert(letter) {
        const input = field.current;
        if (text.length>=input.maxLength && input.selectionStart===input.selectionEnd) return;
        input.focus();
        input.setRangeText(letter,input.selectionStart,input.selectionEnd,'end');
        setText(input.value);
        setFeedback(null);
    }

    function again() {
        stopExample();
        setText('');
        setHelp({});
        setFeedback(null);
        setResult(null);
        goal.current.focus({preventScroll:true});
        goal.current.scrollIntoView({block:'start'});
    }

    return <article className="ll-panel fm-card" data-message={task.id}>
        <div>
            <div className="ll-kicker">{task.level} · {chapters[task.level]} · {position} of {total}</div>
            <h1>{task.title}</h1>
            <p className="ll-subtle">{task.setting}</p>
        </div>
        <div className="fm-bubble">
            <Contact person={task.person}/>
            <div>
                <div className="ll-label">{task.person.name}</div>
                <p><Line>{task.line}</Line></p>
                {help.translation || result ? <p className="ll-subtle" role="status">{task.opening}</p> :
                    <button className="ll-link" type="button" onClick={()=>request('translation')}><Languages size={16}/> Translate</button>}
            </div>
            <Listen compact text={task.line}/>
        </div>
        <h2 className="fm-goal" id="fm-goal" ref={goal} tabIndex={-1}>{task.goal}</h2>
        {result ? <Comparison task={task} next={next} result={result} again={again}/> : <>
            <form className="ll-response" onSubmit={check}>
                <label htmlFor="fm-draft">Your reply in {language.name}</label>
                <textarea id="fm-draft" ref={field} lang={lang} value={text}
                    aria-describedby="fm-goal fm-feedback" maxLength={320} rows={2}
                    onChange={event=>{ setText(event.target.value); setFeedback(null); }}
                    autoComplete="off" autoCorrect="off" autoCapitalize="off" spellCheck={false}/>
                <AccentButtons insert={insert}/>
                <div className="ll-row ll-spread">
                    <button type="submit" className="ll-btn" disabled={!/\p{L}/u.test(text)}>Check draft <ArrowRight size={17}/></button>
                    <button className="ll-link" type="button" onClick={()=>showComparison(text.trim()?inspectDraft(task,text):null,'guided')}>
                        <Eye size={16}/> Show example
                    </button>
                </div>
            </form>
            <div ref={hint} className="fm-support">
                <div className="ll-row">
                    {!help.cue && <button className="ll-link" type="button" onClick={()=>request('cue')}>
                        <Lightbulb size={17}/> Get a cue</button>}
                    {!help.original && <button className="ll-link" type="button" onClick={()=>request('original')}>
                        <BookOpen size={17}/> See earlier phrase</button>}
                </div>
                <div id="fm-feedback" role="status" aria-atomic="true">
                    {feedback && <strong>{feedback}</strong>}
                    {help.cue && <p className="fm-cue">{task.cue}</p>}
                    {help.original && <div className="fm-example">
                        <div><p><Line>{task.earlier}</Line></p><p className="ll-subtle">{task.meaning}</p></div>
                        <Listen compact text={task.earlier}/>
                    </div>}
                </div>
                <p className="ll-subtle">{help.translation||help.cue||help.original ?
                    'You can revise your draft before comparing. Your first result stays the same.' :
                    'Try a reply before opening help. Your draft stays on this page.'}</p>
            </div>
        </>}
    </article>;
}

export default function Messages() {
    const { course } = useLearner();
    const { id } = useParams();
    const messages = messagesFor(course);
    const task = messages.find(item=>item.id===id);
    if (!task) return <Inbox messages={messages}/>;
    const chapter = messages.filter(item=>item.level===task.level);
    const position = chapter.indexOf(task)+1;
    return <div className="ll-session fm-exchange">
        <nav className="ll-row ll-spread ll-session-nav" aria-label="Message navigation">
            <Link to="/messages" className="ll-link"><ChevronLeft size={17}/> Festival messages</Link>
            <Link to="/practice" className="ll-link">Activities</Link>
        </nav>
        <Exchange task={task} next={chapter[position]} position={position} total={chapter.length}/>
    </div>;
}
