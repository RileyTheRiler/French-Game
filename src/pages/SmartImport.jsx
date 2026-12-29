import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useVocabulary } from '../context/VocabularyContext';
import WordDetailModal from '../components/SmartImport/WordDetailModal';
import Reader from '../learning/reader/Reader';
import { courses } from '../learning/course';
import { saveWarning } from '../utils/legacyStorage';

export default function SmartImport() {
    const { vocabulary, addCustomWord }=useVocabulary();
    const [word,select]=useState('');
    const [added,confirm]=useState('');
    const [warning,warn]=useState(false);
    // Saving removes the opener from the DOM. The native dialog
    // can restore it only on dismissal without saving.
    const selection=useRef(null);
    useLayoutEffect(()=>{
        if (added) selection.current?.focus();
    },[added]);
    useEffect(()=>{
        const failed=()=>warn(true);
        window.addEventListener(saveWarning,failed);
        return ()=>window.removeEventListener(saveWarning,failed);
    },[]);
    const collection=useMemo(()=>({
        vocabulary,selection,added,
        add:select,
        notice:added && <p role="status" className="rp-note">
            {warning?'The browser reported a storage problem. Your new word may be temporary.':
                'Word added to your French list.'}
        </p>
    }),[vocabulary,added,warning]);

    function save(entry) {
        addCustomWord(entry);
        confirm(entry.french);
        select('');
    }
    return <main className="ll-app rp-collection" id="main-content" tabIndex={-1}>
        <Reader course={courses.fr} collection={collection}/>
        {word && <WordDetailModal word={word} onClose={()=>select('')} onSave={save}/>}
    </main>;
}
