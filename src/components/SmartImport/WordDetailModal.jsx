import { useLayoutEffect, useRef, useState } from 'react';
import { Save, X } from 'lucide-react';
import Words from '../../pronunciation/Words';
import { stopExample } from '../../learning/courseAudio';

const types=['noun','verb','adjective','adverb','expression','pronoun','preposition','conjunction','other'];

export default function WordDetailModal({ word, onClose, onSave }) {
    const dialog=useRef(null);
    const field=useRef(null);
    const [english,translate]=useState('');
    const [type,identify]=useState('');
    const [gender,mark]=useState('');
    useLayoutEffect(()=>{
        const modal=dialog.current;
        stopExample();
        modal.showModal();
        field.current.focus();
        return ()=>{
            stopExample();
            modal.close();
        };
    },[]);
    function save(event) {
        event.preventDefault();
        const meaning=english.trim();
        if (!meaning) return;
        onSave({french:word,english:meaning,pos:type || null,
            gender:type==='noun' && gender ? gender : null,category:'imported'});
    }
    return <dialog ref={dialog} className="rp-reader rp-modal" aria-labelledby="rp-save-title"
        data-private-reading="" data-explicit-words="" onCancel={event=>{event.preventDefault();onClose();}}>
        <form onSubmit={save}>
            <div className="rp-top">
                <h2 id="rp-save-title">Add to vocabulary</h2>
                <button type="button" className="ll-icon" aria-label="Close" onClick={onClose}><X/></button>
            </div>
            <strong className="rp-answer"><Words>{word}</Words></strong>
            <label>English meaning
                <input ref={field} required maxLength={240} autoComplete="off" spellCheck="false"
                    value={english} onChange={event=>translate(event.target.value)}/>
            </label>
            <label>Part of speech
                <select value={type} onChange={event=>{identify(event.target.value);mark('');}}>
                    <option value="">Not sure</option>
                    {types.map(name=><option key={name} value={name}>{name[0].toUpperCase()+name.slice(1)}</option>)}
                </select>
            </label>
            {type==='noun' && <label>Gender
                <select value={gender} onChange={event=>mark(event.target.value)}>
                    <option value="">Not sure</option>
                    <option value="m">Masculine</option>
                    <option value="f">Feminine</option>
                </select>
            </label>}
            <p className="rp-note">Keep this word and the details above in the French collection on this device. The passage stays out of your vocabulary.</p>
            <div className="rp-actions">
                <button type="submit" className="ll-btn" disabled={!english.trim()}><Save size={18}/>Save word</button>
                <button type="button" className="ll-link" onClick={onClose}>Cancel</button>
            </div>
        </form>
    </dialog>;
}
