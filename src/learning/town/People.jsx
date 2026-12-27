import Words from '../../pronunciation/Words';
import { Link } from 'react-router-dom';
import { MessageCircleMore } from 'lucide-react';
import Resident from './Resident';
import { residentsAt } from '../data/residents';
import './people.css';

export function People({ lang, place }) {
    const neighbours = residentsAt(lang,place);
    return <section className="town-people" aria-label="People to meet">
        <div className="ll-row ll-spread"><h2>Talk in town</h2><span className="ll-label">{neighbours[0].level}</span></div>
        <div className="town-list">
            {neighbours.map(person=><Link key={person.id} to={'/meet/'+person.id}>
                <div className="town-portrait"><Resident person={person} portrait/></div>
                <div><strong><Words lang={lang} interactive={false}>{person.name}</Words></strong><span>{person.title}</span></div>
                <MessageCircleMore size={19}/>
            </Link>)}
        </div>
    </section>;
}

export function Neighbour({ lang, place }) {
    const person = residentsAt(lang,place)[0];
    return <Link className="town-neighbour" to={'/meet/'+person.id} aria-label={'Talk to '+person.name}>
        <span><MessageCircleMore size={16}/> Talk</span>
        <Resident person={person} wave/>
    </Link>;
}
