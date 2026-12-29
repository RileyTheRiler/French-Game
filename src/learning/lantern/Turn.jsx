import { useState, useLayoutEffect, useRef } from 'react';
import { ArrowRight, Check, Clock, MapPin, MessageCircle, EyeOff, Repeat2 } from 'lucide-react';
import { Line, Listen } from '../Elements';
import { useLearner } from '../useLearner';
import { stopExample } from '../courseAudio';
import { reveal } from '../world/playroomView';
import { labels, examples } from './plans';

const onPaper = 'You can leave the box blank if you wrote on paper.';

export function Action({ children, onClick, secondary = false, icon: Icon = ArrowRight, ...rest }) {
    return (
        <button type="button" className={secondary ? 'ln-action soft' : 'ln-action'} onClick={onClick} {...rest}>
            {children}
            {Icon && <Icon size={20} aria-hidden="true" />}
        </button>
    );
}
export function Location({ card, old = false }) {
    const { place, time } = old ? card.original : card.target;
    return (
        <div className="ln-plan">
            <span>
                <MapPin aria-label="Place" size={21} />
                {labels[place]}
            </span>
            <span>
                <Clock aria-label="Time" size={21} />
                {labels[time]}
            </span>
        </div>
    );
}
export function PlayLine({ text }) {
    const [failed, fail] = useState(false);
    return (
        <div className="ln-sentence">
            <p className="ln-words">
                <Line>{text}</Line>
            </p>
            <div className="ln-row">
                <Listen compact text={text} onPlay={() => fail(false)} unavailable={() => fail(true)} />
                <Listen compact text={text} slow onPlay={() => fail(false)} unavailable={() => fail(true)} />
                <span className="ln-small">Tap or hover over a word to hear its sounds.</span>
            </div>
            {failed && <p role="status">Audio unavailable. You can still read the message.</p>}
        </div>
    );
}
export function Step({ label, title, children }) {
    return (
        <section className="ln-card">
            <p className="ln-tag">{label}</p>
            <h2 tabIndex={-1} className="ln-head">
                {title}
            </h2>
            {children}
        </section>
    );
}
export function Notes({ value, change, second, onNext }) {
    return (
        <>
            <p>
                {second
                    ? 'Listen to the reply. Give the whole plan again, even if it stayed the same.'
                    : 'Without asking yet, where will you bring the lanterns, and at what time? Was anything ruled out?'}
            </p>
            <label htmlFor="lantern-note">
                {second ? 'After asking' : 'Your first answer'}{' '}
                <span className="ln-normal">· Any language is fine</span>
            </label>
            <textarea
                value={value}
                onChange={(e) => change(e.target.value)}
                id="lantern-note"
                maxLength={180}
                rows={3}
                aria-describedby="lantern-paper"
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck="false"
            />
            <p className="ln-small" id="lantern-paper">
                Use imaginary details only. {onPaper}
            </p>
            <Action onClick={onNext} icon={Check}>
                {second ? 'Keep this answer' : 'Set first answer aside'}
            </Action>
        </>
    );
}
export function Debrief({ card }) {
    const { lang, language } = useLearner();
    const [index, pick] = useState(0);
    const [visible, setVisible] = useState(false);
    const focusHere = useRef(null);
    const interacted = useRef(false);
    const showExample = (next, reverse = false) => {
        stopExample();
        interacted.current = true;
        if (reverse) pick((i) => 1 - i);
        setVisible(next);
    };
    useLayoutEffect(() => {
        if (!interacted.current) return;
        const value = focusHere.current;
        value.focus({ preventScroll: true });
        const group = value.parentElement;
        reveal(value, group, group);
    }, [visible, index]);
    return (
        <Step label="Together · Try saying it" title="One plan, two ways">
            <p>
                Tell the other person the plan in {language.name}. Keep the{' '}
                {card.change === 'place' ? 'time' : 'place'} the same. Which detail needs correcting?
            </p>
            <div className="ln-final">
                <Location card={card} />
                <span>Rule out {labels[card.original[card.change]]}</span>
            </div>
            {!visible ? (
                <div className="ln-cue">
                    <p ref={focusHere} tabIndex={-1}>
                        {index
                            ? 'Start with the unchanged detail, rule out the old one, then give the new one.'
                            : 'Start with the unchanged detail, give the new one, then rule out the old one.'}
                    </p>
                    <Action secondary icon={MessageCircle} onClick={() => showExample(true)}>
                        Show a model
                    </Action>
                </div>
            ) : (
                <div className="ln-models">
                    <p className="ln-tag" ref={focusHere} tabIndex={-1}>
                        {index ? 'Rule out the other option first' : 'Give the correct detail first'}
                    </p>
                    <PlayLine key={index} text={examples(card, lang)[index]} />
                    <div className="ln-controls">
                        <Action secondary onClick={() => showExample(false, true)} icon={Repeat2}>
                            Try the other order
                        </Action>
                        <Action secondary onClick={() => showExample(false)} icon={EyeOff}>
                            Cover model
                        </Action>
                    </div>
                </div>
            )}
            <p className="ln-small">
                A friend may say it another way. Try explaining the change without looking.
            </p>
        </Step>
    );
}
