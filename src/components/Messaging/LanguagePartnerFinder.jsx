import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { useMessaging } from '../../context/MessagingContext';
import { NATIVE_SPEAKERS } from '../../data/nativeSpeakers';
import { scenes } from '../../data/penPals';
import { Screen } from '../Community/Studio';

const interests=[...new Set(NATIVE_SPEAKERS.flatMap(person=>person.interests))].sort();
const fold=text=>text.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();

export default function LanguagePartnerFinder({ onBack,onSelectPartner }) {
    const { connectedPartners,connectWithPartner } = useMessaging();
    const [query,search]=useState('');
    const [interest,setInterest]=useState('');
    const visible=NATIVE_SPEAKERS.filter(person=>{
        const words=[person.name,person.city,person.bioEn,...person.specialties,scenes[person.id].title];
        return (!interest || person.interests.includes(interest)) && fold(words.join(' ')).includes(fold(query.trim()));
    });
    function open(id) {
        connectWithPartner(id);
        onSelectPartner(id);
    }
    return <Screen title="Practice partners" back="Friends" onBack={onBack}>
        <p>These are fictional characters. Each exchange follows a script with three questions. Try your own replies, practise aloud or ask for an example.</p>
        <div className="st-filter">
            <label className="st-input">Search
                <input type="search" value={query} onChange={event=>search(event.target.value)} placeholder="Name, city or topic"/>
            </label>
            <label className="st-input">Interests
                <select value={interest} onChange={event=>setInterest(event.target.value)}>
                    <option value="">All interests</option>
                    {interests.map(value=><option key={value} value={value}>{value[0].toUpperCase()+value.slice(1)}</option>)}
                </select>
            </label>
        </div>
        <p className="st-info" role="status">{visible.length} of {NATIVE_SPEAKERS.length} characters · {connectedPartners.length} visited</p>
        {!visible.length && <button className="st-link" type="button" onClick={()=>{search('');setInterest('');}}>Clear filters</button>}
        {visible.map(person=><button type="button" className="st-card st-pick" key={person.id} onClick={()=>open(person.id)}>
            <span className="st-label">{person.name} · {person.city}{connectedPartners.includes(person.id)?' · Visited':''}</span>
            <strong><span aria-hidden="true">{person.avatar}</span> {scenes[person.id].title}<ChevronRight size={18}/></strong>
            <span>{person.bioEn}</span>
            <span className="st-info">{person.specialties.join(' · ')}</span>
        </button>)}
    </Screen>;
}
