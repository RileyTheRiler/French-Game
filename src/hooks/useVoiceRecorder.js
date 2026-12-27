import { stopExample } from '../learning/courseAudio';
import { useCallback, useEffect, useRef, useState } from 'react';

// Captures a single short take. Audio stays in memory and is discarded on navigation.
export function useVoiceRecorder() {
    const active = useRef(null);
    const [clip, setClip] = useState('');
    const [status, setStatus] = useState('idle');
    const [error, setError] = useState('');

    const release = useCallback(() => {
        const take = active.current;
        active.current = null;
        if (!take) return;
        clearTimeout(take.timer);
        if (take.recorder?.state === 'recording') take.recorder.stop();
        take.stream?.getTracks().forEach(track => track.stop());
    }, []);

    useEffect(() => release, [release]);
    useEffect(() => () => { if (clip) URL.revokeObjectURL(clip); }, [clip]);

    function reset() {
        release();
        setClip('');
        setStatus('idle');
        setError('');
    }

    function stop() {
        const take = active.current;
        if (take?.recorder?.state === 'recording') {
            clearTimeout(take.timer);
            take.recorder.stop();
            take.stream.getTracks().forEach(track => track.stop());
            setStatus('saving');
        }
    }

    async function start() {
        reset();
        stopExample();
        if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
            setError('Recording is unavailable here. Repeat aloud and compare with the example.');
            return;
        }
        const take = {};
        active.current = take;
        setStatus('requesting');
        const fail = () => {
            if (active.current !== take) return;
            release();
            setStatus('idle');
            setError('Could not record. Check microphone access or practise aloud without recording.');
        };
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            if (active.current !== take) {
                stream.getTracks().forEach(track => track.stop());
                return;
            }
            take.stream = stream;
            const recorder = new MediaRecorder(stream);
            take.recorder = recorder;
            const chunks = [];
            recorder.ondataavailable = event => { if (event.data.size) chunks.push(event.data); };
            recorder.onerror = fail;
            recorder.onstop = () => {
                if (active.current !== take) return;
                if (!chunks.length) return fail();
                release();
                setClip(URL.createObjectURL(new Blob(chunks, { type: recorder.mimeType || chunks[0].type })));
                setStatus('ready');
            };
            recorder.start();
            setStatus('recording');
            take.timer = setTimeout(stop, 30000);
        } catch { fail(); }
    }

    return { clip, error, status, start, stop, reset, recording: status === 'recording' };
}
