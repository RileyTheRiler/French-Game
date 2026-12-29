import { spanishVariant } from './spanishPosition.js';

// Broad Latin American Spanish with seseo and yeísmo. The spelling view
// groups digraphs and treats on-glides as /j, w/. Phones such as [β] are
// contextual variants of one phoneme, so b and v both point to /b/.
const sounds = {
    a: 'a', á: 'a', e: 'e', é: 'e', i: 'i', í: 'i', o: 'o', ó: 'o', u: 'u', ú: 'u', ü: 'u',
    b: 'b', v: 'b', c: 'k', k: 'k', q: 'k', d: 'd', f: 'f', g: 'g', h: '',
    j: 'x', l: 'l', m: 'm', n: 'n', ñ: 'ɲ', p: 'p', r: 'ɾ', s: 's', t: 't',
    w: 'w', x: 'ks', y: 'ʝ', z: 's', ch: 't͡ʃ', ll: 'ʝ', rr: 'r', qu: 'k', gu: 'g', sc: 's', xc: 'ks',
};
const weak = letter => /^[iuüy]$/.test(letter);
const accent = letter => /^[áéíóú]$/.test(letter);
const vowel = part => /^[aeiou]$/.test(part.sound);

// The stress sign and the syllable guide must use the same onset.
function onset(parts,nuclei,n) {
    const boundary = n ? nuclei[n - 1].last + 1 : 0;
    let start = Math.max(boundary, nuclei[n].first - 1);
    if (start > boundary && /^(pl|pɾ|bl|bɾ|kl|kɾ|gl|gɾ|fl|fɾ|tɾ|dɾ|tl)$/.test(parts[start - 1].sound + parts[start].sound)) start--;
    return start;
}

function markStress(parts, word) {
    const nuclei = [];
    for (let i = 0; i < parts.length; i++) {
        const p = parts[i];
        if (!vowel(p)) continue;
        const previous = nuclei.at(-1);
        const adjacent = previous && parts.slice(previous.last + 1, i).every(part => part.sound === '');
        const last = adjacent && parts[previous.last];
        const join = adjacent && last.sound !== p.sound &&
            (weak(last.letters) || weak(p.letters)) &&
            !(/[íú]/.test(last.letters + p.letters) && /[aeoáéó]/.test(last.letters + p.letters));
        if (!join) {
            nuclei.push({ first: i, last: i, peak: i });
        } else {
            previous.last = i;
            if (p.letters !== 'y' && (weak(last.letters) || accent(p.letters) || !weak(p.letters))) {
                if (weak(parts[previous.peak].letters)) {
                    parts[previous.peak].sound = parts[previous.peak].sound === 'i' ? 'j' : 'w';
                    previous.peak = i;
                }
            }
        }
    }
    if (!nuclei.length) return;
    // Alex is an accepted spelling of Álex for one named festival character.
    // Both forms use the same take, with stress on the first syllable.
    let n = word === 'alex' ? 0 : nuclei.findIndex(group => accent(parts[group.peak].letters));
    if (n === -1) {
        const regular = /[aeiouáéíóúü]$|[aeiouáéíóúü][ns]$/.test(word);
        n = Math.max(0, nuclei.length - (regular ? 2 : 1));
    }
    parts[nuclei[n].peak].stress = true;
    if (nuclei.length>1) parts[onset(parts,nuclei,n)].accent = true;
    return nuclei;
}

// Depending on the speaker and tempo these can have a further vowel
// break or a contraction. Keep the broad IPA, but skip the syllable hint.
const variable = new Set((
    'sustituir incluido construir prioridad confiado enviar cliente disminuido atribuir enviaron enviará concluir confiar '+
    'acentuar evaluaría distribuir incluirá insinuaría veintiocho dieciocho enviaré enviarnos enviarán confianza insinuar '+
    'disminuir fiable confiable guion guión oaxaca reunión reunirse reunir reunirte reunió reunirme reutilizar'
).split(' '));

function vowelTile(part) {
    return part && (/^[aeiouáéíóúü]$/.test(part.letters) || (part.letters==='y' && part.sound==='i'));
}

