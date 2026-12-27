import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion as Motion, useReducedMotion } from 'framer-motion';
import { Check, Trophy, RotateCcw, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useProgress } from '../context/ProgressContext';
import { useVocabulary } from '../context/VocabularyContext';
import { GameLayout } from '../components/layout/GameLayout';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import FrenchAudioButton from '../components/FrenchAudioButton';
import SoundManager from '../utils/SoundManager';
import { vocabularyList } from '../data/vocabulary';
import { playExample, stopExample } from '../learning/courseAudio';
import Words from '../pronunciation/Words';
import { flipCard, memoryDeck, newBoard } from './memoryDeck';

function PairReview({ cards, turns, replay, exit }) {
    const title = useRef(null);
    useEffect(() => {
        title.current?.focus();
    }, []);
    return (
        <Card initial={false} className="max-w-lg mx-auto p-4 sm:p-6">
            <h2 ref={title} tabIndex={-1} className="text-2xl font-bold mb-2 flex items-center gap-2">
                <Trophy className="text-amber-300" />
                Well done!
            </h2>
            <p>
                You matched all {cards.length / 2} pairs in {turns} turns.
            </p>
            <div className="flex flex-wrap gap-2 my-4">
                <Button type="button" onClick={replay}>
                    Play again
                </Button>
                <Button type="button" variant="outline" onClick={exit}>
                    Back to menu
                </Button>
            </div>
            <h3 className="text-teal-200 font-bold">Your pairs</h3>
            <ul className="divide-y divide-slate-600">
                {cards
                    .filter((c) => c.lang === 'fr')
                    .map((card) => (
                        <li key={card.pair} className="flex gap-2 py-2 items-center justify-between">
                            <div className="min-w-0">
                                <strong>
                                    <Words>{card.text}</Words>
                                </strong>
                                <p className="text-slate-300">
                                    {cards.find((c) => c.lang === 'en' && c.pair === card.pair).text}
                                </p>
                            </div>
                            <FrenchAudioButton text={card.text} label={`Listen to ${card.text}`} />
                        </li>
                    ))}
            </ul>
        </Card>
    );
}

