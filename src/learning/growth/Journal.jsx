import { useId, useState } from 'react';
import { stopExample } from '../courseAudio';
import { ArrowRight, BookOpen, Check, ChevronDown, Footprints, LockKeyhole, RotateCcw, Sticker, Trees } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Line, Listen } from '../Elements';
import { stages, growth, situationHandled } from '../model';
import { useLearner } from '../useLearner';
import { Character } from '../world/Avatar';
import { canVisitScene, characterAt, sceneCount, sceneTrail, stageScenes, turnsPerScene } from './steps';
import { growthScene } from './content';
import { wordHistory } from './wordHistory';
import Postcard from './Postcard';
import FirstReports from './FirstReports';

export function Example({text,meaning,slow=false,disabled=false}) {
    return <div className="kite-example">
        <p><Line>{text}</Line></p>
        <div className="ll-row"><Listen compact text={text} disabled={disabled}/>
            {slow && <Listen compact slow text={text} disabled={disabled}/>}</div>
        {meaning && <p className="ll-subtle">{meaning}</p>}
    </div>;
}

function Compare({options,disabled}) {
    const id=useId();
    const [expanded,setExpanded]=useState(false);
    function toggle() {
        if (expanded) stopExample();
        setExpanded(!expanded);
    }
    return <div className="kite-compare">
        <button type="button" className="ll-link" onClick={toggle} aria-controls={id} aria-expanded={expanded}>
            {options.length===1?'Another way to say it':'Other ways to say it'} <ChevronDown size={16}/>
        </button>
        <div id={id} hidden={!expanded}>
            {expanded && options.map(way=><div key={way.text} className="kite-wording">
                <Example text={way.text} slow disabled={disabled}/>
                <p>{way.note}</p>
            </div>)}
        </div>
    </div>;
}

export function ModelLine({turn,matched,slow=false,disabled=false}) {
    const others=turn.wordings?.filter(way=>way!==matched);
    return <>
        {matched && <div className="kite-wording kite-matched">
            <span className="ll-label">Your wording</span>
            <Example text={matched.text} slow disabled={disabled}/>
        </div>}
        {matched && <span className="ll-label">Story version</span>}
        <Example text={turn.text ?? turn.answer} meaning={turn.meaning} slow={slow} disabled={disabled}/>
        {matched && <p className="kite-difference">{matched.note}</p>}
        {others?.length>0 && <Compare options={others} disabled={disabled}/>}
    </>;
}

export function NextStop() {
    const {profile,course}=useLearner();
    const stage=stages[profile.highest];
    const {trail,perUnit,ready}=growth(profile);
    if(!profile.highest) return <Link className="ll-btn" to="/">Play first words <ArrowRight size={18}/></Link>;
    if (trail.current) return <Link className="ll-btn" to={'/grow/'+trail.current.id}>
        {sceneCount(profile,trail.current.id)?'Resume':'Play'} · {trail.current.title} <ArrowRight size={18}/>
    </Link>;
    const unit=!ready && course.units.find(unit=>unit.level===stage.level && !situationHandled(perUnit[unit.id]));
    if(unit) return <Link className="ll-btn" to={'/mission/'+unit.id}>Local mission · {unit.title} <ArrowRight size={18}/></Link>;
    return <Link className="ll-btn" to="/">Explore the town <ArrowRight size={18}/></Link>;
}

function Reflection({scene,count}) {
    const {lang,profile}=useLearner();
    const {turns,focus,close}=growthScene(lang,scene.id);
    const helped=profile.growing[scene.id].help.filter(i=>i<count).length;
    return <details className="kite-review">
        <summary><BookOpen size={16}/> Look back · {count} {count===1?'line':'lines'} <ChevronDown size={16}/></summary>
        <p className="ll-subtle">{focus}</p>
        {turns.slice(0,count).map((t,index)=><div key={index}>
            <span className="ll-label">{['Heard or read','Chose a reply','Built a line','Used it again'][index]}</span>
            <ModelLine turn={t}/>
        </div>)}
        {count===turnsPerScene && <div>
            <span className="ll-label">How it ended</span>
            <Example text={close[0]} meaning={close[1]}/>
        </div>}
        <p className="ll-subtle">{helped ? helped+' of these turns used a prompt, transcript, word bank on the last turn or retry. ' : ''}
            These are the story models. Your own words and recordings stay out of the journal.</p>
    </details>;
}

function SceneRow({scene}) {
    const {profile}=useLearner();
    const count=sceneCount(profile,scene.id);
    const finished=count===turnsPerScene;
    const locked=!canVisitScene(profile,scene);
    return <li className="kite-entry">
        <div>
            <span className="ll-label">{scene.age} · {scene.action}</span>
            <h3>{scene.title}</h3>
            <p>{scene.skill}</p>
            {count>0 && <Reflection scene={scene} count={count}/>}
        </div>
        {locked?<span className="kite-lock"><LockKeyhole size={15}/> Locked</span>:
            <Link to={'/grow/'+scene.id} className={'ll-btn'+(finished?' secondary':'')}>
                {finished?<><RotateCcw size={16}/> Replay</>:count ? <>Resume · {count+1}/{turnsPerScene}</>:<>Play <ArrowRight size={16}/></>}
                <span className="kite-sr"> {scene.title}</span>
            </Link>}
    </li>;
}

