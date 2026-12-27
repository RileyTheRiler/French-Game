import { useState } from 'react';
import { AudioLines, ArrowRight, Search } from 'lucide-react';
import SoundPanel from '../pronunciation/SoundPanel';
import { wordPattern } from '../pronunciation/analyze';
import { useLearner } from './useLearner';
import { Listen, Line } from './Elements';
import './library.css';

const examples = {
    fr: [
        ['ch', '/ʃ/', 'Le chat cherche une chaise.'],
        ['ou', '/u/', 'Un jour, nous partons pour Tours.'],
        ['eau', '/o/', 'Le bateau glisse sur l’eau.'],
        ['on', '/ɔ̃/', 'Le garçon joue au ballon.'],
        ['oi', '/wa/', 'Je vois trois voitures.'],
        ['gn', '/ɲ/', 'La montagne est magnifique.'],
        ['s', '/z/', 'Les amis arrivent.'],
    ],
    es: [
        ['ch', '/t͡ʃ/', 'La chica toma leche.'],
        ['qu', '/k/', 'Quiero un poco de queso.'],
        ['rr', '/r/', 'El perro corre rápido.'],
        ['ll', '/ʝ/', 'La lluvia cae en la calle.'],
        ['ñ', '/ɲ/', 'La niña sueña con España.'],
        ['h', 'silent', 'Hola, hoy hay helado.']
    ]
};

export default function Sounds() {
    const { lang, language } = useLearner();
    const [value, setValue] = useState('');
    const [word, setWord] = useState(lang==='fr' ? 'bonjour' : 'chocolate');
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
                <p>Hover, tap or focus a word and press Enter to see how its spelling maps to sounds. Turn on Word sounds to inspect an answer before you select it.</p>
            </div>
        </div>
        <div className="ll-sounds-grid">
            <section className="ll-panel ll-lookup">
                <form onSubmit={search}>
                    <label htmlFor="sound-search">Look up a {language.name} word</label>
                    <div><Search size={19}/><input id="sound-search" type="text" value={value} lang={lang} maxLength={110}
                        onChange={e => setValue(e.target.value)} placeholder={word} autoComplete="off" spellCheck="false"/>
                        <button className="ll-icon" type="submit" aria-label="Show pronunciation"><ArrowRight size={20}/></button>
                    </div>
                </form>
                {notice && <p className="ll-warning" role="alert">{notice}</p>}
                <SoundPanel key={word} word={word} lang={lang}/>
            </section>
            <section className="ll-panel ll-examples">
                <h2>Listen for a pattern</h2>
                {examples[lang].map(([letters,sound,line]) => <div key={letters}>
                    <span><strong>{letters}</strong><span className="ipa">{sound}</span></span>
                    <p><Line>{line}</Line></p>
                    <Listen compact text={line}/>
                </div>)}
            </section>
        </div>
        <p className="ll-footnote ll-subtle">Slashes mark symbols in the International Phonetic Alphabet (IPA). An isolated word may sound different in a phrase. {lang==='fr' ?
            <>French readings include <a href="/ipa-dict-LICENSE.txt">ipa-dict</a> entries and labelled spelling estimates. Listen for links between adjacent words.</> :
            'The spelling model uses Latin American Spanish. Local accents and connected speech vary.'}</p>
    </>;
}
