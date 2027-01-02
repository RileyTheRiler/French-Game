import { Activity, useState } from 'react';
import { useRealtimeVoice } from '../../hooks/useRealtimeVoice';
import LiveVoicePanel from './LiveVoicePanel';
import PointAndAsk from './PointAndAsk';
import { Pointing } from './pointing';
import '../Onboarding/library.css';
import './voice.css';

export default function VoicePractice({ scene, children }) {
    const voice = useRealtimeVoice(scene);
    const [selection, setSelection] = useState(null);
    const active = voice.phase === 'active';
    const market = scene.id.startsWith('market-');
    const selected = scene.items.find(item => item.term === selection?.term &&
        item.dish === selection?.dish && active === selection?.active);
    const point = item => {
        setSelection({ term: item.term, dish: item.dish, active });
        if (active) voice.point(item);
    };
    return <Pointing.Provider value={{
        point, selected, items: scene.items, enabled: active || (scene.id === 'bakery' && !voice.busy)
    }}>
        <div className="voice-practice" data-explicit-words="">
            <LiveVoicePanel scene={scene} voice={voice}/>
            <PointAndAsk scene={scene} selected={selected} active={active}/>
        </div>
        {/* Pause dictation and playback effects during a call. Activity keeps
            the learner's draft and position when guided practice resumes. */}
        <Activity mode={voice.busy && !market ? 'hidden' : 'visible'}>{children}</Activity>
    </Pointing.Provider>;
}
