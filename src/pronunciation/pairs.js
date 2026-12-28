import { analyzeWord } from './analyze';
import { shuffle } from '../learning/model';

// Balance the target sounds separately from button order. The order of
// whole turns is shuffled after pairing each prompt with a speaker.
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

// In these recordings, a pair may be hard to distinguish even for a
// fluent listener. Allow a comparison with B, keep the prompt in A.
// The condition refers to the pair, never to the correct answer.
export const comparisonOnly = ({group,question}) => group.id==='e_eh'||
    (group.id==='an_on'&&question.choices.some(item=>item.word==='blanc'));

// The target side alternates within each group. Using B, A, A, B lets
// both speakers model both sounds over four turns. The first target and
// the order of the buttons are shuffled separately.
export function voiceSequence(items) {
    let count=0;
    return items.map(item=>{
        if(comparisonOnly(item)) return 'A';
        return ['B','A','A','B'][count++%4];
    });
}

export function pairPrompts(items, random=Math.random) {
    const voices=voiceSequence(items);
    const turns=items.map((item,i)=>({...item,voice:voices[i]}));
    // Give mixed mode a B example immediately whenever one is available.
    // Avoid a predictable alternation of target sounds after the first turn.
    const first=turns.find(turn=>turn.voice==='B');
    return first ? [first,...shuffle(turns.filter(turn=>turn!==first),random)] : shuffle(turns,random);
}

export function pairResults(results) {
    const checked=results.filter(answer=>answer.correct!==null);
    const count=group=>group.filter(answer=>answer.correct).length;
    const byVoice=['A','B','device'].flatMap(voice=>{
        const heard=checked.filter(answer=>answer.voice===voice);
        return heard.length?[{voice,matched:count(heard),answered:heard.length}]:[];
    });
    return {matched:count(checked),answered:checked.length,compared:results.length-checked.length,byVoice};
}
