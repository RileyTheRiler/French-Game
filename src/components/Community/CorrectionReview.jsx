import { useEffect, useRef, useState } from 'react';
import { BookOpen, Check, ChevronRight, Plus, Save, X } from 'lucide-react';
import { useCommunity } from '../../context/CommunityContext';
import { SAMPLE_SUBMISSIONS } from '../../data/communityWritings';
import { SpokenForm } from '../FrenchForm';
import Words from '../../pronunciation/Words';
import { Screen, Note } from './Studio';

function Changes({ items, remove }) {
    return items.map((item,index)=><div className="st-card" key={index}>
        <p lang="fr"><del>{item.original}</del> → {item.correction}</p>
        {item.explanation && <p>{item.explanation}</p>}
        {remove && <button className="st-link" type="button" onClick={()=>remove(index)}>
            <X size={15}/> Remove change {index+1}
        </button>}
    </div>);
}

function Model({ sample }) {
    return <section className="st-card">
        <p className="st-label">One possible revision</p>
        <SpokenForm text={sample.model}/>
        {sample.checks.map(text=><p key={text}><Note>{text}</Note></p>)}
    </section>;
}

// A read-only textarea supports touch selection but Chromium doesn't
// move its caret with Shift+Arrow. Expose both character and sentence
// selection without letting a keystroke change the practice passage.
function Passage({ text,select }) {
    const field=useRef(null);
    useEffect(()=>{
        const input=field.current;
        // A queued selection event can arrive after focus has moved to
        // the revision. It must not replace what the writer is editing.
        const chosen=()=>{
            if (document.activeElement===input) select(input.selectionStart,input.selectionEnd);
        };
        input.addEventListener('select',chosen);
        return ()=>input.removeEventListener('select',chosen);
    },[select]);
    function move(event) {
        if (event.altKey || event.metaKey || event.ctrlKey || !['ArrowLeft','ArrowRight'].includes(event.key)) return;
        event.preventDefault();
        const input=event.currentTarget;
        const left=event.key==='ArrowLeft';
        const {selectionStart:start,selectionEnd:end,selectionDirection}=input;
        const [anchor,caret]=selectionDirection==='backward' ? [end,start] : [start,end];
        const at=Math.min(text.length,Math.max(0,caret+(left?-1:1)));
        if (event.shiftKey) {
            const from=Math.min(anchor,at);
            const to=Math.max(anchor,at);
            input.setSelectionRange(from,to,at<anchor?'backward':'forward');
            select(from,to);
        } else {
            const position=start===end?at:left?start:end;
            input.setSelectionRange(position,position);
        }
    }
    return <textarea readOnly lang="fr" rows={6} ref={field} value={text} onKeyDown={move}/>;
}

