import { Mic, Square } from 'lucide-react';
import { stopExample } from '../courseAudio';

export default function RecordReply({ voice, busy, playback='Listen to your turn. Compare the details and tone with a reply below.' }) {
    const { recording, clip, start, stop, reset, error } = voice;
    return <div className="wk-voice">
        <div className="ll-row">
            {recording ?
                <button className="ll-btn ll-stop" type="button" onClick={stop}><Square size={16}/> Stop</button> :
                busy ? <button className="ll-btn secondary" type="button" onClick={reset}>Cancel recording</button> :
                    <button className="ll-btn secondary" type="button" onClick={start}><Mic size={17}/>{clip ? 'Record again' : 'Record a reply'}</button>}
            {clip && <button className="ll-link" type="button" onClick={reset}>Discard recording</button>}
        </div>
        <p className="ll-subtle" role="status">{error || (recording ? 'Recording for up to 30 seconds…' :
            busy ? 'Waiting for the microphone…' : clip ? playback :
                'Recording is optional and stays on this device until you leave this turn.')}</p>
        {clip && <audio src={clip} aria-label="Your recorded reply" controls onPlay={stopExample}/>}
    </div>;
}
