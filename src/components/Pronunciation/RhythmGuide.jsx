import { useEffect, useState } from 'react';
import { clipSpan } from './timing';

function Measure({ clip }) {
    const [value,setValue]=useState(undefined);
    useEffect(()=>{
        const controller=new AbortController();
        function finish(duration) {
            if (!controller.signal.aborted) setValue(duration);
        }
        clipSpan(clip,controller.signal).then(finish,()=>finish(null));
        return ()=>controller.abort();
    },[clip]);
    return <span>{value===undefined?'Checking your take…':value?
        'Audible part of your take · '+value.toFixed(2)+' s':'No clear timing reading. Compare the clips by ear.'}</span>;
}

export default function RhythmGuide({ beat, model, recording, clip, tempo, setTempo, disabled }) {
    const [active,setActive]=useState(-1);
    useEffect(()=>{
        if (!recording && !model?.playing) return;
        const interval = model?.seconds ? model.seconds*1000/beat.length : 400/tempo;
        const timers = [...beat,-1].map((_,i)=>setTimeout(()=>setActive(i<beat.length?i:-1),interval*i));
        return ()=>timers.forEach(clearTimeout);
    },[beat,model,recording,tempo]);
    return <>
        <label className="flex gap-3 items-center flex-wrap justify-center">Tempo
            <input type="range" aria-label="Playback speed" min=".65" max="1.25" step=".05" value={tempo}
                disabled={disabled || !!model?.playing} onChange={e=>setTempo(Number(e.target.value))}/>
            <span>{tempo.toFixed(2)}×</span>
        </label>
        <div className="flex flex-wrap gap-1.5 justify-center" role="group" aria-label="Syllable guide">
            {beat.map((syllable,index)=><span key={index} lang="fr"
                className={'px-3 py-2 rounded-xl text-xl font-bold '+((recording || model?.playing) && index===active?
                    'bg-amber-300 text-slate-950':'bg-slate-700 text-white')}>{syllable}</span>)}
        </div>
        <div className="grid gap-2 max-w-lg text-sm text-slate-300">
            <p>Use the blocks as an even beat guide. Natural French syllables vary in length. Listen for how the word ends.</p>
            {model?.seconds && <span>Last model · {model.seconds.toFixed(2)} s</span>}
            {clip && <Measure key={clip} clip={clip}/>}
        </div>
    </>;
}
