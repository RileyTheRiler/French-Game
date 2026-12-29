// Editorial comparison of written forms, using the pinned Mexican Spanish
// dictionary from check-spanish.mjs. Do not infer a phone from a recording.
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {loadReference} from './check-spanish.mjs';
import {spanish} from '../src/pronunciation/spanish.js';

// The transcription can write one affricate with two symbols. Only compare
// the same position when the underlying segments of the whole word line up.
function segments(text) {
    return [...text.normalize('NFC')
        .replace(/[ˈˌ/͡]/gu,'').replaceAll('ɡ','g')
        .replaceAll('tʃ','ʧ').replaceAll('ɟʝ','ʝ')];
}

function corresponds(sound,actual) {
    if (actual===sound) return true;
    if (sound==='n') return ['ŋ','ɱ','m','ɲ'].includes(actual);
    const broad={β:'b',ð:'d',ɣ:'g',z:'s',ʎ:'ʝ',j:'i'};
    return Object.hasOwn(broad,actual) && broad[actual]===sound;
}

export function comparePositions(word,entries=[]) {
    const {parts}=spanish(word);
    const sounds=parts.flatMap(p=>segments(p.sound));
    const aligned=entries.map(segments).filter(phones=>phones.length===sounds.length &&
        phones.every((symbol,i)=>corresponds(sounds[i],symbol)));
    const results=[];
    let index=0;
    for (const {letters,sound,variant} of parts) {
        if (variant) {
            const phones=[...new Set(aligned.map(reading=>reading[index]))];
            let finding='different';
            if (!entries.length) finding='no entry';
            else if (!aligned.length) finding='unaligned';
            else if (phones.includes(variant)) finding='match';
            // This dictionary writes /n/ before a dental stop even where
            // narrower descriptions distinguish [n̪]. Do not count that as
            // confirmation of a particular tongue placement.
            else if (variant==='n̪' && phones.includes('n')) finding='unmarked dental';
            results.push({word,letters,index,variant,phones,finding});
        }
        index+=segments(sound).length;
    }
    return results;
}

export function reviewPositions(clips,dict) {
    const words=Object.keys(clips).filter(w=>/^\p{L}+$/u.test(w));
    const list=words.flatMap(w=>comparePositions(w,Object.hasOwn(dict,w)?dict[w]:[]));
    const counts={};
    for (const {variant,finding} of list) {
        const summary=counts[variant]??={total:0,match:0,'unmarked dental':0,different:0,unaligned:0,'no entry':0};
        summary.total++;
        summary[finding]++;
    }
    return {words:words.length,withVariants:new Set(list.map(r=>r.word)).size,counts,list};
}

if (process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) {
    const [, , file,mode]=process.argv;
    if (!file || file.startsWith('--') || (mode && mode!=='--details')) {
        console.error('Usage: node scripts/check-spanish-positions.mjs path/to/package/lib/es_MX.js [--details]');
        process.exitCode=1;
    } else {
        const catalog=JSON.parse(readFileSync(new URL('../src/learning/data/es-speech.json',import.meta.url)));
        const result=reviewPositions(catalog.clips,loadReference(readFileSync(file)));
        console.log('Mexican Spanish ·',result.withVariants,'of',result.words,'single words have a tip for these positions.');
        console.log(result.list.length,'positions. Counts for editorial review only.');
        console.table(result.counts);
        if (mode) {
            console.log('word\tletters\tsegment\tguide\treference\tstatus');
            for (const row of result.list) console.log([row.word,row.letters,row.index+1,row.variant,row.phones.join(' | '),row.finding].join('\t'));
        }
    }
}
