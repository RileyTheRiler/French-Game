import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AudioLines, ArrowLeft, ArrowRight, EyeOff, X } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import SoundPanel from './SoundPanel';
import { wordPattern } from './analyze';
import { canPreview } from './hover';
import './sounds.css';

function textAtPointer(event) {
    const { clientX: x, clientY: y } = event;
    const position = document.caretPositionFromPoint?.(x, y);
    const fallback = !position && document.caretRangeFromPoint?.(x, y);
    const node = position?.offsetNode || fallback?.startContainer;
    const offset = position?.offset ?? fallback?.startOffset;
    if (node?.nodeType !== Node.TEXT_NODE || !event.target.contains(node)) return;
    for (const match of node.textContent.matchAll(wordPattern)) {
        const end = match.index + match[0].length;
        if (offset < match.index || offset > end) continue;
        const range = new Range();
        range.setStart(node, match.index);
        range.setEnd(node, end);
        const rect = range.getBoundingClientRect();
        if (x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom) return match[0];
    }
}

function neighbours(element) {
    const line = element.closest?.('[data-phrase]');
    if (!line) return null;
    const words = [...line.querySelectorAll('[data-pronounce]')];
    return words.length>1 ? {words,index:words.indexOf(element)} : null;
}

function Popover({ entry, close, hold, leave, move, WordAction }) {
    const box = useRef(null);
    const { target, word, lang, next, pinned } = entry;
    const line = neighbours(target);
    const review = target.closest('[data-review-chapter]');
    const recall=Boolean(target.closest('[data-word-recall]'));
    useLayoutEffect(()=>{
        if (!pinned || !recall) return;
        // Moving the pointer across a line previews sounds. Only a
        // deliberate selection changes the word chosen for practice.
        target.dispatchEvent(new Event('lingolift:select-word',{bubbles:true}));
    },[target,pinned,recall]);
    useLayoutEffect(() => {
        // Next and Previous reuse this dialog. Start at the spelling and IPA
        // even when the reader scrolled to reach the word controls.
        box.current.scrollTop = 0;
        box.current.scrollLeft = 0;
        // Freeze clocks and captions before showing the word panel.
        target.dispatchEvent(new Event('lingolift:inspect', { bubbles: true }));
    }, [target]);
    useLayoutEffect(() => {
        const element = box.current;
        // A learner may open a word guide mid-call. Reserve the lower edge
        // for persistent controls, including microphone mute and hang-up.
        const boundary = document.querySelector('[data-sound-boundary]');
        let position;
        function place(event) {
            if (!target.isConnected) return close();
            if (event?.target === element) return;
            const anchor = target.getBoundingClientRect();
            const bottom = boundary?.getBoundingClientRect().top;
            const available = bottom > 60 ? Math.min(innerHeight, bottom) : innerHeight;
            // Only move with the word or viewport. A longer tip or a new
            // recording must never move a different letter under the pointer.
            const key = [anchor.top, anchor.bottom, anchor.left, anchor.width, innerWidth, innerHeight, available].join();
            if (key === position) return;
            position = key;
            element.style.removeProperty('max-height');
            const rect = element.getBoundingClientRect();
            const left = Math.max(10, Math.min(innerWidth - rect.width - 10, anchor.left + (anchor.width - rect.width) / 2));
            element.style.left = left + 'px';
            const spaceAbove = anchor.top - 19;
            const spaceBelow = available - anchor.bottom - 19;
            // Hover must leave the word available for the click that pins it.
            // Reserve the gap even as more letters or tips open inside the card.
            // On click or Enter the pinned dialog can use the entire viewport.
            const above = rect.height > spaceBelow &&
                (rect.height <= spaceAbove || (!pinned && spaceAbove > spaceBelow));
            const space = above ? spaceAbove : spaceBelow;
            const height = pinned ? rect.height : Math.min(rect.height, Math.max(0,space));
            const top = above ? anchor.top - height - 9 : anchor.bottom + 9;
            const y = Math.max(10, Math.min(available - height - 10, top));
            const edge = !pinned && above ? Math.min(available - 10,anchor.top - 9) : available - 10;
            element.style.top = y + 'px';
            element.style.maxHeight = 'min(' + Math.max(0,edge-y) + 'px, calc(100dvh - ' + (y + 10) + 'px))';
        }
        place();
        if (pinned) element.focus({ preventScroll: true });
        const observer = new ResizeObserver(place);
        observer.observe(target);
        if (boundary) observer.observe(boundary);
        window.addEventListener('resize', place);
        window.addEventListener('scroll', place, true);
        return () => {
            observer.disconnect();
            window.removeEventListener('resize', place);
            window.removeEventListener('scroll', place, true);
        };
    }, [target, pinned, close]);
    // A modal dialog makes the rest of the document inert. Keep the sound
    // controls in that same top layer so clicks and focus stay available.
    const host = target.closest('dialog[open]') ?? document.body;
    return createPortal(<aside ref={box} role="dialog" tabIndex={-1} aria-label={'Pronunciation of ' + word}
        className="sound-popover" onPointerEnter={hold} onPointerLeave={leave}
        onFocus={hold} onBlur={event => {
            if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close();
        }}>
        <button className="sound-close" type="button" aria-label="Close pronunciation" onClick={() => close(true)}><X /></button>
        <SoundPanel key={word + lang + next + target.dataset.reading} word={word} lang={lang} next={next}
            phrase={target.dataset.reading} gloss={target.dataset.gloss}
            offlineOnly={Boolean(target.closest('[data-private-reading]'))}>
            {WordAction && review && target.dataset.gloss && <WordAction word={word}
                chapterId={review.dataset.reviewChapter} gloss={target.dataset.gloss} offset={Number(target.dataset.glossStart)}
                context={target.closest('[data-phrase]')?.textContent}/>}
        </SoundPanel>
        {recall && pinned && <button type="button" className="sound-recall" onClick={()=>{
            close();
            target.dispatchEvent(new Event('lingolift:cover-word',{bubbles:true}));
        }}>
            <EyeOff size={18}/> Cover in the text
        </button>}
        {line && <div className="sound-navigate">
            <button type="button" aria-label="Previous word" aria-keyshortcuts="ArrowLeft"
                disabled={line.index===0} onClick={()=>move(-1)}><ArrowLeft size={17}/> Previous</button>
            <span>{line.index+1} / {line.words.length}</span>
            <button type="button" aria-label="Next word" aria-keyshortcuts="ArrowRight"
                disabled={line.index===line.words.length-1} onClick={()=>move(1)}>Next <ArrowRight size={17}/></button>
        </div>}
    </aside>, host);
}

