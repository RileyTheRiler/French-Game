// Compare the inspector's single-word readings, never user text. The
// third-party reference stays outside both the repository and the app.
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { pathToFileURL } from 'node:url';
import { analyzeWord, wordPattern } from '../src/pronunciation/analyze.js';

const digest='fe2cb931f774d4c44abb92fa785a8425b74f668373012ad22e3980fb1bfea0de';
const symbols={
    E:'ɛ', O:'ɔ', '°':'ə', G:'ŋ', N:'ɲ', S:'ʃ', Z:'ʒ', R:'ʁ',
    '5':'ɛ̃', '\u00a7':'ɔ̃', '@':'ɑ̃', '1':'œ̃', '2':'ø', '9':'œ', '8':'ɥ'
};

const spelling=value=>value.normalize('NFC').toLowerCase().replaceAll('’',"'").replaceAll('œ','oe').replaceAll('æ','ae');

export function parseLexique(data) {
    const table=new Map();
    const rows=data.split(/\r?\n/);
    if(!rows[0].startsWith('1_ortho\t2_phon\t')) throw new Error('Expected the Lexique 3.83 spelling and phonology columns');
    for(const row of rows.slice(1)) {
        const [form,phones]=row.split('\t',2);
        // Reject corrupt data such as the date in the entry for marin.
        if(!form || !phones || [...phones].some(p=>!Object.hasOwn(symbols,p) && !/^[abdefgijklmnoprstuvwxyz]$/.test(p))) continue;
        const key=spelling(form);
        if(!table.has(key)) table.set(key,new Set());
        table.get(key).add([...phones].map(p=>symbols[p]??p).join(''));
    }
    return table;
}

export function loadLexique(bytes) {
    if(createHash('sha256').update(bytes).digest('hex')!==digest) throw new Error('Expected the pinned Lexique383.txt from pylexique 1.5.1');
    return parseLexique(bytes.toString('latin1'));
}

// These classes only sort the review queue. Schwa and vowel contrasts
// can change the meaning, and regional distributions vary.
function groupVowels(ipa) {
    return ipa.replaceAll('ə','').replaceAll('œ̃','ɛ̃').replaceAll('ɡ','g')
        .replace(/[eɛ](?!\p{M})/gu,'E').replace(/[oɔ](?!\p{M})/gu,'O')
        .replace(/ɑ(?!\p{M})/gu,'a').replace(/[øœ](?!\p{M})/gu,'U');
}

export function compareFrench(lines,reference,extraFrench) {
    const forms=new Set(lines.flatMap(line=>line.toLowerCase().normalize('NFC').match(wordPattern)??[]));
    const counts={forms:forms.size,exact:0,vowelReview:0,otherReview:0,unlisted:0};
    const review=[];
    for(const word of [...forms].sort()) {
        const {ipa}=analyzeWord(word,'fr',undefined,undefined,extraFrench);
        const readings=[...(reference.get(spelling(word))??[])];
        if(!readings.length) {
            counts.unlisted++;
            review.push({issue:'unlisted',word,ipa,readings});
        } else if(readings.includes(ipa)) {
            counts.exact++;
        } else {
            const issue=readings.some(value=>groupVowels(value)===groupVowels(ipa))?'vowelReview':'otherReview';
            counts[issue]++;
            review.push({issue,word,ipa,readings});
        }
    }
    return {counts,review};
}

if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) {
    const [, , file,...options]=process.argv;
    if(!file || file.startsWith('--') || options.some(flag=>!['--details','--lookup'].includes(flag))) {
        console.error('Usage: npm run check:french -- path/to/Lexique383.txt [--lookup] [--details]');
        process.exitCode=1;
    } else {
        const reference=loadLexique(readFileSync(file));
        const extra=options.includes('--lookup') ?
            JSON.parse(readFileSync(new URL('../src/pronunciation/fr-lookup.json',import.meta.url))) : undefined;
        const entries=extra ?? JSON.parse(readFileSync(new URL('../src/learning/data/fr-speech.json',import.meta.url))).clips;
        const words=Object.keys(entries);
        const report=compareFrench(words,reference,extra);
        console.log('Lexique 3.83 · isolated forms · editorial checks only');
        if (extra) {
            const baseline=compareFrench(words,reference);
            const before=new Set(baseline.review.map(row=>row.word));
            const lost=report.review.filter(row=>!before.has(row.word));
            console.table({estimates:baseline.counts,lookup:report.counts});
            console.log('Earlier exact matches to review',lost.length);
        } else console.table(report.counts);
        if(options.includes('--details')) {
            console.log('review\tword\tinspector\treference');
            for(const row of report.review) console.log([row.issue,row.word,row.ipa,row.readings.join(' | ')].join('\t'));
        }
    }
}
