// Diagnostic for editors. Never execute, install or ship the supplied dictionary.
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { createHash } from 'node:crypto';
import { phraseTokens } from '../src/pronunciation/tokenize.js';
import { spanish } from '../src/pronunciation/spanish.js';
import { formatIPA } from '../src/pronunciation/ipa.js';

const digest = '4ea83728e759f6179efb8774cb21a6de245729abed08f7e2808cf1c02499a1dc';

export function loadReference(source) {
    if (createHash('sha256').update(source).digest('hex') !== digest) {
        throw new Error('Expected the original package/lib/es_MX.js from ipa-dict@1.0.3. See docs/SPEECH.md.');
    }
    const start = 'module.exports = JSON.parse(';
    const reference = Object.create(null);
    const chunks = source.toString('utf8').split('\n').filter(row=>row.startsWith(start));
    for (const line of chunks) {
        const entries = JSON.parse(JSON.parse(line.slice(start.length, line.lastIndexOf(');'))));
        Object.assign(reference,entries);
    }
    return reference;
}

// Collapse a few known transcription conventions only to prioritise review.
// A match after this step cannot establish that the sounds are interchangeable.
const broadForms = { β:'b', ð:'d', ɣ:'g', ɡ:'g', ʎ:'ʝ', ŋ:'n', ɱ:'n', ɟ:'ʝ' };
function broad(ipa) {
    return ipa.replace(/[͡ˌˈ]/gu,'').replaceAll('ɟʝ','ʝ').replace(/[βðɣɡʎŋɱɟ]/gu,letter=>broadForms[letter]);
}

function stressIndex(ipa) {
    const position = ipa.indexOf('ˈ');
    if (position<0 || ipa.lastIndexOf('ˈ')!==position) return null;
    return ipa.slice(0,position).replace(/[^aeiou]/gu,'').length;
}

export function inspectForm(word, entries = []) {
    const ipa = word.split(/[’'‐‑-]/u).map(piece=>formatIPA(spanish(piece).parts)).join('');
    const readings = entries.map(value=>value.trim().replaceAll('/','').normalize('NFC'));
    const issues = [];
    if (!readings.length) issues.push('no entry');
    else if (!readings.some(value=>broad(value)===broad(ipa))) issues.push('sounds');
    // Count vowel positions as well as vowel quality. In pícnic a comparison
    // of the stressed vowel alone would fail to flag misplaced stress.
    const vowels = value=>value.replace(/[^aeiou]/gu,'');
    const comparable = stressIndex(ipa)===null ? [] : readings.filter(value=>
        stressIndex(value)!==null && vowels(value)===vowels(ipa));
    if (comparable.length && !comparable.some(value=>stressIndex(value)===stressIndex(ipa))) issues.push('stress');
    return {word, ipa, readings, issues, comparable:comparable.length>0};
}

export function compareSpanish(lines, reference) {
    const forms = new Set(lines.flatMap(line=>phraseTokens(line).map(({word})=>word.toLowerCase().normalize('NFC'))));
    const rows = [...forms].sort().map(word=>inspectForm(word,Object.hasOwn(reference,word) ? reference[word] : []));
    const flagged = issue=>rows.filter(row=>row.issues.includes(issue)).length;
    return {
        counts: {
            words:rows.length, covered:rows.length-flagged('no entry'), missing:flagged('no entry'),
            soundDifferences:flagged('sounds'), comparableStress:rows.filter(row=>row.comparable).length,
            stressDifferences:flagged('stress')
        },
        review:rows.filter(row=>row.issues.length)
    };
}

if (process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) {
    const [, , file, mode] = process.argv;
    if (!file || file.startsWith('--') || (mode && mode!=='--details')) {
        console.error('Usage: npm run check:spanish -- path/to/package/lib/es_MX.js [--details]');
        process.exitCode = 1;
    } else {
        const catalog = JSON.parse(readFileSync(new URL('../src/learning/data/es-speech.json',import.meta.url)));
        const report = compareSpanish(Object.keys(catalog.clips), loadReference(readFileSync(file)));
        console.log('IPA Dict 1.0.3 · es_MX · editorial checks only');
        console.table(report.counts);
        if (mode==='--details') {
            console.log('review\tword\tinspector\treference');
            for (const row of report.review) console.log([row.issues.join(', '),row.word,row.ipa,row.readings.join(' | ')].join('\t'));
        }
    }
}
