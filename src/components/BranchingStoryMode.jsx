import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ChevronRight, Lock, Coffee, Plane, ShoppingBasket, RotateCcw, Trophy } from 'lucide-react';
import { BRANCHING_STORIES } from '../data/branchingStories';
import { useProgress } from '../context/ProgressContext';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { GameLayout } from './layout/GameLayout';
import { FrenchPassage, FrenchQuestion, ReadingStep } from './FrenchPassage';
import Words from '../pronunciation/Words';
import FrenchAudioButton from './FrenchAudioButton';
import SoundManager from '../utils/SoundManager';

const covers = { cafe_mystery: Coffee, market_adventure: ShoppingBasket, flight_nice: Plane };
function validScene(story, id) {
    return ['narrative', 'quiz'].includes(story.nodes[id]?.type);
}

function endings(story, saved) {
    return [...new Set(Array.isArray(saved?.endings) ? saved.endings : [])].filter(
        (id) => story.nodes[id]?.type === 'ending'
    );
}

function StoryLibrary({ onSelectStory, userLevel, storyProgress }) {
    return (
        <div data-explicit-words className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 pb-24">
            {BRANCHING_STORIES.map((story) => {
                const locked = story.level > userLevel;
                const saved = storyProgress[story.id];
                const found = endings(story, saved).length;
                const Icon = covers[story.id];
                return (
                    <Card
                        key={story.id}
                        initial={false}
                        disabled={locked}
                        className={`overflow-hidden p-0 bg-gradient-to-br ${story.coverColor} ${locked ? 'grayscale cursor-not-allowed' : 'hover:border-cyan-200'}`}
                        onClick={() => {
                            SoundManager.playFlip();
                            onSelectStory(story);
                        }}
                    >
                        <span className="bg-slate-950/65 flex flex-col min-h-64 h-full gap-3 p-5 text-white">
                            <span className="flex justify-between items-center gap-2 mb-4">
                                <Icon size={27} />
                                {locked ? (
                                    <span className="inline-flex items-center gap-1 text-sm">
                                        <Lock size={15} /> Opens at collection level {story.level}
                                    </span>
                                ) : (
                                    <Badge>
                                        {validScene(story, saved?.currentNode)
                                            ? 'Resume'
                                            : found === story.totalEndings
                                              ? 'All endings found'
                                              : 'Play story'}
                                    </Badge>
                                )}
                            </span>
                            <span className="font-extrabold text-2xl leading-tight">
                                <Words interactive={false}>{story.title}</Words>
                            </span>
                            <span className="grow">{story.description}</span>
                            <span className="flex flex-wrap items-center gap-2 text-sm">
                                <Trophy size={16} /> {found}/{story.totalEndings} endings{' '}
                                <span>· {story.estimatedTime}</span>
                            </span>
                        </span>
                    </Card>
                );
            })}
        </div>
    );
}

function StoryReader({ story, onBack, saved, save }) {
    const [route, setRoute] = useState(() => {
        if (!validScene(story, saved.currentNode)) return { node: story.startNode, history: [] };
        const history = Array.isArray(saved.history) ? saved.history.filter((id) => validScene(story, id)) : [];
        return { node: saved.currentNode, history };
    });
    const { node, history, discovered } = route;
    const scene = story.nodes[node];
    const ending = scene.type === 'ending';
    const quiz = scene.type === 'quiz';

    function visit(next, path = [...history, node]) {
        const finished = story.nodes[next].type === 'ending';
        const found = endings(story, saved);
        const isNew = finished && !found.includes(next);
        if (isNew) found.push(next);
        // Derive bonuses from the actual route. Backtracking to a quiz or
        // revisiting an ending cannot duplicate a reward.
        const bonus = [...new Set(path)].reduce((sum, id) => sum + (story.nodes[id].xpBonus || 0), 0);
        save(
            {
                ...saved,
                endings: found,
                currentNode: finished ? null : next,
                history: finished ? [] : path
            },
            isNew ? story.nodes[next].xpReward + bonus : 0
        );
        setRoute({ node: next, history: path, discovered: isNew });
        if (finished) SoundManager.playSuccess();
        else SoundManager.playPop();
    }

    const label = ending
        ? discovered
            ? 'New ending'
            : 'Ending revisited'
        : quiz
          ? 'What would you say?'
          : `Scene ${history.length + 1}`;

    return (
        <GameLayout title={<Words>{story.title}</Words>} subtitle="Choose your own adventure" onBack={onBack}>
            <ReadingStep key={node} label={label}>
                {ending && (
                    <div className="flex items-center gap-3">
                        <Trophy className="text-amber-200 shrink-0" size={32} />
                        <div>
                            <h3 className="text-2xl text-white font-bold">
                                <Words>{scene.title}</Words>
                            </h3>
                            <p className="text-slate-300">{scene.titleEn}</p>
                        </div>
                    </div>
                )}
                {scene.content && <FrenchPassage content={scene.content} speaker={scene.speaker} />}
                {quiz && <FrenchQuestion quiz={scene} onContinue={() => visit(scene.onCorrect)} />}
                {scene.choices && (
                    <div role="group" aria-label="Story choices" className="space-y-2">
                        <p className="text-slate-200 font-semibold">What will you do?</p>
                        {scene.choices.map((choice, i) => (
                            <div className="flex gap-1 items-center" key={choice.nextNode}>
                                <Button
                                    variant="outline"
                                    className="flex-1 px-3 text-left justify-between"
                                    onClick={() => visit(choice.nextNode)}
                                >
                                    <span>
                                        <Words interactive={false}>{choice.text}</Words>
                                        <span className="block text-sm text-slate-300">{choice.textEn}</span>
                                    </span>
                                    <ChevronRight size={17} className="shrink-0" />
                                </Button>
                                <FrenchAudioButton text={choice.text} label={`Listen to choice ${i + 1}`} />
                            </div>
                        ))}
                    </div>
                )}
                {ending ? (
                    <>
                        <p className="text-amber-100">
                            {endings(story, saved).length} of {story.totalEndings} endings found
                        </p>
                        <Button className="w-full" onClick={() => visit(story.startNode, [])}>
                            <RotateCcw size={17} /> Play again
                        </Button>
                        <Button variant="outline" className="w-full" onClick={onBack}>
                            Return to stories
                        </Button>
                    </>
                ) : (
                    history.length > 0 && (
                        <Button variant="ghost" onClick={() => visit(history.at(-1), history.slice(0, -1))}>
                            <ArrowLeft size={18} /> Previous scene
                        </Button>
                    )
                )}
            </ReadingStep>
        </GameLayout>
    );
}

export default function BranchingStoryMode() {
    const navigate = useNavigate();
    const { level, addXP, stats, updateStats } = useProgress();
    const [story, setStory] = useState(null);
    const progress = stats.branchingStoriesProgress || {};
    function save(next, reward) {
        if (reward) addXP(reward);
        updateStats({ branchingStoriesProgress: { ...progress, [story.id]: next } });
    }
    if (story)
        return (
            <StoryReader
                story={story}
                saved={progress[story.id] || {}}
                save={save}
                onBack={() => setStory(null)}
            />
        );
    return (
        <GameLayout
            title="Branching Stories"
            subtitle="Your choices change the ending"
            onBack={() => navigate('/french')}
        >
            <StoryLibrary onSelectStory={setStory} userLevel={level} storyProgress={progress} />
        </GameLayout>
    );
}
