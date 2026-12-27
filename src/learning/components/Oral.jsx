import { useState } from 'react';
import { AudioLines, BookOpen, Check, Mic, Square } from 'lucide-react';
import { useVoiceRecorder } from '../../hooks/useVoiceRecorder';
import { Line, Listen } from '../Elements';
import { Options } from './Input';

export function Listening({ item, submit, assist }) {
    const [failed, setFailed] = useState(false);
    const [played, setPlayed] = useState(false);
    const [shown, setShown] = useState(false);
    const play = () => { setPlayed(true); setFailed(false); };
    const fail = () => setFailed(true);
    const reveal = () => { assist(); setShown(true); };
    return <>
        <div className="ll-listening">
            <AudioLines size={38}/>
            <div className="ll-row">
                <Listen text={item.text} onPlay={play} unavailable={fail} />
                <Listen text={item.text} onPlay={play} unavailable={fail} slow/>
            </div>
            {failed && <p role="status" className="ll-subtle">No audio? Enable a voice on your device, or use the transcript for guided practice.</p>}
            {shown ? <p className="ll-passage"><Line>{item.text}</Line></p> :
                <button className="ll-link" type="button" onClick={reveal}><BookOpen size={18}/> Read transcript · guided</button>}
        </div>
        <h2>{item.prompt}</h2>
        {(played && !failed || shown) && <Options options={item.options} submit={submit}/>}
    </>;
}

export function Speaking({ item, submit }) {
    const { clip, start, stop, error, status, recording, reset } = useVoiceRecorder();
    const pending = status==='requesting' || status==='saving';
    return <>
        <h2>{item.prompt}</h2>
        <p className="ll-passage"><Line>{item.text}</Line></p>
        <p>{item.meaning}</p>
        <div className="ll-row">
            <Listen text={item.text} disabled={pending||recording}/>
            <Listen text={item.text} slow disabled={pending||recording}/>
            {recording ? <button type="button" className="ll-btn ll-stop" onClick={stop}><Square size={18}/> Stop recording</button> :
                pending ? <button type="button" className="ll-btn secondary" onClick={reset}>Cancel recording</button> :
                    <button type="button" className="ll-btn" onClick={start}><Mic size={18}/>{clip ? 'Record again' : 'Record'}</button>}
        </div>
        <p className="ll-subtle" role="status">{error || (recording ? 'Recording for up to 30 seconds…' : pending ? 'Waiting for the microphone…' :
            'Optional recording stays on this device and disappears on the next card. You can also practise aloud without a microphone.')}</p>
        {clip && <audio aria-label="Your recording" src={clip} controls/>}
        <p>Compare your vowel sounds, rhythm and pauses with the model. Tap a word to check its sounds, then try saying the whole phrase smoothly.</p>
        <button type="button" className="ll-btn" disabled={recording || pending} onClick={() => submit(null, 'self')}>
            <Check size={18}/> I practised aloud
        </button>
    </>;
}
