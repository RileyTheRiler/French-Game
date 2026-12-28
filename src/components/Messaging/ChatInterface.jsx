import { useEffect, useState } from 'react';
import { ArrowRight, BookOpen, RotateCcw } from 'lucide-react';
import { useMessaging } from '../../context/MessagingContext';
import { NATIVE_SPEAKERS, CONVERSATION_STARTERS } from '../../data/nativeSpeakers';
import { scenes } from '../../data/penPals';
import { useVoiceRecorder } from '../../hooks/useVoiceRecorder';
import RecordReply from '../../learning/components/RecordReply';
import { stopExample } from '../../learning/courseAudio';
import { Draft, Screen } from '../Community/Studio';
import { SpokenForm } from '../FrenchForm';

function History({ rows,partner,back }) {
    return <Screen title="Saved exchange" back="Back to practice" onBack={back}>
        {rows.some(row=>row.source!=='scene') && <p className="st-info">
            Earlier automated chat may contain inaccurate suggestions. These messages were simulated.
        </p>}
        {rows.map((entry,i)=>{
            const user=entry.senderId==='user';
            return <article className="st-card" data-user={user} key={entry.id+'_'+i}>
                <p className="st-label">{user?'You':partner.name} · {new Date(entry.timestamp).toLocaleDateString()}</p>
                {!user && entry.source==='scene' ? <SpokenForm text={entry.text}/> :
                    <p className="st-paper" lang="fr">{entry.text}</p>}
            </article>;
        })}
    </Screen>;
}

function Exchange({ partner,turn,number,count,save,back,rows }) {
    const voice = useVoiceRecorder();
    const busy = ['saving','requesting','recording'].includes(voice.status);
    return <Screen title={scenes[partner.id].title} back="Partners" onBack={back}
        kicker={number?'Turn '+number+' of '+count:'Extra question'}>
        <p className="st-info">{partner.name} · Scripted practice · One French course voice</p>
        <div className="st-card">
            <SpokenForm text={turn.line}/>
            <p>{turn.cue}</p>
        </div>
        <div onClickCapture={event=>{
            if(event.target.closest('button'))event.currentTarget.querySelector('audio')?.pause();
        }}>
            <RecordReply voice={voice} busy={busy}/>
        </div>
        <Draft disabled={busy} saveLabel="Save reply" onSave={save} examples={turn.examples}>
            <p className="st-emphasis">Did you include what {partner.name.split(' ')[0]} needs? The next question is scripted. It cannot assess your answer.</p>
        </Draft>
        {rows.length>0 && <details>
            <summary>Earlier replies in this exchange</summary>
            {rows.map(row=><p key={row.id} className="st-paper" lang="fr">{row.text}</p>)}
        </details>}
        <p className="st-info">You can see the full history from the partner’s introduction or at the end of the scene.</p>
    </Screen>;
}

function More({ partner,ask }) {
    return <details>
        <summary>More questions to practise</summary>
        {[...partner.questions,...Object.values(CONVERSATION_STARTERS).flat()].map(line=>
            <div className="st-example" key={line}>
                <SpokenForm text={line}/>
                <button type="button" className="st-link" onClick={()=>ask(line)}>Try this question <ArrowRight size={15}/></button>
            </div>)}
    </details>;
}

export default function ChatInterface({ partnerId,onBack }) {
    const { conversations,saveReply,markAsRead }=useMessaging();
    const partner=NATIVE_SPEAKERS.find(person=>person.id===partnerId);
    const scene=scenes[partnerId];
    const rows=conversations[partnerId]??[];
    const [step,advance]=useState(-1);
    const [extra,ask]=useState(null);
    const [history,show]=useState(false);
    const [beginning,setBeginning]=useState(rows.length);
    useEffect(()=>{markAsRead(partnerId);},[partnerId,markAsRead]);
    function start() {
        setBeginning(rows.length);
        advance(0);
    }
    const turn=extra ? {line:extra,cue:'Answer the question and include a detail of your own.'} : scene.turns[step];
    if (history) return <History rows={rows} partner={partner} back={()=>show(false)}/>;
    if (turn) return <Exchange key={turn.line} partner={partner} number={extra?0:step+1} count={scene.turns.length}
        rows={rows.slice(beginning).filter(row=>row.senderId==='user')}
        turn={turn} back={onBack} save={text=>{
            saveReply(partnerId,turn.line,text);
            if(extra) { ask(null);show(true); }
            else advance(step+1);
        }}/>;
    const complete=step===scene.turns.length;
    return <Screen title={complete?'Check your exchange':scene.title} back="Partners" onBack={onBack}
        kicker={partner.name}>
        <p>{complete?scene.check:scene.goal}</p>
        {complete && rows.slice(beginning).map(row=><div key={row.id} className="st-card" data-user={row.senderId==='user'}>
            {row.senderId==='user'?<p className="st-paper" lang="fr">{row.text}</p>:<SpokenForm text={row.text}/>}
        </div>)}
        <p className="st-info">This is a fictional exchange. Each question is prewritten. Only the text you choose to save goes into this browser’s history.</p>
        <button type="button" className="st-btn" onClick={start}>
            {complete?<><RotateCcw size={17}/> Try again</>:<>Start exchange <ArrowRight size={17}/></>}
        </button>
        {rows.length>0 && <button type="button" className="st-link" onClick={()=>show(true)}><BookOpen size={18}/> Saved exchange</button>}
        <More partner={partner} ask={line=>{stopExample();setBeginning(rows.length);ask(line);}}/>
    </Screen>;
}
