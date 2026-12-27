import { Fragment } from 'react';
import { wordPattern } from './analyze';

// Keep punctuation and spacing intact for screen readers, copy and paste.
// In an existing button, hover still works. The sound lens switches taps
// from the game's normal action to word inspection.
export default function Words({ children, lang = 'fr', interactive = true }) {
    if (typeof children !== 'string') return children;
    const Tag = interactive ? 'button' : 'span';
    const tokens = [];
    let end = 0;
    const matches = [...children.matchAll(wordPattern)];
    for (const [i, match] of matches.entries()) {
        const next = matches[i+1];
        const neighbour = next && /^\s+$/u.test(children.slice(match.index + match[0].length, next.index)) ? next[0] : undefined;
        const word = match[0];
        const after = match.index + word.length;
        // French keeps a space before strong punctuation. Keep that space
        // intact without stranding the mark on a line by itself.
        const mark = lang==='fr' && children.slice(after).match(/^[ \u00a0\u202f]+[?!;:»]+/u)?.[0];
        const token = <Tag type={interactive ? 'button' : undefined} className="sound-word" lang={lang}
            data-pronounce={word} data-next={neighbour} aria-haspopup={interactive ? 'dialog' : undefined}>{word}</Tag>;
        tokens.push(<Fragment key={match.index}>
            {children.slice(end, match.index)}
            {mark ? <span className="sound-ending">{token}{mark}</span> : token}
        </Fragment>);
        end = after + (mark?.length || 0);
    }
    return <span data-phrase="" lang={lang}>{tokens}{children.slice(end)}</span>;
}
