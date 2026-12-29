import { useLayoutEffect, useRef, useState } from 'react';
import { ArrowRight, BookHeart, Check, Hand, Map, MessageCircleQuestion, RotateCcw } from 'lucide-react';
import { useLearner } from '../useLearner';
import { Line, Listen } from '../Elements';
import { stopExample } from '../courseAudio';
import { answerQuestion, family, understandQuestion } from '../data/family';
import { reveal } from './playroomView';
import { addToBook } from './pictureBook';
import { Character } from './Avatar';
import { Prop } from './Props';
import './family.css';

const people = { mum:'Mum', baby:'Baby' };

export function PlayAs({ grown, change, stage }) {
    return <div className="family-roles" role="group" aria-label="Play as">
        <span className="ll-label">Play as</span>
        <button type="button" aria-pressed={!grown} onClick={()=>change(false)}>
            <Character stage={stage} portrait/>{stage>2?'Explorer':'Child'}
        </button>
        <button type="button" aria-pressed={grown} onClick={()=>change(true)}>
            <Character stage={4} portrait/>Grown-up
        </button>
    </div>;
}

export function BookPrompt({ count }) {
    return <div className="family-intro">
        <BookHeart size={25} aria-hidden="true"/>
        <p><strong tabIndex={-1}>Our picture book · {count+1} of 4</strong>
            {count===0 ? 'Mum and the baby each get a page. Pick the picture Mum names.' :
                'Pick the next picture Mum names.'}</p>
    </div>;
}

function Mum() {
    return <svg viewBox="0 0 88 88" aria-hidden="true">
        <circle cx="64" cy="18" r="17" fill="#492f36"/>
        <path d="M32 22Q54 3 70 19L63 33Z" fill="#e3714d"/>
        <path d="M9 61C5 41 13 12 41 12Q70 12 73 44L79 68Q56 78 9 61Z" fill="#492f36"/>
        <path d="M10 88Q12 60 43 62Q75 63 78 88" fill="#bf503f"/>
        <path d="M32 66Q39 85 53 66V54H32Z" fill="#ce825f"/>
        <path d="M18 41Q39 39 49 24Q55 33 66 38L65 50C63 72 23 74 20 52Z" fill="#e9a777"/>
        <g fill="#482b31"><ellipse cx="32" cy="45" rx="2.4" ry="3.4"/><ellipse cx="51" cy="44" rx="2.4" ry="3.4"/></g>
        <g fill="#c95b45" opacity=".5"><ellipse cx="27" cy="51" rx="5" ry="3"/><ellipse cx="56" cy="50" rx="5" ry="3"/></g>
        <path d="M37 55Q43 60 48 54" fill="none" stroke="#874437" strokeWidth="2.6" strokeLinecap="round"/>
        <circle cx="66" cy="53" r="4" fill="#ffcd62"/>
        <path d="M31 68L39 80L22 73M55 68L47 80L65 73" fill="#fff6da"/>
    </svg>;
}

// Switching between page-sized tasks replaces the control that held focus.
// Only move to the next heading on an actual step, never while typing or listening.
function Cue({children}) {
    const title=useRef(null);
    useLayoutEffect(()=>{
        const node=title.current;
        node.focus({preventScroll:true});
        reveal(node);
    },[]);
    return <h2 ref={title} tabIndex={-1} className="family-cue">{children}</h2>;
}

function Message({line, meaning, question=false, open=false}) {
    const [shown,show]=useState(open);
    const [help,translate]=useState(false);
    const panel=useRef(null);
    const requested=useRef(false);
    useLayoutEffect(()=>{
        if (!requested.current) return;
        requested.current=false;
        const node=panel.current;
        const target=node?.querySelector('.family-text '+(help?'p':'strong'));
        if (target) reveal(target,node,node);
    },[help,shown]);
    const label=question?'question':'answer';
    return <div ref={panel} className="family-message">
        <div className="family-speech">
            <span className="family-face"><Mum/></span>
            <span className="ll-label">Mum</span>
            <Listen compact text={line}/>
            <Listen compact slow text={line}/>
            <button type="button" className="ll-link" aria-expanded={shown}
                onClick={()=>{requested.current=!shown;show(!shown);}}>{shown?'Hide':'Read'} {label}</button>
        </div>
        {shown && <div className="family-text">
            <strong><Line>{line}</Line></strong>
            <button type="button" className="ll-link" aria-expanded={help} onClick={()=>{requested.current=!help;translate(!help);}}>
                {help?'Hide meaning':'Meaning'}
            </button>
            {help && <p>{meaning}</p>}
        </div>}
    </div>;
}

