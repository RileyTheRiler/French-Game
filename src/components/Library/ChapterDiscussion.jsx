import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useProgress } from '../../context/ProgressContext';
import { nextQuestion } from '../../data/library/followUps';
import Words from '../../pronunciation/Words';
import { openChapter } from '../../utils/libraryFilters';
import { ChapterUnavailable } from './LaLibrairie';
import { discussionScene } from '../../data/voiceScenes';
import VoicePractice from '../VoiceCall/VoicePractice';
import GuidedExchange from '../VoiceCall/GuidedExchange';
import ShelfArt from '../Onboarding/ShelfArt';

export default function ChapterDiscussion({ id }) {
    const { level } = useProgress();
    const chapter = openChapter(id, level);
    return <main className="bookshop" id="main-content" tabIndex={-1} data-explicit-words="">
        <div className="lib-paper book-frame">
            {!chapter ? <ChapterUnavailable/> : <>
                <div className="book-bar">
                    <Link className="lib-link" to={'/librairie/' + chapter.id}>
                        <ArrowLeft size={17} aria-hidden="true"/>Back to chapter
                    </Link>
                    <Link className="lib-link" to="/game/voice-call">Other conversations</Link>
                </div>
                <div className="book-story">
                    <header className="book-cover">
                        <ShelfArt id={chapter.genre}/>
                        <div>
                            <span className="lib-edition">Chapter discussion</span>
                            <h1 lang="fr"><Words>{chapter.title}</Words></h1>
                            <p>Try answering from memory first. Check the recap if you get stuck.</p>
                        </div>
                    </header>
                    <details className="guided-review">
                        <summary>Story recap and useful words</summary>
                        <p lang="fr"><Words>{chapter.summary}</Words></p>
                        <ul>
                            {chapter.vocabulary.map(([term, meaning]) => <li key={term}>
                                <span lang="fr"><Words>{term}</Words></span> · {meaning}
                            </li>)}
                        </ul>
                    </details>
                    <VoicePractice key={chapter.id} scene={discussionScene(chapter)}>
                        <GuidedExchange turns={[chapter.discussion, nextQuestion(chapter)]}/>
                    </VoicePractice>
                </div>
            </>}
        </div>
    </main>;
}
