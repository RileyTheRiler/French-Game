import { useEffect, useRef, useState } from 'react';
import { Check, DownloadCloud, Headphones } from 'lucide-react';
import { useLearner } from '../useLearner';
import { offlineInfo, storeSpeech } from '../courseAudio';

export default function OfflineAudio() {
    const { lang, language } = useLearner();
    const [info, setInfo] = useState(null);
    const [progress, setProgress] = useState(null);
    const [error, setError] = useState('');
    const pending = useRef();
    useEffect(() => {
        const controller = new AbortController();
        if (location.hash==='#offline-audio') document.getElementById('offline-audio')?.scrollIntoView({block:'center'});
        pending.current = controller;
        offlineInfo(lang).then(data=>{
            if (!controller.signal.aborted) setInfo(data);
        }).catch(()=>setError('Unable to check offline audio on this device.'));
        return () => controller.abort();
    }, [lang]);

    async function download() {
        const { signal } = pending.current;
        setError('');
        setProgress(0);
        try {
            await storeSpeech(lang, value => { if (!signal.aborted) setProgress(value); }, signal);
            if (signal.aborted) return;
            setInfo(await offlineInfo(lang));
        } catch {
            if (!signal.aborted) setError('Download interrupted. Check your connection and storage, then resume.');
        } finally {
            if (!signal.aborted) setProgress(null);
        }
    }

    return <section id="offline-audio" className="ll-panel ll-offline">
        <div><span className="ll-kicker"><Headphones size={16}/> On this device</span>
            <h2>Offline {language.name} audio</h2>
            <p className="ll-subtle">First words, listening passages and speaking models are included with the offline app. Save the extra word and story clips for travel.</p>
            <p className="ll-subtle">These examples use <a href="/speech-credits.txt">locally generated voices</a>. Other words use your device’s speech service when available.</p>
        </div>
        <div aria-live="polite">
            {info?.ready ? <strong className="ll-row"><Check size={18}/> Audio saved</strong> :
                info && <button type="button" className="ll-btn secondary" disabled={progress!==null} onClick={download}>
                    <DownloadCloud size={19}/>{progress!==null ? 'Saving · '+progress+'%' : (error ? 'Resume' : 'Save audio')+' · up to '+info.megabytes+' MB'}
                </button>}
            {error && <p role="status" className="ll-subtle">{error}</p>}
        </div>
    </section>;
}
