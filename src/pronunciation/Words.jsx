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
    for (const match of children.matchAll(wordPattern)) {
        const word = match[0];
        tokens.push(<Fragment key={match.index}>
            {children.slice(end, match.index)}
            <Tag type={interactive ? 'button' : undefined} className="sound-word" lang={lang}
                data-pronounce={word} aria-haspopup={interactive ? 'dialog' : undefined}>{word}</Tag>
        </Fragment>);
        end = match.index + word.length;
    }
    return <span lang={lang}>{tokens}{children.slice(end)}</span>;
}
