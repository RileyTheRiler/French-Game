import { useState } from 'react';
import { ArrowRight, BookOpen, Check, RotateCcw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { GRADED_READERS, READER_CATEGORIES } from '../data/gradedReaders';
import { passageText } from '../data/passage';
import { phraseTokens } from '../pronunciation/tokenize';
import { useProgress } from '../context/ProgressContext';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { GameLayout } from './layout/GameLayout';
import { FrenchPassage, FrenchQuestion, ReadingStep } from './FrenchPassage';
import Words from '../pronunciation/Words';
import SoundManager from '../utils/SoundManager';

function ReaderView({ reader, onBack, onComplete }) {
    // -1 is the passage. Returning to the text preserves the current question
    // and any feedback instead of submitting or resetting a response.
    const [index, setIndex] = useState(-1);
    const [review, setReview] = useState(false);
    const [score, setScore] = useState(0);
    const total = reader.comprehension.length;
    const finished = index === total;
    function next(firstTry) {
        const newScore = score + Number(firstTry);
        setReview(false);
        setScore(newScore);
        setIndex(index + 1);
        if (index + 1 === total) {
            SoundManager.playSuccess();
            onComplete(newScore, total);
        }
    }
    const label = finished ? 'Reading complete' : index < 0 ? reader.author : `Question ${index + 1} of ${total}`;
    return (
        <GameLayout title={<Words>{reader.title}</Words>} subtitle={reader.level} onBack={onBack}>
            <ReadingStep label={label} key={index}>
                {index < 0 ? (
                    <>
                        <FrenchPassage content={reader.content} />
                        <Button className="w-full" onClick={() => setIndex(0)}>
                            Check understanding <ArrowRight size={18} />
                        </Button>
                    </>
                ) : finished ? (
                    <>
                        <BookOpen className="text-teal-200" aria-hidden="true" size={38} />
                        <p className="font-semibold text-2xl text-white">
                            {score} of {total} on the first try
                        </p>
                        <p className="text-slate-300">
                            {score === total
                                ? 'You found every answer. Can you retell the passage in your own words?'
                                : 'You corrected every missed answer. Read it once more and look for the clues.'}
                        </p>
                        <Button onClick={onBack} className="w-full">
                            Return to library
                        </Button>
                        <Button
                            variant="outline"
                            className="w-full"
                            onClick={() => {
                                setIndex(-1);
                                setScore(0);
                            }}
                        >
                            <RotateCcw size={16} /> Read again
                        </Button>
                    </>
                ) : (
                    <>
                        <Button
                            aria-expanded={review}
                            variant="outline"
                            size="sm"
                            className="min-h-11"
                            onClick={() => setReview(!review)}
                        >
                            <BookOpen size={18} /> {review ? 'Hide passage' : 'Review passage'}
                        </Button>
                        {review && <FrenchPassage content={reader.content} />}
                        <FrenchQuestion
                            quiz={reader.comprehension[index]}
                            onContinue={next}
                            nextLabel={index + 1 === total ? 'Finish reading' : 'Next question'}
                        />
                    </>
                )}
            </ReadingStep>
        </GameLayout>
    );
}

export default function ReadingRoom() {
    const navigate = useNavigate();
    const { stats, updateStats, addXP } = useProgress();
    const [reader, setReader] = useState(null);
    const [category, setCategory] = useState('all');
    const [level, setLevel] = useState('all');
    const progress = stats.readingRoomProgress || {};

    function complete(score, total) {
        const prior = progress[reader.id];
        if (!prior?.completed) addXP(reader.xpReward);
        updateStats({
            readingRoomProgress: {
                ...progress,
                [reader.id]: { ...prior, completed: true, score, total, lastRead: Date.now() }
            }
        });
    }
    if (reader) return <ReaderView reader={reader} onBack={() => setReader(null)} onComplete={complete} />;

    const matches = GRADED_READERS.filter(
        (book) => (category === 'all' || book.category === category) && (level === 'all' || book.level === level)
    );
    return (
        <GameLayout
            title="Reading Room"
            subtitle="Short French texts with listening and comprehension checks"
            onBack={() => navigate('/french')}
        >
            <div data-explicit-words className="space-y-6 pb-24">
                <div className="flex flex-wrap gap-2 items-center">
                    <Button
                        variant={category === 'all' ? 'primary' : 'outline'}
                        size="sm"
                        className="min-h-11"
                        aria-pressed={category === 'all'}
                        onClick={() => setCategory('all')}
                    >
                        All
                    </Button>
                    {READER_CATEGORIES.map((cat) => (
                        <Button
                            key={cat.id}
                            variant={category === cat.id ? 'primary' : 'outline'}
                            size="sm"
                            className="min-h-11"
                            aria-pressed={category === cat.id}
                            onClick={() => setCategory(cat.id)}
                        >
                            <span aria-hidden="true">{cat.icon}</span>
                            <Words interactive={false}>{cat.name}</Words>
                        </Button>
                    ))}
                    <select
                        value={level}
                        aria-label="Reading level"
                        onChange={(event) => setLevel(event.target.value)}
                        className="rounded-xl bg-slate-800 px-4 min-h-11 text-sm text-white sm:ml-auto"
                    >
                        <option value="all">All levels</option>
                        {['A1', 'A2', 'B1', 'B2'].map((l) => (
                            <option key={l}>{l}</option>
                        ))}
                    </select>
                </div>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {matches.map((book) => {
                        const count = phraseTokens(passageText(book.content)).length;
                        return (
                            <Card
                                key={book.id}
                                initial={false}
                                className="p-0 overflow-hidden bg-slate-950/70 hover:border-indigo-300"
                                onClick={() => {
                                    SoundManager.playFlip();
                                    setReader(book);
                                }}
                            >
                                <span className={`block relative bg-gradient-to-br ${book.coverColor}`}>
                                    <span className="flex flex-col gap-5 justify-between min-h-44 bg-slate-950/65 p-5">
                                        <span className="flex items-center justify-between">
                                            <Badge>{book.level}</Badge>
                                            {progress[book.id]?.completed ? (
                                                <span className="flex gap-1 items-center text-sm text-emerald-100">
                                                    <Check size={16} /> Completed
                                                </span>
                                            ) : (
                                                <BookOpen size={22} />
                                            )}
                                        </span>
                                        <span className="font-bold text-2xl text-white">
                                            <Words interactive={false}>{book.title}</Words>
                                        </span>
                                    </span>
                                </span>
                                <span className="p-4 flex items-center justify-between gap-3 text-sm text-slate-200">
                                    <span>{book.author}</span>
                                    <span className="shrink-0">{count} words</span>
                                </span>
                            </Card>
                        );
                    })}
                </div>
                {!matches.length && (
                    <div className="space-y-4">
                        <p role="status" className="text-slate-200">
                            No texts match these filters.
                        </p>
                        <Button
                            variant="outline"
                            onClick={() => {
                                setCategory('all');
                                setLevel('all');
                            }}
                        >
                            Clear filters
                        </Button>
                    </div>
                )}
            </div>
        </GameLayout>
    );
}
