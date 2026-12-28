import { ArrowRight, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLearner } from '../useLearner';
import { characterAt, sceneCount, sceneTrail, turnsPerScene } from './steps';

export function Kite() {
    return <g>
        <path d="M1 43Q16 58 2 72T6 98" fill="none" stroke="#984c31" strokeWidth="2"/>
        <path d="M-26-18L0-39L26-18L0 44Z" fill="#ee5840"/>
        <path d="M0-39L26-18H0L-26-18L0 44Z" fill="#ffb448"/>
        <path d="M0-39V44M-26-18Q0-25 26-18" fill="none" stroke="#fff1bc" strokeWidth="2"/>
        <path d="M-7 58L6 61L18 55L18 67L6 61L-6 69Z" fill="#2b8a77"/>
        <path d="M-12 73L-2 77L5 75L3 84L-3 78L-11 82Z" fill="#e7523f"/>
    </g>;
}

export default function Invitation() {
    const {profile}=useLearner();
    const {current}=sceneTrail(profile);
    const {age}=characterAt(profile);
    if(!profile.highest) return null;
    const played=current && sceneCount(profile,current.id);
    return <Link className="ll-kite-invite" to={current?'/grow/'+current.id:'/grow'}>
        <svg aria-hidden="true" viewBox="0 0 106 108">
            <circle cx="54" cy="52" r="44" fill="#ffdb92"/>
            <path fill="#fff8d8" d="M1 55Q1 44 14 44Q20 21 39 38Q48 38 51 55Z M63 78Q65 67 72 67Q82 51 95 69Q103 70 104 78Z"/>
            <g transform="translate(62 38) rotate(25) scale(.8)"><Kite/></g>
        </svg>
        <div><span className="ll-label">The red kite · {age}</span>
            <h2>{current?.title ?? 'Your growth journal'}</h2>
            <p>{current?.skill ?? 'Revisit a scene and hear your lines.'}</p>
        </div>
        <strong>{current ? <>{played?'Resume':'Start'} · {played+1}/{turnsPerScene} <ArrowRight size={17}/></> :
            <>Open <BookOpen size={17}/></>}</strong>
    </Link>;
}
