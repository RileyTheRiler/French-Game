import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Eye, PenLine, RotateCcw } from 'lucide-react';
import { stopExample } from '../courseAudio';
import { Line } from '../Elements';
import { useLearner } from '../useLearner';
import { AccentButtons } from '../components/Input';
import Explanation from '../../pronunciation/Explanation';
import { StepTitle, ModelLine } from './Shared';

function Results({ answers }) {
    function tally(format) {
        const rows = answers.filter(item => item.format === format);
        if (!rows.length) return 'None tried';
        return rows.filter(item => item.match === 'correct').length + ' of ' + rows.length;
    }
    const shown = answers.filter(item => item.format === 'shown').length;
    return <div className="gl-results">
        <h3>First answers</h3>
        <p>These are the forms you matched in this lesson. Revisions and your message don’t change the counts.</p>
        <dl>
            <div><dt>Typed before choices</dt><dd>{tally('typed')}</dd></div>
            <div><dt>With choices</dt><dd>{tally('options')}</dd></div>
            <div><dt>Revealed first</dt><dd>{shown}</dd></div>
        </dl>
    </div>;
}

export default function MessageTask({ task, answers, restart, onComplete, legacy }) {
    const { lang, language, course } = useLearner();
    const [text, setText] = useState('');
    const [view, setView] = useState('write');
    const field = useRef(null);
    const awarded = useRef(false);
    function insert(letter) {
        const input = field.current;
        if (input.value.length >= input.maxLength && input.selectionStart === input.selectionEnd) return;
        input.focus();
        input.setRangeText(letter,input.selectionStart,input.selectionEnd,'end');
        setText(input.value);
    }
    function step(next) {
        stopExample();
        setView(next);
        if (next === 'done' && !awarded.current) {
            awarded.current = true;
            onComplete?.(answers);
        }
    }
    if (view === 'done') {
        return <article className="ll-panel gl-page">
            <p className="ll-label">Lesson complete</p>
            <StepTitle>Try a new situation</StepTitle>
            <Results answers={answers}/>
            <div className="gl-actions">
                {legacy ?
                    <Link to="/game/grammar" className="ll-btn">Grammar Drill <ArrowRight size={18}/></Link> :
                    <Link to={'/mission/' + task.place} className="ll-btn">{course.units.find(unit => unit.id === task.place).title} <ArrowRight size={18}/></Link>}
                <button className="ll-link" type="button" onClick={restart}><RotateCcw size={17}/> Review lesson</button>
                <Link to="?" className="ll-link">Other topics <ArrowRight size={17}/></Link>
            </div>
        </article>;
    }
    const compare = view === 'compare';
    return <article className="ll-panel gl-page">
        <p className="ll-label">Use it in a message</p>
        <StepTitle key={view}>{compare ? 'Compare your wording' : 'What would you say?'}</StepTitle>
        <p><Explanation item={task.goal} lang={lang}/></p>
        {compare ? <>
            {text.trim() && <div>
                <p className="ll-label">Your reply</p>
                <p className="gl-answer"><Line>{text.trim()}</Line></p>
            </div>}
            <div>
                <p className="ll-label">One way to reply</p>
                <ModelLine text={task.model} meaning={task.translation}/>
            </div>
            <p><Explanation item={task.explanation} lang={lang}/></p>
            <p className="ll-subtle">Other replies can work. Check whether the reader could act on your message.</p>
            <div className="gl-actions">
                <button type="button" className="ll-btn" onClick={() => step('done')}>Finish lesson <Check size={18}/></button>
                <button type="button" className="ll-link" onClick={() => step('write')}><PenLine size={17}/> Edit my reply</button>
            </div>
        </> : <form className="ll-response" onSubmit={event => {
            event.preventDefault();
            if (text.trim()) step('compare');
        }}>
            <label htmlFor="gl-reply">Write your reply in {language.name}</label>
            <textarea id="gl-reply" ref={field} lang={lang} value={text} onChange={event => setText(event.target.value)}
                maxLength={420} rows={3} spellCheck={false} autoCorrect="off" autoComplete="off"/>
            <AccentButtons insert={insert}/>
            <p className="ll-subtle">Say it aloud or write it here. Your draft stays on this page and isn’t graded.</p>
            <div className="gl-actions">
                <button type="submit" className="ll-btn" disabled={!text.trim()}>Compare reply <ArrowRight size={18}/></button>
                <button type="button" className="ll-link" onClick={() => step('compare')}><Eye size={18}/> Show an example</button>
            </div>
        </form>}
    </article>;
}
