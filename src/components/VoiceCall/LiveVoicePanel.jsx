import { useEffect, useRef, useState } from 'react';
import { AudioLines, CircleStop, Headphones, Mic, MicOff, PhoneOff, Volume2, X } from 'lucide-react';
import { useProgress } from '../../context/ProgressContext';
import Words from '../../pronunciation/Words';
import ThinkTime from '../Onboarding/ThinkTime';
import { sessionSeconds } from '../../services/realtime/protocol';

const fallback = {
    disabled: 'Live voice is off here. You can practise below without an invitation.',
    unsupported: 'This browser can’t start a live call. You can still practise below.',
    offline: 'Live voice needs a connection. You can still practise below.'
};
const message = {
    invite: 'That invitation didn’t work. Check it or continue with guided practice.',
    limit: 'Today’s live voice allowance is used up. Guided practice is still available.',
    microphone: 'The microphone was unavailable. Check your permissions or continue below.',
    connection: 'The call couldn’t stay connected. Your microphone is off.',
    service: 'Live voice is temporarily unavailable. Try guided practice below.',
    background: 'The call ended when you left the page. Your microphone is off.',
    finished: 'Your two-minute call is over. Try the same exchange from memory below.'
};
const pending = {
    checking: 'Checking live voice availability…',
    invitation: 'Checking your invitation…',
    microphone: 'Waiting for microphone permission…',
    connecting: 'Connecting to your partner…'
};

function CallTime({ endsAt }) {
    const [remaining, setRemaining] = useState(sessionSeconds);
    useEffect(() => {
        const tick = () => setRemaining(Math.max(0, Math.ceil((endsAt - Date.now()) / 1000)));
        const timer = setInterval(tick, 1000);
        return () => clearInterval(timer);
    }, [endsAt]);
    return <span role="timer" aria-label="Time remaining">
        {Math.floor(remaining / 60)}:{String(remaining % 60).padStart(2, '0')}
    </span>;
}

function Caption({ voice }) {
    if (!voice.caption) return null;
    return <div className="voice-caption" lang="fr">
        <p aria-hidden={!voice.final}>{voice.final ? <Words>{voice.caption}</Words> : voice.caption}</p>
    </div>;
}

function ActiveControls({ voice }) {
    const MicIcon = voice.muted ? MicOff : Mic;
    return <>
        <p className="voice-ident" role="status">
            <AudioLines aria-hidden="true" size={21}/>
            {voice.muted ? 'Microphone muted' : voice.hearing ? 'Listening to you' :
                voice.speaking ? 'Partner speaking' : 'Microphone on'}
        </p>
        <div className="voice-row">
            <button type="button" className="voice-button" onClick={voice.toggleMute}
                aria-label={voice.muted ? 'Unmute microphone' : 'Mute microphone'}>
                <MicIcon size={18} aria-hidden="true"/>{voice.muted ? 'Unmute' : 'Mute'}
            </button>
            <button type="button" className="voice-button" onClick={voice.interrupt}
                disabled={!voice.speaking}><CircleStop size={18} aria-hidden="true"/>Interrupt</button>
            <button type="button" className="voice-button voice-end" onClick={voice.close}>
                <PhoneOff aria-hidden="true" size={18}/>End live call
            </button>
        </div>
        {voice.blocked && <button type="button" className="voice-button" onClick={voice.resume}>
            <Volume2 size={19} aria-hidden="true"/>Play partner audio
        </button>}
        <Caption voice={voice}/>
        <span className="sr-only" aria-live="polite" lang="fr">{voice.final ? voice.caption : ''}</span>
        <p className="voice-small">Jump in at any time. Ask “How do you say…?” or “Did I say that right?”</p>
        {voice.review && <p className="voice-result" role="status">In review · <span lang="fr">{voice.review}</span></p>}
    </>;
}

function Invite({ voice }) {
    function submit(event) {
        event.preventDefault();
        const form = event.currentTarget;
        const code = form.elements.invitation.value.trim();
        form.reset();
        voice.start(code);
    }
    return <form className="voice-invite" autoComplete="off" onSubmit={submit}>
        <p>Talk to an AI partner for up to two minutes. Your microphone audio and the items you point to go to OpenAI.</p>
        <p className="voice-small">The app saves words you ask about, short examples and completed goals. It doesn’t save the call. AI feedback can be wrong. Leave out personal details.</p>
        <div className="voice-row">
            <label>Private invitation
                <input name="invitation" type="password" autoComplete="off" required
                    autoCapitalize="none" spellCheck="false" maxLength={128}/>
            </label>
            <button className="voice-button voice-start" type="submit">
                <Mic aria-hidden="true" size={18}/>Connect microphone
            </button>
        </div>
    </form>;
}

export default function LiveVoicePanel({ voice, scene }) {
    const { stats } = useProgress();
    const award = stats.voiceObjectives?.[scene.id];
    const { phase, problem } = voice;
    const active = phase === 'active';
    const expanded = phase !== 'idle';
    const heading = useRef(null);
    const open = useRef(null);
    const last = useRef('idle');
    useEffect(() => {
        if (phase === 'idle' && last.current !== 'idle') open.current?.focus({ preventScroll: true });
        if (phase !== 'idle' && phase !== 'checking' && !pending[phase]) heading.current?.focus({ preventScroll: true });
        last.current = phase;
    }, [phase]);

    return <section className={'voice-panel' + (expanded ? ' voice-open' : '')} aria-label="Live conversation">
        {!expanded ? <div className="voice-row voice-offer">
            <span><Headphones aria-hidden="true" size={19}/>AI conversation by invitation</span>
            <button type="button" ref={open} className="voice-button"
                onClick={voice.explore}><AudioLines aria-hidden="true" size={18}/>Live voice</button>
        </div> : <>
            <div className="voice-row voice-top">
                <h2 tabIndex={-1} ref={heading}>{active ? scene.title : 'Live voice'}</h2>
                {active ? <CallTime endsAt={voice.endsAt}/> :
                    <button className="voice-button" type="button" onClick={voice.close}>
                        <X size={17} aria-hidden="true"/>{voice.busy ? 'Cancel call' : 'Back to practice'}
                    </button>}
            </div>
            {pending[phase] && <p role="status">{pending[phase]}</p>}
            {fallback[phase] && <p role="status">{fallback[phase]}</p>}
            {problem && <p role="status">{message[problem]}</p>}
            {active && <p>{scene.goal}</p>}
            {active && <ActiveControls voice={voice}/>}
            {(active || phase === 'ready') && <ThinkTime/>}
            {phase === 'ready' && <Invite voice={voice}/>}
        </>}
        {award && <p className="voice-result" role="status">
            Conversation goal complete · {award.coins} shop {award.coins === 1 ? 'coin' : 'coins'} earned
        </p>}
    </section>;
}