function Ask({ send }) {
    const {lang,language}=useLearner();
    const [text,write]=useState('');
    const [unknown,explain]=useState(false);
    function ask(event) {
        event.preventDefault();
        const parsed=understandQuestion(lang,text.trim() || family[lang].ask);
        if (parsed) send(parsed);
        else explain(true);
    }
    return <>
        <Cue>Who gets the picture?</Cue>
        <p>Mum hasn’t said. Try asking aloud in {language.name} or type a question. Your voice isn’t recorded.</p>
        <form className="family-ask" onSubmit={ask}>
            <label>Ask who it’s for
                <input lang={lang} value={text} maxLength={110} autoComplete="off" spellCheck="false"
                    onChange={event=>{write(event.target.value);explain(false);}}
                    placeholder="Optional"/>
            </label>
            <button type="submit" className="ll-btn">
                <MessageCircleQuestion size={18} aria-hidden="true"/>{text.trim()?'Ask Mum':'Use an example'}
            </button>
        </form>
        {unknown && <div role="status">
            <p>I can follow a few short questions, like “Who’s it for?” and “For you?” You can also try your own wording aloud.</p>
            <button type="button" className="ll-link" onClick={()=>send(understandQuestion(lang,family[lang].ask))}>
                Use an example
            </button>
        </div>}
    </>;
}

function YourQuestion({ question }) {
    const {lang}=useLearner();
    return <div className="family-question">
        <div className="family-speech">
            <span className="ll-label">You</span>
            <strong><Line>{question.model}</Line></strong>
            <Listen text={question.model} compact/>
        </div>
        {question.accented && <p>{lang==='es' && question.intent==='mum'
            ? 'Here the word for “you” has no accent.' : 'Compare the accent marks in the example.'}</p>}
    </div>;
}

function Album({ book, place, point, mark, wrong }) {
    return <div className="family-desk">
        <div className="family-album" role="group" aria-label="Our picture book">
            {Object.entries(people).map(([id,name])=>{
                const Tag=place?'button':'div';
                const label=name+'’s page';
                const stickers=book.stickers.filter(item=>item.recipient===id);
                const options=place ? {type:'button',onClick:()=>place(id),'aria-label':label} : {};
                return <Tag key={id} className="family-leaf" {...options}
                    data-person={id} data-miss={wrong===id}>
                    <span className="family-person">
                        <span className="family-face">{id==='mum'?<Mum/>:<Character portrait stage={0}/>}</span>
                        <strong>{label}</strong>
                    </span>
                    <span className="family-stickers">
                        {stickers.map(({object,meaning})=>{
                            const image=<><Prop name={object}/>
                                {mark===object && <span className="family-check"><Check size={16} aria-hidden="true"/></span>}</>;
                            return point ? <button type="button" key={object} aria-label={'Show '+meaning}
                                className="family-sticker" data-miss={wrong===object} onClick={()=>point(object)}>{image}</button> :
                                <span key={object} className="family-sticker" role="img" aria-label={meaning}
                                    data-new={mark===object}>{image}</span>;
                        })}
                        {!stickers.length && <span aria-hidden="true" className="family-space">
                            {place && <Hand size={24}/>}
                        </span>}
                    </span>
                </Tag>;
            })}
        </div>
    </div>;
}

function confirmation(recipient) {
    return recipient==='mum'?'Yes, for me.':'Yes, for the baby.';
}

function PastePicture({ book, target, advance, grew, exit, onPlace }) {
    const {lang}=useLearner();
    const [question,send]=useState(null);
    const [tried,place]=useState(null);
    const {recipient,ask}=book.plan[book.stickers.length];
    const waiting=ask && !question;
    const placed=tried===recipient;
    const wrong=tried && !placed;
    const attempt=question?.intent ?? 'ask';
    const answer=wrong?family[lang][recipient].no:answerQuestion(lang,recipient,attempt);
    const updated=placed?addToBook(book,target):book;
    const full=updated.stickers.length===book.plan.length;
    const intro=wrong?'No, ':attempt==='ask'?'':recipient===attempt?'Yes, ':'No, ';
    const meaning=intro+(recipient==='mum'?'for me.':'for the baby.');
    function choose(id) {
        stopExample();
        if (id===recipient) onPlace(addToBook(book,target));
        place(id);
    }
    return <>
        {waiting ? <Ask send={value=>{stopExample();send(value);}}/> : placed ?
            <div className="family-sorted">
                <Cue>{full?'The book is full!':'On '+people[recipient]+'’s page'}</Cue>
                <Message line={family[lang][recipient].yes} open meaning={confirmation(recipient)}/>
                {grew && <p><strong>First steps!</strong> You can visit the bakery.</p>}
            </div> :
            <>
                <Cue key={wrong?'repair':'listen'}>{wrong?'Mum stops you. Try again.':'Which page?'}</Cue>
                {question && !wrong && <YourQuestion question={question}/>}
                <Message key={answer} line={answer} open={Boolean(wrong)}
                    meaning={meaning.charAt(0).toUpperCase()+meaning.slice(1)}/>
                <p>Listen or read. Put the picture on the page Mum wants.</p>
            </>}
        <Album book={updated} mark={placed?target.object:null} wrong={tried && !placed?tried:null}
            place={waiting || placed?null:choose}/>
        {placed && <div className="family-nav">
            <button type="button" className="ll-btn" onClick={()=>advance(updated)}>
                {full?'Check the book':'Next picture'} <ArrowRight size={18}/>
            </button>
            {grew && <button type="button" className="ll-link" onClick={exit}>Go outside <Map size={18}/></button>}
        </div>}
    </>;
}

