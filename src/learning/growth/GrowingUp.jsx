import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, BookOpen, Check, ChevronLeft, Ear, Footprints, KeyRound, Keyboard, Lightbulb, LockKeyhole, Puzzle, RotateCcw, Sticker } from 'lucide-react';
import { useLearner } from '../useLearner';
import { LensSwitch, Line, Listen } from '../Elements';
import { useVoiceRecorder } from '../../hooks/useVoiceRecorder';
import { Options, ResponseField, SentenceTiles } from '../components/Input';
import RecordReply from '../components/RecordReply';
import { Prop } from '../world/Props';
import { checkAnswer } from '../spelling/forms';
import { growth, recordScene, shuffle, stages } from '../model';
import { stopExample } from '../courseAudio';
import { canVisitScene, characterAt, findScene, sceneCount, stageScenes, turnsPerScene } from './steps';
import { growthScene, matchedWording } from './content';
import Journal, {Example, ModelLine, NextStop} from './Journal';
import Playground from './Playground';
import Postcard from './Postcard';
import '../session.css';
import './growing.css';

function Listening({turn,story,submit,help}) {
    const [heard,setHeard]=useState(false);
    const [read,setRead]=useState(false);
    const [pictures]=useState(()=>shuffle(turn.options));
    const speaker=useRef(null);
    const revealed=read||heard;
    useEffect(()=>{
        if(revealed) speaker.current?.closest('.kite-game')?.scrollIntoView({block:'nearest'});
    },[revealed,read]);
    const show=()=>{setRead(true);help();};
    return <>
        <div className="kite-speaker" ref={speaker}>
            <span className="ll-label"><Ear size={16}/> {story.speaker}</span>
            <div className="ll-row">
                <Listen text={turn.text} onPlay={()=>setHeard(true)} unavailable={show}/>
                <Listen text={turn.text} slow compact onPlay={()=>setHeard(true)} unavailable={show}/>
                {!read && <button type="button" className="ll-link" onClick={show}><BookOpen size={16}/> Read instead</button>}
            </div>
            {read && <p><Line>{turn.text}</Line></p>}
        </div>
        {revealed ? turn.pictures ? <div className="kite-pictures" role="group" aria-label="Choose a picture">
            {pictures.map(id=><button type="button" key={id} onClick={()=>submit(id)}
                aria-label={id==='bear'?'teddy bear':id}><Prop name={id}/></button>)}
        </div> : <Options options={turn.options} submit={submit}/> :
            <p className="ll-subtle">Listen or read to reveal the {turn.pictures?'pictures':'choices'}.</p>}
    </>;
}

function BuildLine({turn,transfer,submit,help}) {
    const [type,setType]=useState(transfer);
    function changeMode() {
        if(transfer && type) help();
        setType(!type);
    }
    return <>
        <div className="ll-row ll-spread">
            <p className="ll-subtle">{type?'Try from memory.':'Use the pieces you need.'}</p>
            <button type="button" className="ll-link" onClick={changeMode}>
                {type?<><Puzzle size={17}/> Show tiles</>:<><Keyboard size={17}/> Type instead</>}
            </button>
        </div>
        {type?<ResponseField item={turn} submit={submit}/>:
            <SentenceTiles item={turn} submit={submit}/>}
    </>;
}

function AfterScene({scene,returning}) {
    const {profile}=useLearner();
    const next=stageScenes[scene.stage][scene.index+1];
    if (returning) return <div className="kite-after">
        {next && canVisitScene(profile,next) ?
            <Link className="ll-btn" to={'/grow/'+next.id}>Next scene · {next.title} <ArrowRight size={17}/></Link>:
            <Link className="ll-btn" to="/grow">Growth journal <ArrowRight size={17}/></Link>}
    </div>;

    const {trail,ready,count,goal}=growth(profile);
    const hero=characterAt(profile);
    return <div className="kite-after">
        {profile.highest>scene.stage ? <>
            <p><strong>New stage · {hero.name}</strong> {stages[hero.stage].freedom}</p>
            <Link className="ll-btn" to="/">Explore {stages[hero.stage].place.toLowerCase()} <ArrowRight size={17}/></Link>
        </> : trail?.current ? <>
            <p><strong>{hero.age}</strong> · {hero.action}</p>
            <Link className="ll-btn" to={'/grow/'+trail.current.id}>Next scene · {trail.current.title} <ArrowRight size={17}/></Link>
        </> : <>
            <p>{ready?'You’ve passed the kite on. Every part of town is open.':
                `All kite scenes here are complete. Handle ${goal-count} more local ${goal-count===1?'mission':'missions'} to finish this chapter.`}</p>
            <NextStop/>
        </>}
    </div>;
}

