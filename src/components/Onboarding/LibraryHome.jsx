import { useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookHeart, ChevronDown, ChevronRight, Settings2, Square, Volume2 } from 'lucide-react';
import { useLibrary } from '../../context/LibraryPreferencesContext';
import { useVocabulary } from '../../context/VocabularyContext';
import { readingProfile } from '../../data/libraryPreferences';
import { playExample, stopExample } from '../../learning/courseAudio';
import { libraryRecommendations } from '../../utils/libraryRecommendations';
import Words from '../../pronunciation/Words';
import LibraryOnboarding from './LibraryOnboarding';

function SampleWords({ preferences, id, expanded }) {
    const vocabulary = useVocabulary();
    const recommended = useMemo(() => vocabulary?.recommendedWords ?? libraryRecommendations(preferences),
        [preferences, vocabulary?.recommendedWords]);
    const [playing, setPlaying] = useState('');
    const [error, setError] = useState(false);
    const active = useRef('');
    useLayoutEffect(() => () => {
        if (active.current) stopExample();
    }, [expanded]);

    function hear(word) {
        setError(false);
        if (active.current === word) return stopExample();
        stopExample();
        const finish = () => {
            active.current = '';
            setPlaying('');
        };
        active.current = word;
        setPlaying(word);
        playExample(word, 'fr', {
            rate: readingProfile(preferences).rate, onEnd: finish, onStop: finish,
            onError: () => { finish(); setError(true); }
        });
    }
    return <div className="lib-samples" id={id}>
        {!recommended.length && <span>Your suggested words are set aside or scheduled for later. Try a story in the meantime.</span>}
        {recommended.map(({ french, english }) => {
            const Speaker = playing === french ? Square : Volume2;
            return <button key={french} aria-label={`${playing === french ? 'Stop' : 'Hear'} ${french} · ${english}`}
                onClick={() => hear(french)} data-explicit-words="">
                <Speaker size={18} aria-hidden="true"/>
                <span><strong lang="fr"><Words interactive={false}>{french}</Words></strong><span>{english}</span></span>
            </button>;
        })}
        {error && <span role="status">No audio available. Try a French device voice or reconnect.</span>}
    </div>;
}

export default function LibraryHome() {
    const { libraryPreferences: preferences, isNewReader, temporary } = useLibrary();
    const [editing, setEditing] = useState(false);
    const [expanded, setExpanded] = useState(false);
    const samples = useId();
    const finished = useRef(false);
    const edit = useRef(null);
    const ready = preferences.onboardingComplete;
    const show = editing || (isNewReader && !ready && !preferences.dismissed);
    useLayoutEffect(() => {
        if (finished.current && !show) {
            edit.current?.focus({ preventScroll: true });
            edit.current?.scrollIntoView?.({ block: 'nearest' });
            finished.current = false;
        }
    }, [show]);

    if (show) return <LibraryOnboarding editing={editing} onDone={() => {
        setEditing(false);
        setExpanded(false);
        finished.current = true;
    }}/>;

    return <section className={`lib-paper lib-home${ready ? ' lib-ready' : ''}`} aria-label="Your French library" data-expanded={expanded}>
        <div className="lib-shelf">
            <Link to="/librairie" className="lib-link"><BookHeart size={20} aria-hidden="true"/>
                <span lang="fr">La Librairie</span><ChevronRight size={16} aria-hidden="true"/>
            </Link>
            {ready && <span>{readingProfile(preferences).label}</span>}
            {ready && <button type="button" className="lib-link lib-show-words"
                aria-expanded={expanded} aria-controls={samples} aria-label="Suggested words"
                onClick={() => setExpanded(open => !open)}>
                Words<ChevronDown size={16} aria-hidden="true"/>
            </button>}
            <button type="button" className="lib-link" ref={edit} onClick={() => setEditing(true)}
                aria-label={ready ? 'Edit library' : undefined}>
                <Settings2 size={17} aria-hidden="true"/>
                {ready ? <span>Edit<span className="lib-edit-extra"> library</span></span> : 'Choose stories'}
            </button>
        </div>
        {ready && <SampleWords preferences={preferences} id={samples} expanded={expanded}/>}
        {temporary && <p role="status">Reading preferences are temporary. We couldn’t save them in this browser.</p>}
    </section>;
}
