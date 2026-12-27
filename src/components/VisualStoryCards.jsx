import { useMemo, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useMotionValue, useTransform, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Filter } from 'lucide-react';
import { GameLayout } from './layout/GameLayout';
import { Button } from './ui/Button';
import { useProgress } from '../context/ProgressContext';
import { useVocabulary } from '../context/VocabularyContext';
import { vocabularyList, CATEGORIES } from '../data/vocabulary';
import { cueFor } from '../data/cardCues';
import FrenchReviewCard from './FrenchReviewCard';

function Picture({ word }) {
    const { color, text } = cueFor(word.id);
    return (
        <div
            aria-hidden="true"
            className="grid place-items-center my-4 w-full min-h-32 rounded-2xl bg-indigo-400/10"
        >
            {color ? (
                <span
                    data-color={color}
                    className="block w-24 h-24 rounded-full border-4 border-white/50"
                    style={{ backgroundColor: color }}
                />
            ) : word.id === 'o7' ? (
                <svg width="140" height="98" viewBox="0 0 140 98">
                    <path d="M23 31v56h10V31zm82 0v56h10V31z" fill="#b2794c" />
                    <path d="M10 35L31 9h78l21 26z" fill="#eec18d" />
                    <path d="M10 35h120v10H10z" fill="#cb8e60" />
                </svg>
            ) : (
                <span data-picture={word.id} className="text-[4rem] font-bold leading-none">
                    {text}
                </span>
            )}
        </div>
    );
}

function shuffled(category) {
    const cards = vocabularyList.filter((word) => !category || word.category === category);
    for (let i = cards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [cards[i], cards[j]] = [cards[j], cards[i]];
    }
    return cards;
}

export default function VisualStoryCards() {
    const navigate = useNavigate();
    const { addXP, reducedMotion } = useProgress();
    const { markWordSeen, playWordAudio } = useVocabulary();
    const reduced = useReducedMotion();
    const [category, setCategory] = useState(null);
    const cards = useMemo(() => shuffled(category), [category]);
    const [index, setIndex] = useState(0);
    const [flipped, setFlipped] = useState(false);
    const [showFilters, setShowFilters] = useState(false);
    const seen = useRef(new Set());
    const x = useMotionValue(0);
    const rotate = useTransform(x, [-200, 200], [-12, 12]);
    const word = cards[index];
    function go(to) {
        if (to < 0 || to >= cards.length) return;
        setIndex(to);
        setFlipped(false);
    }
    function choose(value) {
        setCategory(value);
        setShowFilters(false);
        go(0);
    }
    function flip() {
        setFlipped(!flipped);
        if (flipped) return;
        playWordAudio(word);
        if (!seen.current.has(word.id)) {
            seen.current.add(word.id);
            markWordSeen(word.id);
            if (seen.current.size % 10 === 0) addXP(10);
        }
    }
    return (
        <GameLayout
            title="Visual Story Cards"
            subtitle="Picture the word, then reveal it in a sentence"
            onBack={() => navigate('/french')}
            headerRight={
                <Button
                    variant="outline"
                    size="sm"
                    aria-expanded={showFilters}
                    className="min-h-11"
                    onClick={() => setShowFilters(!showFilters)}
                >
                    <Filter size={16} />
                    Filter cards
                </Button>
            }
        >
            <div data-explicit-words className="max-w-lg mx-auto space-y-4 pb-20">
                {showFilters && (
                    <div className="flex gap-2 flex-wrap" role="group" aria-label="Topics">
                        {[[null, { name: 'All' }], ...Object.entries(CATEGORIES)].map(([key, cat]) => (
                            <Button
                                key={key ?? 'all'}
                                aria-pressed={key === category}
                                variant={key === category ? 'primary' : 'outline'}
                                size="sm"
                                className="min-h-11"
                                onClick={() => choose(key)}
                            >
                                {cat.icon && <span aria-hidden="true">{cat.icon}</span>}
                                {cat.name}
                            </Button>
                        ))}
                    </div>
                )}
                <div className="flex items-center justify-between gap-2">
                    <Button
                        variant="outline"
                        size="icon"
                        aria-label="Previous card"
                        className="w-11 h-11"
                        disabled={index === 0}
                        onClick={() => go(index - 1)}
                    >
                        <ChevronLeft />
                    </Button>
                    <span role="status" className="text-slate-200">
                        Card {index + 1} of {cards.length}
                    </span>
                    <Button
                        variant="outline"
                        size="icon"
                        aria-label="Next card"
                        className="w-11 h-11"
                        disabled={index + 1 === cards.length}
                        onClick={() => go(index + 1)}
                    >
                        <ChevronRight />
                    </Button>
                </div>
                <motion.div
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.12}
                    style={{ x, rotate: reduced || reducedMotion ? 0 : rotate, touchAction: 'pan-y' }}
                    onDragEnd={(_, info) => {
                        if (Math.abs(info.offset.x) > 70) go(index + (info.offset.x < 0 ? 1 : -1));
                        x.set(0);
                    }}
                >
                    <FrenchReviewCard
                        word={word}
                        flipped={flipped}
                        onFlip={flip}
                        reducedMotion={reducedMotion}
                        hint={CATEGORIES[word.category].name}
                        picture={<Picture word={word} />}
                    />
                </motion.div>
                <progress
                    className="block w-full h-2 accent-indigo-400"
                    aria-label="Card position"
                    max={cards.length}
                    value={index + 1}
                />
                <p className="text-sm text-center text-slate-300">
                    Swipe or use the arrows to change cards. Select a word for its sounds.
                </p>
            </div>
        </GameLayout>
    );
}
