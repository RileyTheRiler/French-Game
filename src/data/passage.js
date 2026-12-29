import { wordPattern } from '../pronunciation/tokenize.js';

// The original readers store punctuation separately from lexical items.
// The screen, pronunciation neighbours and the audio catalog share this text.
export function passageText(content) {
    let open = false;
    return content
        .map((entry) => entry.word + (entry.paragraph ? '\n' : ''))
        .join(' ')
        .replace(/\n /g, '\n')
        .replace(/ +([.,])/g, '$1')
        .replace(/"/g, () => {
            open = !open;
            return open ? '«' : '»';
        });
}

export function passageGlosses(content) {
    return content.flatMap(({ word, translation }) => {
        const tokens = word.match(wordPattern) ?? [];
        const label = tokens.length > 1 ? word + ' · ' + translation : translation;
        return tokens.map(() => label);
    });
}
