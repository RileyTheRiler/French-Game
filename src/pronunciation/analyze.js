import { french, liaison, alternativeReadings } from './french.js';
import { spanish } from './spanish.js';
import { variantTips } from './spanishPosition.js';
import { formatIPA } from './ipa.js';

import { beforeEt, beforeSucre, contextualEnding, wordPattern } from './tokenize.js';
export { wordPattern };
const sounds = {
    a: 'Open your mouth. Keep the vowel steady.', b: 'Bring the lips together. In Spanish, b and v share this sound.',
    d: 'Touch the tongue just behind the upper teeth.', e: 'A clear, steady vowel. Avoid an English “ay” glide.',
    ɛ: 'An open vowel like the one in “bed”.', ə: 'A short, relaxed vowel. It may drop in rapid French.',
    f: 'Blow between the upper teeth and lower lip.', g: 'A voiced sound like g in “go”.',
    i: 'A short, clear “ee” sound.', j: 'Glide like the y in “yes”.', k: 'Like k in “ski”, with little puff of air.',
    l: 'Touch the tongue just behind the top teeth.', m: 'Close your lips and let the air pass through your nose.',
    n: 'Touch the ridge behind the upper teeth and let air pass through your nose.', ɲ: 'Like the middle sound in “canyon”, pronounced as one consonant.',
    o: 'Round your lips for a steady o sound.', ɔ: 'An open o with rounded lips.', p: 'Close and release your lips with very little puff of air.',
    ʁ: 'A French r, made with light friction at the back of the mouth.', r: 'Let the tongue tip vibrate near the ridge behind your teeth.',
    ɾ: 'Tap the tongue tip once against the ridge behind your teeth.', s: 'An unvoiced s, as in “see”.',
    t: 'Place your tongue against the back of your upper teeth.', 't͡ʃ': 'One sound, like ch in “chair”.',
    u: 'Round your lips for a steady “oo”.', v: 'Like f, but vibrate your vocal cords.', w: 'A quick glide like w in “we”.',
    x: 'Make a breathy friction sound at the back of your mouth.', y: 'Say “ee” while rounding your lips tightly.',
    z: 'Like s with your voice switched on.', ʃ: 'Like sh in “shoe”.', ʒ: 'Like the middle sound in “measure”.',
    ʝ: 'A voiced y-like sound with the middle of your tongue close to the roof of your mouth.',
    ɥ: 'Start with French u and glide quickly into the next vowel.', ø: 'Round your lips while holding a close e.',
    œ: 'Round your lips while saying the vowel in “bed”.', ɑ: 'An open back vowel, close to a in “father”.',
    'ɑ̃': 'A nasal vowel. Start with an open a and let air flow through your nose.',
    'ɔ̃': 'Round your lips for a nasal o. Avoid adding a separate n.',
    'ɛ̃': 'An open, front nasal vowel. Avoid adding a separate n.',
    'œ̃': 'A rounded nasal vowel. Many speakers in France use /ɛ̃/ here.',
    ŋ: 'The final sound of “sing”.'
};
export const splitSounds = value => value.match(/t͡ʃ|\P{M}\p{M}*/gu) ?? [];
export function soundTip(sound,variant) {
    if (variant && Object.hasOwn(variantTips,variant)) return variantTips[variant];
    return Object.hasOwn(sounds,sound) ? sounds[sound] : 'Listen to the word and compare this sound with its neighbours.';
}

