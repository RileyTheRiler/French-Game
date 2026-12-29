import { soundExamples } from '../learning/data/patterns.js';
import { analyzeWord } from './analyze.js';

const examples = {};
const fold = text => text.normalize('NFC').toLowerCase();
// Keep the two n letters in pingüino in separate comparison sets. The
// spelling and phoneme agree while the tongue position changes.
function groupKey({sound,letters,variant}) {
    if (!sound) return 'silent:'+fold(letters);
    return variant ? sound+':'+variant : sound;
}

function buildExamples(lang) {
    const bank = new Map();
    for (const word of new Set(soundExamples[lang])) {
        const { parts, approximate } = analyzeWord(word,lang);
        if (approximate) continue;
        parts.forEach((part,index)=>{
            const {letters}=part;
            const key = groupKey(part);
            if (!bank.has(key)) bank.set(key,[]);
            const group = bank.get(key);
            if (group.some(ex=>ex.word===word)) return;
            group.push({
                word, letters,
                before:parts.slice(0,index).map(p=>p.letters).join(''),
                after:parts.slice(index+1).map(p=>p.letters).join('')
            });
        });
    }
    return bank;
}

// Give the learner two familiar examples of this spelling, then show an
// alternative spelling when there is one for the same sound.
export function comparisons(part, word, lang) {
    if (!part || part.link || part.separator) return [];
    const bank = examples[lang] ??= buildExamples(lang);
    // Match España and México regardless of how the learner typed them,
    // retaining the original spelling and accents on the audio buttons.
    const letters = fold(part.letters);
    const current = fold(word);
    const all = (bank.get(groupKey(part)) ?? []).filter(ex=>fold(ex.word)!==current);
    const same = all.filter(ex=>fold(ex.letters)===letters);
    const other = all.filter(ex=>fold(ex.letters)!==letters);
    return [...same.slice(0,2),...other,...same.slice(2)].slice(0,3);
}