function Feedback({turn,story,scene,advance,returning,last,matched}) {
    const voice=useVoiceRecorder();
    const busy=['saving','requesting','recording'].includes(voice.status);
    const heading=useRef(null);
    useEffect(()=>{
        heading.current?.focus({preventScroll:true});
        heading.current?.scrollIntoView({block:'nearest'});
    },[]);
    return <div className="kite-success">
        <h2 tabIndex={-1} ref={heading}><Check size={24}/>{last?'Scene complete':turn.kind==='listen'?'You got it':'That works'}</h2>
        <div>
            {!matched && <span className="ll-label">{turn.kind==='listen'?story.speaker:'Your line'}</span>}
            <ModelLine turn={turn} slow disabled={busy} matched={matched}/>
        </div>
        {last && <div>
            <span className="ll-label">{story.speaker} replies</span>
            <Example text={story.close[0]} meaning={story.close[1]} slow disabled={busy}/>
        </div>}
        {turn.kind==='build' && !matched && <p className="kite-tip"><Lightbulb size={19}/>{story.focus}</p>}
        {last?<><AfterScene scene={scene} returning={returning}/>
            {scene.id==='where' && <Link to="/stickers" className="ll-link"><Sticker size={17}/> Help Lina with her sticker book</Link>}
            <Link to="/grow/moves" className="ll-link"><Footprints size={17}/> Try a move in the park</Link></>:
            <button className="ll-btn" type="button" onClick={advance}>Next turn <ArrowRight size={18}/></button>}
        {turn.kind!=='listen' && <details className="kite-record" onToggle={e=>{if(!e.currentTarget.open) voice.reset();}}>
            <summary><RotateCcw size={16}/> Say it aloud</summary>
            <RecordReply voice={voice} busy={busy} playback="Compare your voice with the line above. Can you hear the word endings?"/>
        </details>}
    </div>;
}

function Turn({story,scene,index,done,finish,advance,replay,earlier}) {
    const {profile,update}=useLearner();
    const turn=story.turns[index];
    const [hint,setHint]=useState(false);
    const [feedback,setFeedback]=useState('');
    const [matched,setMatched]=useState();
    const [tries,setTries]=useState(0);
    const [helped,setHelped]=useState(false);
    const heading=useRef(null);
    const last=index===turnsPerScene-1;
    useEffect(()=>{
        if(index>0) {
            heading.current?.focus({preventScroll:true});
            heading.current?.closest('.kite-game')?.scrollIntoView({block:'nearest'});
        }
        return ()=>stopExample();
    },[index]);

    const retry=useRef(null);
    useEffect(()=>{
        if(tries) retry.current?.scrollIntoView({block:'nearest'});
    },[tries]);
    function help() {
        setHelped(true);
        // Keep support visible even if the player leaves before trying again.
        if(!replay) update(p=>recordScene(p,scene.id,index,false));
    }
    function submit(answer) {
        stopExample();
        const match=turn.kind==='build'?checkAnswer(turn,answer):turn.answer===answer?'correct':'different';
        if(match==='correct') {
            setMatched(matchedWording(turn,answer));
            if(!replay) update(p=>recordScene(p,scene.id,index,true,helped));
            finish();
        } else {
            help();
            setTries(t=>t+1);
            setFeedback(match==='accent'?'Check the accent marks. The letters match.':
                turn.kind==='listen'?'Try again. Listen for the key detail or read the line.':
                turn.kind==='reply'?'That reply has a different meaning. Check what you want to say.':
                    'That wording doesn’t match the example yet. Other phrasings can work too. Try the tiles or check the order.');
        }
    }
    if(done) return <Feedback matched={matched} scene={scene} turn={turn} story={story} advance={advance} last={last} returning={replay || earlier}/>;
    return <div className="kite-turn">
        <h2 ref={heading} tabIndex={-1}>{turn.prompt}</h2>
        {turn.kind==='listen'?<Listening turn={turn} story={story} submit={submit} help={help}/>:
            turn.kind==='reply'?<Options options={turn.options} target submit={submit}/>:
                <BuildLine turn={turn} transfer={last} submit={submit} help={help}/>}
        {feedback && <p className="kite-retry" ref={retry} key={tries} role="alert">{feedback}</p>}
        {turn.kind!=='listen' && (hint || tries>0 ? <div className="kite-tip">
            <Lightbulb size={19}/>
            <div><p>{story.focus}</p>
                {tries>=2 && turn.kind==='build' && <p>Begin with <Line>{turn.parts[0]}</Line>.</p>}
                {tries>=3 && <div><p>Hear one way to say it, then try it yourself.</p><Example text={turn.answer}/></div>}
            </div>
        </div> : <button type="button" className="ll-link" onClick={()=>{setHint(true);help();}}>
            <Lightbulb size={17}/> Get a clue
        </button>)}
        {profile.growing?.[scene.id]?.help.includes(index) && !replay && <span className="kite-sr">Guided turn</span>}
    </div>;
}

