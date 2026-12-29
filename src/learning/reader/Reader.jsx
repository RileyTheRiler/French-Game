import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen, Eraser, LibraryBig, PencilLine } from 'lucide-react';
import { stopExample } from '../courseAudio';
import { languages } from '../model';
import { courseExamples, readingPages, readingWords } from './passage';
import Paper from './Paper';
import './reader.css';

export default function Reader({ course, collection, level }) {
    const {lang,units}=course;
    const name=languages[lang].name;
    const [draft,write]=useState('');
    const [book,open]=useState(null);
    const [index,page]=useState(0);
    const [notice,explain]=useState('');
    const [sample,choose]=useState(()=>units.find(unit=>unit.level===level)??units[0]);
    const editButton=useRef(null);
    const sampleButton=useRef(null);
    const last=useRef(null);
    const examples=useMemo(()=>courseExamples(course),[course]);
    useEffect(()=>()=>stopExample(),[]);
    useLayoutEffect(()=>{
        if (!book && last.current) {
            const control=last.current==='sample'?sampleButton.current:editButton.current;
            control?.focus();
            last.current=null;
        }
    },[book]);

    function read(source,model) {
        const pages=readingPages(source);
        if (!pages.some(text=>readingWords(text).length>0)) {
            explain('Enter a word of up to 80 letters in the Latin alphabet. Numbers and punctuation can stay in the text.');
            editButton.current?.focus();
            return;
        }
        last.current=model?'sample':'draft';
        explain('');
        page(0);
        open({pages,model});
    }
    function leave() {
        stopExample();
        open(null);
    }
    return <div className="rp-reader" data-explicit-words="">
        <div className="ll-heading">
            <div>
                <Link className="ll-link" to={collection?'/french':'/sounds'}>
                    <ArrowLeft size={18}/>{collection?'French collection':'Letters & sounds'}
                </Link>
                <h1>{collection?'Smart Content Importer':'Read a passage'}</h1>
                {!book && <p>Read in {name}, explore how each word sounds, then cover one word and bring it back from memory.</p>}
            </div>
        </div>
        {book ? <Paper key={index} pages={book.pages} index={index} sample={book.model}
            lang={lang} collection={collection} edit={leave} examples={examples}
            turn={next=>{stopExample();page(next);}}/> :
            <div className="rp-reading">
                <form className="rp-main" onSubmit={event=>{event.preventDefault();read(draft);}}>
                    <h2><PencilLine size={22} aria-hidden="true"/> Your text</h2>
                    <label>Paste or type in {name}
                        <textarea ref={editButton} lang={lang} value={draft} rows={7}
                            autoComplete="off" autoCorrect="off" spellCheck="false"
                            onChange={event=>{write(event.target.value);explain('');}}
                            placeholder="A note, a story, a message…"/>
                    </label>
                    {notice && <p role="alert">{notice}</p>}
                    <p className="rp-note">The text stays in this tab. Leaving or reloading the page{collection?'':' or changing languages'} clears it.
                        {' '}Playback uses downloaded recordings or a voice installed on this device.
                        {collection?' You can choose individual words to add to your vocabulary.':''}</p>
                    <div className="rp-actions">
                        <button type="submit" className="ll-btn" disabled={!draft.trim()}>
                            {collection?'Analyze Text':'Read my text'}<ArrowRight size={18}/>
                        </button>
                        {draft && <button className="ll-link" type="button" onClick={()=>{
                            write('');explain('');editButton.current?.focus();
                        }}><Eraser size={17}/>Clear text</button>}
                    </div>
                </form>
                <div className="rp-side rp-choices">
                    <LibraryBig size={34} aria-hidden="true"/>
                    <h2>From the course</h2>
                    <p>Try a recorded passage. Have a go at the question before opening the answer.</p>
                    <label>Choose a passage
                        <select value={sample.id} onChange={event=>choose(units.find(unit=>unit.id===event.target.value))}>
                            {units.map(unit=><option key={unit.id} value={unit.id}>{unit.level} · {unit.title}</option>)}
                        </select>
                    </label>
                    <button type="button" className="ll-btn" ref={sampleButton} onClick={()=>read(sample.read[0],sample)}>
                        <BookOpen size={18}/>Open passage
                    </button>
                    <p className="rp-note">Read at any level. This practice leaves your progress unchanged.</p>
                    <p className="rp-note">The bakery recording comes with the installed game. For every passage offline, choose <b>Save audio</b> in <Link className="ll-link" to="/sounds">Sounds</Link>.</p>
                    {!collection && lang==='fr' && <Link className="ll-link" to="/smart-import">Add French words in the importer <ArrowRight size={16}/></Link>}
                </div>
            </div>}
    </div>;
}
