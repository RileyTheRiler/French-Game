import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Book, Utensils, Lightbulb, MapPin, CheckCircle } from 'lucide-react';
import { useProgress } from '../../context/ProgressContext';
import { GameLayout } from '../layout/GameLayout';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { stopExample } from '../../learning/courseAudio';
import VoicePractice from '../VoiceCall/VoicePractice';
import { usePointing } from '../VoiceCall/pointing';
import { marketScene } from '../../data/voiceScenes';
import FrenchAudioButton from '../FrenchAudioButton';
import Words from '../../pronunciation/Words';
import SoundManager from '../../utils/SoundManager';

const tabs = [
    { id: 'dialect', label: 'Local words', icon: Book, field: 'dialectWords' },
    { id: 'cuisine', label: 'Cuisine', icon: Utensils, field: 'cuisineVocabulary' },
    { id: 'culture', label: 'Culture', icon: Lightbulb, field: 'culturalTips' }
];

function Phrase({ text, meaning, main = false, dish }) {
    const { bindings, selected } = usePointing(text, dish);
    return (
        <div className={'flex gap-2 items-center justify-between' + (selected ? ' voice-focus' : '')} {...bindings}>
            <div className="min-w-0">
                <p className={main ? 'font-bold text-xl text-teal-200' : 'text-base text-white'}>
                    <Words>{text}</Words>
                </p>
                {meaning && <p className="text-sm text-slate-300">{meaning}</p>}
            </div>
            <FrenchAudioButton text={text} label={`Listen to ${text}`} />
        </div>
    );
}

function Word({ item }) {
    return (
        <>
            {item.breton && (
                <p className="text-sm text-amber-100">
                    Breton · <span lang="br">{item.breton}</span> · French equivalent below
                </p>
            )}
            <Phrase main text={item.word} meaning={item.meaning} />
            <Phrase text={item.example} />
        </>
    );
}

function Dish({ item }) {
    return (
        <>
            <Phrase main text={item.dish} meaning={item.description} />
            <div className="border-t border-slate-600 pt-2 mt-3 space-y-1">
                {item.vocabulary.map(({ word, meaning }) => (
                    <Phrase key={word} text={word} meaning={meaning} dish={item.dish} />
                ))}
            </div>
        </>
    );
}

function CultureTip({ item }) {
    return (
        <>
            <h2 className="font-bold text-lg text-teal-200">{item.title}</h2>
            <p className="text-sm mb-3 text-slate-300">{item.tip}</p>
            <Phrase text={item.phrase} meaning={item.english} />
        </>
    );
}

const items = { dialect: Word, cuisine: Dish, culture: CultureTip };

export default function RegionExplorer({ region, onBack }) {
    const { stats, addXP, updateRegionProgress } = useProgress();
    const [active, setActive] = useState(tabs[0]);
    const top = useRef(null);
    const available = tabs.flatMap((tab) => region[tab.field].map((_, i) => tab.id + '-' + i));
    const saved = stats.regionReviewed?.[region.id];
    const reviewed = new Set(Array.isArray(saved) ? saved.filter((id) => available.includes(id)) : []);
    const previous = stats.regionProgress?.[region.id] || 0;
    const progress = Math.round((100 * reviewed.size) / available.length);
    const Item = items[active.id];

    useEffect(() => () => stopExample(), [active]);
    useLayoutEffect(() => {
        top.current?.focus({ preventScroll: true });
        window.scrollTo(0, 0);
    }, []);

    function mark(id) {
        if (reviewed.has(id)) return;
        const next = [...reviewed, id];
        const percentage = Math.round((next.length / available.length) * 100);
        // Older releases saved only a percentage. Keep it without guessing
        // which items were marked or paying for that progress a second time.
        if (percentage > previous) addXP(10);
        updateRegionProgress(region.id, percentage, next);
        SoundManager.playMatch();
    }

    const grid = (
        <div className="grid gap-3">
            {region[active.field].map((item, index) => {
                const id = active.id + '-' + index;
                const done = reviewed.has(id);
                return (
                    <Card
                        initial={false}
                        key={id}
                        className={`p-4 sm:p-5 ${done ? 'border-teal-400/50' : 'border-slate-600'}`}
                    >
                        <Item item={item} />
                        <Button
                            type="button"
                            variant={done ? 'ghost' : 'outline'}
                            size="sm"
                            onClick={() => mark(id)}
                            className="min-h-10 mt-3"
                            disabled={done}
                            aria-label={
                                (done ? 'Reviewed ' : 'Mark reviewed ') +
                                (item.word || item.dish || item.title)
                            }
                        >
                            {done ? (
                                <>
                                    <CheckCircle size={17} />
                                    Reviewed
                                </>
                            ) : (
                                'Mark reviewed'
                            )}
                        </Button>
                    </Card>
                );
            })}
        </div>
    );

    return (
        <GameLayout
            title={<Words>{region.name}</Words>}
            subtitle={region.description}
            onBack={onBack}
            headerRight={<Badge variant="success">{Math.max(progress, previous)}% reviewed</Badge>}
        >
            <div
                ref={top}
                data-explicit-words
                tabIndex={-1}
                className="focus:outline-none max-w-2xl mx-auto pb-8 [overflow-wrap:anywhere]"
            >
                <p role="status" className="mb-2 text-slate-200 text-sm">
                    {reviewed.size} / {available.length} items checked
                    {previous > progress && ` · Previous best ${previous}%`}
                </p>
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-teal-300" style={{ width: progress + '%' }} />
                </div>
                <div className="flex flex-wrap gap-2 my-4" role="group" aria-label="Regional topics">
                    {tabs.map((tab) => (
                        <Button
                            key={tab.id}
                            type="button"
                            variant={active.id === tab.id ? 'primary' : 'outline'}
                            size="sm"
                            className="min-h-11"
                            aria-pressed={tab.id === active.id}
                            onClick={() => setActive(tab)}
                        >
                            <tab.icon size={16} />
                            {tab.label}
                        </Button>
                    ))}
                </div>
                <p className="text-sm text-slate-300 mb-3">
                    Tap a word to see its sounds. The French voice gives one reading. Local pronunciations vary.
                </p>
                {active.id === 'cuisine' ? (
                    <VoicePractice key={region.id} scene={marketScene(region)}>{grid}</VoicePractice>
                ) : grid}
                {active.id === 'culture' && (
                    <Card initial={false} className="mt-4 p-4">
                        <h2 className="flex gap-2 font-bold mb-2">
                            <MapPin size={20} />
                            Local sights
                        </h2>
                        {region.landmarks.map((place) => (
                            <Phrase text={place} key={place} />
                        ))}
                    </Card>
                )}
            </div>
        </GameLayout>
    );
}
