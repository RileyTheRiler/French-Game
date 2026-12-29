import { useLayoutEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProgress } from '../context/ProgressContext';

// Only show an offer when requested by the caller. A missed answer or
// slow response does not establish that the learner feels tired.
export default function SmartBreakModal() {
    const navigate = useNavigate();
    const { cognitiveStats, updateCognitiveState } = useProgress();
    const dialog = useRef(null);
    const open = cognitiveStats.smartBreakSuggested;

    useLayoutEffect(() => {
        if (!open) return;
        const element = dialog.current;
        element.showModal();
        return () => element.close();
    },[open]);

    if (!open) return null;
    function dismiss() {
        updateCognitiveState({ smartBreakSuggested:false });
    }

    return <dialog ref={dialog} aria-labelledby="break-title" onCancel={dismiss}
        className="m-auto max-w-md rounded-2xl bg-slate-900 p-6 text-slate-100 backdrop:bg-black/80">
        <h2 id="break-title" className="text-xl font-bold">Take a moment</h2>
        <p className="my-4">Rest here for as long as you like, keep practising or switch to a listening activity.</p>
        <div className="flex flex-wrap gap-3">
            <button className="min-h-11 rounded-xl bg-teal-200 px-4 py-2 font-bold text-slate-950"
                type="button" onClick={dismiss}>Keep practising</button>
            <button className="min-h-11 rounded-xl border border-slate-400 px-4 py-2"
                type="button" onClick={() => {
                    dismiss();
                    navigate('/learn/podcast');
                }}>Switch to listening</button>
        </div>
    </dialog>;
}
