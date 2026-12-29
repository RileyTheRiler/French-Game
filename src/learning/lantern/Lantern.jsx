import { useState, useEffect, useLayoutEffect, useRef } from 'react';
import { flushSync } from 'react-dom';
import { Link } from 'react-router-dom';
import { ArrowLeft, MessageCircle, EyeOff, Lightbulb, Repeat2, Sun } from 'lucide-react';
import { useLearner } from '../useLearner';
import { stopExample } from '../courseAudio';
import { reveal } from '../world/playroomView';
import { deliveries, deal, labels, question } from './plans';
import { Night } from './Night';
import { Action, Location, PlayLine, Step, Notes, Debrief } from './Turn';
import './lantern.css';

const notes = () => ['', ''];

// The route remounts when the language changes. Keep the plan and both
// private answers in this component, outside the learner's profile.
export default function Lantern() {
    const { lang, language } = useLearner();
    const [stage, setStage] = useState('start');
    const [code, pin] = useState('');
    const [card, setCard] = useState(null);
    const previous = useRef(null);
    const [responses, setAnswers] = useState(notes);
    const [erase, askClear] = useState(false);
    const wrap = useRef(null);
    const atHome = stage === 'start';
    const light = stage === 'lit';
    const go = (s) => {
        stopExample();
        setStage(s);
    };
    const reset = () => {
        setAnswers(notes());
        setCard(null);
        pin('');
        askClear(false);
        go('start');
    };
    const change = (i, a) => setAnswers((last) => last.map((x, j) => (i === j ? a : x)));
    const show = erase ? 'clear' : stage;
    const pair = show === 'lit' || show === 'repair';
    const top = show === 'start' || pair;
    function start() {
        const selected = deal(code, previous.current);
        previous.current = selected;
        setCard(selected);
        go('sender');
    }

    const last = useRef(show);
    useLayoutEffect(() => {
        if (last.current === show) return;
        last.current = show;
        const area = wrap.current;
        const heading = area.querySelector('.ln-head');
        const button = area.querySelector('.ln-action');
        heading.focus({ preventScroll: true });
        if (top) window.scrollTo({ top: 0, behavior: 'instant' });
        reveal(heading, area, button || heading);
    }, [show, top]);
    useEffect(() => {
        // Returning from browser history can restore the entire React tree.
        // Clear the turn before the document enters the back/forward cache.
        const exit = () =>
            flushSync(() => {
                stopExample();
                setAnswers(notes());
                setStage('start');
                pin('');
                setCard(null);
                previous.current = null;
                askClear(false);
            });
        window.addEventListener('pagehide', exit);
        return () => window.removeEventListener('pagehide', exit);
    }, []);
    return (
        <div className="ln" data-explicit-words="">
            <div className="ll-heading ln-heading">
                <div>
                    <Link className="ll-link" to="/practice">
                        <ArrowLeft size={16} />
                        Practice
                    </Link>
                    <h1>Lantern Night</h1>
                </div>
            </div>
            <div ref={wrap} data-stage={show}>
                {top && (
                    <div className="ln-front">
                        <Night lit={atHome || light} />
                    </div>
                )}
                {show === 'start' && (
                    <Step label="Two people · One screen" title="Light up the square">
                        <p>
                            Sam has the lanterns. Lina knows the delivery plan just changed. Can they still meet
                            before the lights go on?
                        </p>
                        <div className="ln-how">
                            <p>
                                <b>One of you is Lina.</b> Take the screen first. Give Sam the update in{' '}
                                {language.name}.
                            </p>
                            <p>
                                <b>One of you is Sam.</b> Look away now. After the handover, work out where to
                                take the lanterns.
                            </p>
                        </div>
                        <Action onClick={start}>I’m Lina · Show my plan</Action>
                        <details>
                            <summary>Choose a card instead</summary>
                            <label htmlFor="card-choice">Delivery card</label>
                            <select value={code} onChange={(e) => pin(e.target.value)} id="card-choice">
                                <option value="">Surprise me</option>
                                {deliveries.map((d) => (
                                    <option value={d.id} key={d.id}>
                                        {d.id}
                                    </option>
                                ))}
                            </select>
                            <p className="ln-small">
                                There are eight cards. For a fresh challenge use one you haven’t seen.
                            </p>
                        </details>
                    </Step>
                )}
                {show === 'sender' && (
                    <Step label={'Lina only · Card ' + card.id} title={'The ' + card.change + ' has changed'}>
                        <p>
                            Only you can see the plan. In {language.name}, say where and when to meet this
                            evening. Tell Sam which {card.change} to ignore.
                        </p>
                        <div className="ln-old">
                            <strong>Earlier plan</strong>
                            <Location card={card} old />
                        </div>
                        <div className="ln-final">
                            <strong>Meet here now</strong>
                            <Location card={card} />
                        </div>
                        <p>Remember both details. Once you’ve spoken, cover the screen before handing it over.</p>
                        <Action onClick={() => go('handover')} icon={EyeOff}>
                            Cover the plan
                        </Action>
                    </Step>
                )}
                {show === 'handover' && (
                    <Step label="Hand over the screen" title="Over to Sam">
                        <EyeOff className="ln-badge" aria-hidden="true" size={64} />
                        <p>
                            The plan is hidden. Give Sam the screen. Keep the conversation going without showing
                            the card.
                        </p>
                        <Action onClick={() => go('first')}>I’m Sam · My turn</Action>
                        <p className="ln-small">Use your own words. No answer choices or speech recording.</p>
                    </Step>
                )}
                {show === 'first' && (
                    <Step label="Sam · First impression" title="Where will you go?">
                        <Notes value={responses[0]} change={(a) => change(0, a)} onNext={() => go('ask')} />
                    </Step>
                )}
                {show === 'ask' && (
                    <Step label="Sam · One more question" title="Ask Lina to confirm">
                        <p>Ask where and when you’ll meet, even if the first message seemed clear.</p>
                        <PlayLine text={question[lang]} />
                        <p>Lina can explain in {language.name} without seeing the original card.</p>
                        <Action onClick={() => go('second')}>I’ve heard Lina’s reply</Action>
                    </Step>
                )}
                {show === 'second' && (
                    <Step label="Sam · After the question" title="What is the plan now?">
                        <Notes
                            second
                            value={responses[1]}
                            change={(a) => change(1, a)}
                            onNext={() => go('ready')}
                        />
                        <Action secondary icon={ArrowLeft} onClick={() => go('ask')}>
                            Hear the question again
                        </Action>
                    </Step>
                )}
                {show === 'ready' && (
                    <Step label="Share the screen" title="Ready to compare?">
                        <p>
                            Bring Lina back. You’ll both see the original card and the two answers. Keep them
                            separate when you compare.
                        </p>
                        <Action onClick={() => go('compare')}>We’re together · Reveal</Action>
                    </Step>
                )}
                {show === 'compare' && (
                    <Step label={'Together · Card ' + card.id} title="Could you meet?">
                        <div className="ln-final">
                            <strong>Final meeting</strong>
                            <Location card={card} />
                            <p>Ruled out · {labels[card.original[card.change]]}</p>
                        </div>
                        {responses.map((r, i) => (
                            <div className="ln-response" key={i}>
                                <strong>{i ? 'After asking' : 'First answer'}</strong>
                                <p dir="auto" className="ln-text">
                                    {r.trim() ? r : 'No note here. Check your paper if you used it.'}
                                </p>
                            </div>
                        ))}
                        <p>
                            Compare each answer with Lina’s card. Did the question help? Did Sam know which detail
                            to cross out?
                        </p>
                        <p>
                            <strong>Decide together.</strong> Do the place and time both match now?
                        </p>
                        <Action icon={Sun} onClick={() => go('lit')}>
                            Yes · Light the lanterns
                        </Action>
                        <Action secondary icon={MessageCircle} onClick={() => go('repair')}>
                            We need another try
                        </Action>
                    </Step>
                )}
                {pair && (
                    <>
                        <Step label="Lantern Night" title={light ? 'The square is glowing' : 'One last delivery'}>
                            <p>
                                {light
                                    ? 'You found each other. Sam hangs the lanterns while Lina invites the neighbours.'
                                    : 'Sam is still looking for Lina. Say the message again. Where and when will you meet?'}
                            </p>
                            {!light && (
                                <Action icon={Lightbulb} onClick={() => go('lit')}>
                                    We agree now · Light up
                                </Action>
                            )}
                        </Step>
                        <Debrief card={card} />
                        <div className="ln-next">
                            <Action secondary icon={ArrowLeft} onClick={() => go('compare')}>
                                Compare again
                            </Action>
                            <Action onClick={reset} icon={Repeat2}>
                                Clear notes and play again
                            </Action>
                        </div>
                    </>
                )}
                {show === 'clear' && (
                    <Step label="End this turn" title="Clear the delivery?">
                        <p>Both typed answers and the current plan will be removed.</p>
                        <Action onClick={() => askClear(false)} icon={ArrowLeft}>
                            Keep playing
                        </Action>
                        <Action secondary onClick={reset} icon={null}>
                            Clear and start over
                        </Action>
                    </Step>
                )}
                {!erase && !atHome && !pair && (
                    <button type="button" className="ln-end" onClick={() => askClear(true)}>
                        End turn
                    </button>
                )}
            </div>
            <p className="ln-policy">
                Talk to each other without a microphone. The game clears both notes when you leave this activity,
                reload or change language.
            </p>
        </div>
    );
}
