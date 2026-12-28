import { useId, useState } from 'react';
import { ChevronDown, MessageCircle, Volume2 } from 'lucide-react';
import { Line, Listen } from '../Elements';
import { ModelLine } from '../lessons/Shared';
import { stopExample } from '../courseAudio';

export function Message({ item, expanded, reveal }) {
    if (!item.spoken) return <ModelLine text={item.example}/>;
    const [before,after] = item.example.split(item.term);
    return <div className="fu-message">
        <p className="ll-kicker"><MessageCircle size={16}/> Written message</p>
        <p className="fu-chat" lang="fr">
            <Line>{before}</Line>
            {expanded ? <strong>{item.term}</strong> :
                <button className="fu-code" type="button" onClick={reveal}
                    aria-label={'Expand '+item.term+' for a hint'}>{item.term}</button>}
            <Line>{after}</Line>
        </p>
        {expanded ? <>
            <p className="ll-kicker"><Volume2 size={16}/> Said in full</p>
            <ModelLine text={item.spoken}/>
        </> : <button className="ll-link" type="button" onClick={reveal}>Show full phrase · Hint</button>}
    </div>;
}

export function WordCard({ item, group }) {
    const [open, setOpen] = useState(false);
    const id = useId();
    return <article className="ll-panel fu-card" aria-label={item.term}>
        <p className="ll-kicker">{group}</p>
        <div className="fu-title">
            <h3>{item.spoken ? <span lang="fr">{item.term}</span> : <Line>{item.term}</Line>}</h3>
            {!item.spoken && <Listen text={item.term} compact/>}
        </div>
        <p className="ll-subtle">{item.meaning}</p>
        <button type="button" className="ll-link" aria-expanded={open} aria-controls={id} onClick={()=>{
            stopExample();
            setOpen(!open);
        }}>{open ? 'Close example' : 'See in context'} <ChevronDown size={17}/></button>
        <div id={id} hidden={!open}>
            {open && <>
                <p>{item.scene}</p>
                <div className="gl-models"><Message item={item} expanded/></div>
                <p className="ll-label">{item.spoken ? 'In full' : 'Similar meaning'}</p>
                <ModelLine text={item.standard}/>
                <p className="ll-subtle">{item.note}</p>
            </>}
        </div>
    </article>;
}
