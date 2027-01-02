import { Activity, useState } from 'react';
import { CircleStop, Mic, MicOff, PhoneOff } from 'lucide-react';
import { useRealtimeVoice } from '../../hooks/useRealtimeVoice';
import LiveVoicePanel from './LiveVoicePanel';
import PointAndAsk from './PointAndAsk';
import { Pointing, usePointingControls } from './pointing';
import '../Onboarding/library.css';
import './voice.css';

function CallControls({ voice }) {
    const MicIcon = voice.muted ? MicOff : Mic;
    const mute = voice.muted ? 'Unmute' : 'Mute';
    return <div className="voice-dock" role="group" aria-label="Call controls" data-lens-control="" data-sound-boundary="">
        <div className="voice-keys">
            <button type="button" className="voice-button" onClick={voice.toggleMute}
                aria-label={mute + ' microphone'} title={mute + ' microphone'}>
                <MicIcon size={20} aria-hidden="true"/><span>{mute}</span>
            </button>
            <button type="button" className="voice-button" onClick={voice.interrupt}
                aria-label="Interrupt" title="Interrupt" disabled={!voice.speaking}>
                <CircleStop size={20} aria-hidden="true"/><span>Interrupt</span>
            </button>
            <button type="button" className="voice-button voice-end" onClick={voice.close}
                aria-label="End live call" title="End live call">
                <PhoneOff aria-hidden="true" size={20}/><span>End<span> live call</span></span>
            </button>
        </div>
    </div>;
}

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
    const enabled = active || (scene.id === 'bakery' && !voice.busy);
    const controls = usePointingControls(scene, selected, enabled, point);
    return <Pointing.Provider value={controls}>
        <div className={active ? 'voice-session on-call' : 'voice-session'}>
            <div className="voice-practice" data-explicit-words="">
                <LiveVoicePanel scene={scene} voice={voice}/>
                <PointAndAsk scene={scene} selected={selected} active={active}/>
            </div>
            {active && <CallControls voice={voice}/>}
            {/* Pause dictation and playback effects during a call. Activity keeps
                the learner's draft and position when guided practice resumes. */}
            <Activity mode={voice.busy && !market ? 'hidden' : 'visible'}>{children}</Activity>
        </div>
    </Pointing.Provider>;
}
