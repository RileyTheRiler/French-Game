import { useId } from 'react';
import { ChevronDown, Volume2 } from 'lucide-react';
import { spellingPattern } from './spellingPatterns';

// Keep the tiles still during previews. Only a deliberate expansion
// should bring more of the comparison into view.
function reveal({currentTarget}) {
    if (!currentTarget.open) return;
    const panel=currentTarget.closest('.sound-popover');
    if (!panel) {
        currentTarget.scrollIntoView({block:'nearest',inline:'nearest'});
        return;
    }
    const bounds=panel.getBoundingClientRect();
    const list=currentTarget.getBoundingClientRect();
    // Make room for the last row, or start at the summary if the list
    // is taller than the entire panel at the reader’s chosen text size.
    const room=list.top-bounds.top-10;
    const below=list.bottom-bounds.bottom+10;
    panel.scrollTop+=Math.max(0,Math.min(room,below));
}

export default function SpellingPattern({lang,part,play}) {
    const id=useId();
    const pattern=spellingPattern(lang,part);
    if (!pattern) return null;
    const {letters,models,note}=pattern;
    return <details className="sound-pattern" onToggle={reveal}>
        <summary>
            <span>Compare <b lang={lang}>{letters}</b> across words</span>
            <ChevronDown size={17} aria-hidden="true"/>
        </summary>
        <div className="sound-pattern-body">
            {models.map(({word,before,letters:marked,after,sounds},i)=>
                <button key={word} type="button" lang={lang} aria-label={word}
                    aria-describedby={id+i} onClick={()=>play(word)}>
                    <Volume2 size={16} aria-hidden="true"/>
                    <span>{before}<b>{marked}</b>{after}</span>
                    <span id={id+i} className="ipa" lang={sounds.length?lang+'-fonipa':'en'}>
                        {sounds.length?sounds.map(sound=>'/'+sound+'/').join(' '):'silent'}
                    </span>
                </button>
            )}
            <p>{note}</p>
        </div>
    </details>;
}
