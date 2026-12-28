import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Ear, Headphones, Mic, RotateCcw, Turtle, Volume2 } from 'lucide-react';
import { contrasts, contrastPrompt } from '../learning/data/contrasts';
import { normalize, shuffle } from '../learning/model';
import { playExample, stopExample } from '../learning/courseAudio';
import { useTranscript } from '../hooks/useTranscript';
import { useVoiceRecorder } from '../hooks/useVoiceRecorder';
import { contrastReading, makePairs, comparisonOnly, pairPrompts, pairResults } from './pairs';
import Words from './Words';
import './pairs.css';

function OralCheck({ target, lang }) {
    const { recording, clip, status, start, stop, reset, error } = useVoiceRecorder();
    const [heard,setHeard] = useState('');
    const { listening, supported, start:dictate, cancel, problem } = useTranscript(lang,setHeard);
    const pending = status==='requesting'||status==='saving';
    const success = heard && normalize(heard)===normalize(target);
    return <div className="contrast-oral">
        <h3>Say <Words lang={lang}>{target}</Words> aloud</h3>
        <p>Record a short take on this device and compare it with the word above. Leaving the pair deletes your recording.</p>
        <div className="ll-row">
            <button type="button" disabled={listening} className="ll-btn secondary"
                onClick={pending ? reset : recording ? stop : start}>
                <Mic size={18}/>{pending ? 'Cancel recording' : recording ? 'Stop recording' : clip ? 'Record again' : 'Record myself'}
            </button>
            {clip && <audio aria-label="Your pronunciation" controls src={clip}/>}
        </div>
        <span role="status">{error || (recording ? 'Recording for up to 30 seconds…' : '')}</span>
        {supported && <details>
            <summary>Optional browser dictation</summary>
            <p>The browser may send speech to its recognition service. The transcript is only a word check.</p>
            <button type="button" disabled={recording||pending} className="ll-link" onClick={listening?cancel:()=>{
                setHeard('');
                dictate();
            }}>{listening ? 'Cancel dictation' : 'Check what the browser hears'}</button>
            <p role="status">{problem || (listening ? 'Listening…' : heard && <>
                {success?'The words match.':'Try listening again.'} The browser heard “<Words lang={lang}>{heard}</Words>”.
            </>)}</p>
        </details>}
    </div>;
}

function ComparedWord({ item, target, group, lang, play }) {
    const {word,meaning}=item;
    const {ipa,before,focus,after}=contrastReading(word,group,lang);
    return <div className="contrast-example" data-target={target}>
        <div className="ll-row ll-spread">
            <button type="button" aria-haspopup="dialog" className="sound-word" lang={lang} data-pronounce={word}>
                {before}<mark>{focus}</mark>{after}
            </button>
            <button type="button" className="ll-icon" aria-label={'Play '+word} onClick={()=>play(word)}><Volume2 size={18}/></button>
        </div>
        <span className="ipa">/{ipa}/</span>
        <span>{meaning}</span>
        {target && <small><Check size={15}/> Model</small>}
    </div>;
}

