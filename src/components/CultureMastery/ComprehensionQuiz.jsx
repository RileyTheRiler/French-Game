import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, RotateCcw } from 'lucide-react';
import { Button } from '../ui/Button';
import { FrenchQuestion, ReadingStep } from '../FrenchPassage';
import { useProgress } from '../../context/ProgressContext';

export default function ComprehensionQuiz({ clip, onComplete, onReplay }) {
    const { stats, addXP, updateMediaProgress } = useProgress();
    const [index, setIndex] = useState(0);
    const [score, setScore] = useState(0);
    const submitted = useRef(0);
    const total = clip.comprehensionQuestions.length;
    const current = clip.comprehensionQuestions[index];
    const summary = useRef(null);
    useEffect(() => {
        if (!current) summary.current.focus();
    }, [current]);
    function advance(firstTry) {
        if (submitted.current !== index) return;
        submitted.current++;
        const next = score + Number(firstTry);
        setScore(next);
        setIndex(index + 1);
        if (index + 1 === total) {
            const percent = Math.round((100 * next) / total);
            const previous = stats.mediaProgress?.[clip.id]?.quizScore || 0;
            const extra =
                Math.round((clip.xpReward * percent) / 100) - Math.round((clip.xpReward * previous) / 100);
            if (extra > 0) addXP(extra);
            updateMediaProgress(clip.id, true, percent);
        }
    }
    if (!current)
        return (
            <div data-explicit-words className="scene-results">
                <h2 tabIndex={-1} ref={summary}>
                    Scene complete
                </h2>
                <p>
                    {score} of {total} correct on the first try
                </p>
                <div className="scene-retell">
                    <h3>Try it aloud</h3>
                    <p>{clip.retell}</p>
                </div>
                <Button onClick={onComplete}>
                    <ArrowLeft size={18} /> Return to library
                </Button>
                <Button variant="outline" onClick={onReplay}>
                    <RotateCcw size={18} /> Replay scene
                </Button>
            </div>
        );
    return (
        <ReadingStep key={index} label={'Question ' + (index + 1) + ' of ' + total}>
            <FrenchQuestion
                quiz={current}
                evidence={clip.transcript[current.line - 1]}
                nextLabel={index + 1 === total ? 'See results' : 'Next question'}
                onContinue={advance}
            />
        </ReadingStep>
    );
}
