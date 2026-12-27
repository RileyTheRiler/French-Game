import { CheckCircle, Play } from 'lucide-react';
import { useProgress } from '../../context/ProgressContext';
import Words from '../../pronunciation/Words';
import { GameLayout } from '../layout/GameLayout';
import { VIDEO_CONTENT } from '../../data/videoContent';
import Stage from './Stage';
import './scenes.css';

export function SceneGrid({ clips, onSelectVideo }) {
    const { stats } = useProgress();
    return (
        <div className="scene-grid" data-explicit-words>
            {clips.map((clip) => {
                const saved = stats.mediaProgress?.[clip.id];
                const title = clip.titleEn || clip.title;
                const preview = clip.transcript.findIndex((line) => !!line.cue);
                return (
                    <article key={clip.id}>
                        <Stage clip={clip} line={Math.max(0, preview)} />
                        <div className="scene-desc">
                            <div className="scene-meta">
                                <span>{clip.difficulty}</span> · {clip.transcript.length} lines
                            </div>
                            <h2>
                                <Words>{clip.titleLocal}</Words>
                            </h2>
                            <h3>{title}</h3>
                            <p>{clip.description || clip.goal}</p>
                            {saved?.watched && (
                                <p className="scene-completed">
                                    <CheckCircle size={16} /> Best quiz · {saved.quizScore}%
                                </p>
                            )}
                            <button
                                type="button"
                                className="scene-open"
                                onClick={() => onSelectVideo(clip)}
                                aria-label={'Open ' + title}
                            >
                                <Play size={16} fill="currentColor" />{' '}
                                {saved?.watched ? 'Play again' : 'Open scene'}
                            </button>
                        </div>
                    </article>
                );
            })}
        </div>
    );
}

export default function VideoLibrary({ onSelectVideo, onBack }) {
    return (
        <GameLayout
            title="Video Immersion"
            subtitle="Illustrated dialogues with bilingual captions"
            onBack={onBack}
        >
            <SceneGrid clips={VIDEO_CONTENT} onSelectVideo={onSelectVideo} />
        </GameLayout>
    );
}
