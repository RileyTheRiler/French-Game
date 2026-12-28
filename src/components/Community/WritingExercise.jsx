import { useState } from 'react';
import { BookOpen, Check, ChevronRight } from 'lucide-react';
import { useCommunity } from '../../context/CommunityContext';
import { WRITING_PROMPTS } from '../../data/communityWritings';
import { SpokenForm } from '../FrenchForm';
import { Draft, Note, Screen } from './Studio';

export default function WritingExercise({ onBack }) {
    const { myWritings,submitWriting }=useCommunity();
    const [entry,setEntry]=useState(null);
    const [history,showHistory]=useState(false);
    const [saved,setSaved]=useState(false);
    function begin(prompt,text='') {
        setEntry({prompt,text});
        setSaved(false);
    }
    if (entry) {
        const {prompt,text}=entry;
        return <Screen title={prompt.title} onBack={()=>setEntry(null)} back={history?'My writing':'All prompts'} kicker={prompt.difficulty}>
            <p className="st-emphasis">{prompt.reader}</p>
            <div className="st-card">
                <SpokenForm text={prompt.prompt}/>
                <p><Note>{prompt.promptEn}</Note></p>
                <details>
                    <summary>Show sentence starters</summary>
                    {prompt.hints.map(hint=><SpokenForm text={hint} key={hint}/>)}
                </details>
            </div>
            <Draft initial={text} prompt={prompt} saveLabel="Save to my writing" onSave={draft=>{
                const result=submitWriting(draft,prompt.id);
                if (result) {
                    setSaved(true);
                    setEntry(null);
                    showHistory(true);
                }
            }}>
                <div className="st-card">
                    <p className="st-label">Read as your audience</p>
                    <p>{prompt.check}</p>
                    <details>
                        <summary>Compare with one example</summary>
                        <SpokenForm text={prompt.model}/>
                        <p className="st-info">Your version can be different. Check the details a reader would need.</p>
                    </details>
                </div>
            </Draft>
        </Screen>;
    }
    if (history) return <Screen title="My writing" onBack={()=>{showHistory(false);setSaved(false);}} back="All prompts">
        {saved && <p role="status" className="st-emphasis"><Check size={18}/> Added to your writing list.</p>}
        <p>These drafts stay in the French collection. Earlier reviews were also generated on this device.</p>
        {!myWritings.length && <p className="st-info">Choose a prompt and save a draft to see it here.</p>}
        {myWritings.map(writing=>{
            const prompt=WRITING_PROMPTS.find(row=>row.id===writing.promptId);
            return <article className="st-card" key={writing.id}>
                <p className="st-label">{prompt?.title ?? 'Earlier draft'} · {new Date(writing.submittedAt).toLocaleDateString()}</p>
                <p lang="fr" className="st-paper">{writing.text}</p>
                {prompt && <button type="button" className="st-link" onClick={()=>begin(prompt,writing.text)}>
                    Review and revise <ChevronRight size={17}/>
                </button>}
                {writing.status==='pending' && <p className="st-info">The old pending label was a simulation. Nobody is waiting to review this.</p>}
                {Array.isArray(writing.corrections) && writing.corrections.length>0 && <details>
                    <summary>Earlier automated comments</summary>
                    <p className="st-info">Some older comments marked valid phrases as errors. Use the draft review to check again.</p>
                    {writing.corrections.map((row,i)=><div key={i}>
                        {Array.isArray(row?.items) && row.items.map((item,k)=><p key={k} lang="fr">
                            {item.original} → {item.corrected} {item.explanation}
                        </p>)}
                        {typeof row?.overallComment==='string' && <p lang="fr">{row.overallComment}</p>}
                    </div>)}
                </details>}
            </article>;
        })}
    </Screen>;
    return <Screen title="Writing exercises" onBack={onBack} back="Writing menu">
        <p>Choose an audience. Try your own words first, then check a few forms and revise before saving.</p>
        <button type="button" className="st-link" onClick={()=>showHistory(true)}><BookOpen size={18}/> My writing ({myWritings.length})</button>
        {WRITING_PROMPTS.map(prompt=><button type="button" className="st-card st-pick" key={prompt.id} onClick={()=>begin(prompt)}>
            <span className="st-label">{prompt.difficulty} · {prompt.minWords}–{prompt.maxWords} words</span>
            <strong>{prompt.title} <ChevronRight size={17}/></strong>
            <span>{prompt.reader}</span>
        </button>)}
    </Screen>;
}
