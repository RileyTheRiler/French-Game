import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { GameLayout } from '../layout/GameLayout';
import { Button } from '../ui/Button';
import { MEDIA_CLIPS, getCategories } from '../../data/mediaClips';
import { SceneGrid } from '../VideoImmersion/VideoLibrary';
import VideoPlayer from '../VideoImmersion/VideoPlayer';

const categories = ['all', ...getCategories()];
const labels = { all: 'All', news: 'News', interview: 'Interviews', movie: 'Drama' };
const search = (value) => value.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replaceAll('’', "'");

export default function MediaCenter() {
    const navigate = useNavigate();
    const [selectedClip, setSelectedClip] = useState(null);
    const [tab, setTab] = useState('all');
    const [query, setQuery] = useState('');
    const clips = MEDIA_CLIPS.filter(
        (clip) =>
            (tab === 'all' || clip.category === tab) &&
            search([clip.title, clip.titleEn, ...clip.vocabularyHighlights].join(' ')).includes(
                search(query.trim())
            )
    );
    if (selectedClip) return <VideoPlayer video={selectedClip} onClose={() => setSelectedClip(null)} />;
    return (
        <GameLayout
            title="Media Center"
            subtitle="Short listening scenes and comprehension quizzes"
            onBack={() => navigate('/french')}
        >
            <div className="scene-filters">
                <label>
                    <Search aria-hidden="true" size={18} />
                    <input
                        value={query}
                        aria-label="Search scenes"
                        type="search"
                        placeholder="Search scenes or phrases"
                        onChange={(e) => setQuery(e.target.value)}
                    />
                </label>
                <div role="group" aria-label="Type of scene">
                    {categories.map((key) => (
                        <Button
                            key={key}
                            variant={tab === key ? 'primary' : 'outline'}
                            size="sm"
                            aria-pressed={tab === key}
                            onClick={() => setTab(key)}
                        >
                            {labels[key]}
                        </Button>
                    ))}
                </div>
            </div>
            {!clips.length && (
                <div className="text-center space-y-4">
                    <p role="status">No scenes match these filters.</p>
                    <Button
                        variant="outline"
                        onClick={() => {
                            setTab('all');
                            setQuery('');
                        }}
                    >
                        Reset filters
                    </Button>
                </div>
            )}
            <SceneGrid clips={clips} onSelectVideo={setSelectedClip} />
        </GameLayout>
    );
}
