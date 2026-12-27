import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AudioLines, X } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import SoundPanel from './SoundPanel';
import { wordPattern } from './analyze';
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

function Popover({ entry, close, hold, leave }) {
    const box = useRef(null);
    const { target, word, lang, next, pinned } = entry;
    useEffect(() => {
        const element = box.current;
        function place() {
            if (!target.isConnected) return close();
            const anchor = target.getBoundingClientRect();
            const rect = element.getBoundingClientRect();
            const left = Math.max(10, Math.min(innerWidth - rect.width - 10, anchor.left + (anchor.width - rect.width) / 2));
            const above = anchor.top - rect.height - 9;
            const top = anchor.bottom + rect.height + 19 > innerHeight && above >= 10 ? above : anchor.bottom + 9;
            element.style.left = left + 'px';
            element.style.top = Math.max(10, Math.min(innerHeight - rect.height - 10, top)) + 'px';
        }
        place();
        if (pinned) element.focus({ preventScroll: true });
        const observer = new ResizeObserver(place);
        observer.observe(element);
        window.addEventListener('resize', place);
        window.addEventListener('scroll', place, true);
        return () => {
            observer.disconnect();
            window.removeEventListener('resize', place);
            window.removeEventListener('scroll', place, true);
        };
    }, [target, pinned, close]);
    return createPortal(<aside ref={box} role="dialog" tabIndex={-1} aria-label={'Pronunciation of ' + word}
        className="sound-popover" onPointerEnter={hold} onPointerLeave={leave}
        onFocus={hold} onBlur={event => {
            if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close();
        }}>
        <button className="sound-close" type="button" aria-label="Close pronunciation" onClick={() => close(true)}><X /></button>
        <SoundPanel key={word + lang + next} word={word} lang={lang} next={next} />
    </aside>, document.body);
}

export default function SoundLens({ lang = 'fr', legacy = false, enabled = false, onToggle }) {
    const { pathname } = useLocation();
    const [entry, setEntry] = useState(null);
    const [inspect, setInspect] = useState(false);
    const timer = useRef(null);
    const active = legacy ? inspect : enabled;
    const hold = () => clearTimeout(timer.current);
    function close(restore) {
        hold();
        if (restore === true) entry?.target.focus({ preventScroll: true });
        setEntry(null);
    }
    function leave(event) {
        if (event?.relatedTarget?.closest?.('.sound-popover')) return;
        hold();
        if (!entry?.pinned) timer.current = setTimeout(() => setEntry(null), 360);
    }
    useEffect(() => {
        function resolve(event) {
            const target = event.target;
            if (!target.closest || target.closest('.sound-popover, [data-lens-control], input, textarea, select')) return;
            const marked = target.closest('[data-pronounce]');
            const word = marked?.dataset.pronounce ||
                (active && (legacy || target.closest('[lang="fr"], [lang="es"]')) && textAtPointer(event));
            if (!word) return;
            const language = target.closest('[lang]')?.lang?.slice(0, 2);
            return { target: marked || target, word, next:marked?.dataset.next, lang: ['es', 'fr'].includes(language) ? language : lang };
        }
        function hover(event) {
            if (event.pointerType !== 'mouse' || entry?.pinned) return;
            const hit = resolve(event);
            if (!hit) return;
            hold();
            if (entry?.target !== hit.target || entry.word !== hit.word) {
                timer.current = setTimeout(() => setEntry({ ...hit, pathname }), 300);
            }
        }
        function click(event) {
            if (event.target.closest('.sound-popover, [data-lens-control]')) return;
            hold();
            const hit = resolve(event);
            if (!hit || (!active && hit.target.tagName !== 'BUTTON')) {
                setEntry(null);
                return;
            }
            event.preventDefault();
            event.stopPropagation();
            setEntry({ ...hit, pathname, pinned: true });
        }
        function escape(event) {
            if (event.target.matches?.('button[data-pronounce]') && ['Enter', ' '].includes(event.key)) {
                event.preventDefault();
                event.stopPropagation();
                if (!event.repeat) event.target.click();
                return;
            }
            if (event.key !== 'Escape' || (!entry && !active)) return;
            event.stopPropagation();
            event.preventDefault();
            if (entry) close(true);
            else if (legacy) setInspect(false);
            else onToggle?.();
        }
        document.addEventListener('pointerover', hover);
        document.addEventListener('pointerout', leave);
        document.addEventListener('click', click, true);
        document.addEventListener('keydown', escape, true);
        return () => {
            document.removeEventListener('pointerover', hover);
            document.removeEventListener('pointerout', leave);
            document.removeEventListener('click', click, true);
            document.removeEventListener('keydown', escape, true);
        };
    });
    useEffect(() => () => clearTimeout(timer.current), [pathname, active]);
    return <>
        {legacy && <button type="button" className="legacy-lens" data-lens-control aria-pressed={active}
            title="Inspect the pronunciation of French words" onClick={() => { close(); setInspect(!active); }}>
            <AudioLines size={18} /> {active ? 'Tap French words · Done' : 'Sounds'}
        </button>}
        {entry && entry.pathname === pathname && <Popover entry={entry} close={close} hold={hold} leave={leave} />}
    </>;
}