export default function SoundLens({ lang = 'fr', legacy = false, enabled = false, onToggle, WordAction }) {
    const { pathname } = useLocation();
    const [entry, setEntry] = useState(null);
    const [inspect, setInspect] = useState(false);
    const timer = useRef(null);
    const pending = useRef(null);
    const pointer = useRef(null);
    const dismissedAt = useRef(null);
    const active = legacy ? inspect : enabled;
    function hold() {
        clearTimeout(timer.current);
        pending.current=null;
    }
    function move(direction) {
        const line = entry && neighbours(entry.target);
        if (!line) return;
        const target = line.words[line.index+direction];
        if (!target) return;
        hold();
        target.scrollIntoView({block:'nearest',inline:'nearest'});
        setEntry({...entry, target, word:target.dataset.pronounce, next:target.dataset.next, pinned:true});
    }
    function close(restore) {
        hold();
        if (restore === true) {
            // When a panel overlapped its trigger, removing it can send a
            // new pointerover to the very same word without a mouse move.
            dismissedAt.current = pointer.current;
            const button = entry?.target.closest?.('button,[tabindex]') ?? entry?.target;
            button?.focus?.({ preventScroll:true });
        }
        setEntry(null);
    }
    function leave(event) {
        if (event?.relatedTarget?.closest?.('.sound-popover')) return;
        hold();
        if (!entry?.pinned) timer.current = setTimeout(() => setEntry(null), 360);
    }
    useEffect(() => {
        // On a hybrid device ignore the compatibility move at the point
        // of contact. A real change in position re-enables hover immediately.
        function touchEnd(event) {
            if (event.pointerType !== 'touch') return;
            hold();
            pointer.current = {x:event.clientX, y:event.clientY};
            dismissedAt.current = pointer.current;
        }
        function track(event) {
            if (event.pointerType !== 'mouse') return;
            const { clientX:x, clientY:y } = event;
            if (pointer.current?.x === x && pointer.current.y === y) return;
            pointer.current = {x, y};
            dismissedAt.current = null;
        }
        document.addEventListener('pointerup', touchEnd, true);
        document.addEventListener('pointermove', track, true);
        document.addEventListener('pointerover', track, true);
        return () => {
            document.removeEventListener('pointerup', touchEnd, true);
            document.removeEventListener('pointermove', track, true);
            document.removeEventListener('pointerover', track, true);
        };
    }, []);
    // Keep the document listeners in sync with the visible panel before
    // paint. Escape can arrive between inserting a word and a passive effect.
    useLayoutEffect(() => {
        function resolve(event, includeButton=false) {
            const target = event.target;
            if (!target.closest || target.closest('.sound-popover, [data-lens-control], input, textarea, select')) return;
            const marked = target.closest('[data-pronounce]') || (active && includeButton ?
                target.closest('button')?.querySelector('[data-pronounce]') : null);
            // Migrated collection games mark every French word. Leave their
            // English controls and face-down cards alone in inspection mode.
            if (!marked && target.closest('[data-explicit-words]')) return;
            const word = marked?.dataset.pronounce ||
                (active && (legacy || target.closest('[lang="fr"], [lang="es"]')) && textAtPointer(event));
            if (!word) return;
            const language = target.closest('[lang]')?.lang?.slice(0, 2);
            return { target: marked || target, word, next:marked?.dataset.next, lang: ['es', 'fr'].includes(language) ? language : lang };
        }
        function hover(event) {
            if (entry?.pinned || dismissedAt.current || !canPreview(event)) return;
            const hit = resolve(event);
            if (!hit) {
                if (event.type==='pointermove' && pending.current) hold();
                return;
            }
            if (pending.current?.target===hit.target && pending.current?.word===hit.word) return;
            hold();
            if (entry?.target !== hit.target || entry.word !== hit.word) {
                pending.current=hit;
                timer.current = setTimeout(() => {
                    pending.current=null;
                    if(hit.target.isConnected) setEntry({ ...hit, pathname });
                },300);
            }
        }
        function click(event) {
            if (event.target.closest('.sound-popover')) return;
            hold();
            if (event.target.closest('[data-lens-control]')) return setEntry(null);
            const hit = resolve(event,true);
            if (!hit || (!active && hit.target.tagName !== 'BUTTON')) {
                setEntry(null);
                return;
            }
            event.preventDefault();
            event.stopPropagation();
            setEntry({ ...hit, pathname, pinned: true });
        }
        function escape(event) {
            if (entry && event.target.closest?.('.sound-popover') && ['ArrowLeft','ArrowRight'].includes(event.key)) {
                event.preventDefault();
                event.stopPropagation();
                move(event.key==='ArrowLeft'?-1:1);
                return;
            }
            const wordButton=event.target.matches?.('button[data-pronounce]') ||
                (active && event.target.matches?.('button') && event.target.querySelector('[data-pronounce]'));
            if (wordButton && ['Enter', ' '].includes(event.key)) {
                event.preventDefault();
                event.stopPropagation();
                if (!event.repeat) event.target.click();
                return;
            }
            if (event.key !== 'Escape') return;
            if (!entry && pending.current) {
                hold();
                dismissedAt.current = pointer.current;
            }
            // Don't swallow Escape from an enclosing dialog or activity
            // when all we cancelled was a hover timer.
            if (!entry && !active) return;
            event.stopPropagation();
            event.preventDefault();
            if (entry) close(true);
            else if (legacy) setInspect(false);
            else onToggle?.();
        }
        // A scene change or scroll can put a new word under a stationary
        // pointer. Only an actual mouse movement should open its panel.
        document.addEventListener('pointermove', hover);
        document.addEventListener('pointerout', leave);
        document.addEventListener('click', click, true);
        document.addEventListener('keydown', escape, true);
        return () => {
            document.removeEventListener('pointermove', hover);
            document.removeEventListener('pointerout', leave);
            document.removeEventListener('click', click, true);
            document.removeEventListener('keydown', escape, true);
        };
    });
    useEffect(() => () => {
        clearTimeout(timer.current);
        pending.current = null;
        dismissedAt.current = null;
    }, [pathname, active]);
    return <>
        {legacy && <button type="button" className="legacy-lens" data-lens-control aria-pressed={active}
            title="Inspect the pronunciation of French words" onClick={() => { close(); setInspect(!active); }}>
            <AudioLines size={18} /> {active ? 'Done' : 'Sounds'}
        </button>}
        {entry && entry.pathname === pathname && <Popover WordAction={WordAction} entry={entry} close={close} hold={hold} leave={leave} move={move} />}
    </>;
}