// A pair is two adjacent spoken vowels, never the u in qu or silent gu.
// Stay conservative about longer sequences, silent h and doubled vowels.
function vowelGroups(word,parts,nuclei) {
    if (!nuclei || variable.has(word) || /[aeiouáéíóúü]h[aeiouáéíóúü]/.test(word)) return;
    const pairs=[];
    for(let i=0; i<parts.length-1; i++) {
        const a=parts[i], b=parts[i+1];
        if (!vowelTile(a) || !vowelTile(b)) continue;
        if (vowelTile(parts[i+2]) || a.sound===b.sound) return;
        const joined=nuclei.some(group=>group.first===i && group.last===i+1);
        const kind=joined
            ? b.letters==='y' ? 'finalY' : /^[jw]$/.test(a.sound) ? 'glide' : 'tail'
            : /[íú]/.test(a.letters+b.letters) ? 'accent' : 'open';
        pairs.push({start:i, kind});
    }
    if (!pairs.length) return;
    // Syllables follow the writing. In « escenario » the s and c are
    // on opposite sides of a boundary but share one /s/ sound tile.
    const starts=nuclei.map((_,i)=>{
        if (!i) return 0;
        const index=onset(parts,nuclei,i);
        const split=/^[sx]c$/.test(parts[index].letters);
        return parts.slice(0,index).reduce((n,p)=>n+p.letters.length,split?1:0);
    });
    return {pairs, starts};
}

export function spanish(word) {
    // English spellings with first-syllable stress. Keep the final ng
    // together for this reading, including the print-shop mission.
    if (word === 'camping') {
        return { source:'Spanish loanword', parts:[
            { letters:'c', sound:'k', accent:true }, { letters:'a', sound:'a', stress:true },
            { letters:'m', sound:'m' }, { letters:'p', sound:'p' },
            { letters:'i', sound:'i' }, { letters:'ng', sound:'ŋ' }
        ] };
    }
    if (word === 'marketing') {
        return { source:'Spanish loanword', parts:[
            { letters:'m', sound:'m', accent:true }, { letters:'a', sound:'a', stress:true },
            { letters:'r', sound:'ɾ' }, { letters:'k', sound:'k' }, { letters:'e', sound:'e' },
            { letters:'t', sound:'t' }, { letters:'i', sound:'i' }, { letters:'ng', sound:'ŋ' }
        ] };
    }
    const parts = [];
    for (let i = 0; i < word.length;) {
        const pair = word.slice(i, i + 2);
        let letters = word[i];
        if (['ch', 'll', 'rr'].includes(pair) || (['qu', 'gu', 'sc', 'xc'].includes(pair) && /[eiéí]/.test(word[i + 2] ?? ''))) {
            letters = pair;
        }
        const soft = /[eiéí]/.test(word[i + 1] ?? '');
        let sound = sounds[letters] ?? letters;
        if (letters === 'c' && soft) sound = 's';
        if (letters === 'g' && soft) sound = 'x';
        if (letters === 'r' && (!i || /[nls]/.test(word[i - 1]))) sound = 'r';
        if (letters === 'y' && i === word.length - 1) sound = 'i';
        if (letters === 'x' && /^(méxic|mexic|oaxac|texas|ximena)/.test(word)) sound = 'x';
        else if (letters === 'x' && i === 0) sound = 's';
        parts.push({ letters, sound });
        i += letters.length;
    }
    let nuclei;
    // The adjectival base of an adverb in -mente keeps its stress.
    if (/(?:a|e|l|r|z|s)mente$/.test(word) && word.length>7) {
        const base = parts.slice(0,-5);
        const suffix = parts.slice(-5);
        markStress(base, word.slice(0,-5));
        markStress(suffix, 'mente');
        const start = base.find(p=>p.accent) ?? base[0];
        start.secondary = true;
    } else nuclei = markStress(parts, word);
    parts.forEach((part,index)=>{
        const variant=spanishVariant(parts,index);
        if (variant) part.variant=variant;
    });
    return { parts, vowels:vowelGroups(word,parts,nuclei), source: word === 'alex' ? 'Festival name' : 'Spanish spelling rules' };
}
