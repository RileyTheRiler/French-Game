import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, BookOpen, ChevronLeft, Compass, MessageCircle, Search, X } from 'lucide-react';
import FrenchPractice from '../../components/FrenchPractice';
import { ModelLine } from '../lessons/Shared';
import { stopExample } from '../courseAudio';
import { deal, searchItems, sets } from './collections';
import Round from './Round';
import { WordCard } from './Message';
import '../lingolift.css';
import '../session.css';
import '../lessons/lessons.css';
import './usage.css';

function Postcard({ regional }) {
    return <svg viewBox="0 0 220 166" aria-hidden="true" focusable="false" className="fu-art">
        <g transform="rotate(-13 110 86)">
            <rect x="14" y="24" rx="8" width="158" height="111" fill="#082f2b" transform="translate(-4 7)"/>
            <rect x="14" y="24" rx="8" width="158" height="111" fill="#fff4d8"/>
            <path fill="#f3a570" d="M22 32H164V111H22Z"/>
            <circle cx="60" cy="61" r="20" fill="#ffdd86"/>
            <path fill="#438377" d="M22 81L47 63L71 85L97 53L139 71L164 49V111H22Z"/>
            <path fill="#204b45" d="M22 104Q61 63 107 92L164 66V111H22Z"/>
        </g>
        <g transform="rotate(10 131 93)">
            <rect x="52" y="43" rx="10" width="156" height="104" fill="#092925" opacity=".42"/>
            <rect x="52" y="37" rx="10" width="156" height="104" fill="#ffce72"/>
            <path d="M73 109H145M73 120H120" stroke="#996026" strokeLinecap="round" strokeWidth="4"/>
            <path d="M163 48H197V88H163Z" fill="#fef9eb" stroke="#fef9eb" strokeWidth="6" strokeDasharray="4 3"/>
            <path d="M167 52H193V84H167Z" fill="#d2694e"/>
            <path d="M180 57l3 7 8 1-6 6 1 7-6-4-7 4 2-7-6-6 8-1z" fill="#fff4d8"/>
            <g stroke="#135046" fill="none" strokeWidth="2" opacity=".72">
                <circle cx="155" cy="79" r="21"/>
                <circle cx="155" cy="79" r="15"/>
                {[0,6,12].map(y=><path key={y} d="M135 73q8-6 18 0t22 0" transform={`translate(8 ${y})`}/>)}
            </g>
            {regional ? <Compass x="70" y="50" width="49" height="49" color="#154f45" strokeWidth="1.7"/> :
                <g fill="#154f45">
                    <path d="M71 66Q71 55 82 55H114Q125 55 125 66V78Q125 88 114 88H90L76 99V87Q71 85 71 78Z"/>
                    {[85,98,111].map(x=><circle key={x} cx={x} cy="72" r="3.5" fill="#fff4d8"/>)}
                </g>}
        </g>
    </svg>;
}

function Sources({ regional, extra }) {
    return <details className="fu-sources">
        <summary>How we chose these examples</summary>
        <p>{regional ?
            'Each location gives you a situation to imagine. Word choice varies within the same town, family or group of friends. These examples don’t measure how often a form is used.' :
            'These conversations illustrate one reading of each expression. Tone, age and relationships matter. Shorthand is shown as written. The voice reads an expanded version.'}</p>
        <p>We checked meanings against two dictionaries based on Wiktionary. The exchanges are original. Speakers from the places shown have yet to review the course.</p>
        {extra && <>
            <ModelLine text={extra.term} meaning={extra.meaning}/>
            <ModelLine text={extra.example}/>
            <p>{extra.note}</p>
        </>}
        <a className="ll-link" href="https://github.com/RileyTheRiler/French-Game/blob/main/docs/FRENCH_USAGE.md">
            <BookOpen size={16}/> Sources and open questions
        </a>
    </details>;
}

function Library({ set, regional, group, select, query, search, items, start }) {
    const title = useRef(null);
    const field = useRef(null);
    const Icon = regional ? Compass : MessageCircle;
    const count = items.length;
    const size = Math.min(8,count);
    useEffect(()=>{
        title.current.focus({preventScroll:true});
        window.scrollTo(0,0);
    },[]);
    return <div className="gl-index">
        <Link className="ll-link" to="/french"><ChevronLeft size={17}/> French collection</Link>
        <header className="gl-heading">
            <div>
                <p className="ll-kicker"><Icon size={18}/> French in context</p>
                <h1 tabIndex={-1} ref={title}>{set.title}</h1>
                <p>{set.lead}</p>
            </div>
            <Postcard regional={regional}/>
        </header>
        <div className="fu-toolbar">
            <label>
                <Search size={20}/>
                <input type="search" ref={field} value={query} aria-label="Search words and meanings" placeholder="Search words and meanings"
                    onChange={event=>search(event.target.value)}/>
            </label>
            <button type="button" className="ll-btn" disabled={!count} onClick={start}>
                {count ? `Play ${size} message${size===1?'':'s'}` : 'No messages'}<ArrowRight size={18}/>
            </button>
        </div>
        <div className="fu-chips" role="group" aria-label={set.groupLabel}>
            <button type="button" aria-pressed={!group} onClick={()=>select('')}>{set.all}</button>
            {set.groups.map(option=><button type="button" key={option.id} aria-pressed={option===group}
                onClick={()=>select(option.id)}>{option.title}</button>)}
        </div>
        <p className="fu-caption" role="status">{count} {count===1?'expression':'expressions'}{group && ' · '+group.description}</p>
        {count===0 && <button className="ll-link" type="button" onClick={()=>{search('');field.current.focus();}}>
            <X size={18}/> Clear search
        </button>}
        <p className="ll-subtle">One synthetic French voice reads the examples. {regional ?
            'It doesn’t model local accents.' : 'For chat abbreviations, you hear a full phrase.'}</p>
        <Sources regional={regional} extra={set.extra}/>
        <h2 className="sr-only">Word list</h2>
        <div className="fu-cards">
            {items.map(item=><WordCard key={item.id} item={item}
                group={set.groups.find(option=>option.id===item.category).title}/>)}
        </div>
        <Link className="ll-link" to={regional?'/real-world/slang':'/real-world/dialects'}>
            {regional?'Explore informal French':'Explore regional French'} <ArrowRight size={17}/>
        </Link>
    </div>;
}

export default function Usage({ kind }) {
    const set = sets[kind];
    const [params, setParams] = useSearchParams();
    const [query, setQuery] = useState('');
    const [round, setRound] = useState(null);
    const group = set.groups.find(option=>option.id===params.get('group'));
    const items = searchItems(set,group?.id,query);
    const regional = kind==='dialects';
    useEffect(()=>()=>stopExample(),[]);
    function start() {
        stopExample();
        setRound({cards:deal(items).slice(0,8), group, number:(round?.number??0)+1});
    }
    function select(id) {
        stopExample();
        setParams(id ? {group:id} : {});
    }
    return <FrenchPractice>
        <div className="gl-book fu" data-explicit-words="">
            {round && group===round.group ? <Round key={round.number} cards={round.cards} set={set} regional={regional}
                leave={()=>{stopExample();setRound(null);}} replay={start}/> :
                <Library {...{set,regional,group,select,query,items,start}} search={value=>{stopExample();setQuery(value);}}/>}
        </div>
    </FrenchPractice>;
}