export default function MemoryMatchGame() {
    const navigate = useNavigate();
    const { addXP, audioEnabled, reducedMotion } = useProgress();
    const reduceMotion = useReducedMotion() || reducedMotion;
    const { getWeightedPracticeWords } = useVocabulary();

    function deal(count) {
        // Some older imports have fewer distinct translations than a full board.
        const words = getWeightedPracticeWords(Infinity);
        const cards = memoryDeck(words, count);
        if (cards.length === count * 2) return newBoard(cards);
        return newBoard(
            memoryDeck([...words, ...vocabularyList.map((item) => ({ ...item, priorityScore: -1 }))], count)
        );
    }
    const [board, setBoard] = useState(() => deal(6));
    const [message, setMessage] = useState('Turn over two cards. Match French with English.');
    const [unavailable, setUnavailable] = useState(false);
    const { cards, matches, open, turns } = board;
    const mismatched = open.length === 2;
    const complete = matches.length * 2 === cards.length;
    const first = useRef(null);

    useEffect(() => () => stopExample(), []);
    useEffect(() => {
        if (!mismatched) return;
        // Never remove a word while its sound panel is being studied.
        let timer;
        function hide() {
            if (document.hidden || document.querySelector('.sound-popover')) {
                timer = setTimeout(hide, 400);
                return;
            }
            setBoard((previous) => ({ ...previous, open: [] }));
            setMessage('Try another pair.');
        }
        timer = setTimeout(hide, 1600);
        return () => clearTimeout(timer);
    }, [mismatched]);
    useEffect(() => {
        if (!complete && turns === 0 && first.current && document.activeElement === document.body) {
            first.current.focus({ preventScroll: true });
        }
    }, [cards, complete, turns]);

    function reset(count) {
        stopExample();
        setMessage('Turn over two cards. Match French with English.');
        setUnavailable(false);
        setBoard(deal(count));
    }
    function listen(text) {
        setUnavailable(false);
        playExample(text, 'fr', { onError: () => setUnavailable(true) });
    }
    function reveal(index) {
        const card = cards[index];
        const next = flipCard(board, index);
        if (next === board) {
            if (card.lang === 'fr' && (open.includes(index) || matches.includes(card.pair))) listen(card.text);
            return;
        }
        setBoard(next);
        if (card.lang === 'fr' && audioEnabled) listen(card.text);
        const label = card.lang === 'fr' ? 'French' : 'English';
        if (next.open.length === 1) {
            SoundManager.playFlip();
            setMessage(`${label} card ${index + 1}. Find the translation.`);
        } else if (next.open.length === 2) {
            SoundManager.playMiss();
            setMessage('Not a match. Remember where these cards are.');
        } else if (next.matches.length * 2 === cards.length) {
            addXP(30);
            SoundManager.playLevelUp();
            if (!reduceMotion) confetti({ particleCount: 70, spread: 70, disableForReducedMotion: true });
        } else {
            SoundManager.playMatch();
            setMessage(`Match! ${next.matches.length} of ${cards.length / 2} pairs found.`);
        }
    }
    const exit = () => navigate('/french');
    return (
        <GameLayout title="Memory Match" subtitle="Match French words with their meanings" onBack={exit}>
            <div data-explicit-words className="max-w-2xl mx-auto pb-6 [overflow-wrap:anywhere]">
                {complete ? (
                    <PairReview cards={cards} turns={turns} replay={() => reset(cards.length / 2)} exit={exit} />
                ) : (
                    <>
                        <div className="flex flex-wrap justify-between items-center gap-3 rounded-xl bg-slate-800/60 p-3 text-sm sm:text-base">
                            <div className="flex items-center gap-2 text-indigo-200">
                                <RotateCcw size={18} />
                                {turns} turns
                            </div>
                            <div className="flex items-center gap-2 text-amber-200">
                                <Trophy size={18} />
                                {matches.length} / {cards.length / 2} pairs
                            </div>
                            <select
                                className="bg-slate-900 text-white rounded-lg border border-slate-500 px-2 min-h-10"
                                aria-label="Board size"
                                disabled={turns > 0 || open.length > 0}
                                value={cards.length / 2}
                                onChange={(e) => reset(Number(e.target.value))}
                            >
                                <option value="6">6 pairs</option>
                                <option value="8">8 pairs</option>
                            </select>
                        </div>
                        <p className="my-3 min-h-10 sm:min-h-6 text-sm sm:text-base text-slate-100" role="status">
                            {message}
                        </p>
                        {unavailable && (
                            <p role="status" className="text-amber-200">
                                Sound unavailable. You can keep matching the words.
                            </p>
                        )}
                        <div
                            role="group"
                            aria-label="Memory cards"
                            className={`grid gap-2 sm:gap-3 ${cards.length === 16 ? 'grid-cols-4' : 'grid-cols-3 sm:grid-cols-4'}`}
                        >
                            {cards.map((card, i) => {
                                const matched = matches.includes(card.pair);
                                const up = matched || open.includes(i);
                                const french = card.lang === 'fr';
                                return (
                                    <button
                                        key={i}
                                        ref={i === 0 ? first : null}
                                        type="button"
                                        aria-label={up ? undefined : `Face-down card ${i + 1}`}
                                        aria-disabled={up ? !french : mismatched}
                                        className="relative min-w-0 rounded-xl shadow-lg focus-visible:ring-4 focus-visible:ring-amber-300"
                                        onClick={() => reveal(i)}
                                    >
                                        <Motion.span
                                            key={String(up)}
                                            initial={reduceMotion ? false : { rotateY: 90 }}
                                            animate={{ rotateY: 0 }}
                                            transition={{ duration: 0.18 }}
                                            className={`flex h-full min-h-24 sm:min-h-32 items-center justify-center p-1.5 flex-col gap-1 rounded-xl border-b-4 font-bold ${
                                                !up
                                                    ? 'bg-indigo-600 border-indigo-800 text-white'
                                                    : matched
                                                      ? 'bg-emerald-50 text-emerald-900 border-emerald-500'
                                                      : 'bg-white text-slate-900 border-slate-300'
                                            }`}
                                        >
                                            {up ? (
                                                <>
                                                    <span
                                                        className="text-xs font-semibold flex gap-1 justify-center"
                                                        aria-hidden="true"
                                                    >
                                                        {matched && <Check size={15} />}
                                                        {french ? 'FR' : 'EN'}
                                                    </span>
                                                    <span className="sr-only">
                                                        {matched ? 'Matched. ' : ''}
                                                        {french ? 'French' : 'English'} card {i + 1}.{' '}
                                                        {french ? 'Listen to ' : ''}
                                                    </span>
                                                    <span
                                                        className="block min-w-0 max-w-full text-sm sm:text-lg"
                                                        lang={card.lang}
                                                    >
                                                        {french ? (
                                                            <Words interactive={false}>{card.text}</Words>
                                                        ) : (
                                                            card.text
                                                        )}
                                                    </span>
                                                </>
                                            ) : (
                                                <>
                                                    <Sparkles
                                                        aria-hidden="true"
                                                        size={25}
                                                        className="text-indigo-200"
                                                    />
                                                    <span aria-hidden="true" className="text-sm">
                                                        {i + 1}
                                                    </span>
                                                </>
                                            )}
                                        </Motion.span>
                                    </button>
                                );
                            })}
                        </div>
                        <p className="mt-3 text-slate-300 text-sm">
                            Tap a revealed French card to hear it again. Choose Sounds to inspect its letters.
                        </p>
                    </>
                )}
            </div>
        </GameLayout>
    );
}