function TellMum({ book, index, advance, exit }) {
    const {lang,profile}=useLearner();
    const lines=family[lang];
    const {slot,choices}=book.turns[index];
    const {answer,recipient,object,meaning}=book.stickers[slot];
    const [selected,select]=useState(null);
    const [spoken,say]=useState(null);
    const [examples,show]=useState(false);
    const named=selected===object;
    const done=spoken===recipient;
    const last=index===book.turns.length-1;
    const speakerChange=<p>When Mum says <strong><Line>{lines.mum.answer}</Line></strong> she means herself.
        {' '}You tell her <strong><Line>{lines.mum.reply}</Line></strong> because you’re speaking to her.</p>;
    function speak(person) {
        stopExample();
        say(person);
    }
    return <>
        {!named ? <>
            <Cue key="find">Which picture does Mum mean?</Cue>
            <Message line={lines.question(answer)} question meaning={`Who’s the ${meaning} for?`}/>
            <p role="status">{selected?'Try listening for a different picture.':'Find it in the book.'}</p>
        </> : done ? <>
            <Cue key="thanks">{last?'Mum knows both pages!':'Mum agrees!'}</Cue>
            <div className="family-speech">
                <span className="ll-label">You</span>
                <strong><Line>{lines[spoken].reply}</Line></strong><Listen compact text={lines[spoken].reply}/>
            </div>
            <Message open line={lines[recipient].yes} meaning={confirmation(recipient)}/>
            {recipient==='mum'?speakerChange:<p>You both mean the baby, so the words stay the same.</p>}
        </> : <>
            <Cue key="reply">Tell Mum who it’s for</Cue>
            <p>Speak to Mum. Try your reply aloud. Then choose what to say. Your voice isn’t recorded.</p>
            <div className="family-speech">
                <span className="family-face"><Prop name={object}/></span>
                <strong><Line>{answer}</Line></strong>
                <Listen compact text={answer}/>
            </div>
            <button className={examples?'ll-link':'ll-btn'} type="button" aria-expanded={examples}
                onClick={()=>{stopExample();show(!examples);}}>{examples?'Hide replies':'Show replies'}</button>
            {examples && <div className="family-replies">
                {choices.map((id,i)=><div className="family-option" key={id} data-miss={spoken===id}>
                    <div className="family-speech">
                        <Listen compact text={lines[id].reply}/>
                        <strong><Line>{lines[id].reply}</Line></strong>
                    </div>
                    <button type="button" className="ll-btn secondary" onClick={()=>speak(id)}>
                        Reply {i+1}<ArrowRight size={16}/>
                    </button>
                </div>)}
            </div>}
            {spoken && <div role="status">
                <p>{spoken==='me'?'That would make it yours.':spoken==='mum'?'You told Mum it’s hers.':'You said it’s for the baby.'}
                    {' '}Check the page and try again.</p>
                {recipient==='mum' && speakerChange}
            </div>}
        </>}
        <Album book={book} mark={named?object:null} wrong={named?null:selected}
            point={named?null:id=>{stopExample();select(id);}}/>
        {done && <div className="family-nav">
            <button className="ll-btn" type="button" onClick={advance}>
                {last?<><RotateCcw size={18}/>Make another book</>:<>Next question <ArrowRight size={18}/></>}
            </button>
            {last && profile.highest>0 && <button className="ll-link" type="button" onClick={exit}>
                Go outside <Map size={18}/></button>}
        </div>}
    </>;
}

// The only scored decision is still the original three-picture retrieval in
// Nursery. Asking, rereading, correcting a page or saying a line costs nothing.
export function FamilyBook({ book, target, picked, grew, next, exit, onPlace }) {
    const [finished,finish]=useState(book.stickers.length===book.plan.length?book:null);
    const [index,turn]=useState(0);
    function advance(updated) {
        stopExample();
        if (updated.stickers.length===updated.plan.length) finish(updated);
        else next(updated);
    }
    function again() {
        stopExample();
        if (index+1===book.turns.length) next(null);
        else turn(i=>i+1);
    }
    return <div className="family-table">
        {finished ? <>
            <div className="ll-label">Check the book · {index+1} of {book.turns.length}</div>
            <TellMum key={index} book={finished} index={index} advance={again} exit={exit}/>
        </> : <>
            <div className="family-picture">
                <span className="family-sticker"><Prop name={target.object}/></span>
                <div>
                    <span className="ll-label">Picture {book.stickers.length+1} of {book.plan.length}</span>
                    <p role="status">{picked!==target && <>You picked <Line>{picked.answer}</Line>. Mum wants </>}
                        <strong><Line>{target.answer}</Line></strong> = {target.meaning}.</p>
                </div>
                <Listen compact text={target.answer}/>
            </div>
            <PastePicture book={book} target={target} advance={advance} grew={grew} exit={exit} onPlace={onPlace}/>
        </>}
    </div>;
}
