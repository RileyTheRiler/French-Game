import { analyzeWord } from './analyze';
import { shuffle } from '../learning/model';

// Show both sides as targets before repeating a particular word. The side
// of the correct button and the model voice are independent of each other.
export function makePairs(group, random=Math.random) {
    const pairs = shuffle(group.pairs,random);
    const count = Math.min(5,pairs.length);
    const startingSide = random()<0.5 ? 0 : 1;
    return pairs.slice(0,count).map(([first,a,second,b],i) => {
        const items = [{word:first,meaning:a},{word:second,meaning:b}];
        return { target:items[(i+startingSide)%2], choices:shuffle(items,random) };
    });
}

// Mark the spelling for the single changed phoneme, or the stressed vowel.
// Keep silent letters in place so that the entire word stays legible.
export function contrastReading(word, group, lang) {
    const {ipa,parts} = analyzeWord(word,lang);
    const marked = group.sounds.length
        ? parts.findIndex(part=>group.sounds.includes(part.sound))
        : parts.findIndex(part=>part.stress);
    return {ipa, before:parts.slice(0,marked).map(part=>part.letters).join(''),
        focus:parts[marked]?.letters, after:parts.slice(marked+1).map(part=>part.letters).join('')};
}