function Pair({ lang, group, question, advance, last, index, voice, mixed, toggle, available }) {
    const { target, choices } = question;
    const [picked,setPicked] = useState(null);
    const [heard,setHeard] = useState(null);
    const [comparison,setComparison] = useState(null);
    const [error,setError] = useState(null);
    const [speak,setSpeak] = useState(false);
    const heading = useRef(null);
    const answer = useRef(null);
    const chosen = picked !== null;
    const prompt = heard?.model || (mixed ? voice : 'A');
    const active = comparison?.model ?? prompt;
    const currentVoice = comparison?.voice ?? heard?.voice;
    const practiceOnly = comparisonOnly({group,question});

    useEffect(()=>{
        if(index) heading.current?.focus();
        return () => stopExample();
    },[index]);

    useEffect(()=>{
        if (chosen) answer.current?.focus();
    },[chosen]);

    function play(word,slow=false,model=active) {
        setError(null);
        playExample(contrastPrompt(group,word),lang,{
            secondVoice:model==='B', rate:slow ? .62 : .92,
            onStart:(_,voice)=>{
                if(chosen) setComparison({model,voice});
                else setHeard({model,voice});
            },
            onError:()=>setError(model)
        });
    }

    return <>
        {!chosen && <div className="contrast-speakers">
            <span className="ll-kicker">{heard?.voice==='device'?'Device voice':'Voice '+prompt}</span>
            {available && <label>
                <input type="checkbox" checked={mixed} disabled={!!heard} onChange={()=>{stopExample();setError(null);toggle();}}/>
                Mix voices
            </label>}
        </div>}
        <h2 ref={heading} tabIndex={-1}>Which word do you hear?</h2>
        {group.cue && <p className="ll-subtle">Listen for the word after <Words lang={lang}>{group.cue}</Words> (“{group.cueMeaning}”).</p>}
        <div className="contrast-players ll-row">
            <button type="button" className="ll-btn" onClick={()=>play(target.word)}>
                <Headphones size={20}/>{heard||chosen?'Hear again':'Hear the word'}
            </button>
            <button type="button" className="ll-btn secondary" onClick={()=>play(target.word,true)}>
                <Turtle size={20}/> Slowly
            </button>
        </div>
        {error && <div className="ll-warning" role="status">
            {error==='B'?<>
                The second voice is unavailable.{' '}
                <button type="button" className="ll-link" onClick={()=>play(target.word,false,'A')}>Use voice A</button>
            </>:'Audio is unavailable. Check your sound settings, or compare the spellings below.'}
        </div>}
        {!chosen ? <>
            <div className="contrast-choices">
                {choices.map(item=><button key={item.word} type="button" disabled={!heard} className="contrast-option"
                    onClick={()=>{stopExample();setPicked(item);}}>
                    <strong><Words lang={lang} interactive={false}>{item.word}</Words></strong>
                    <span>{item.meaning}</span>
                </button>)}
            </div>
            <button type="button" className="ll-link" onClick={()=>{stopExample();setError(null);setPicked(false);}}>Compare without answering</button>
        </> : <>
            <p className="contrast-answer" role="status" tabIndex={-1} ref={answer}>
                {picked===false?'Listen to both words.':picked===target?'You got it!':'Listen for the difference.'}
                {' '}The model was <Words lang={lang}>{target.word}</Words>.
            </p>
            <div className="contrast-switch" role="group" aria-label="Compare the model voices">
                {['A','B'].map(model=><button type="button" key={model}
                    aria-pressed={model===active} onClick={()=>play(target.word,false,model)}>
                    <Volume2 size={17}/> Voice {model}
                </button>)}
            </div>
            {currentVoice==='device'&&<p role="status">Your device is reading the word in place of voice A.</p>}
            <div className="contrast-choices">
                {choices.map(item=><ComparedWord key={item.word} item={item} target={item===target} lang={lang}
                    play={play} group={group}/>)}
            </div>
            <p className="contrast-tip">{group.description}
                {practiceOnly && ' These vowels can sound very close in voice B, so the question uses voice A.'}
            </p>
            {speak ? <OralCheck lang={lang} target={target.word}/> :
                <button type="button" className="ll-link" onClick={()=>setSpeak(true)}><Mic size={17}/> Practise saying it</button>}
            <button type="button" className="ll-btn" onClick={()=>advance({correct:picked===false?null:picked===target,voice:heard?.voice})}>
                {last?'Finish round':'Next pair'} <ArrowRight size={18}/>
            </button>
        </>}
    </>;
}

