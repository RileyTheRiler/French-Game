import { useLayoutEffect, useRef } from 'react';
import { Play, RotateCcw } from 'lucide-react';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { GameLayout } from '../layout/GameLayout';
import { SpokenForm } from '../FrenchForm';

export default function Recap({
    finished,
    rivals,
    opponent,
    score,
    combo,
    caught,
    missed,
    reward,
    play,
    finish,
    exit,
    clock
}) {
    const heading = useRef(null);
    useLayoutEffect(() => {
        heading.current.focus();
    }, [finished]);
    return (
        <GameLayout title="Falling Words" onBack={exit}>
            <div data-explicit-words="" className="max-w-xl mx-auto space-y-4 pb-5">
                <Card initial={false} className="space-y-4 p-4 sm:p-6">
                    <h2 className="text-2xl font-bold text-teal-100 outline-none" ref={heading} tabIndex={-1}>
                        {!finished
                            ? 'Game paused'
                            : rivals
                              ? score > opponent
                                  ? 'Victory!'
                                  : score === opponent
                                    ? 'Draw'
                                    : 'Defeat'
                              : clock === 0
                                ? "Time's Up!"
                                : 'Round complete'}
                    </h2>
                    <p>
                        {caught} {caught === 1 ? 'word' : 'words'} caught · {score} points
                    </p>
                    <p className="text-sm text-slate-200">
                        {rivals ? `Opponent score ${opponent}` : `Best combo ${combo}`}
                        {!finished && clock !== null ? ` · ${clock}s left` : ''}
                    </p>
                    {reward && (
                        <p className="font-bold text-indigo-200">
                            {reward.xp} XP · {reward.coins} coins
                        </p>
                    )}
                    <Button className="w-full" onClick={play}>
                        {finished ? (
                            <>
                                <RotateCcw size={18} />
                                Play Again
                            </>
                        ) : (
                            <>
                                <Play size={18} />
                                Resume
                            </>
                        )}
                    </Button>
                    {!finished && (
                        <Button variant="outline" className="w-full" onClick={finish}>
                            Finish round
                        </Button>
                    )}
                    <Button variant="ghost" className="w-full" onClick={exit}>
                        Return to Menu
                    </Button>
                </Card>
                {missed.length > 0 && (
                    <section aria-label="Missed words" className="space-y-3">
                        <h3 className="text-xl font-bold">Missed words</h3>
                        <p className="text-slate-300">Select a French word to study its sounds.</p>
                        {missed.map((word) => (
                            <div key={word.id} className="rounded-2xl p-4 bg-slate-800 text-white break-words">
                                <SpokenForm text={word.french} />
                                <p className="text-slate-200">{word.english}</p>
                            </div>
                        ))}
                    </section>
                )}
            </div>
        </GameLayout>
    );
}
