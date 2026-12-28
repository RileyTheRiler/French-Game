import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, AudioLines, Volume2, Turtle } from 'lucide-react';
import { playExample } from './courseAudio';
import { useLearner } from './useLearner';
import { levels, modes } from './model';
import { recommendation } from './course';
import Words from '../pronunciation/Words';

export function Line({ children, interactive }) {
    const { lang } = useLearner();
    return <Words lang={lang} interactive={interactive}>{children}</Words>;
}

// Instructions are in English. Identify the embedded verb explicitly so
// only the word being studied opens the target-language sound inspector.
export function Prompt({ item }) {
    if (!item.term) return item.prompt;
    const at = item.prompt.indexOf(item.term);
    return <>{item.prompt.slice(0, at)}<Line>{item.term}</Line>{item.prompt.slice(at + item.term.length)}</>;
}

export function Listen({ text, slow, compact, onPlay, unavailable, disabled }) {
    const { language, lang } = useLearner();
    const [failed, setFailed] = useState(false);
    const Icon = slow ? Turtle : Volume2;
    function play() {
        setFailed(false);
        function onError(e) {
            if (['canceled', 'interrupted'].includes(e?.error)) return;
            setFailed(true);
            unavailable?.();
        }
        playExample(text, lang, { rate: slow ? 0.62 : 0.92, onStart:onPlay, onError });
    }
    const label = slow ? 'Listen slowly' : 'Listen';
    return <span className="ll-play">
        <button type="button" className={compact ? 'll-icon' : 'll-btn secondary'} aria-label={label}
            disabled={disabled} title={label} onClick={play}><Icon size={21} />{!compact && (slow ? 'Slowly' : label)}</button>
        {failed && !unavailable && <span className="ll-audio-note" role="status">
            Enable audio and a {language.name} voice on this device.
        </span>}
    </span>;
}

export function LensSwitch() {
    const { inspect, toggle } = useLearner();
    return <button type="button" data-lens-control aria-pressed={inspect} className="ll-lens" onClick={toggle}
        title="Inspect words in answer buttons without choosing an answer">
        <AudioLines size={19} /> {inspect ? 'Inspecting words' : 'Word sounds'} <span aria-hidden="true" />
    </button>;
}

export function LevelSelector() {
    const { profile, update, language } = useLearner();
    return <div className="ll-levels" role="group" aria-label={language.name + ' practice level'}>
        {levels.map(level => <button type="button" key={level} aria-pressed={profile.level === level}
            onClick={() => update(p => ({ ...p, level, keepLevel:true }))}>{level}</button>)}
    </div>;
}

export function Suggestion() {
    const { course, profile } = useLearner();
    const { mode, copy } = recommendation(course, profile);
    return <Link className="ll-suggest" to={'/practice/' + mode}>
        <div><span className="ll-label">Suggested practice</span><h2>{modes[mode][0]}</h2><p>{copy}</p></div>
        <span className="ll-icon"><ArrowRight /></span>
    </Link>;
}
