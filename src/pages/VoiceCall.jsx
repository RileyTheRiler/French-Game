import { useState } from 'react';
import { useProgress } from '../context/ProgressContext';
import { SCENARIOS } from '../data/conversationScenarios';
import { towns } from '../learning/data/town';
import CallScreen from '../components/VoiceCall/CallScreen';

const available = towns.fr.filter(person=>SCENARIOS.some(s=>s.id===person.id));

export default function VoiceCall() {
    const { addXP } = useProgress();
    const [id, setId] = useState('restaurant_dinner');
    const scene = available.find(person=>person.id===id);
    function reward() {
        addXP(SCENARIOS.find(s=>s.id===id).xpReward);
    }
    return <CallScreen scene={scene} scenes={available} change={setId} onComplete={reward}/>;
}
