import { useState } from 'react';
import { Volume2, Square } from 'lucide-react';
import { Button } from './ui/Button';
import { playExample, stopExample } from '../learning/courseAudio';

export default function ExampleAudio({ text, label, rate = 0.92, lang = 'fr', onStart, secondVoice = false }) {
    const [playing, setPlaying] = useState(false);
    const [failed, setFailed] = useState(false);
    function listen() {
        if (playing) return stopExample();
        setFailed(false);
        playExample(text, lang, { rate, secondVoice, onStart, onStop: () => setPlaying(false), onError: () => setFailed(true) });
        setPlaying(true);
    }
    return (
        <span data-lens-control className="shrink-0 flex flex-col items-end">
            <Button
                type="button"
                variant="ghost"
                size="icon"
                className="h-11 w-11 text-cyan-200"
                onClick={listen}
                aria-label={playing ? 'Stop audio' : label}
                title={playing ? 'Stop audio' : label}
            >
                {playing ? <Square size={16} /> : <Volume2 size={20} />}
            </Button>
            {failed && (
                <span className="text-xs text-amber-200 w-14" role="status">
                    Audio unavailable
                </span>
            )}
        </span>
    );
}
