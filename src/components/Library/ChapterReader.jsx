import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, Check, ChevronRight, MessageCircle, Square, Volume2 } from 'lucide-react';
import { useA11y } from '../../context/A11yContext';
import { useProgress } from '../../context/ProgressContext';
import { useVocabulary } from '../../context/VocabularyContext';
import { getRegionById } from '../../data/regionData';
import { playExample, stopExample } from '../../learning/courseAudio';
import Words from '../../pronunciation/Words';
import { readingTerm, reviewState } from '../../utils/reviewWords';
import ShelfArt from '../Onboarding/ShelfArt';

function CheckReading({ chapter }) {
    const { finishChapter, stats } = useProgress();
    const [choice, setChoice] = useState(null);
    const { prompt, options, answer, reason } = chapter.quiz;
    const correct = choice === answer;
    return <section className="book-check" aria-labelledby="book-question" data-lens-control="">
        <span className="lib-edition">A closer look</span>
        <h2 id="book-question">{prompt}</h2>
        {options.map((option, index) => <button key={option} type="button" className="book-answer"
            aria-pressed={choice === index} aria-disabled={correct}
            onClick={() => {
                if (correct) return;
                setChoice(index);
                if (index === answer) finishChapter(chapter.id);
            }}>
            <span>{option}</span>
            {correct && index === answer && <Check size={18} aria-hidden="true"/>}
        </button>)}
        <p role="status">{choice !== null && (correct ? reason : 'Look for a clue in the story, then try again.')}</p>
        <div className="book-bar">
            {stats.libraryChapters[chapter.id] && <span className="book-done"><Check size={18} aria-hidden="true"/>Chapter read</span>}
            <Link to={'/game/voice-call?chapter=' + chapter.id} className="lib-primary">
                <MessageCircle size={18} aria-hidden="true"/>Discuss This Chapter
            </Link>
        </div>
    </section>;
}

export default function ChapterReader({ chapter }) {
    const { id, title, region, wordCount, paragraphs, titleGlosses } = chapter;
    const { search } = useLocation();
    const { findReviewWord } = useVocabulary();
    const { speechRate } = useA11y();
    const [speaking, setSpeaking] = useState(null);
    const [notice, setNotice] = useState('');
    const active = useRef(null);
    const [now, setNow] = useState(Date.now);
    useEffect(() => {
        const refresh = () => setNow(Date.now());
        const timer = setInterval(refresh, 30000);
        window.addEventListener('focus', refresh);
        return () => {
            clearInterval(timer);
            window.removeEventListener('focus', refresh);
            if (active.current !== null) stopExample();
        };
    }, []);

    function listen(index) {
        setNotice('');
        if (active.current === index) return stopExample();
        stopExample();
        active.current = index;
        setSpeaking(index);
        const finish = () => { active.current = null; setSpeaking(null); };
        playExample(paragraphs[index].text, 'fr', {
            rate: speechRate, onStop: finish, onEnd: finish,
            onError: () => { finish(); setNotice('Narration is unavailable. Try a French device voice or listen to individual words.'); }
        });
    }

    function state(word, gloss) {
        const entry = readingTerm(word, gloss);
        const card = findReviewWord(entry.french);
        return reviewState(card, Math.max(now, card?.updatedAt || 0));
    }
    return <>
        <div className="book-bar" data-lens-control="">
            <Link className="lib-link" to={'/librairie' + search}><ArrowLeft size={17} aria-hidden="true"/>La Librairie</Link>
            <Link className="lib-link" to="/game/flashcards">Review words<ChevronRight size={16} aria-hidden="true"/></Link>
        </div>
        <article className="book-story" data-review-chapter={id}>
            <header className="book-cover">
                <ShelfArt id={chapter.genre}/>
                <div>
                    <span className="lib-edition">{getRegionById(region).name} · {wordCount} words</span>
                    <h1 lang="fr"><Words glosses={titleGlosses} wordState={state}>{title}</Words></h1>
                    <p>{chapter.blurb}</p>
                </div>
            </header>
            <div className="book-guide" data-lens-control="">
                <p>Tap a word for its meaning and sounds. Choose <strong>Add to SRS</strong> to save it for spaced review.</p>
                <span data-word-state="due">Due now</span>
                <span data-word-state="active">In review</span>
            </div>
            {notice && <p role="status" className="book-note">{notice}</p>}
            {paragraphs.map(({ text, glosses }, index) => {
                const Speaker = speaking === index ? Square : Volume2;
                return <div key={index} className="book-section">
                    <button className="book-hear" type="button" data-lens-control=""
                        aria-label={`${speaking === index ? 'Stop' : 'Listen to'} paragraph ${index + 1}`}
                        onClick={() => listen(index)}>
                        <Speaker size={20} aria-hidden="true"/>
                    </button>
                    <p className="ll-passage book-lines" lang="fr">
                        <Words glosses={glosses} wordState={state}>{text}</Words>
                    </p>
                </div>;
            })}
            <CheckReading chapter={chapter}/>
        </article>
    </>;
}
