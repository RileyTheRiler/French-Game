import { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, MessageCircle, PenTool, Swords, Trophy, Users, X } from 'lucide-react';
import { useSocial } from '../context/SocialContext';
import CollectionWarning from './CollectionWarning';
import { useCommunity } from '../context/CommunityContext';
import { useMessaging } from '../context/MessagingContext';
import { stopExample } from '../learning/courseAudio';
import WritingExercise from './Community/WritingExercise';
import CorrectionReview from './Community/CorrectionReview';
import LanguagePartnerFinder from './Messaging/LanguagePartnerFinder';
import ChatInterface from './Messaging/ChatInterface';
import './Community/studio.css';

const tabs=[
    ['friends','Friends',Users], ['community','Writing',PenTool],
    ['partners','Partners',MessageCircle], ['coop','Co-op',Trophy], ['rivals','Rivals',Swords]
];

function Friends({ open }) {
    const {friends,addFriend,removeFriend}=useSocial();
    const [code,setCode]=useState('');
    const [notice,setNotice]=useState('');
    function add(event) {
        event.preventDefault();
        try {
            const player=addFriend(code);
            setCode('');
            setNotice(player.name+' joined your practice team.');
        } catch(error) {
            setNotice(error.message);
        }
    }
    return <section className="studio">
        <h3>Practise with characters</h3>
        <p>Write for a reader, review a sample or take a turn with a fictional partner. All activity here is simulated on this device.</p>
        <div className="st-grid">
            <button type="button" className="st-pick st-card" onClick={()=>open('community')}>
                <BookOpen size={24}/><strong>Writing exercises <ArrowRight size={17}/></strong>
                <span>Check a draft. Revise it for a reader.</span>
            </button>
            <button type="button" className="st-pick st-card" onClick={()=>open('partners')}>
                <MessageCircle size={24}/><strong>Practice partners <ArrowRight size={17}/></strong>
                <span>Plan a visit or solve a problem together.</span>
            </button>
        </div>
        <h4>Falling Words teammates</h4>
        <p>Try PIERRE, LISA, GURU or VICTOR, or make up a name for a local player. No invitation will be sent.</p>
        <form className="st-row" onSubmit={add}>
            <label className="st-input st-grow">Character code or nickname
                <input value={code} onChange={event=>setCode(event.target.value)} autoComplete="off" maxLength={28}/>
            </label>
            <button type="submit" className="st-btn" disabled={!code.trim()}>Add</button>
        </form>
        <p role="status">{notice}</p>
        {friends.map(friend=><div key={friend.id} className="st-row st-between">
            <span>{friend.avatar} {friend.name} · Simulated</span>
            <button type="button" className="st-link" aria-label={'Remove '+friend.name} onClick={()=>{
                removeFriend(friend.id);
                setNotice(friend.name+' left your practice team.');
            }}>Remove</button>
        </div>)}
    </section>;
}

function Writing({ view,setView }) {
    const { myWritings,myCorrections,pendingWritings }=useCommunity();
    if (view==='write') return <WritingExercise onBack={()=>setView('menu')}/>;
    if (view==='review') return <CorrectionReview onBack={()=>setView('menu')}/>;
    return <section className="studio">
        <h3>Writing and revision</h3>
        <p>The draft checker looks for a short list of French patterns. It cannot judge the whole text. Your writing stays in this browser.</p>
        <button type="button" className="st-pick st-card" onClick={()=>setView('write')}>
            <span className="st-label">{myWritings.length} saved</span>
            <strong>Write for a reader <ArrowRight size={18}/></strong>
            <span>Try a draft, check the details and compare with a model.</span>
        </button>
        <button type="button" className="st-pick st-card" onClick={()=>setView('review')}>
            <span className="st-label">{pendingWritings.length} new · {myCorrections.length} reviews</span>
            <strong>Review a sample <ArrowRight size={18}/></strong>
            <span>Edit a fictional draft and explain your advice.</span>
        </button>
    </section>;
}

