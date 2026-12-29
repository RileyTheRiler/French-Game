import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { stopExample } from '../learning/courseAudio';

const error = 'Dictation is unavailable. Check your microphone or practise by listening and repeating.';

function abort(take) {
    if (!take) return;
    clearTimeout(take.timer);
    try {
        if (typeof take.engine.abort === 'function') take.engine.abort();
        else take.engine.stop?.();
    } catch {
        // Some browsers throw if permission was denied or capture already ended.
        // The take is detached before abort so any queued events are harmless.
    }
}

// Browser dictation is optional and may send speech to a remote service.
// Each explicit request owns one engine. Never open a second mic stream.
export function useTranscript(lang, onResult, onFailure) {
    const Speech = window.SpeechRecognition || window.webkitSpeechRecognition;
    const locale = lang==='es' ? 'es-MX' : lang==='fr' ? 'fr-FR' : lang;
    const recognition = useRef(null);
    const [listening,setListening] = useState(false);
    const [problem,setProblem] = useState('');

    const cancel = useCallback(() => {
        const take = recognition.current;
        recognition.current = null;
        abort(take);
        setListening(false);
        setProblem('');
    },[]);

    useLayoutEffect(() => cancel,[cancel,locale]);

    function start() {
        if (!Speech || recognition.current) return;
        stopExample();
        setProblem('');

        const take = {};
        recognition.current = take;
        function finish(text) {
            if (recognition.current!==take) return;
            recognition.current = null;
            clearTimeout(take.timer);
            setListening(false);
            if (text) {
                onResult(text);
            } else {
                setProblem(error);
                onFailure?.();
            }
        }

        try {
            const engine = new Speech();
            take.engine = engine;
            engine.lang = locale;
            engine.continuous = false;
            engine.interimResults = false;
            engine.maxAlternatives = 1;
            engine.onresult = event => {
                const result = event.results?.[event.resultIndex ?? 0];
                if (result?.isFinal === false) return;
                finish(result?.[0]?.transcript?.trim());
            };
            engine.onend = engine.onerror = () => finish('');
            setListening(true);
            take.timer = setTimeout(() => {
                finish('');
                abort(take);
            },15000);
            engine.start();
        } catch {
            finish('');
        }
    }

    return { supported:Boolean(Speech), listening, start, cancel, problem };
}
