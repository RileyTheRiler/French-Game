import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AudioLines, ArrowRight, BookOpen, Ear, Footprints, MapPinned, Search, Ticket } from 'lucide-react';
import SoundPanel from '../pronunciation/SoundPanel';
import { wordPattern } from '../pronunciation/analyze';
import { useLearner } from './useLearner';
import { Listen, Line } from './Elements';
import './library.css';
import '../pronunciation/pairs.css';

import MarketOrder from './MarketOrder';
import FrenchEndings from './FrenchEndings';
import SpanishVowels from './SpanishVowels';
import SpanishNasals from './SpanishNasals';
import OfflineAudio from './components/OfflineAudio';
import { examples, frenchJoinExamples, lookupModels } from './data/patterns';

export default function Sounds() {
    const { lang, language } = useLearner();
    const [value, setValue] = useState('');
    const [word, setWord] = useState(lang==='fr' ? 'bonjour' : 'pingüino');
    const [notice, setNotice] = useState('');
    function search(event) {
        event.preventDefault();
        const tokens = value.normalize('NFC').match(wordPattern);
        if (!tokens || tokens.length !== 1 || tokens[0].length>80 || !/^\p{Script=Latin}[\p{Script=Latin}'’‐‑-]*$/u.test(tokens[0])) {
            setNotice('Enter one word in the Latin alphabet, up to 80 letters.');
            return;
        }
        setNotice('');
        setWord(tokens[0]);
    }
    return <>
        <div className="ll-heading">
            <div><div className="ll-kicker"><AudioLines size={17}/> {language.name} pronunciation</div>
                <h1>Letters & sounds</h1>
                <p>Hover or tap a word to see its sounds. On a keyboard, Tab to a phrase, use the left and right arrows to pick a word and press Enter. Turn on Word sounds to inspect an answer before you select it.</p>
            </div>
            <div className="ll-row">
                <Link to="/sounds/read" className="ll-btn secondary"><BookOpen size={19}/>Read a passage</Link>
                <Link to="/sounds/travel" className="ll-btn secondary"><MapPinned size={19}/>Travel desk</Link>
                <Link to="/sounds/rehearsal" className="ll-btn secondary"><Ticket size={19}/>Backstage passes</Link>
                <Link to="/sounds/walk" className="ll-btn"><Footprints size={18}/> Take a sound walk</Link>
            </div>
        </div>
        <div className="ll-sounds-grid">
            <div className="ll-sound-column">
                <section className="ll-panel ll-lookup">
                    <form onSubmit={search}>
                        <label htmlFor="sound-search">Look up a {language.name} word</label>
                        <div><Search size={19}/><input id="sound-search" type="text" value={value} lang={lang} maxLength={110}
                            onChange={e => setValue(e.target.value)} placeholder={word} autoComplete="off" spellCheck="false"/>
                            <button className="ll-icon" type="submit" aria-label="Show pronunciation"><ArrowRight size={20}/></button>
                        </div>
                    </form>
                    {notice && <p className="ll-warning" role="alert">{notice}</p>}
                    <p className="ll-spelling-prompt">
                        Open <Line>{lang==='fr'?'taxi':'México'}</Line>. Select <b>x</b>, then <b>Compare x across words</b>. Listen to the examples and choose <b>Predict a sound</b> to try a new word.
                    </p>
                    {lang==='fr'&&<details className="ll-spelling-models">
                        <summary>Try a tricky French spelling</summary>
                        <p>Compare <Line>œuf</Line> (one egg) and <Line>œufs</Line> (eggs). Which letters go quiet? Try <Line>dessinent</Line> (they draw) next.</p>
                        <div>{lookupModels.fr.map(text=>
                            <button key={text} type="button" lang="fr" aria-pressed={text===word}
                                onClick={()=>{setNotice('');setWord(text);setValue(text);}}>{text}</button>)}</div>
                    </details>}
                    <SoundPanel key={word} word={word} lang={lang} practice/>
                    {lang==='es' && word.toLowerCase()==='pingüino' && <SpanishNasals key={'practice-'+word}/>}
                </section>
                <MarketOrder key={lang} lang={lang}/>
                {lang === 'fr' && <FrenchEndings/>}
            </div>
            <section className="ll-panel ll-examples">
                <h2>Listen for a pattern</h2>
                {examples[lang].map(([letters,sound,line]) => <div key={letters}>
                    <span><strong>{letters}</strong><span className="ipa">{sound}</span></span>
                    <p><Line>{line}</Line></p>
                    <Listen compact text={line}/>
                </div>)}
                {lang === 'fr' && <>
                    <h3>Listen for s at the end of the first word</h3>
                    {frenchJoinExamples.map(([line,sound,meaning])=><div key={line}>
                        <span><strong>s</strong><span className="ipa">{sound}</span></span>
                        <p><Line>{line}</Line><br/><small>{meaning}</small></p>
                        <Listen compact text={line}/>
                    </div>)}
                    <h3>Three ways to say <i lang="fr"><Line>dix</Line></i></h3>
                    {['dix','dix minutes','dix heures'].map((line,i) => <div key={line}>
                        <span><strong>x</strong><span className="ipa">{['/s/','silent','/z/'][i]}</span></span>
                        <p><Line>{line}</Line></p>
                        <Listen compact text={line}/>
                    </div>)}
                    <h3>Listen to the s in <i lang="fr"><Line>plus</Line></i></h3>
                    {['plus tôt','À plus !','plus utile'].map((line,i) => <div key={line}>
                        <span><strong>s</strong><span className="ipa">{['silent','/s/','/z/'][i]}</span></span>
                        <p><Line>{line}</Line></p>
                        <Listen compact text={line}/>
                    </div>)}
                    <h3>Listen for the second c</h3>
                    {[
                        ['convainc','silent','convinces'],
                        ['convaincre','/k/','to convince']
                    ].map(([line,sound,meaning]) => <div key={line}>
                        <span><strong>c</strong><span className="ipa">{sound}</span></span>
                        <p><Line>{line}</Line><br/><small>{meaning}</small></p>
                        <Listen compact text={line}/>
                    </div>)}
                </>}
            </section>
        </div>
        {lang === 'es' && <SpanishVowels/>}
        <Link className="contrast-invite" to="/sounds/practice">
            <span className="ear-art"><Ear size={33}/></span>
            <div><h2>Hear the difference</h2>
                <p>Can you tell {lang==='fr'?'poisson from poison':'pero from perro'}? Play a listening round and see which letters change.</p>
            </div>
            <ArrowRight size={21}/>
        </Link>
        <OfflineAudio/>
        <p className="ll-footnote ll-subtle">Slashes mark symbols in the International Phonetic Alphabet (IPA). An isolated word may sound different in a phrase. {lang==='fr' ?
            <>French readings include <a href="/ipa-dict-LICENSE.txt">ipa-dict</a> entries and labelled spelling estimates. Listen for links between adjacent words.</> :
            'The spelling model uses Latin American Spanish. Brackets show one way a sound can come out here. Accents and connected speech vary.'}</p>
    </>;
}