function PlayScene({scene}) {
    const {profile,lang}=useLearner();
    const story=growthScene(lang,scene.id);
    // A later starting place opens earlier scenes without marking them done.
    // The last turn can change the stage, so keep the position at entry.
    const [{start,earlier}]=useState(()=>({
        start:sceneCount(profile,scene.id), earlier:profile.highest>scene.stage
    }));
    const replay=start===turnsPerScene;
    const [index,setIndex]=useState(replay?0:start);
    const [done,setDone]=useState(false);
    const steps=index+Number(done);
    // A replay shows the character at that point in the story, without
    // changing their present-day body, badges or travel permissions.
    const hero={stage:scene.stage,fraction:(scene.index*turnsPerScene+steps)/(stageScenes[scene.stage].length*turnsPerScene)};
    function advance() {
        stopExample();
        setDone(false);
        setIndex(i=>i+1);
    }
    return <>
        <div className="kite-scene">
            <div className="ll-panel kite-place">
                <Postcard hero={hero} scene={scene.id} steps={steps}/>
                <div>
                    <span className="ll-kicker"><Footprints size={16}/>{scene.age} · {scene.action}</span>
                    <h1>{scene.title}</h1>
                    <p>{story.setting}</p>
                </div>
            </div>
            <section className="ll-panel kite-game" aria-label="Play this scene">
                <div className="kite-track">
                    <div className="ll-row ll-spread"><span className="ll-label">{replay?'Replay':'The red kite'} · {story.turns[index].label}</span>
                        <strong>{index+1} / {turnsPerScene}</strong>
                    </div>
                    <div className="ll-meter" aria-hidden="true">
                        {story.turns.map((t,i)=><span key={t.label} data-active={i<steps} data-now={!done && i===index}/>)}
                    </div>
                </div>
                <Turn key={index} scene={scene} story={story} index={index} done={done} earlier={earlier}
                    finish={()=>setDone(true)} advance={advance} replay={replay}/>
            </section>
        </div>
        <div className="kite-links">
            <p className="ll-subtle">{replay?'A replay leaves your character’s age and first attempt as they were.':
                earlier?'You’re visiting an earlier chapter. Your character keeps their current age.':
                'Story ages are fictional. You can try again and use clues. These turns don’t change your skill estimates.'}</p>
            <Link to="/" className="ll-link">My world <ArrowRight size={17}/></Link>
        </div>
    </>;
}

function Locked({scene}) {
    const {profile}=useLearner();
    return <div className="ll-panel kite-locked">
        <span className="ll-kicker"><LockKeyhole size={17}/> {scene.age} · Later in the story</span>
        <h1>{scene.title}</h1>
        <p>{scene.skill}</p>
        <p className="ll-subtle">{profile.highest?
            'Finish the earlier scenes here and the local missions to reach new places.':
            'Find five different objects in the playroom to take your first steps.'}</p>
        <NextStop/>
        <Link to="/check-in" className="ll-link"><KeyRound size={17}/> Choose a starting stage</Link>
    </div>;
}

export default function GrowingUp() {
    const {id}=useParams();
    const {profile}=useLearner();
    const scene=findScene(id);
    return <div className="kite-page">
        {scene || id==='moves' ? <><div className="ll-row ll-spread kite-navigation">
            <Link to="/grow" className="ll-link"><ChevronLeft size={17}/> Growth journal</Link>
            <LensSwitch/>
        </div>
        {id==='moves'?<Playground/>:canVisitScene(profile,scene)?<PlayScene scene={scene}/>:<Locked scene={scene}/>}</>:
            <Journal missing={!!id}/>}
    </div>;
}
