import { Fragment, useState } from 'react';
import { phraseTokens } from './tokenize';

// Render the shortcut legend inside the text area, so it never blocks the
// passage or the navigation bar. Its labels stay out of copies and transcripts.
function ShortcutGuide() {
    return <span className="sound-keys" lang="en" aria-hidden="true">
        <span data-label="Words"><kbd data-key="←"/><kbd data-key="→"/></span>
        <span data-label="Sounds"><kbd data-key="Enter"/></span>
        <span data-label="Next"><kbd data-key="Tab"/></span>
    </span>;
}

function moveWord(event) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
    const words = [...event.currentTarget.querySelectorAll('button[data-pronounce]')];
    const current = words.indexOf(event.target);
    if (current<0) return;
    event.preventDefault();
    event.stopPropagation();
    const next = event.key==='Home' ? 0 : event.key==='End' ? words.length-1 :
        current + (event.key==='ArrowRight' ? 1 : -1);
    words[next]?.focus();
}

// Keep punctuation and spacing intact for screen readers, copy and paste.
// In an existing button, hover still works. The sound lens switches taps
// from the game's normal action to word inspection.
export default function Words({ children, lang = 'fr', interactive = true, glosses, includeWord, wordState }) {
    const [cursor,setCursor] = useState(null);
    if (typeof children !== 'string') return children;
    const Tag = interactive ? 'button' : 'span';
    const parts = phraseTokens(children);
    const words = includeWord ? parts.filter(part=>includeWord(part.word)) : parts;
    const group = interactive && words.length>1;
    const current = cursor?.text===children ? cursor : null;
    const active = current?.index ?? 0;
    const tokens = [];
    let end = 0;
    for (const { word, index, next: neighbour, phrase } of words) {
        const after = index + word.length;
        // Inline buttons otherwise leave punctuation stranded at line breaks.
        // Keep the text intact, including spaces inside French quotes.
        const between = children.slice(end,index);
        const opening = between.match(/[¿¡«“(]+[ \u00a0\u202f]*$/u)?.[0] ?? '';
        const closing = children.slice(after).match(lang==='fr' ?
            /^(?:[.,…]+|[ \u00a0\u202f]*[?!;:»”)]+)+/u : /^[.,…?!;:»”)]+/u)?.[0] ?? '';
        const token = <Tag type={interactive ? 'button' : undefined} className="sound-word" lang={lang}
            tabIndex={group ? (tokens.length===active ? 0 : -1) : undefined}
            data-gloss-start={glosses ? index : undefined}
            data-word-state={wordState?.(word, glosses?.[tokens.length])} data-pronounce={word}
            data-next={neighbour && (!includeWord || includeWord(neighbour)) ? neighbour : undefined} data-reading={lang==='fr' ? phrase : undefined} data-gloss={glosses?.[tokens.length]} aria-haspopup={interactive ? 'dialog' : undefined}>{word}</Tag>;
        tokens.push(<Fragment key={index}>
            {between.slice(0,between.length-opening.length)}
            {opening || closing ? <span className="sound-ending">{opening}{token}{closing}</span> : token}
        </Fragment>);
        end = after + closing.length;
    }

    // One Tab stop per passage. Remember the selected word when leaving the
    // toolbar, including after moving between words in the pronunciation panel.
    const toolbar = group ? {
        role:'toolbar',
        // A surrounding heading takes this accessible name. Keep the actual
        // spoken phrase intact instead of replacing it with a generic label.
        'aria-label':children,
        'data-word-keys':current?.keys || undefined,
        'aria-keyshortcuts':'ArrowLeft ArrowRight Home End',
        onFocus(event) {
            const index = [...event.currentTarget.querySelectorAll('button[data-pronounce]')].indexOf(event.target);
            if (index<0) return;
            // Do not collapse the legend on blur. That could shift an answer
            // out from under the pointer between pointerdown and pointerup.
            const keys = current?.keys || event.target.matches(':focus-visible');
            setCursor({ index, text:children, keys });
        },
        onKeyDown:moveWord
    } : {};
    return <span data-phrase="" lang={lang} {...toolbar}>
        {group && <ShortcutGuide/>}
        {tokens}{children.slice(end)}
    </span>;
}
