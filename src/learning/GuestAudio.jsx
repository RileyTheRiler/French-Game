import {useId,useState} from 'react';
import {Line,Listen} from './Elements';

export function Heard({text}) {
    return <div className="cast-phrase"><strong><Line>{text}</Line></strong>
        <Listen compact text={text}/></div>;
}

// Playback must actually start before audio unlocks the options. Opening
// the transcript works independently, including when audio fails.
export function GuestAudio({text,ready,failed,children}) {
    const id=useId();
    const [open,show]=useState(false);
    return <>
        <div className="cast-audio">
            <Listen text={text} onPlay={ready} unavailable={failed}/>
            <Listen text={text} slow onPlay={ready} unavailable={failed}/>
            <button type="button" className="ll-link" aria-expanded={open} aria-controls={id}
                onClick={()=>{show(!open);ready();}}>
                {open?'Hide message':'Read message'}
            </button>
        </div>
        <div id={id} className="cast-transcript" hidden={!open}>
            {open&&(children || <strong><Line>{text}</Line></strong>)}
        </div>
    </>;
}