function Review({ sample, finish, back }) {
    const [range, setRange]=useState(null);
    const [replacement,replace]=useState('');
    const [explanation,explain]=useState('');
    const [items,setItems]=useState([]);
    const [comment,setComment]=useState('');
    const [compare,showComparison]=useState(false);
    const original=range ? sample.text.slice(range.start,range.end) : '';

    function select(start,end) {
        const part=sample.text.slice(start,end);
        if (!part.trim()) return;
        const first=start+(part.length-part.trimStart().length);
        const last=first+part.trim().length;
        if(range?.start===first && range.end===last) return;
        setRange({start:first,end:last});
        replace(part.trim());
        explain('');
    }
    function add() {
        setItems([...items,{...range,original,correction:replacement.trim(),explanation:explanation.trim()}]);
        setRange(null);
    }

    return <Screen title={sample.promptTitle} onBack={back} back="Sample list" kicker="Sample draft">
        <p>Read {sample.authorName}’s fictional draft. Suggest a change or explain what the reader already understands.</p>
        <label className="st-input">
            <span>Original draft</span>
            <Passage text={sample.text} select={select}/>
        </label>
        <p className="st-info">Select any phrase in the draft or choose a sentence below. You can also leave a comment without changing the text.</p>
        <div className="st-row">
            {[...sample.text.matchAll(/[^.!?]+[.!?]?/g)].map((match,index)=>
                <button type="button" key={match.index} className="st-chip" onClick={()=>select(match.index,match.index+match[0].length)}>
                    Sentence {index+1}
                </button>)}
        </div>
        <details>
            <summary>Inspect the words</summary>
            <p className="st-info">This is a practice draft. It may contain errors.</p>
            <Words>{sample.text}</Words>
        </details>
        {range && <div className="st-card">
            <p lang="fr" className="st-quote">{original}</p>
            <label className="st-input">Your revision
                <textarea lang="fr" value={replacement} rows={2} onChange={event=>replace(event.target.value)}/>
            </label>
            <label className="st-input">Why change it? (optional)
                <input value={explanation} onChange={event=>explain(event.target.value)}/>
            </label>
            <div className="st-row">
                <button type="button" className="st-btn" onClick={add} disabled={!replacement.trim() || replacement.trim()===original}>
                    <Plus size={18}/> Add change
                </button>
                <button type="button" className="st-link" onClick={()=>setRange(null)}>Cancel change</button>
            </div>
        </div>}
        <Changes items={items} remove={index=>setItems(items.filter((_,i)=>i!==index))}/>
        <label className="st-input">Your comment
            <textarea value={comment} onChange={event=>setComment(event.target.value)} rows={3} maxLength={1800}/>
        </label>
        <button type="button" className="st-link" aria-expanded={compare} onClick={()=>showComparison(!compare)}>
            {compare?'Hide model':'Compare with a model'}
        </button>
        {compare && <Model sample={sample}/>}
        <p className="st-info">Only your added changes and comment go into this browser’s review history.</p>
        <button type="button" className="st-btn"
            disabled={(!items.length && !comment.trim()) || Boolean(range && replacement.trim()!==original)}
            onClick={()=>finish(sample.id,items,comment.trim())}><Save size={16}/> Save review</button>
    </Screen>;
}

export default function CorrectionReview({ onBack }) {
    const {pendingWritings,submitCorrection,myCorrections}=useCommunity();
    const [sample,choose]=useState(null);
    const [view,setView]=useState('list');
    if (sample) return <Review sample={sample} back={()=>choose(null)} finish={(id,items,comment)=>{
        if (submitCorrection(id,items,comment)) {
            choose(null);
            setView('saved');
        }
    }}/>;
    if (view!=='list') return <Screen title="My reviews" back="Sample list" onBack={()=>setView('list')}>
        {view==='saved' && <p role="status" className="st-emphasis"><Check size={18}/> Added to your review list.</p>}
        {!myCorrections.length && <p>Your reviews of sample drafts will appear here.</p>}
        {myCorrections.map(review=>{
            const example=SAMPLE_SUBMISSIONS.find(row=>row.id===review.writingId);
            return <article className="st-card" key={review.id}>
                <p className="st-label">{example?.promptTitle ?? 'Sample draft'} · {new Date(review.submittedAt).toLocaleDateString()}</p>
                <Changes items={review.items}/>
                {review.comment && <p className="st-paper">{review.comment}</p>}
                {example && <details>
                    <summary>Read the sample and compare</summary>
                    <Words>{example.text}</Words>
                    <Model sample={example}/>
                </details>}
            </article>;
        })}
    </Screen>;
    return <Screen title="Review a sample" onBack={onBack} back="Writing menu">
        <p>Some passages need a correction. For others, a comment on what works may be enough. All three are fictional.</p>
        <button type="button" className="st-link" onClick={()=>setView('history')}><BookOpen size={17}/> My reviews ({myCorrections.length})</button>
        {SAMPLE_SUBMISSIONS.map(item=><button type="button" className="st-card st-pick" key={item.id} onClick={()=>choose(item)}>
            <span className="st-label">{item.authorName} · {pendingWritings.includes(item)?'New sample':'Review again'}</span>
            <strong>{item.promptTitle}<ChevronRight size={17}/></strong>
        </button>)}
    </Screen>;
}
