import { useState } from 'react';
import { useTranscript } from './useTranscript';

// Compatibility with the first French activities. All dictation controls
// use the same timeout, cancellation and final-result checks.
export default function useSpeechRecognition(lang = 'fr-FR') {
    const [transcript,setTranscript] = useState('');
    const { listening, start, cancel, supported, problem } = useTranscript(lang,setTranscript);
    return {
        isListening: listening,
        transcript,
        startListening: start,
        stopListening: cancel,
        error: supported ? problem || null : 'Speech Recognition Not Supported',
        resetTranscript: () => setTranscript('')
    };
}
