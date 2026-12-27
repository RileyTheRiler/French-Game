import { stopExample } from '../courseAudio';
import { useCallback, useRef, useState } from 'react';
import { ArrowRight, CircleHelp, Eye, Lightbulb, MessagesSquare } from 'lucide-react';
import Explanation from '../../pronunciation/Explanation';
import { useLearner } from '../useLearner';
import { followStory } from '../course';
import { checkAnswer } from '../model';
import { Line, Listen, Prompt } from '../Elements';
import { ResponseField, Options, SentenceTiles } from './Input';
import { Speaking, Listening } from './Oral';
import FallingCloud from './FallingCloud';

function Passage({ item, previous }) {
    const dialogue = item.kind==='talk';
    return <>
        {previous && <div className="ll-dialogue-history">
            <p><Line>{previous.text}</Line></p>
            <p><Line>{previous.answer}</Line></p>
        </div>}
        <div className={'ll-passage'+(dialogue ? ' ll-bubble-line' : '')}>
            {dialogue && <MessagesSquare size={23}/>}
            <div><Line>{item.text}</Line></div>
            {!item.text.includes('___') && item.kind!=='fix' && <Listen text={item.text} compact/>}
        </div>
    </>;
}

export default function Exercise({ original, finish, falling, untimed, slowDown }) {
    const { course, inspect, lang } = useLearner();
    const [item, setItem] = useState(original);
    const [hint, setHint] = useState(false);
    const [guided, setGuided] = useState(false);
    const [landed, setLanded] = useState(false);
    const submitLock = useRef(false);
    const onLand = useCallback(() => setLanded(true), []);
    const check = item.isCheck;
    const story = item.kind==='story';
    const previous = item.kind==='talk' && item.turn===1 ? course.index[item.unit+'-talk-0'] : null;
    const audio = item.kind==='listen';
    const speak = item.kind==='speak';
    const build = item.kind==='build';
    const writing = item.kind==='everyday';
    const assisted = hint || guided || landed;
    const reason = hint ? 'hint' : guided ? 'transcript' : landed ? 'time' : null;
    const choice = !!item.options;

    function submit(input, action) {
        if (submitLock.current) return;
        submitLock.current = true;
        stopExample();
        const match = input == null ? 'different' : checkAnswer(item,input);
        const variant = writing && input && match==='different';
        finish({
            item, input, match, correct: match==='correct',
            assisted: Boolean(assisted || action || variant),
            reason: action || reason || (variant ? 'compare' : null)
        });
    }

    const help = item.why || (item.answer ? 'Starts with “' + item.answer.split(/\s+/).map(word => word[0] + '…').join(' ') + '”' : '');
    return <div className="ll-question">
        {assisted && <span className="ll-guided">Guided attempt · no independent score</span>}
        {inspect && (build || item.targetOptions || story) &&
            <p className="ll-notice" role="status">Tap words to inspect their sounds. Switch off Word sounds to choose normally.</p>}
        {speak ? <Speaking item={item} submit={submit}/> :
            audio ? <Listening item={item} submit={submit} assist={() => setGuided(true)}/> : <>
                {item.text && <Passage item={item} previous={previous}/>}
                {story && !item.scene ? <>
                    <h2>{item.prompt}</h2>
                    <div className="ll-options">
                        {item.paths.map(([action], i) => <button type="button" className="ll-choice"
                            key={action} onClick={() => setItem(followStory(item,i))}>
                            <b aria-hidden="true">{i+1}</b><Line interactive={false}>{action}</Line><ArrowRight size={18}/>
                        </button>)}
                    </div>
                </> : <>
                    {item.scene && <>
                        <div><span className="ll-label">Your choice</span><p><Line>{item.action}</Line></p></div>
                        <div className="ll-passage"><div><Line>{item.scene}</Line></div><Listen compact text={item.scene}/></div>
                    </>}
                    {falling ? <FallingCloud item={item} untimed={untimed} slowDown={slowDown} onLand={onLand}/> :
                        <h2><Prompt item={item}/></h2>}
                    {writing && <p className="ll-subtle">Try the phrase from this situation. If your wording differs, compare it with a model.</p>}
                    {choice ? <Options options={item.options} target={item.targetOptions} submit={submit}/> :
                        build ? <SentenceTiles item={item} submit={submit}/> : <ResponseField item={item} submit={submit}/>}
                </>}
            </>}
        {!speak && item.answer && <>
            {hint && <p className="ll-hint"><Lightbulb size={20}/>{item.why ? <Explanation item={item} lang={lang}/> : help}</p>}
            <div className="ll-row ll-help">
                {!check && !hint && help && !audio &&
                    <button type="button" className="ll-link" onClick={() => setHint(true)}><CircleHelp size={17}/> Hint</button>}
                {check ? <button type="button" className="ll-link" onClick={() => submit(null,'skip')}>I’m not sure</button> :
                    <button type="button" className="ll-link" onClick={() => submit(null,'reveal')}><Eye size={17}/> Show answer</button>}
            </div>
        </>}
    </div>;
}
