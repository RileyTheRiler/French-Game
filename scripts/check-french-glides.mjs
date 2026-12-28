// An editorial check of one spelling family. Lexique contains phoneme
// strings for whole words. It cannot verify the inspector's letter groups.
import { readFileSync } from 'node:fs';
import { loadLexique } from './check-french.mjs';
import { analyzeWord } from '../src/pronunciation/analyze.js';

if (process.argv.length!==3) throw Error('Provide the path to Lexique383.txt');
const counts={};
function row(group) {
    return counts[group]??={forms:0, exact:0, estimates:0, glide:0, referenceGlide:0, disagreement:0};
}
const reference=loadLexique(readFileSync(process.argv[2]));
for (const [word,readings] of reference) {
    if (!/^\p{L}+$/u.test(word)) continue;
    // Lexique's normalised spellings use oe for œ. Each word counts once,
    // under the first matching vowel, including borrowings and exceptions.
    const group=word.match(/(oe|ue|eu|ou|a|e)(?:ill|ils?$)/u)?.[1];
    if (!group) continue;
    const {ipa,approximate}=analyzeWord(word,'fr');
    const glide=ipa.includes('j');
    const referenceGlide=[...readings].some(phones=>phones.includes('j'));
    for (const r of [row(group),row('total')]) {
        r.forms++;
        if (readings.has(ipa)) r.exact++;
        if (approximate) r.estimates++;
        if (glide) r.glide++;
        if (referenceGlide) r.referenceGlide++;
        if (glide!==referenceGlide) r.disagreement++;
    }
}
console.log('Lexique 3.83 · /j/ anywhere in an isolated form · a diagnostic, not a measure of accuracy');
console.table(counts);
