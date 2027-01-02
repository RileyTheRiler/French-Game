import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { useLibrary } from '../context/LibraryPreferencesContext';
import { useA11y } from '../context/A11yContext';
import { useProgress } from '../context/ProgressContext';
import { useVocabulary } from '../context/VocabularyContext';
import { readingProfile } from '../data/libraryPreferences';
import { stopExample } from '../learning/courseAudio';
import { sceneTools } from '../services/realtime/tools';
import * as openai from '../services/realtime/openai';

const initial = { phase: 'idle', problem: '', muted: false, caption: '' };

export function useRealtimeVoice(scene, provider = openai) {
    const { libraryPreferences } = useLibrary();
    const { thinkTime } = useA11y();
    const { scheduleWord } = useVocabulary();
    const { finishVoiceScene } = useProgress();
    const [state, setState] = useState(initial);
    const call = useRef(null);
    const check = useRef(null);
    const update = useCallback(patch => setState(previous => ({ ...previous, ...patch })), []);

    const close = useCallback(() => {
        check.current?.abort();
        check.current = null;
        call.current?.close();
        setState(initial);
    }, []);

    useLayoutEffect(() => {
        const leave = () => call.current?.close('background');
        const hidden = () => { if (document.hidden) leave(); };
        const disconnected = () => call.current?.close('connection');
        window.addEventListener('pagehide', leave);
        window.addEventListener('offline', disconnected);
        document.addEventListener('visibilitychange', hidden);
        return () => {
            window.removeEventListener('pagehide', leave);
            window.removeEventListener('offline', disconnected);
            document.removeEventListener('visibilitychange', hidden);
            check.current?.abort();
            check.current = null;
            const session = call.current;
            call.current = null;
            session?.close();
        };
    }, [scene.id]);

    useLayoutEffect(() => { call.current?.setPace(thinkTime); }, [thinkTime]);

    async function explore() {
        if (call.current || check.current) return;
        if (!navigator.onLine) return setState({ ...initial, phase: 'offline' });
        if (typeof RTCPeerConnection !== 'function' || !navigator.mediaDevices?.getUserMedia ||
            typeof Audio !== 'function') return setState({ ...initial, phase: 'unsupported' });
        setState({ ...initial, phase: 'checking' });
        const controller = new AbortController();
        check.current = controller;
        const timer = setTimeout(() => controller.abort(), 6500);
        let phase = 'offline';
        try {
            phase = await provider.voiceAvailable(controller.signal) ? 'ready' : 'disabled';
        } catch { /* A local or offline build can still run the guided activity. */ }
        clearTimeout(timer);
        if (check.current !== controller) return;
        check.current = null;
        setState({ ...initial, phase });
    }

    function start(code) {
        if (call.current || state.phase !== 'ready') return;
        stopExample();
        setState({ ...initial, phase: 'invitation' });
        const session = provider.createVoiceSession({
            sceneId: scene.id, readingLevel: readingProfile(libraryPreferences).id, thinkTime,
            invoke: sceneTools(scene, { scheduleWord, finishVoiceScene }),
            update: patch => { if (call.current === session) update(patch); },
            onClose: problem => {
                if (call.current !== session) return;
                call.current = null;
                setState({ ...initial, phase: problem ? 'ready' : 'idle', problem });
            }
        });
        call.current = session;
        session.start(code);
    }

    const point = useCallback(item => {
        if (scene.items.includes(item)) call.current?.point(item);
    }, [scene]);

    return {
        ...state, start, close, explore, point,
        busy: ['invitation', 'microphone', 'connecting', 'active'].includes(state.phase),
        toggleMute: () => call.current?.mute(!state.muted),
        interrupt: () => call.current?.interrupt(),
        resume: () => call.current?.play()
    };
}
