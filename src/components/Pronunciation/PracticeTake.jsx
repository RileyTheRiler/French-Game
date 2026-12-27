import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Mic, Square, Turtle, Volume2 } from 'lucide-react';
import { useVoiceRecorder } from '../../hooks/useVoiceRecorder';
import { useTranscript } from '../../hooks/useTranscript';
import { playExample, stopExample } from '../../learning/courseAudio';
import { normalize } from '../../learning/model';
import Words from '../../pronunciation/Words';
import { Button } from '../ui/Button';
import AudioVisualizer from './AudioVisualizer';
import RhythmGuide from './RhythmGuide';

export default function PracticeTake({ text, onAdvance, nextLabel='Continue', dictate=false, rhythm }) {
    const { recording, stream, clip, start, stop, status, error, reset } = useVoiceRecorder();
    const [transcript,setTranscript] = useState('');
    const [failed,setFailed] = useState(false);
    const [model,setModel] = useState(null);
    const [tempo,setTempo] = useState(1);
    const { supported, listening, problem, start:recognize, cancel } = useTranscript('fr',setTranscript);
    const own = useRef(null);
    const pending = status==='requesting'||status==='saving';
    const busy = pending || recording || listening;
    const matched = Boolean(transcript) && normalize(text)===normalize(transcript);
    useEffect(()=>()=>stopExample(),[]);

    function play(rate) {
        own.current?.pause();
        setFailed(false);
        playExample(text,'fr',{
            rate,
            onStart:seconds=>setModel({seconds,playing:true}),
            onEnd:()=>setModel(value=>({...value,playing:false})),
            onError:()=>{
                setModel(null);
                setFailed(true);
            }
        });
    }

    function record() {
        own.current?.pause();
        setModel(value=>value && {...value,playing:false});
        start();
    }

    function tryDictation() {
        own.current?.pause();
        setTranscript('');
        recognize();
    }

    return <div className="flex flex-col items-center w-full gap-4 text-center text-slate-200">
        {rhythm && <RhythmGuide beat={rhythm} model={model} clip={clip}
            tempo={tempo} setTempo={setTempo} recording={recording} disabled={busy}/>}
        <div className="flex flex-wrap gap-3 justify-center">
            <Button variant="outline" disabled={busy} onClick={()=>play(.92*tempo)}>
                <Volume2 size={20} aria-hidden="true"/> Listen
            </Button>
            {!rhythm && <Button variant="outline" disabled={busy} onClick={()=>play(.62)}>
                <Turtle size={20} aria-hidden="true"/> Slowly
            </Button>}
        </div>
        {failed && <p role="status">No model audio here. Enable sound or install a French voice on your device.</p>}
        {recording && <AudioVisualizer isListening mediaStream={stream}/>}
        {clip && <audio controls ref={own} className="w-full max-w-sm" aria-label="Your recording"
            onPlay={stopExample} src={clip}/>}
        <Button disabled={listening} onClick={pending?reset:recording?stop:record}>
            {recording?<Square size={20} aria-hidden="true"/>:<Mic size={20} aria-hidden="true"/>}
            {pending?'Cancel recording':recording?'Stop recording':clip?'Record again':'Record'}
        </Button>
        <p className="text-sm text-slate-300 max-w-md" role="status">
            {error || (recording ? 'Recording for up to 30 seconds…' : pending ? 'Waiting for your microphone…' :
                clip ? 'Play your voice and the model in turn. Your recording is discarded when you move on.' :
                    'Repeat aloud or make an optional recording. It stays on this device until you move on.')}
        </p>
        {dictate && supported && <details className="max-w-md space-y-3 w-full text-sm text-slate-200">
            <summary className="font-semibold cursor-pointer text-indigo-200 py-2">Optional browser dictation</summary>
            <p>Your browser may send speech to its recognition service. Compare the words it heard. Recognition can make mistakes and cannot measure your accent.</p>
            <Button disabled={recording||pending} variant="outline" className="mx-auto"
                onClick={listening?cancel:tryDictation}>{listening?'Cancel dictation':'Check what the browser hears'}</Button>
            <p role="status">{problem || (listening ? 'Listening…' : transcript &&
                <>{matched?'The words match.':'Try listening again.'} The browser heard “<Words>{transcript}</Words>”.</>)}</p>
        </details>}
        {onAdvance && <Button className="w-full max-w-xs" variant="success" disabled={busy}
            onClick={()=>onAdvance({matched,recorded:!!clip})}>{nextLabel} <ArrowRight size={18} aria-hidden="true"/></Button>}
    </div>;
}
