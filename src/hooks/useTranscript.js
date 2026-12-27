import { useEffect, useRef, useState } from 'react';
import { stopExample } from '../learning/courseAudio';

// Optional dictation uses the browser's speech service, which may be remote.
// Do not open a second getUserMedia stream for speech recognition.
export function useTranscript(lang, onResult) {
    const Speech = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = useRef(null);
    const [listening,setListening] = useState(false);
    const [problem,setProblem] = useState('');

    useEffect(()=>() => {
        const current = recognition.current;
        recognition.current = null;
        if (current) {
            clearTimeout(current.timer);
            current.engine.abort();
        }
    },[]);

    function cancel() {
        const current = recognition.current;
        if (!current) return;
        recognition.current = null;
        clearTimeout(current.timer);
        setListening(false);
        current.engine.abort();
    }

    function start() {
        if (!Speech || recognition.current) return;
        stopExample();
        setProblem('');
        const error = 'Dictation is unavailable. Check your microphone or practise by listening and repeating.';
        let engine;
        try { engine = new Speech(); } catch { setProblem(error); return; }
        const take = {engine};
        recognition.current = take;

        function finish(text) {
            if (recognition.current!==take) return;
            recognition.current = null;
            clearTimeout(take.timer);
            setListening(false);
            if (text) onResult(text);
            else setProblem(error);
        }

        engine.lang = lang==='es' ? 'es-MX' : 'fr-FR';
        engine.continuous = false;
        engine.interimResults = false;
        engine.maxAlternatives = 1;
        engine.onresult = event => finish(event.results?.[0]?.[0]?.transcript?.trim());
        engine.onend = engine.onerror = () => finish('');
        setListening(true);
        take.timer = setTimeout(()=>{
            finish('');
            engine.abort();
        },15000);
        try { engine.start(); } catch { finish(''); }
    }

    return { supported:Boolean(Speech), listening, start, cancel, problem };
}