export function analyzeWord(input, lang, next, phrase, extraFrench) {
    const word = input.normalize('NFC').match(wordPattern)?.[0];
    if (!word || word.length > 80) return null;
    const parts = [];
    const notes = [];
    const segments = word.split(/([’'‐‑-])/u);
    let source, vowels;
    let finalReading;
    let approximate = false;
    let offset = 0;
    for (const [i, piece] of segments.entries()) {
        const lower = piece.toLowerCase();
        if (!/\p{L}/u.test(lower)) {
            parts.push({ letters: piece, separator: true, sound: '' });
            offset += piece.length;
            continue;
        }
        const reading = lang === 'es' ? spanish(lower) : french(lower, segments[i-2]?.toLowerCase(), segments[i+2]?.toLowerCase(),extraFrench);
        if (source !== 'French word form') source = reading.source;
        approximate ||= Boolean(reading.approximate);
        for (const part of reading.parts) {
            const letters = word.slice(offset, offset + part.letters.length);
            offset += letters.length;
            parts.push({ ...part, letters, sounds: splitSounds(part.sound) });
        }
        if (reading.vowels && segments.length===1) {
            const {starts,pairs}=reading.vowels;
            const syllables=starts.map((start,i)=>word.slice(start,starts[i+1]));
            vowels={syllables,pairs};
        }
        if (lang === 'fr' && lower === 'est' && segments.length===1) notes.push('As a verb, est is /ɛ/. The compass direction east is /ɛst/.');
        else if (lang==='fr' && /^e(?:u(?:e?s?|t|rent|ss(?:e|es|ions|iez|ent))|û(?:mes|tes|t))$/u.test(lower)) {
            notes.push('In these forms of the verb avoir, eu and eû have the same /y/ sound as the French letter u.');
        }
        else if (lang==='fr' && /^(?:v|cr|env|prév)oy(?:ions|iez)$/u.test(lower)) {
            notes.push('Say the glide in oy and the glide in i together. In faster speech you may hear just one /j/.');
        }
        else if (lang==='fr' && lower==='bibliothèque') {
            notes.push('Here the o is /o/. You may also hear a more open /ɔ/. The second i carries a short glide into the o.');
        }
        else if (lang==='fr' && lower==='boulangerie') {
            notes.push('Here ge gives /ʒ/ and the r follows straight away. Some speakers add a short /ə/ before the r.');
        }
        else if (lang==='fr' && lower==='ferment') {
            notes.push('As a verb meaning “they close”, the ending is silent. The noun for a ferment or leaven is /fɛʁmɑ̃/.');
        }
        else if (lang==='fr' && lower==='couvent') {
            notes.push('The noun for a convent ends in /ɑ̃/. As a verb meaning “they brood”, the word is /kuv/.');
        }
        else if (lang==='fr' && /^(?:b)?(?:œ|oe)ufs?$/u.test(lower)) {
            notes.push(lower.endsWith('s') ?
                'In this plural the vowel changes to /ø/ and both final letters are silent.' :
                'In the singular, say the final f. The plural usually has /ø/ and a silent ending.');
        }
        else if (lang==='fr' && /^ao[ûu]t$/u.test(lower)) {
            notes.push('In the name of the month, the first letter is silent here. You can also hear /u/ without the final t.');
        }
        else if (lang==='fr' && lower==='svp') notes.push('Here we spell the letters aloud. To say “please”, use s’il vous plaît.');
        else if (lang==='fr' && /^(gps|sms|tgv|vtt|lgv)$/.test(lower)) notes.push('Here each letter has its French name.');
        else if (lang==='fr' && /^mails?$/.test(lower) && segments.length===1) {
            notes.push('For email, you may hear /mel/. The reading /maj/ can mean a promenade.');
        }
        else if (lang==='fr' && reading.variants?.length &&
            !['chat', 'un', 'convient', 'fait', 'suis', 'est'].includes(lower)) {
            // A following word can change the last component, even in
            // quatre-vingt-dix. Wait until its letters have their final sounds.
            const base=formatIPA(reading.parts);
            if (i===segments.length-1) {
                finalReading={form:lower,base,variants:reading.variants,start:parts.length-reading.parts.length};
            } else {
                const tip=alternativeReadings(lower,base,reading.variants,base);
                if (tip) notes.push(tip);
            }
        }
    }
    if (lang === 'fr') {
        if (/^(noël|naïf|naïveté|maïs)$/iu.test(word)) {
            const pair=word.toLowerCase()==='noël'?'o and ë':'a and ï';
            notes.push('The two dots (tréma) tell you to pronounce '+pair+' as two vowels here.'+
                (/^maïs$/iu.test(word)?' Say the final s too.':''));
        }
        const glide = parts.find(p=>p.sound==='j' && /^ill?$/iu.test(p.letters));
        if (glide) notes.push(`The letters ${glide.letters} together make /j/, the glide at the start of “yes”.`);
        else if (parts.some((p,i)=>p.sound==='j' && p.letters.toLowerCase()==='ll' && parts[i-1]?.letters.toLowerCase()==='i')) {
            notes.push('The i makes its own vowel here. The two l’s together make /j/, like the y in “yes”.');
        } else if (parts.some((p,i)=>p.sound==='l' && p.letters.toLowerCase()==='ll' && parts[i-1]?.letters.toLowerCase()==='i' && parts[i-1].sound==='i')) {
            notes.push('Here the i and the double l make /il/. In other words the same spelling can make /ij/.');
        }
    }
    if (lang === 'fr' && /^(publierons|vérifierons|justifierait)$/i.test(word)) {
        notes.unshift('The e before r is silent here. Go straight from /i/ to the French r.');
    }
    if (lang === 'fr' && /^(devrions|maintiendrions)$/i.test(word)) {
        notes.unshift('In this ending, one i gives you /ij/. Hold the vowel briefly, then glide into the nasal vowel.');
    }
    if (lang === 'fr' && /^[lms]$/i.test(word)) notes.push('On clothing labels, say the letter name. The vowel at the start is part of that name.');
    if (lang === 'fr' && /^convainc(re)?$/i.test(word)) {
        notes.push(word.toLowerCase().endsWith('re')
            ? 'The second c sounds like /k/ just before the r. Say the two sounds together, /kʁ/.'
            : 'Only the first c makes a sound. The verb ends with the nasal vowel in ain.');
    }
    if (lang === 'fr' && word.toLowerCase() === 'plus' && phrase) {
        const ending = parts.at(-1);
        ending.sound = 's';
        ending.sounds = ['s'];
    }
    const muted = lang==='fr' && (contextualEnding(word,next)==='silent' ||
        (/^tous$/i.test(word) && /^(les|ces)$/i.test(next)));
    if (muted) {
        const ending=parts.at(-1);
        ending.sound='';
        ending.sounds=[];
    }
    const link = lang === 'fr' && liaison(word, next, parts);
    if (finalReading) {
        const {form,base,variants,start}=finalReading;
        const shown=formatIPA(parts.slice(start));
        const tip=alternativeReadings(form,base,variants,shown);
        if (tip) notes.push(tip);
    }
    if (lang === 'es') {
        if (/gü[ei]/iu.test(word)) {
            notes.push('The two dots (diéresis) make the ü audible. Glide from /g/ through /w/ into the next vowel.');
        }
        if (parts.some(p=>p.secondary)) notes.push('An adverb in -mente can carry two stresses. The mark ˌ indicates secondary stress.');
        if (parts.some(p => ['qu', 'gu'].includes(p.letters.toLowerCase()))) notes.push('In qu and gu before e or i, the u is silent. A diaeresis in gü makes it audible.');
        if (parts.some(p => p.sound === 's' && /[cz]/i.test(p.letters))) notes.push('Most of Spain uses /θ/ for this spelling. Here it sounds like /s/.');
        if (parts.some(p => ['sc', 'xc'].includes(p.letters.toLowerCase()))) notes.push('In this accent the two s sounds merge before e and i. Listen for a single /s/.');
        if (/^(marketing|camping)$/i.test(word)) notes.push('Stress the first syllable in this borrowed word. Here ng sounds like the end of “sing”. You may also hear /n/.');
        if (/^pícnic$/i.test(word)) notes.push('The accent puts the stress on the first i. A word ending in c would usually stress the last syllable.');
        if (/^[áa]lex$/i.test(word)) notes.push('In the festival, Álex and Alex refer to the same person. Both use a stressed first vowel here.');
        if (/^oaxaca$/i.test(word)) notes.push('The x sounds like Spanish j. The first two vowels can blend to /wa/ in speech.');
        if (/ll/i.test(word)) notes.push('This model uses the same sound for ll and consonant y. Regional accents vary.');
    }
    const et = lang==='fr' && beforeEt(word,next);
    const sucre = lang==='fr' && beforeSucre(word,next);
    if (lang==='fr' && !muted && !et && !sucre && parts.at(-1)?.sound==='') {
        notes.push('The grey ending is silent in this reading.');
    }
    const ipa = formatIPA(parts);
    return { word, parts, ipa, vowels, link, muted, beforeEt:et, beforeSucre:sucre, notes, source: approximate ? 'Spelling estimate' : source, approximate };
}
