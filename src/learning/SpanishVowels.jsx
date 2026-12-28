import { useState } from 'react';
import { ChevronDown, TrainFront, House, Waves } from 'lucide-react';
import { stopExample } from './courseAudio';
import { Line, Listen } from './Elements';
import { riverStops } from './data/spanishVowels';
import './spanish-vowels.css';

const stops = [TrainFront, House, Waves];

// The sun moves down the valley as the scene changes.
function Valley({ stop }) {
    return <svg viewBox="0 0 360 142" aria-hidden="true" className="ll-valley">
        <rect width="360" height="142" fill={['#fff2cd','#fcedb9','#ffddbf'][stop]}/>
        <circle cx={[85,175,272][stop]} cy={[37,28,52][stop]} r="24" fill={stop===2?'#ee8651':'#ffb742'}/>
        <path d="M22 30h43m-30-6h10m168 15h40m-23-6h11" stroke="#fffdf3" strokeWidth="4" strokeLinecap="round"/>
        <path d="M0 49q34 8 76 25 62-50 120-7 54-41 133 3l31-5v70H0Z" fill="#9abb98"/>
        <path d="m0 54 49 13q68 2 116 25 94-2 195-52v98H0Z" fill="#509080"/>
        <path d="M0 93h360v49H0Z" fill="#82d0cb"/>
        <path d="M0 105q74-1 116 7l-54 9 86 21H0Zm360-5-94 10q45 5 18 10l-55 22h131Z" fill="#246958"/>
        <path d="M79 112h29m34 14h21m22-15h20m-94 24h18m92-15h41m-74 13h45" stroke="#e0f6dd" strokeWidth="3" strokeLinecap="round"/>
        <g transform="translate(234,49)" strokeLinejoin="round">
            <path d="M0 32V15L10 6l12 9V3l8-6 10 6v11l10-8 12 9v17Z" fill="#fff3d4"/>
            <path d="m-4 16 14-13 12 12M19 4l11-10L43 4m-5 12L50 4l15 12" fill="#d6673b" stroke="#aa4934" strokeWidth="3"/>
            <path d="M8 28v-8m19 1v-8m7 8v-8m15 15v-8" stroke="#3b584e" strokeWidth="4"/>
        </g>
        <path d="M39 115V77h282v34h-15a22 22 0 0 0-44 0h-12a25 25 0 0 0-50 0h-13a25 25 0 0 0-50 0h-12a22 22 0 0 0-44 0Z" fill="#be744c"/>
        <path d="M51 111V79h258v30h-6a22 22 0 0 0-44 0h-12a25 25 0 0 0-50 0h-13a25 25 0 0 0-50 0h-12a22 22 0 0 0-44 0Z" fill="#ebb878"/>
        <path d="M36 77h276" stroke="#744735" strokeWidth="5"/>
        <g transform={`translate(${58+stop*17},53)`}>
            <path d="M0 21V5q0-5 6-5h112q21 0 27 21Z" fill="#ce4228"/>
            <path d="M0 16h142" stroke="#ffdfa1" strokeWidth="4"/>
            <path d="M7 8h124" stroke="#fff6e2" strokeDasharray="9 6" strokeWidth="7"/>
            <path d="M49 1v19m53-19v19" stroke="#744735" strokeWidth="3"/>
        </g>
        <path d="M0 98q50-12 90 18l-46 5 67 21H0Zm360-10c-13 4-58-4-78 20l39 3-76 31h115Z" fill="#74a55b"/>
        {[[18,92,42],[48,102,28],[69,103,23],[315,99,36],[337,103,57],[357,105,24]].map(([x,y,h])=>
            <g key={x}>
                <path d={`M${x} ${y+8}v-${h}`} stroke="#574833" strokeWidth="4"/>
                <ellipse cx={x} cy={y-h*.6} rx={h*.28} ry={h*.7} fill="#174f46"/>
            </g>
        )}
    </svg>;
}

function Vowel({ item, glide }) {
    return <div className="ll-river-word" role="group" aria-label={item.word}>
        <span className="ll-river-sound">{glide ? 'Glide' : 'Full vowel'} <b className="ipa">{glide?'/j/':'/i/'}</b></span>
        <div><strong><Line>{item.word}</Line></strong><Listen compact text={item.word}/></div>
        <p>{item.meaning}</p>
        <button type="button" className="ll-river-syllables" aria-haspopup="dialog" data-pronounce={item.word}>
            <span lang="es">{item.syllables}</span>
            <small>{item.syllables.includes('·') ? '2 syllables' : '1 syllable'}</small>
        </button>
    </div>;
}

function Exchange({ scene }) {
    const [translate, setTranslate] = useState(false);
    return <div className="ll-river-dialogue">
        <p className="ll-label">Listen for a detail</p>
        <h3>{scene.prompt}</h3>
        {scene.lines.map(([spanish, meaning])=>
            <div className="ll-river-turn" key={spanish} role="group" aria-label={spanish}>
                <Listen compact text={spanish}/>
                <div><p><Line>{spanish}</Line></p>
                    {translate && <p className="ll-subtle">{meaning}</p>}
                </div>
            </div>)}
        <button type="button" className="ll-river-reveal" aria-expanded={translate} onClick={()=>setTranslate(!translate)}>
            {translate?'Hide English':'Check in English'} <ChevronDown size={18}/>
        </button>
    </div>;
}

export default function SpanishVowels() {
    const [index, setIndex] = useState(0);
    const scene = riverStops[index];
    function change(next) {
        if (index===next) return;
        stopExample();
        setIndex(next);
    }
    return <section className="ll-panel ll-river" aria-labelledby="ll-river-title">
        <div className="ll-river-lead">
            <Valley stop={index}/>
            <h2 id="ll-river-title">A day by the river</h2>
            <p>In these words, <b lang="es">í</b> gets its own syllable. The other <b lang="es">i</b> glides into the next vowel like the <b>y</b> in <i>yes</i>.</p>
        </div>
        <div>
            <div className="ll-river-stops" role="group" aria-label="Stops on the trip">
                {riverStops.map(({ name },i)=>{
                    const Icon=stops[i];
                    return <button key={name} type="button" aria-pressed={i===index} onClick={()=>change(i)}>
                        <Icon size={18}/> {name}
                    </button>;
                })}
            </div>
            <div key={index} className="ll-river-practice">
                <div className="ll-river-pair">
                    {scene.pair.map((item,i)=><Vowel key={item.word} item={item} glide={i===1}/>)}
                </div>
                <Exchange scene={scene}/>
            </div>
        </div>
    </section>;
}
