import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useVocabulary } from '../context/VocabularyContext';
import { useProgress } from '../context/ProgressContext';
import { GameLayout } from './layout/GameLayout';
import { SuccessState } from './ui/SuccessState';
import { triggerConfetti } from '../utils/InteractionEffects';
import SoundManager from '../utils/SoundManager';
import { makeDailyMix, startingTotals, tally } from '../utils/dailyMix';
import { stopExample } from '../learning/courseAudio';
import FrenchReviewTurn from './FrenchReviewTurn';
import SpeedRound from './FrenchSpeedRound';

export default function DailyMix() {
    const navigate = useNavigate();
    const onExit = () => navigate('/french');
    const { vocabulary, getWeightedPracticeWords, preloadAudioForWords } = useVocabulary();
    const { addXP, addCoins, stats } = useProgress();
    const [sessionQueue] = useState(() =>
        makeDailyMix(vocabulary, getWeightedPracticeWords(10), stats.speedRoundEnabled)
    );
    const [currentIndex, setCurrentIndex] = useState(0);
    const [totals, setTotals] = useState(startingTotals);
    const submitted = useRef(-1);
    const [openingXP] = useState(stats.xp);
    const [openingCoins] = useState(stats.coins || 0);
    const current = sessionQueue[currentIndex];
    useEffect(() => {
        preloadAudioForWords(sessionQueue.map((turn) => turn.word).filter(Boolean));
        return () => stopExample();
    }, [sessionQueue, preloadAudioForWords]);

    function advance(response) {
        if (!current || submitted.current === currentIndex) return;
        submitted.current = currentIndex;
        stopExample();
        const next = tally(totals, current, response);
        setTotals(next);
        setCurrentIndex(currentIndex + 1);
        if (currentIndex + 1 !== sessionQueue.length) return;
        // Include the final turn immediately. React will commit the updated
        // state after this handler returns.
        addXP(next.bonus);
        addCoins(25);
        SoundManager.playLevelUp();
        if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) triggerConfetti();
    }

    return (
        <GameLayout title="Daily Mix" onBack={onExit}>
            <div id="daily-mix-container" data-explicit-words="" className="max-w-xl mx-auto space-y-4">
                {current ? (
                    <>
                        <p className="text-slate-300 font-bold">
                            Challenge {currentIndex + 1} of {sessionQueue.length}
                        </p>
                        {current.type === 'speed' ? (
                            <SpeedRound vocabulary={vocabulary} onComplete={advance} />
                        ) : (
                            <FrenchReviewTurn
                                key={currentIndex}
                                turn={current}
                                position={currentIndex + 1}
                                advance={advance}
                            />
                        )}
                    </>
                ) : (
                    <SuccessState
                        title="Daily Mix complete"
                        actionLabel="Return to French collection"
                        onAction={onExit}
                        playSound={false}
                        description={`${totals.correct} of ${totals.checked} correct without help.`}
                    >
                        {totals.practised > 0 && (
                            <p className="text-slate-300">
                                {totals.practised} guided or self-checked. {totals.recalled} recalled before
                                revealing the answer.
                            </p>
                        )}
                        <p className="font-bold text-teal-100">{stats.xp - openingXP} XP · {stats.coins - openingCoins} coins</p>
                    </SuccessState>
                )}
            </div>
        </GameLayout>
    );
}
