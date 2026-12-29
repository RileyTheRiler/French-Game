import { Activity, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Hand, Map, KeyRound } from 'lucide-react';
import { useLearner } from '../useLearner';
import { record, shuffle } from '../model';
import { Line, Listen } from '../Elements';
import { characterAt } from '../growth/steps';
import { Character } from './Avatar';
import { Prop } from './Props';
import PicturePhrase from '../growth/PicturePhrase';
import { stopExample } from '../courseAudio';
import Room from './Room';
import { fitsTogether, reveal, showPicture } from './playroomView';
import { BookPrompt, FamilyBook, PlayAs } from './FamilyBook';
import { startBook, unusedPictures } from './pictureBook';

function round(first, profile, stickers = []) {
    const priority = card => {
        const r = profile.records[card.id];
        return r ? Number(r.solved) * 1e16 + r.last : 0;
    };
    const target = unusedPictures(first,stickers).sort((a, b) => priority(a) - priority(b))[0];
    const others = shuffle(first.filter(item => item.id !== target.id)).slice(0, 2);
    return { target, choices: shuffle([...others, target]) };
}

export default function Nursery({ goOut, grown, setGrown }) {
    const { lang, course, profile, update } = useLearner();
    const [{ target, choices }, setRound] = useState(() => round(course.first, profile));
    const [picked, setPicked] = useState(null);
    const [book, setBook] = useState(() => startBook());
    const [opened, setOpened] = useState(false);
    // A placed sticker belongs to both roles even before Next picture.
    const filed = useRef(null);
    const review = book.stickers.length === book.plan.length;
    const atTable = Boolean(grown && (picked || review));
    const [position, setPosition] = useState(50);
    const [facing, setFacing] = useState(1);
    const [moving, setMoving] = useState(false);
    const [grew, setGrew] = useState(false);
    const timer = useRef();
    const buttons = useRef([]);
    const next = useRef();
    const refocus = useRef(false);
    const switched = useRef(false);
    const room = useRef(null);
    const correct = target === picked;
    const {fraction,action}=characterAt(profile);

    function playAs(adult) {
        if (adult === grown) return;
        stopExample();
        if (picked && adult) setOpened(true);
        switched.current = true;
        setGrown(adult);
    }

    function choose(item, index) {
        if (picked) return;
        const x = [21, 50, 79][index];
        setFacing(x < position ? -1 : 1);
        setPosition(x);
        setPicked(item);
        setOpened(grown);
        setMoving(true);
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setMoving(false), 540);
        // The first growth unlocks travel. Stay home until the learner goes outside.
        const updated = update(p => ({ ...record(p, target, { correct: item === target }), position: 0 }));
        setGrew(profile.highest === 0 && updated.highest > 0);
    }

    function another(current = filed.current ?? book) {
        stopExample();
        setPicked(null);
        const nextBook = current ?? startBook();
        filed.current = null;
        setOpened(false);
        setBook(nextBook);
        const pending = nextBook.stickers.length === nextBook.plan.length;
        setRound(round(course.first, profile, pending ? [] : nextBook.stickers));
        setGrew(false);
        setPosition(50);
        setFacing(1);
        refocus.current = true;
    }

    // Move focus with the DOM update. Waiting another frame can steal
    // focus after a keyboard player has already picked a different toy.
    useLayoutEffect(() => {
        if (picked && !atTable) {
            next.current?.focus({ preventScroll:true });
            reveal(next.current,next.current?.parentElement,next.current);
        } else if (!atTable && refocus.current) {
            showPicture(room.current);
        } else if (!atTable && switched.current) {
            const control = room.current.querySelector('[aria-pressed=true]');
            const cue = room.current.querySelector(grown?'.family-intro strong':'.ll-bubble strong');
            const prompt = cue.closest(grown?'.family-intro':'.ll-bubble');
            if (fitsTogether(control,prompt)) reveal(cue,control,prompt);
            else if (grown) {
                cue.focus({preventScroll:true});
                reveal(cue,prompt,prompt);
            } else showPicture(room.current);
        }
        switched.current = false;
        refocus.current = false;
    }, [picked, atTable, grown]);

    useEffect(() => {
        function shortcut(event) {
            if (event.altKey || event.metaKey || event.ctrlKey || event.repeat ||
                event.target.closest?.('input,select,textarea,dialog,[role="dialog"]')) return;
            if (['1','2','3'].includes(event.key) && !picked) buttons.current[Number(event.key)-1]?.click();
        }
        document.addEventListener('keydown', shortcut);
        return () => document.removeEventListener('keydown', shortcut);
    }, [picked]);
    useEffect(() => () => clearTimeout(timer.current), []);

    return <section ref={room} aria-label="First words game" className="ll-room ll-nursery">
        <PlayAs grown={grown} stage={profile.highest} change={playAs}/>
        {(opened || review) && <Activity key={review?'review':target.id} mode={atTable?'visible':'hidden'}>
            <FamilyBook book={book} target={target} picked={picked} grew={grew} next={another} exit={goOut}
                onPlace={updated=>{filed.current=updated;}}/>
        </Activity>}
        {!atTable && <>
        {grown && <BookPrompt count={book.stickers.length}/>}
        <div className="ll-playroom">
            <Room lang={lang} />
            <div className="ll-bubble">
                <Listen key={target.id} compact text={target.answer}/>
                <div aria-live="polite">{grown?'Mum says':'Find'} <strong><Line>{target.answer}</Line></strong></div>
            </div>
            <div className="ll-toys">
                {choices.map((item, i) => <button key={item.object} type="button"
                    className="ll-toy" aria-label={item.meaning} aria-keyshortcuts={String(i+1)}
                    data-result={picked && (item === target ? 'correct' : item === picked ? 'incorrect' : 'other')}
                    disabled={Boolean(picked)} onClick={() => choose(item, i)} ref={node => { buttons.current[i] = node; }}>
                    <Prop name={item.object} />
                    <span>{picked && item === target ? <Check size={16}/> : i+1}</span>
                </button>)}
            </div>
            <div className="ll-crawler" data-stage={grown?4:profile.highest} style={{ left: position + '%' }}>
                <Character stage={grown?4:profile.highest} fraction={grown?0:fraction} facing={facing} moving={moving}/>
            </div>
        </div>
        <div className={'ll-room-feedback' + (picked ? ' picked' : '')}>
            {!picked ? <><Hand size={19}/><span>{grown || profile.highest?'Tap the matching picture':action==='Crawl'?'Tap a picture to crawl to it':'Tap the matching picture'}<span className="ll-keys"> or press <kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd></span>.</span></> : <>
                <div role="status">
                    {grew ? <><strong>First steps!</strong> You can walk to the bakery.</> :
                        <><strong>{correct ? <Line>{lang === 'fr' ? 'Bravo!' : '¡Muy bien!'}</Line> : 'Look again.'}</strong>{' '}
                            {!correct && <>That’s <Line>{picked.answer}</Line>. </>}
                            <Line>{target.answer}</Line> = {target.meaning}.</>}
                </div>
                <button ref={next} className="ll-btn" type="button" onClick={grew ? goOut : ()=>another()}>
                    {grew ? <>Go outside <Map size={18}/></> : <>Next <ArrowRight size={18}/></>}
                </button>
            </>}
            {profile.highest > 0 && !picked && <button className="ll-link" type="button" onClick={goOut}><KeyRound size={16}/> Go outside</button>}
        </div>
        {picked && <PicturePhrase object={target.object}/>}
        </>}
    </section>;
}
