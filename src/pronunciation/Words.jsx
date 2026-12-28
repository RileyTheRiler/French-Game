import { Fragment } from 'react';
import { phraseTokens } from './tokenize';

// Keep punctuation and spacing intact for screen readers, copy and paste.
// In an existing button, hover still works. The sound lens switches taps
// from the game's normal action to word inspection.
export default function Words({ children, lang = 'fr', interactive = true, glosses }) {
    if (typeof children !== 'string') return children;
    const Tag = interactive ? 'button' : 'span';
    const tokens = [];
    let end = 0;
    for (const { word, index, next: neighbour, phrase } of phraseTokens(children)) {
        const after = index + word.length;
        // Inline buttons otherwise leave punctuation stranded at line breaks.
        // Keep the text intact, including spaces inside French quotes.
        const between = children.slice(end,index);
        const opening = between.match(/[¿¡«“(]+[ \u00a0\u202f]*$/u)?.[0] ?? '';
        const closing = children.slice(after).match(lang==='fr' ?
            /^(?:[.,…]+|[ \u00a0\u202f]*[?!;:»”)]+)+/u : /^[.,…?!;:»”)]+/u)?.[0] ?? '';
        const token = <Tag type={interactive ? 'button' : undefined} className="sound-word" lang={lang}
            data-pronounce={word} data-next={neighbour} data-reading={lang==='fr' ? phrase : undefined} data-gloss={glosses?.[tokens.length]} aria-haspopup={interactive ? 'dialog' : undefined}>{word}</Tag>;
        tokens.push(<Fragment key={index}>
            {between.slice(0,between.length-opening.length)}
            {opening || closing ? <span className="sound-ending">{opening}{token}{closing}</span> : token}
        </Fragment>);
        end = after + closing.length;
    }
    return <span data-phrase="" lang={lang}>{tokens}{children.slice(end)}</span>;
}
