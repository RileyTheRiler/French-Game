import { useLayoutEffect, useRef, useState } from 'react';
import { ArrowRight, Award, BookOpen, Lock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { STORIES } from '../data/stories';
import { ReadingNotices } from '../context/ToastProvider';
import { useProgress } from '../context/ProgressContext';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { GameLayout } from './layout/GameLayout';
import { FrenchPassage, FrenchQuestion, ReadingStep } from './FrenchPassage';
import FrenchAudioButton from './FrenchAudioButton';
import StoryCover from './StoryCover';
import Words from '../pronunciation/Words';
import { stopExample } from '../learning/courseAudio';
import SoundManager from '../utils/SoundManager';
import { calculateRewards } from '../utils/rewardSystem';

const shelfOrder = [...STORIES].sort((a,b) => a.level - b.level);

function LibraryShelf({ onSelectStory, userLevel, last }) {
    const shelf = useRef(null);
    useLayoutEffect(() => {
        if (last) shelf.current.querySelector(`[data-book="${last}"]`)?.focus();
    }, [last]);

    return <div ref={shelf} data-explicit-words className="book-shelf max-w-5xl mx-auto grid gap-5 pb-16">
        {shelfOrder.map(story => {
            const locked = story.level > userLevel;
            return <Card key={story.id} data-book={story.id} initial={false} disabled={locked}
                className="flex flex-col overflow-hidden min-w-0 bg-slate-950/75 p-0 enabled:hover:border-cyan-200 disabled:cursor-not-allowed"
                onClick={() => onSelectStory(story)}>
                <StoryCover id={story.id}/>
                <span className="flex flex-col grow w-full gap-2 p-5">
                    <span className="flex items-center gap-2 text-sm text-cyan-200 font-semibold">
                        {locked ? <><Lock size={16}/> Opens at collection level {story.level}</>
                            : <><BookOpen size={16}/> Read or listen · Level {story.level}</>}
                    </span>
                    <span className="font-serif text-2xl font-bold text-white leading-tight">
                        <Words interactive={false}>{story.title}</Words>
                    </span>
                    <span className="text-slate-200">{story.description}</span>
                </span>
            </Card>;
        })}
    </div>;
}

function NewDetail({ story, reward, onBack }) {
    const [open, setOpen] = useState(false);
    const { retell } = story;
    return <>
        <p>{retell.prompt} Try it aloud before checking one way to say it.</p>
        <Button variant="outline" aria-expanded={open} aria-controls="story-example" className="w-full"
            onClick={() => { stopExample(); setOpen(!open); }}>
            {open ? 'Hide example' : 'Show an example'}
        </Button>
        <div id="story-example" hidden={!open}>
            {open && <div className="rounded-xl p-4 bg-slate-900 space-y-2">
                <div className="reading-listen flex justify-between items-center gap-2">
                    <p className="text-xl text-white"><Words>{retell.text}</Words></p>
                    <FrenchAudioButton text={retell.text} label="Listen to example"/>
                </div>
                <p className="text-slate-200">{retell.english}</p>
            </div>}
        </div>
        <p className="flex items-start gap-2 text-sm text-amber-200">
            <Award aria-hidden="true" size={18} className="shrink-0"/>
            <span>Reading complete · Base reward of {reward.xp} XP and {reward.coins} coins</span>
        </p>
        <Button onClick={onBack} className="w-full">Back to Library</Button>
    </>;
}

function StoryReader({ story, onBack, onComplete, reward }) {
    const [quiz, setQuiz] = useState(false);
    const [review, setReview] = useState(false);
    const label = reward ? 'Change one detail' : quiz ? 'Luc’s question' : 'Read with Luc';

    return <GameLayout title={<Words>{story.title}</Words>} subtitle="La Bibliothèque" onBack={onBack}>
        <ReadingStep key={label} label={label}>
            {reward ? <NewDetail story={story} reward={reward} onBack={onBack}/> : quiz ? <>
                <Button variant="outline" size="sm" aria-expanded={review}
                    onClick={() => { stopExample(); setReview(!review); }}>
                    <BookOpen size={18}/> {review ? 'Hide passage' : 'Review passage'}
                </Button>
                {review && <FrenchPassage content={story.content}/>}
                <FrenchQuestion quiz={story.quiz} evidence={story.evidence}
                    nextLabel="Finish reading" onContinue={onComplete}/>
            </> : <>
                <FrenchPassage content={story.content}/>
                <Button className="w-full" onClick={() => {
                    SoundManager.playPop();
                    setQuiz(true);
                }}>
                    Check understanding <ArrowRight size={18}/>
                </Button>
            </>}
            <ReadingNotices/>
        </ReadingStep>
    </GameLayout>;
}

export default function StoryMode() {
    const navigate = useNavigate();
    const { level, addXP, addCoins, updateDailyStat, incrementStat } = useProgress();
    const [current, setCurrent] = useState(null);
    const [last, setLast] = useState(null);
    const [reward, setReward] = useState(null);

    // Only a deliberate finish in this book can issue the original reward.
    // Nothing runs on a timer after the reader leaves or opens another book.
    function complete(quizPerfect) {
        if (!current || reward) return;
        const earned = calculateRewards('story', {
            baseXp: current.xpReward,
            difficulty: current.level >= 3 ? 'Advanced' : current.level === 2 ? 'Intermediate' : 'Beginner',
            length: current.content.length,
            quizPerfect
        });
        setReward(earned);
        SoundManager.playSuccess();
        addXP(earned.xp);
        addCoins(earned.coins);
        updateDailyStat('dailyStories', 1);
        incrementStat('storiesCompleted', 1);
        if (quizPerfect) incrementStat('perfectQuizzes', 1);
    }

    if (current) {
        return <StoryReader story={current} onBack={() => { setLast(current.id); setCurrent(null); }}
            onComplete={complete} reward={reward}/>;
    }
    return <GameLayout title={<Words>La Bibliothèque</Words>} subtitle="Six stories to read and retell" onBack={() => navigate('/french')}>
        <LibraryShelf last={last} userLevel={level} onSelectStory={story => {
            SoundManager.playFlip();
            setReward(null);
            setCurrent(story);
        }}/>
        <ReadingNotices/>
    </GameLayout>;
}
