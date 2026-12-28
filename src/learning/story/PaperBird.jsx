import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { useLearner } from '../useLearner';
import { growth, levels, situationHandled } from '../model';
import './bird.css';

export function PaperBird() {
    return <svg className="paper-bird" viewBox="0 0 224 166" fill="none" aria-hidden="true">
        <path d="M82 92 29 25 111 76 157 48 134 111Z" fill="#2b6291"/>
        <path d="M75 99 2 86 56 120 106 136Z" fill="#318cc2"/>
        <path d="M78 109 20 123 60 129 101 122Z" fill="#266698"/>
        <path d="M62 97 122 115 181 48 209 65 177 68 151 115 110 143Z" fill="#4cadd3"/>
        <path d="M110 143 147 92 151 115Z" fill="#25648c"/>
        <path d="M78 111 180 48 132 115 110 143Z" fill="#81d9ec"/>
        <path d="M180 48 187 61 177 68 166 71Z" fill="#c6edf1"/>
        <path d="M186 58 222 76 177 68Z" fill="#ed8b38"/>
        <circle cx="179.5" cy="58" r="3" fill="#193c52"/>
        <g className="paper-wing">
            <path d="M60 112 80 7 134 108 106 134Z" fill="#409cd1"/>
            <path d="M80 7 106 134 60 112Z" fill="#8fd8f3"/>
            <path d="M80 7 134 108 118 99Z" fill="#c6eef9"/>
            <path d="M60 112 118 99 134 108 106 134Z" fill="#286ea7"/>
            <path d="M80 7 106 134" stroke="#d8f7ff" strokeWidth="1.6"/>
        </g>
        <path d="M110 143 135 106 147 92" stroke="#155786" strokeWidth="1.4"/>
    </svg>;
}

export function StoryInvite({ level, practice=false }) {
    const { course, profile } = useLearner();
    const i = levels.indexOf(level);
    const chapter = course.book[i];
    const done = situationHandled(growth(profile, i+1).perUnit[chapter.unit]);
    return <Link to={'/story/' + level} className="bird-invite">
        <div className="bird-stamp">
            <span aria-hidden="true"/>
            <PaperBird/>
        </div>
        <div>
            <span className="ll-label">The Paper Bird · {level}{practice?' practice':''}</span>
            <strong>{chapter.title}</strong>
            <span className="bird-blurb">{chapter.goal}</span>
        </div>
        <span className="bird-play">{done && <Check size={18}/>}<span>{done ? 'Play again' : 'Play story'}</span><ArrowRight size={20}/></span>
    </Link>;
}