function Chapter({stage}) {
    const {profile}=useLearner();
    const {list,finished}=sceneTrail(profile,stage);
    const current=profile.highest===stage;
    const hero=characterAt(profile,stage);
    const title=stage===1?'Early childhood':stages[stage].name;
    return <details className="ll-panel kite-chapter" open={current}>
        <summary>
            <div className="ll-portrait"><Character stage={hero.stage} fraction={hero.fraction} portrait/></div>
            <div><span className="ll-label">{stages[stage].place}{current?' · Here now':''}</span><h2>{title}</h2></div>
            <span className="kite-chapter-count">
                {stage>profile.highest?<LockKeyhole size={16} aria-label="Locked"/>:
                    finished===list.length?<Check aria-label="Complete" size={18}/>:finished+' / '+list.length}
            </span>
            <ChevronDown size={19}/>
        </summary>
        <ol>{list.map(scene=><SceneRow key={scene.id} scene={scene}/>)}</ol>
    </details>;
}

function GrowingWords() {
    const {lang,profile}=useLearner();
    const groups=wordHistory(lang,profile);
    if(!groups.length) return null;
    return <details className="ll-panel kite-word-history">
        <summary><BookOpen size={22}/> How familiar words grow <ChevronDown size={18}/></summary>
        <p>Try saying each line before you open it. Compare the examples you met at different ages in the story.</p>
        {groups.map(group=><section key={group.id}>
            <h2>{group.name}</h2>
            <ol>
                {group.examples.map(example=><li key={example.key}>
                    <div className="kite-word-age">
                        <Character stage={example.stage} fraction={example.fraction}/>
                        <div><span className="ll-label">{example.age}</span>
                            <p className="ll-subtle">{example.kind}</p></div>
                    </div>
                    <p>{example.prompt}</p>
                    <details>
                        <summary>
                            <span className="kite-show">Show model</span><span className="kite-hide">Hide model</span>
                            <span className="kite-sr"> · {example.prompt}</span><ChevronDown size={16}/>
                        </summary>
                        <Example text={example.text} meaning={example.meaning}/>
                    </details>
                </li>)}
            </ol>
            {group.note && <p>{group.note}</p>}
        </section>)}
    </details>;
}

function FirstWords() {
    const {profile,course}=useLearner();
    const first=course.first.filter(item=>profile.records[item.id]?.solved);
    return <details className="ll-panel kite-chapter" open={!profile.highest}>
        <summary>
            <div className="ll-portrait"><Character stage={0} portrait/></div>
            <div><span className="ll-label">Home · 8–12 months</span><h2>Baby</h2></div>
            <span className="kite-chapter-count">{first.length} words</span><ChevronDown size={19}/>
        </summary>
        <div className="kite-entry">
            <div><span className="ll-label">Reach · Crawl · Pull up to stand</span>
                <h3>Familiar things</h3>
                <p>Match a word with a picture. Five different matches open the bakery.</p>
                {first.length>0 && <details className="kite-review">
                    <summary><BookOpen size={16}/> Words recognised <ChevronDown size={16}/></summary>
                    {first.map(item=><Example text={item.answer} key={item.id} meaning={item.meaning}/>)}
                </details>}
            </div>
            <Link to={profile.position?'/map':'/'} className="ll-btn secondary">{profile.position?'Find Home':'Playroom'} <ArrowRight size={17}/></Link>
        </div>
    </details>;
}

export default function Journal({missing=false}) {
    const {profile,language}=useLearner();
    const hero=characterAt(profile);
    const {trail,count,goal,ready}=growth(profile);
    return <div className="kite-journal">
        <div className="ll-heading">
            <div><span className="ll-kicker"><Footprints size={17}/> {language.name} · The red kite</span><h1>Growth journal</h1></div>
            <Link to="/" className="ll-link">My world <ArrowRight size={17}/></Link>
        </div>
        {missing && <p role="status">That scene is missing. Pick a scene below.</p>}
        <section className="ll-panel kite-current">
            <Postcard hero={hero} scene={trail?.current?.id} steps={2}/>
            <div className="kite-bio">
                <span className="ll-label">Your character · {hero.age}</span>
                <h2>{hero.name} · {hero.action}</h2>
                <p>{!trail?'Your family is waiting at the bakery. Find five different things before your first outing.':
                    ready?'The kite has passed to a new pair of hands. Revisit any chapter to see where it all began.':
                        'Grow up with Lina. Finish the scenes here and handle the local missions to reach the next part of your story.'}</p>
                {trail && <p className="kite-counts">{trail.finished} of {trail.list.length} scenes · {Math.min(goal,count)} of {goal} local missions</p>}
                <div className="ll-row">
                    <NextStop/>
                    <Link to="/grow/moves" className="ll-link"><Footprints size={17}/> Play in the park</Link>
                    <Link to="/stickers" className="ll-link"><Sticker size={17}/> Lina’s sticker book</Link>
                    <Link to="/garden" className="ll-link"><Trees size={17}/> Hide and seek</Link>
                </div>
            </div>
        </section>
        <div className="kite-about">
            <h2>How you grow</h2>
            <p>Listen or read, reply, put words together, then use them again. You can revise each turn. The journal remembers completed turns for {language.name}.</p>
            <details>
                <summary>What do the ages mean? <ChevronDown size={16}/></summary>
                <p>The ages follow one fictional character. Children vary widely. Multilingual children may use different words in different settings.</p>
                <FirstReports/>
                <p>Older chapters add school, friends, work and mentoring. These are story choices. Practising an adult role tells us nothing about your age. Choose any difficulty in <Link to="/practice">Practice</Link>.</p>
                <p>Local missions test another side of learning. Solve four different tasks in a situation without hints, including a reply and one where you produce language. Story scenes and movement don’t count toward skill estimates.</p>
                <Link to="/evidence" className="ll-link">How practice works <ArrowRight size={16}/></Link>
            </details>
        </div>
        <GrowingWords/>
        <FirstWords/>
        {stageScenes.map((_,stage)=>stage>0 && <Chapter key={stage} stage={stage}/>)}
    </div>;
}
