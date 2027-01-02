import { useId, useLayoutEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, BookHeart, Check } from 'lucide-react';
import { useLibrary } from '../../context/LibraryPreferencesContext';
import { genres, readingLevels } from '../../data/libraryPreferences';
import ShelfArt from './ShelfArt';
import './library.css';

function PreferenceCard({ option, selected, onChoose, multi, name }) {
    return <label className="lib-card">
        <input type={multi ? 'checkbox' : 'radio'} name={name} value={option.id}
            checked={selected} onChange={() => onChoose(option.id)} aria-label={option.label}/>
        <span className="lib-option">
            <ShelfArt id={option.id}/>
            <span className="lib-checked" aria-hidden="true">{selected && <Check size={17} strokeWidth={3}/>}</span>
            <span className="lib-caption">
                <strong>{option.label}</strong>
                <span>{option.note}</span>
            </span>
        </span>
    </label>;
}

export default function LibraryOnboarding({ onDone, editing = false }) {
    const { libraryPreferences: preferences, updateLibrary } = useLibrary();
    const [level, setLevel] = useState(preferences.readingLevel);
    const [themes, setThemes] = useState(preferences.preferredGenres);
    const [second, setSecond] = useState(false);
    const heading = useRef(null);
    const navigating = useRef(editing);
    const id = useId();

    useLayoutEffect(() => {
        if (navigating.current) {
            heading.current.focus({ preventScroll: true });
            heading.current.scrollIntoView?.({ block: 'nearest' });
        }
    }, [second]);

    function nextStep() {
        navigating.current = true;
        setSecond(current => !current);
    }

    function choose(genre) {
        setThemes(current => current.includes(genre) ? current.filter(item => item !== genre) : [...current, genre]);
    }

    function cancel() {
        if (!editing) updateLibrary({ dismissed: true });
        onDone();
    }

    function save() {
        updateLibrary({ readingLevel: level, preferredGenres: themes, onboardingComplete: true, dismissed: false });
        onDone();
    }

    return <section className="lib-paper lib-setup" aria-labelledby={id} data-lens-control=""
        onKeyDown={event => {
            if (event.key === 'Escape') {
                event.preventDefault();
                event.stopPropagation();
                cancel();
            }
        }}>
        <div className="lib-masthead">
            <span className="lib-edition"><BookHeart size={19} aria-hidden="true"/>La Librairie</span>
            <span className="lib-steps">Step {second ? 2 : 1} of 2<span aria-hidden="true" className={second ? 'filled' : ''}/></span>
        </div>
        <h2 id={id} ref={heading} tabIndex={-1} aria-describedby={id + '-question'}>
            {second ? 'Which stories catch your eye?' : 'Curate your French library'}
        </h2>
        <p id={id + '-question'}>{second
            ? 'Pick as many as you like, or leave them open for a mix.'
            : 'What feels comfortable to read? You can change this anytime.'}</p>
        <fieldset key={String(second)} className="lib-choices" aria-describedby={id + '-question'}>
            <legend className="sr-only">{second ? 'Favorite genres' : 'Reading comfort'}</legend>
            {(second ? genres : readingLevels).map(option =>
                <PreferenceCard key={option.id} name={id} option={option} multi={second}
                    onChoose={second ? choose : setLevel}
                    selected={second ? themes.includes(option.id) : option.id === level}/>)}
        </fieldset>
        <div className="lib-actions">
            {second && <button className="lib-link" onClick={nextStep}><ArrowLeft size={17} aria-hidden="true"/>Back</button>}
            <button type="button" className="lib-link" onClick={cancel}>{editing ? 'Cancel' : 'Skip for now'}</button>
            <button type="button" className="lib-primary" disabled={!level} onClick={second ? save : nextStep}>
                {second ? (editing ? 'Save changes' : 'Build my library') : 'Choose genres'}
                {second ? <Check size={19} aria-hidden="true"/> : <ArrowRight size={19} aria-hidden="true"/>}
            </button>
        </div>
    </section>;
}
