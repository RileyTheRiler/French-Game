import { lazy, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useProgress } from '../context/ProgressContext';
import { SCENARIOS } from '../data/conversationScenarios';
import { towns } from '../learning/data/town';
import CallScreen from '../components/VoiceCall/CallScreen';

const ChapterDiscussion = lazy(() => import('../components/Library/ChapterDiscussion'));
const available = towns.fr.filter(person=>SCENARIOS.some(s=>s.id===person.id));

export default function VoiceCall() {
    const { addXP } = useProgress();
    const [params, setParams] = useSearchParams();
    const [id, setId] = useState('restaurant_dinner');
    const chapterId = params.get('chapter');
    if (chapterId !== null) return <ChapterDiscussion key={chapterId} id={chapterId}/>;
    const scene = available.find(person => person.id === params.get('scene')) ??
        available.find(person => person.id === id);
    function change(next) {
        setId(next);
        if (params.has('scene')) setParams({ scene: next }, { replace: true });
    }
    function reward() {
        addXP(SCENARIOS.find(s=>s.id===scene.id).xpReward);
    }
    return <CallScreen scene={scene} scenes={available} change={change} onComplete={reward}/>;
}
