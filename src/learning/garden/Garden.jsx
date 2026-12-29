import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, ChevronDown, Footprints, Trees } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLearner } from '../useLearner';
import { Line, Listen } from '../Elements';
import { characterAt } from '../growth/steps';
import { stopExample } from '../courseAudio';
import { reveal } from '../world/playroomView';
import { startGarden, visit } from './game';
import { gardenRole } from './storyRole';
import { gardenWords } from './lines';
import GardenView from './GardenView';
import Round, { Prompt } from './Round';
import locations from './locationReports.json';
import './garden.css';

function Checklist({words,object}) {
    const {lang}=words;
    const {items,reports}=locations[lang];
    const [age,select]=useState('24');
    const [call,showCall]=useState(false);
    const sample=items[call?'mum':object];
    const first=items.point.word;
    const question=items.ask.word;
    const tally=(term,n)=><div>
        <div className="gd-count">
            <span lang={lang}><Line>{sample.word}</Line> + <Line>{term}</Line></span>
            <b>{n} of {reports[age]}</b>
        </div>
        <div className="gd-track" aria-hidden="true"><i style={{width:(100*n/reports[age])+'%'}}/></div>
    </div>;
    return <details className="gd-insight">
        <summary><BookOpen size={20}/> Why point before asking? <ChevronDown size={16}/></summary>
        <div className="gd-data">
            <div>
                <h3>A place and a question</h3>
                <p>A child can point to something before asking where it is. Compare the short word for “there” with the question “where?”</p>
                <div className="gd-words">
                    <span><Line>{words.point}</Line><Listen text={words.point} compact/></span>
                    <span><Line>{words.ask}</Line><Listen text={words.ask} compact/></span>
                </div>
                <p>Try it with the {words.name(object)}. Call Mum over and point. Then ask where it went.</p>
                <div className="gd-words">
                    <span><Line>{words.callPoint}</Line><Listen compact text={words.callPoint}/></span>
                    <span><Line>{words.callAsk}</Line><Listen compact text={words.callAsk}/></span>
                </div>
                <details className="gd-owner">
                    <summary>What if it’s yours? <ChevronDown size={16}/></summary>
                    <div className="gd-last"><Line>{words.mine(object)}</Line><Listen compact text={words.mine(object)}/></div>
                    <p>My {words.name(object)}! Try that with a different toy. This is an extra example, outside the checklist comparison.</p>
                </details>
            </div>
            <div>
                <h3>{lang==='fr'?'French in France':'Mexican Spanish'}</h3>
                <p>How many caregivers marked both words as ones their child could say?</p>
                <div className="gd-ages" role="group" aria-label="Compare words with">
                    <button type="button" aria-pressed={!call} onClick={()=>showCall(false)}>The {words.name(object)}</button>
                    <button type="button" aria-pressed={call} onClick={()=>showCall(true)}>Mum</button>
                </div>
                <div className="gd-ages" role="group" aria-label="Age in months">
                    {Object.keys(reports).map(month=><button type="button" key={month}
                        aria-pressed={month===age} onClick={()=>select(month)}>{month} months</button>)}
                </div>
                <div className="gd-pairs" aria-live="polite" aria-atomic="true">
                    {tally(first,sample.withPlace[age])}
                    {tally(question,sample.withQuestion[age])}
                </div>
            </div>
        </div>
        <p>Wordbank checklists for each age. The two words occur on the same form. We don’t know whether the child said them together. The groups can differ at each age. These counts can’t tell you your language level.</p>
        <a href="https://github.com/RileyTheRiler/French-Game/blob/main/docs/GROWTH.md" className="ll-link" target="_blank" rel="noreferrer">See the data and methods (online)</a>
    </details>;
}

function Field() {
    const {profile,language,lang}=useLearner();
    const hero={...characterAt(profile),role:gardenRole(profile)};
    const [game,setGame]=useState(()=>startGarden());
    const words=gardenWords(lang);
    const heading=useRef(null);
    const area=useRef(null);
    const active=useRef(false);
    useEffect(()=>()=>stopExample(),[]);
    useLayoutEffect(()=>{
        if (!active.current) return;
        const title=heading.current;
        const scene=area.current.querySelector('.gd-scene');
        const prompt=area.current.querySelector('.gd-turn');
        const last=area.current.querySelector('.gd-round');
        title.focus({preventScroll:true});
        const stacked=scene.getBoundingClientRect().top>=title.getBoundingClientRect().bottom;
        if (stacked) reveal(title,prompt,last);
        else reveal(title,area.current,last);
    },[game]);

    function send(event) {
        active.current=true;
        stopExample();
        setGame(visit(game,event));
    }
    function again() {
        stopExample();
        setGame(startGarden(Math.random,game.remaining));
    }
    const lina=game.phase==='direct' || game.phase==='together';
    return <div className="gd-page">
        <div className="ll-heading">
            <div>
                <Link className="ll-link" to="/"><ArrowLeft size={17}/>My world</Link>
                <h1>Hide and seek</h1>
            </div>
            <div className="gd-address"><Trees size={20}/>{language.city} · Bakery garden</div>
        </div>
        <div className="gd-game" ref={area}>
            <div className="gd-turn">
                <Prompt game={game} hero={hero} heading={heading}/>
            </div>
            <div className="gd-illustration">
                <GardenView lang={lang} words={words} game={game} send={send} hero={hero}/>
                <div className="gd-road">
                    <Footprints size={18}/>
                    <span>{game.pointing?'Point to a place. Mum will say it for you.':game.phase==='together'?'Lina found the '+words.name(game.selected)+'!':lina?'Lina is looking for the '+words.name(game.selected)+'.':
                        hero.stage===0?'Your character points. Mum helps with the search.':
                        hero.stage===1?'You and Mum are exploring together.':'You can lead the search.'}</span>
                </div>
            </div>
            <div className="gd-round">
                <Round key={game.phase} game={game} words={words} send={send} hero={hero} next={again}/>
            </div>
        </div>
        {game.phase==='together' && <Link className="ll-link" to="/picnic/kite">
            <ArrowRight size={17}/> Help Lina collect the missing kite
        </Link>}
        <Checklist words={words} object={game.selected||game.target}/>
        <div className="gd-footer">
            <p>Play as a family at any story age. This game leaves your story and practice level unchanged.</p>
            <Link className="ll-link" to="/grow">Growth journal <BookOpen size={17}/></Link>
        </div>
    </div>;
}

export default function Garden() {
    const {lang}=useLearner();
    return <Field key={lang}/>;
}
