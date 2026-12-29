import { useId, useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { Line, Listen } from '../Elements';
import { stopExample } from '../courseAudio';
import { useLearner } from '../useLearner';
import { picturePhrase } from './picturePhrases';
import './picturePhrase.css';

// The player can try a line even while the character is still pointing.
// Never feed opening, hearing or hiding the model into the learning record.
export default function PicturePhrase({object}) {
    const {lang}=useLearner();
    const [step,setStep]=useState('closed');
    const id=useId();
    const {prompt,line,meaning,note}=picturePhrase(lang,object);
    const open=step!=='closed';
    const revealed=step==='model';

    function show(which) {
        stopExample();
        setStep(which);
    }

    return <div className="picture-phrase">
        <button type="button" className="ll-link" aria-expanded={open} aria-controls={id}
            onClick={()=>show(open?'closed':'try')}>
            <MessageCircle size={18} aria-hidden="true"/> Try a phrase <ChevronDown size={17} aria-hidden="true"/>
        </button>
        <div id={id} hidden={!open}>
            <p className="phrase-cue">{prompt}</p>
            <p>Try it in your own words. No recording or score.</p>
            {open && <button type="button" className="ll-btn secondary" aria-controls={id+'-answer'} aria-expanded={revealed}
                onClick={()=>show(revealed?'try':'model')}>
                {revealed?'Hide example':'Show an example'}
            </button>}
            <div id={id+'-answer'} hidden={!revealed}>
                {revealed && <div className="phrase-model">
                    <div className="phrase-text"><Line>{line}</Line></div>
                    <p>{meaning}</p>
                    <div className="ll-row">
                        <Listen text={line}/>
                        <Listen text={line} slow/>
                    </div>
                    <p>{note}</p>
                </div>}
            </div>
        </div>
    </div>;
}
