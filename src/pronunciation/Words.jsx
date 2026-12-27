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
    for (const { word, index, next: neighbour } of phraseTokens(children)) {
        const after = index + word.length;
        // French keeps a space before strong punctuation. Keep that space
        // intact without stranding the mark on a line by itself.
        const mark = lang==='fr' && children.slice(after).match(/^[ \u00a0\u202f]+[?!;:»]+/u)?.[0];
        const token = <Tag type={interactive ? 'button' : undefined} className="sound-word" lang={lang}
            data-pronounce={word} data-next={neighbour} data-gloss={glosses?.[tokens.length]} aria-haspopup={interactive ? 'dialog' : undefined}>{word}</Tag>;
        tokens.push(<Fragment key={index}>
            {children.slice(end, index)}
            {mark ? <span className="sound-ending">{token}{mark}</span> : token}
        </Fragment>);
        end = after + (mark?.length || 0);
    }
    return <span data-phrase="" lang={lang}>{tokens}{children.slice(end)}</span>;
}
