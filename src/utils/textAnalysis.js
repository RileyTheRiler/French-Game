import { wordPattern } from '../pronunciation/tokenize';
import { normalizeText } from './textMatching';

// Share word boundaries with the sound cards, retaining line breaks,
// punctuation and any numbers around the words in the original passage.
export function tokenize(text) {
    const source = text.normalize('NFC');
    const tokens = [];
    let end = 0;
    for (const match of source.matchAll(wordPattern)) {
        if (end < match.index) tokens.push({text:source.slice(end,match.index),isWord:false});
        tokens.push({text:match[0],isWord:true});
        end = match.index + match[0].length;
    }
    if (end < source.length) tokens.push({text:source.slice(end),isWord:false});
    return tokens;
}

export function analyzeText(text, vocabulary) {
    const lookup = new Map();
    for (const entry of vocabulary) {
        const key = normalizeText(entry.french);
        if (!key) continue;
        if (!lookup.has(key)) lookup.set(key,[]);
        lookup.get(key).push(entry);
    }
    return tokenize(text).map(token => {
        if (!token.isWord) return {...token,status:'neutral'};
        const matches = lookup.get(normalizeText(token.text));
        if (!matches) return {...token,status:'new'};
        const [word] = matches;
        return {...token, status:word.level >= 5 ? 'known' : 'learning', wordId:word.id,word,matches};
    });
}
