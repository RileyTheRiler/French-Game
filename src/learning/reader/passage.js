import { phraseTokens } from '../../pronunciation/tokenize';
import { normalizeText } from '../../utils/textMatching';

// Preserve the original punctuation and line breaks. Bound the number of
// interactive words in the DOM at once without truncating the user's text.
export function readingPages(input, limit=850) {
    const source=input.normalize('NFC');
    const pages=[];
    let rest=source;
    while (rest.length>limit) {
        const excerpt=rest.slice(0,limit);
        const stops=[...excerpt.matchAll(/[.!?…][»”")]*\s+|\n+/gu)];
        const edges=[...excerpt.matchAll(/\s+/gu)];
        const stop=stops.at(-1);
        const edge=stop && stop.index>limit/2 ? stop : edges.at(-1);
        const forward=edge ? 0 : rest.indexOf(' ',limit);
        if (!edge && forward<0) break;
        const split=edge ? edge.index+edge[0].length : forward+1;
        pages.push(rest.slice(0,split));
        rest=rest.slice(split);
    }
    if (rest) pages.push(rest);
    return pages;
}

export function readable(word) {
    return word.length<=80 && /^\p{Script=Latin}[\p{Script=Latin}'’‐‑-]*$/u.test(word);
}

export function readingWords(text) {
    return phraseTokens(text).filter(part=>readable(part.word));
}

// A match tells us that a form is listed. Without a contextual analysis
// even a very common spelling can have several quite different senses.
export function courseExamples(course) {
    const examples=new Map();
    for (const {answer,meaning} of [...course.first,...course.bank.filter(card=>card.kind==='recall')]) {
        if (!answer || !meaning) continue;
        const keys=[normalizeText(answer)];
        const noun=answer.match(/^(?:la|le|les|el|los|las) (\p{L}+)$/iu);
        if (noun) keys.push(normalizeText(noun[1]));
        for (const key of keys) {
            const rows=examples.get(key)??[];
            if (!rows.some(row=>row.answer===answer && row.meaning===meaning)) rows.push({answer,meaning});
            examples.set(key,rows);
        }
    }
    return examples;
}

export function coverWord(page, target) {
    const key=normalizeText(target);
    let count=0;
    let text='';
    let last=0;
    for (const {word,index} of readingWords(page)) {
        if (normalizeText(word)!==key) continue;
        text+=page.slice(last,index)+'____';
        last=index+word.length;
        count++;
    }
    return {text:text+page.slice(last),count};
}

// This is exact recall of a page, never an evaluation of paraphrases.
// Tolerate typography and case. A learner can retry an accent or reveal
// the original. Keep ñ distinct from n, and keep separate words separate.
export function compareRecall(input, original) {
    const value=normalizeText(input);
    const target=normalizeText(original);
    if (!value) return 'empty';
    if (value===target) return 'same';
    const withoutMarks=text=>text.normalize('NFD').replace(/[\u0300\u0301\u0302\u0308\u0327]/gu,'');
    if (withoutMarks(value)===withoutMarks(target)) return 'marks';
    return 'other';
}
