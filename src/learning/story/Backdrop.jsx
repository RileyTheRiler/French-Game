import { Blocks, Bus, LampDesk, Flower2, Box, Video, Presentation, Mail, Users, VolumeX, Drama, Trees } from 'lucide-react';
import { PaperBird } from './PaperBird';
import { Character } from '../world/Avatar';
import Block from '../world/Block';
import { stages } from '../model';
import { useLearner } from '../useLearner';

const symbols = { bridge:Blocks, square:Trees, flowers:Flower2, crate:Box, bus:Bus,
    video:Video, lamp:LampDesk, screen:Presentation, letter:Mail, people:Users, quiet:VolumeX, voice:Drama };

export function SymbolMark({ symbol }) {
    const Icon = symbols[symbol];
    return <Icon size={21} aria-hidden="true"/>;
}

function Landscape({ index }) {
    return <svg viewBox="0 0 400 340" preserveAspectRatio="none" aria-hidden="true" className="bird-landscape">
        <circle cx="313" cy="74" r="36" fill="#ffe9a3"/>
        <path d="M12 65h77c-4-9-14-13-22-10-5-22-32-27-40-4-10-1-15 4-15 14m221 48h118q-6-18-26-14c-5-18-24-16-27-10-10-25-49-20-48 11q-11-3-17 13" fill="#fff9e4" opacity=".85"/>
        <path d="M0 220 47 160 86 198 151 148 293 241 368 161 400 188V300H0" fill="#83b4a7"/>
        <path d="M0 204Q84 172 205 216T400 213V340H0" fill="#629980"/>
        <path d="M0 245Q107 219 257 255T400 242V340H0" fill="#c0d99a"/>
        <path d="M0 281Q80 250 231 284T400 274V340H0" fill="#8bc38b"/>
        <path d="M126 246q180 25 72 54t-12 40h124q-115-10-46-39t-138-55" fill="#f9ce87"/>
        <path d="M-10 107q126-59 104 1-18 40-39 20-23-27 63-43 46-8 70 5" stroke="#226575" fill="none" strokeWidth="2" strokeDasharray="6 6"/>
        {[12,50,104,347,380].map((x,i) => <g key={x} transform={`translate(${x} ${290+(i%3)*18})`}>
            <path d="M0 14v-23m0 18q-8-9-12-8 5 9 12 8M0 3q5-8 10-6Q6 4 0 3" stroke="#346854" fill="#457f63" strokeWidth="2"/>
            <circle cy="-10" r="6" fill={i%2 ? '#ffe694' : '#ffb286'}/>
        </g>)}
        {index===6 && <g fill="#fff5bd"><path d="m87 64 4 9 9 4-9 4-4 9-4-9-9-4 9-4z"/><circle cx="195" cy="34" r="3"/><circle cx="277" cy="93" r="3"/></g>}
    </svg>;
}

export default function Backdrop({ chapter, index, step, choice }) {
    const { lang } = useLearner();
    const finish = step===5;
    return <section className="story-scene" aria-label="Story setting">
        <div className="story-sky" data-step={step} data-chapter={index+1}>
            <Landscape index={index+1}/>
            <Block index={index+1} lang={lang}/>
            <Character stage={index+1} facing={-1} />
            <div className="bird-flight"><PaperBird/></div>
            {choice!==null && <div className="story-token"><SymbolMark symbol={chapter.symbols[choice]}/></div>}
        </div>
        <div className="story-goal">
            <span className="ll-label">{stages[index+1].place} · {stages[index+1].name}</span>
            <p>{finish ? 'Tell the story in your own words.' : chapter.goal}</p>
            <ol aria-label="Chapter progress">
                {['Read the clue','Choose a path','Reply','Build a sentence','Recall a phrase','Tell the story'].map((phase,i) =>
                    <li key={phase} aria-label={phase} aria-current={step === i ? 'step' : undefined} data-past={step>i}/>)}
            </ol>
        </div>
    </section>;
}
