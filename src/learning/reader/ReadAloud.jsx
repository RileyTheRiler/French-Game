import { useState } from 'react';
import { Square, Turtle, Volume2 } from 'lucide-react';
import { playExample, stopExample } from '../courseAudio';
import { readingPages } from './passage';

// Pasted words stay on the device. The audio library checks its installed
// packs and may fall back only to a voice the browser identifies as local.
export default function ReadAloud({ text, lang, local, word=false }) {
    const [state,show]=useState('');
    const active=state==='normal' || state==='slow';
    function play(slow) {
        stopExample();
        // Shorter requests also avoid a browser stopping partway through
        // a long reading. Keep a recorded course passage in one piece.
        const lines=local?readingPages(text,165).filter(line=>line.trim()):[text];
        function read(index) {
            show(slow?'slow':'normal');
            playExample(lines[index],lang,{
                offlineOnly:local, rate:slow ? .62 : .92,
                onStop:()=>show(''),
                onEnd:()=>{ if (index+1<lines.length) read(index+1); },
                onError:()=>show('unavailable')
            });
        }
        if (lines.length) read(0);
    }
    return <div className="rp-audio">
        <button type="button" className="ll-btn secondary" onClick={()=>play(false)}>
            <Volume2 size={18}/>{word?'Hear the word':'Listen to page'}
        </button>
        {!word && <button type="button" className="ll-btn secondary" onClick={()=>play(true)}>
            <Turtle size={18}/>Listen slowly
        </button>}
        {active && <button type="button" className="ll-link" onClick={stopExample}>
            <Square size={16}/>Stop
        </button>}
        {state==='unavailable' && <p role="status">{local?
            'No audio for this text on this device. Install a voice for this language to hear more. You can still inspect the letters.':
            'This recording is unavailable. Try again online or save the audio in Sounds.'}</p>}
    </div>;
}
