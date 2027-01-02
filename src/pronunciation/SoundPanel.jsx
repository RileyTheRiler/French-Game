import { Link } from 'react-router-dom';
import { contrastClip, contrasts } from '../learning/data/contrasts';
import { comparisons } from './comparisons';
import { contrastingLetters } from './spanishPosition';
import { canPreview } from './hover';
import { useEffect, useState } from 'react';
import { Volume2, Turtle } from 'lucide-react';
import SpanishVowelGuide from './SpanishVowelGuide';
import SpellingPattern from './SpellingPattern';
import { analyzeWord, soundTip } from './analyze';
import { frenchLookup } from './lookup';
import { playExample } from '../learning/courseAudio';

export default function SoundPanel({ word, lang, next, phrase, practice, gloss, offlineOnly=false, children }) {
    const [extraFrench,setExtraFrench]=useState();
    const reading = analyzeWord(word, lang, next, phrase, extraFrench);
    const lookUp=lang==='fr' && reading?.approximate && extraFrench===undefined;
    useEffect(()=>{
        if (!lookUp) return;
        let here=true;
        // Download the entire static list, never an individual search term.
        // Do not put a guess under the pointer while the spelling can change.
        frenchLookup().then(entries=>{ if(here) setExtraFrench(entries); });
        return ()=>{ here=false; };
    },[lookUp]);
    const [preview, setPreview] = useState(null);
    const [chosen, setChosen] = useState(null);
    const active = chosen ?? preview;
    const [notice, setNotice] = useState('');
    if (!reading) return <p>Choose a word to see its sounds.</p>;
    if (lookUp) return <p role="status">Looking up <strong lang="fr">{word}</strong>…</p>;
    const { parts, ipa, link, muted, beforeSucre, notes, source } = reading;
    const contextual = phrase || link || muted || reading.beforeEt || beforeSucre;
    const optionalLink = link && /^(?:c[’']est|c[’']était|est|suis|bien|plusieurs|prêts|faut|pas|mais)$/i.test(word);
    const selected = parts[active];
    const pair=lang==='es' && contrastingLetters(parts);
    const occurrence=pair ? pair.positions.indexOf(active) : -1;
    const nextLetter=occurrence===0?1:0;
    const activePair=reading.vowels?.pairs.find(({start})=>active===start || active===start+1);
    const group = practice && selected && contrasts[lang].find(item=>item.sounds.includes(selected.sound));
    const similar = comparisons(selected,word,lang);
    const alternate = !contextual && contrastClip(lang,word);
    function listen(rate, example, secondVoice=false) {
        setNotice('');
        const onError = event => {
            if (['canceled','interrupted'].includes(event?.error)) return;
            setNotice(secondVoice?'The second voice is unavailable. Try Listen or download the full audio in Sounds.':
                offlineOnly?'This word needs a downloaded recording or a voice installed on this device.':
                    'Audio unavailable. Enable sound and install a voice for this language.');
        };
        playExample(example ?? phrase ?? (contextual ? word + ' ' + next : word), lang, { rate, onError, secondVoice, offlineOnly });
    }
    return <div className="sound-panel">
        <div className="sound-heading">
            <strong lang={lang}>{word}</strong>
            <span className="ipa">/{ipa}/</span>
        </div>
        {reading.approximate && <p className="sound-gloss" role="status">
            <strong>Spelling estimate</strong> · {extraFrench===null ?
                'The extra dictionary could not load.' : 'No exact reading here.'} Double-check this word with a speaker.
        </p>}
        {gloss && <p className="sound-gloss"><strong>In this sentence</strong> · {gloss}</p>}
        {children}
        <div className="sound-parts" aria-label="Letters and sounds">
            {parts.map((part, i) => part.separator ?
                <span key={i} aria-hidden="true">{part.letters}</span> :
                <button key={i} type="button" className={part.sound ? 'pair' : 'pair quiet'}
                    data-stress={part.stress} data-liaison={part.link}
                    data-active={i === active} aria-pressed={i === chosen}
                    data-vowel-partner={activePair && (i===activePair.start || i===activePair.start+1) && i!==active}
                    onPointerMove={e => { if (chosen === null && canPreview(e)) setPreview(i); }}
                    onFocus={() => { if (chosen === null) setPreview(i); }}
                    onClick={() => {
                        setChosen(i === chosen ? null : i);
                        setPreview(null);
                    }}>
                    <b lang={lang}>{part.letters}</b>
                    <span className="ipa">{part.sound ? part.sounds.map(sound => '/' + sound + '/').join(' ') : 'silent'}</span>
                    {part.link && <span className="sr-only">links to the next word</span>}
                    {part.stress && <span className="sr-only">stressed vowel</span>}
                    {pair && pair.positions.includes(i) && <span className="sr-only">
                        {pair.positions[0]===i ? 'first' : 'second'} {pair.letter}
                    </span>}
                </button>)}
        </div>
        {reading.vowels && <SpanishVowelGuide vowels={reading.vowels} parts={parts} activePair={activePair}/>}
        {pair && <button type="button" className="sound-swap"
            onClick={()=>{
                setPreview(null);
                setChosen(pair.positions[nextLetter]);
            }}>
            <span>Show the {occurrence===0?'second':'first'} <b lang="es">{pair.letter}</b></span>
            <span className="sound-sample" lang="es" aria-hidden="true">{parts.map((part,i)=>
                i===pair.positions[nextLetter] ? <b key={i}>{part.letters}</b> : part.letters)}</span>
        </button>}
        <div aria-live="polite" className="sound-tip">
            {selected ? selected.sound ? selected.sounds.map((sound, i) =>
                <p key={i}>
                    {occurrence>=0 && <b>{occurrence===0?'First':'Second'} <span lang="es">{pair.letter}</span> · </b>}
                    <strong className="ipa">/{sound}/</strong>{selected.variant && <>
                        {' '}can sound like <strong className="ipa">[{selected.variant}]</strong> here.</>}{' '}
                    {soundTip(sound,selected.variant)}
                </p>) :
                <p>The letters <strong>{selected.letters}</strong> are silent in this word.</p>
                : pair ? <p>Try both <b lang="es">{pair.letter}</b> letters. Both stand for <span className="ipa">/{parts[pair.positions[0]].sound}/</span>.
                    Listen for a change in how you make that sound.</p>
                : <p>Select a group to keep its tip. Select again to clear. {lang === 'es'
                    ? 'The underline marks the stressed vowel. The ˈ sign comes before the stressed syllable.'
                    : 'Letters in the same box work together.'}</p>}
        </div>
        {similar.length>0 && <div className="sound-comparisons">
            <span>{!selected.sound ? 'Also silent' : selected.variant ? <>Listen for <b className="ipa">[{selected.variant}]</b></> :
                selected.sounds.length>1 ? 'Same sounds' : 'Same sound'}</span>
            {similar.map(ex=><button key={ex.word} type="button" lang={lang} aria-label={ex.word} onClick={()=>listen(.92,ex.word)}>
                <Volume2 size={14}/><span>{ex.before}<b>{ex.letters}</b>{ex.after}</span>
            </button>)}
        </div>}
        {selected && <SpellingPattern key={active} lang={lang} part={selected} source={word} nearby={similar} play={example=>listen(.92,example)}/>}
        {group && <Link to={'/sounds/practice?focus='+group.id} className="ll-link">
            Practise /{group.sounds.join('/ and /')}/ →
        </Link>}
        {phrase && <p className="sound-example">In <strong lang="fr">{phrase}</strong>, pronounce the final <b lang="fr">s</b>. Compare the silent ending in <span lang="fr">plus tôt</span>.</p>}
        {link && <p className="sound-example">In <strong lang="fr">{word} {next}</strong>, this speaker joins the words with <span className="ipa">/{link.sound}/</span>. This is called liaison.{optionalLink && ' Some speakers leave this link out.'}</p>}
        {beforeSucre && <p className="sound-example">In <strong lang="fr">{word} {next}</strong>, the final s of <span lang="fr">sans</span> stays silent. The /s/ you hear starts <span lang="fr">sucre</span>.</p>}
        {reading.beforeEt && <p className="sound-example">In <strong lang="fr">{word} {next}</strong>, there’s no liaison before <span lang="fr">et</span>.{' '}
            {/^française$/i.test(word) ? 'The /z/ already belongs to the word.' :
                /^baguette$/i.test(word) ? 'The /t/ already belongs to the word.' : 'The ending stays silent.'}</p>}
        {muted && <p className="sound-example">In <strong lang="fr">{word} {next}</strong>, the final <b lang="fr">{parts.at(-1).letters}</b> is silent. Compare the {/^tous$/i.test(word) ? 'word' : 'number'} on its own.</p>}
        <div className="sound-actions">
            <button type="button" onClick={() => listen(0.92)}><Volume2 size={17} /> Listen</button>
            <button type="button" onClick={() => listen(0.6)}><Turtle size={17} /> Slowly</button>
            {alternate && <button type="button" onClick={()=>listen(.92,alternate,true)}>
                <Volume2 size={17}/> Second voice</button>}
            {contextual && <button type="button" onClick={() => listen(0.92, phrase ? 'plus tôt' : word)}>
                {phrase ? <span lang="fr">plus tôt</span> : 'Word alone'}</button>}
        </div>
        {alternate && lang==='es' && <p>The second voice says <span lang="es">«{alternate}»</span> Listen for the last word.</p>}
        {notice && <p role="status">{notice}</p>}
        {notes.map(note => <p key={note}>{note}</p>)}
        <small>{source} · {lang === 'es' ? 'Latin American Spanish' : contextual ? 'France, in this phrase' : 'France, spoken alone'} · IPA</small>
    </div>;
}
