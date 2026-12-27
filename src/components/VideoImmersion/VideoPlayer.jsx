import { useState } from 'react';
import { GameLayout } from '../layout/GameLayout';
import MediaPlayer from '../CultureMastery/MediaPlayer';
import ComprehensionQuiz from '../CultureMastery/ComprehensionQuiz';

export default function VideoPlayer({ video, onClose }) {
    const [quiz, setQuiz] = useState(false);
    const [attempt, setAttempt] = useState(0);
    const replay = () => setQuiz(false);
    return (
        <GameLayout title={video.titleEn || video.title} onBack={quiz ? replay : onClose}>
            {quiz ? (
                <ComprehensionQuiz clip={video} onComplete={onClose} onReplay={replay} />
            ) : (
                <MediaPlayer
                    key={attempt}
                    clip={video}
                    retry={() => setAttempt((n) => n + 1)}
                    onQuizStart={() => setQuiz(true)}
                />
            )}
        </GameLayout>
    );
}
