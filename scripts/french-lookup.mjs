// Build the optional French lookup list only from the pinned MIT dictionary.
// Use the separate Lexique reference as an editorial check on the output.
// The app never sends a learner's text to a dictionary service.
import {readFileSync,writeFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {align,french} from '../src/pronunciation/french.js';
import {readFrenchDictionary} from './french-dictionary.mjs';

function forSelection(ipa) {
    // Don't add thousands of entries for the sake of schwa deletion,
    // front/back a, or a more open or closed vowel alone. Do not change
    // any IPA displayed to the learner with this comparison.
    return ipa.replaceAll('ə','').replaceAll('œ̃','ɛ̃')
        .replace(/[eɛ](?!\p{M})/gu,'E').replace(/[oɔ](?!\p{M})/gu,'O')
        .replace(/ɑ(?!\p{M})/gu,'a').replace(/[øœ](?!\p{M})/gu,'U');
}

export function selectFamily(parts,guess) {
    const last=parts.at(-1);
    if (last.letters==='ent' && last.sound==='' && guess.endsWith('ɑ̃')) return 'ent';
    if (last.letters==='aient' && last.sound==='ɛ' && guess.endsWith('ɑ̃')) return 'aient';
    const has=(letters,sound)=>parts.some(p=>p.letters===letters && (sound===undefined || p.sound===sound));
    if (has('eu') || has('œu')) return 'eu';
    if (has('ay') || has('oy') || parts[0].letters==='y' && parts[0].sound==='j') return 'y';
    if (has('um','ɔm') || has('oê','wa')) return 'um or oê';
    if (has('ti','sj')) return 'ti';
    if (has('cc','ks') || has('sc','s')) return 'cc or sc';
}

export function selectEntry(word,readings) {
    if (!/^[a-zàâæçéèêëîïôœùûüÿ]{2,32}$/u.test(word)) return;
    if (!/(?:ent$|[eœ]u|[ao]y|^y|um|oê|ti|[cs]c)/u.test(word)) return;
    const choices=new Set(readings.map(v=>v.replaceAll('ʼ','')));
    if (choices.size!==1) return;
    const base=french(word);
    if (!base.approximate) return;
    const guess=base.parts.map(p=>p.sound).join('');
    const [ipa]=choices;
    if (forSelection(guess)===forSelection(ipa)) return;
    const parts=align(word,ipa);
    if (!parts) return;
    // Skip readings that depend on an unexplained silent medial letter
    // or put a nasal vowel on the first half of a doubled nasal.
    for (let i=0;i<parts.length-1;i++) {
        const {letters,sound}=parts[i];
        if (!sound && !['e','h'].includes(letters)) return;
        if (sound.endsWith('\u0303') && /^[mn]$/.test(parts[i+1].sound)) return;
    }
    const family=selectFamily(parts,guess);
    if (family) return {family,ipa};
}

export function makeList(dictionary) {
    const list={},totals={};
    for (const word of [...dictionary.keys()].sort()) {
        const result=selectEntry(word,dictionary.get(word));
        if (!result) continue;
        const {family,ipa}=result;
        totals[family]=(totals[family]??0)+1;
        list[word]=ipa;
    }
    return {list,totals};
}

if (process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) {
    const [, , filename, action]=process.argv;
    if (!filename || !['--check','--write'].includes(action)) {
        console.error('Usage: node scripts/french-lookup.mjs package/lib/fr_FR.js --check|--write');
        process.exitCode=1;
    } else {
        const {list,totals}=makeList(readFrenchDictionary(readFileSync(filename,'utf8')));
        console.table(totals);
        const generated=JSON.stringify(list,null,2)+'\n';
        const out=new URL('../src/pronunciation/fr-lookup.json',import.meta.url);
        if (action==='--write') writeFileSync(out,generated);
        else if (readFileSync(out,'utf8')!==generated) throw Error('Rebuild the lookup list with --write');
        console.log(Object.keys(list).length,'additional French forms');
    }
}