function Team() {
    const { friends,coopGroup,createCoopGroup,leaveCoopGroup,activeChallenge,claimCoopReward }=useSocial();
    const [notice,setNotice]=useState('');
    return <section className="studio">
        <h3>{coopGroup ? coopGroup.name : 'Team challenge'}</h3>
        <p>Combine the XP you earn in the French collection with simulated contributions from the game. The team score is a game total.</p>
        {!coopGroup ? <button className="st-btn" type="button" onClick={()=>createCoopGroup('Team Frenchies')}>Create group</button> : <>
            <p className="st-label">You {friends.map(row=>' · '+row.name).join('')}</p>
            <progress aria-label="Combined game XP" value={activeChallenge.current} max={activeChallenge.target}/>
            <p>{activeChallenge.current.toLocaleString()} of {activeChallenge.target.toLocaleString()} XP</p>
            {activeChallenge.isCompleted && <button className="st-btn" type="button" onClick={()=>{
                const reward=claimCoopReward();
                if (reward) setNotice('Added '+reward+' XP.');
            }}>Claim team reward</button>}
            <p role="status">{notice}</p>
            <button className="st-link" type="button" onClick={()=>{leaveCoopGroup();setNotice('');}}>Leave team</button>
        </>}
    </section>;
}

function Rivals() {
    const { friends }=useSocial();
    // Only built-in character names belong in a public link.
    const opponent=friends.find(friend=>typeof friend.id==='string' && friend.id.startsWith('npc_'))?.name ?? 'PolyglotPierre';
    return <section className="studio">
        <h3>Falling Words</h3>
        <p>Catch the translations while the computer plays alongside you. Your rival’s score is simulated. The game also depends on reaction time.</p>
        <Link className="st-btn" to={'/game/falling-words?mode=rivals&opponent='+encodeURIComponent(opponent)}>
            <Swords size={19}/> Play against {opponent}
        </Link>
    </section>;
}

export default function SocialModal({ initial,onClose }) {
    const root=useRef(null);
    const [tab,select]=useState(['writing','review'].includes(initial)?'community':initial);
    const [writing,setWriting]=useState(initial==='review'?'review':initial==='writing'?'write':'menu');
    const [partner,setPartner]=useState(null);
    const {getUnreadCount}=useMessaging();

    useLayoutEffect(()=>{
        const dialog=root.current;
        const overflow=document.body.style.overflow;
        document.body.style.overflow='hidden';
        dialog.showModal();
        return ()=>{
            stopExample();
            dialog.close();
            document.body.style.overflow=overflow;
        };
    },[]);

    function open(id) {
        stopExample();
        select(id);
        setWriting('menu');
        setPartner(null);
        root.current.querySelector('.studio-scroll').scrollTo(0,0);
        root.current.querySelector('[data-section="'+id+'"]').focus({preventScroll:true});
    }

    return <dialog ref={root} aria-labelledby="practice-room" className="studio-shell"
        onCancel={event=>{event.preventDefault();onClose();}}
        onClick={event=>{if(event.target===event.currentTarget)onClose();}}>
        <div className="studio-layout" data-explicit-words="">
            <header>
                <div>
                    <h2 id="practice-room">French practice room</h2>
                    <p>Fictional players · Local practice</p>
                </div>
                <button type="button" aria-label="Close practice room" onClick={onClose}><X size={21}/></button>
            </header>
            <nav aria-label="Practice room">
                {tabs.map(([id,label,Icon])=><button type="button" key={id}
                    data-section={id} aria-pressed={tab===id} onClick={()=>open(id)}>
                    <Icon size={18}/>{label}
                    {id==='partners' && getUnreadCount()>0 && <span className="sr-only"> · Saved messages</span>}
                </button>)}
            </nav>
            <CollectionWarning/>
            <div className="studio-scroll">
                {tab==='friends' && <Friends open={open}/>}
                {tab==='community' && <Writing view={writing} setView={setWriting}/>}
                {tab==='partners' && (partner ?
                    <ChatInterface partnerId={partner} onBack={()=>setPartner(null)}/> :
                    <LanguagePartnerFinder onBack={()=>open('friends')} onSelectPartner={setPartner}/>)}
                {tab==='coop' && <Team/>}
                {tab==='rivals' && <Rivals/>}
            </div>
        </div>
    </dialog>;
}
