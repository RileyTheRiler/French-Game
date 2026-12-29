import { phraseTokens } from '../../src/pronunciation/tokenize.js';
import { analyzeWord } from '../../src/pronunciation/analyze.js';
import { comparisons } from '../../src/pronunciation/comparisons.js';
import { contrastClip } from '../../src/learning/data/contrasts.js';
import { numberExamples, patternSets } from '../../src/pronunciation/spellingPatterns.js';
import { predictionWords } from '../../src/learning/data/trySounds.js';
import { lanternLines } from '../../src/learning/lantern/plans.js';
import { previewLines } from '../../src/learning/growth/preview.js';
export default function samplesFor(lang) {
    const keys = [new Set(), new Set()];
    const key = (s, b = 0) => keys[b].add(s.normalize('NFC').trim().toLowerCase());
    // Nested spelling comparisons and predictions are reachable from
    // a single letter. Include their words even when no plan mentions them.
    for (const { words } of Object.values(patternSets[lang])) for (const name of words) key(name);
    for (const { word } of predictionWords(lang)) key(word);
    if (lang === 'fr') for (const text of numberExamples) key(text);
    const guides = lang === 'fr' ? ['six', 'dix'] : ['pingüino', 'nunca', 'noche', 'cinco'];
    const lines = [...lanternLines(lang), ...previewLines(lang), ...guides];
    for (const text of lines) {
        key(text);
        for (const { word, next, phrase } of phraseTokens(text)) {
            key(word);
            const reading = analyzeWord(word, lang, next, phrase);
            if (!reading || reading.approximate) throw Error('Check ' + lang + ' · ' + word);
            if (phrase) {
                key(phrase);
                key('plus tôt');
            }
            if (reading.link || reading.muted || reading.beforeEt || reading.beforeSucre) key(word + ' ' + next);
            for (const part of reading.parts) for (const ex of comparisons(part, word, lang)) key(ex.word);
            const other = contrastClip(lang, word);
            if (other) key(other, 1);
        }
    }
    return keys.map((k) => [...k].sort());
}