function Round({ lang, group, restart, onComplete, mixed, toggle }) {
    const [items] = useState(()=>pairPrompts(group?makePairs(group).map(question=>({group,question})):
        shuffle(contrasts[lang]).slice(0,5).map(g=>({group:g,question:makePairs(g)[0]}))));
    const hasAlternate=items.some(item=>item.voice==='B');
    const [results,setResults] = useState([]);
    const summaryData=pairResults(results);
    const i=results.length;
    const finished=i===items.length;
    const locked = useRef(false);
    const summary = useRef(null);
    useEffect(()=>{if(finished) summary.current?.focus();},[finished]);

    function advance(response) {
        if(locked.current) return;
        const updated=[...results,response];
        if(updated.length===items.length) {
            locked.current=true;
            onComplete?.(pairResults(updated).matched);
        }
        setResults(updated);
    }
    return <div className="contrast-round">
        {finished ? <>
            <h2 ref={summary} tabIndex={-1}>Round complete</h2>
            {summaryData.answered>0&&<p>You identified {summaryData.matched} of {summaryData.answered} model words. Try the sounds in a new order.</p>}
            {summaryData.compared>0&&<p>Compared without answering · {summaryData.compared}</p>}
            {summaryData.byVoice.length>1&&<div className="contrast-breakdown">
                {summaryData.byVoice.map(row=><p key={row.voice}>
                    {row.voice==='device'?'Device voice':'Voice '+row.voice} · {row.matched} of {row.answered}
                </p>)}
            </div>}
            <p className="ll-subtle">These results describe this set of recordings. Try the same sounds in a new word or with another speaker.</p>
            {hasAlternate&&!mixed&&<button type="button" className="ll-btn secondary"
                onClick={()=>{toggle();restart();}}>Try both voices</button>}
            <button type="button" className="ll-btn" onClick={restart}><RotateCcw size={18}/> Play again</button>
        </> : <>
            <div className="ll-row ll-spread">
                <span className="ll-kicker"><Ear size={18}/>{items[i].group.title}</span>
                <strong>{i+1} / {items.length}</strong>
            </div>
            <progress aria-label="Pairs explored" max={items.length} value={i}/>
            <Pair key={i} lang={lang} group={items[i].group} index={i} question={items[i].question} advance={advance} last={i===items.length-1}
                voice={items[i].voice} mixed={mixed} toggle={toggle} available={hasAlternate}/>
        </>}
    </div>;
}

export default function ContrastGame({ lang, initial='', onComplete, mix=false }) {
    const [mixed,setMixed]=useState(mix);
    const [selection,select] = useState(initial);
    const [version,restart] = useState(0);
    const group=contrasts[lang].find(item=>item.id===selection);
    return <section className="contrast-game ll-panel" aria-label="Sound contrasts">
        <label>Sound pattern
            <select value={group?.id??''} onChange={e=>select(e.target.value)}>
                <option value="">Mixed pairs</option>
                {contrasts[lang].map(option=><option key={option.id} value={option.id}>
                    {option.title}{option.sounds.length?' · /'+option.sounds.join('/ and /')+'/':''}
                </option>)}
            </select>
        </label>
        <Round key={lang+selection+version} group={group} lang={lang} onComplete={onComplete}
            mixed={mixed} toggle={()=>setMixed(value=>!value)} restart={()=>restart(v=>v+1)}/>
        <details className="contrast-about">
            <summary>About these voices</summary>
            <p>These are synthetic recordings. Mix voices changes the speaker between questions. After a choice, tap Voice A or Voice B to hear the same word and compare both spellings.</p>
            <p>{lang==='fr'?<>Some speakers pronounce the last vowel of <Words lang="fr">pré</Words> and <Words lang="fr">prêt</Words> alike. The second voice is for comparison on the closest pairs.</>:
                'Both speakers were trained on Spanish from Spain. The recordings use Latin American sound settings. You may hear differences from local speakers.'}</p>
            <p>Voice A is the course voice. If its clip is unavailable, you may hear your device voice instead. Voice B requires the second recording.</p>
            <a className="ll-link" href="/speech-credits.txt">Speech credits</a>
        </details>
    </section>;
}
