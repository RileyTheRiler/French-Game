// Common realizations in individual words. Keep the phoneme, IPA heading,
// stress and spelling intact. No prediction across a word boundary.
export function spanishVariant(parts,index) {
    const {sound}=parts[index];
    if (sound==='n') {
        const next=parts[index+1]?.sound;
        if (next==='b' || next==='p' || next==='m') return 'm';
        if (next==='f') return 'ɱ';
        if (next==='t' || next==='d') return 'n̪';
        if (next==='k' || next==='g' || next==='x') return 'ŋ';
    }
    if (!['b','d','g'].includes(sound)) return;
    let previous=index-1;
    while (previous>=0 && !parts[previous].sound) previous--;
    if (previous<0) return;
    const before=parts[previous].sound;
    if (['n','m','ɲ'].includes(before) || (sound==='d' && before==='l')) return;
    return {b:'β',d:'ð',g:'ɣ'}[sound];
}

// These are listening and articulation cues. The degree of closure varies
// with accent, speed and position in a phrase.
export const variantTips={
    'm':'The next sound uses both lips. Close yours a little early so the n can sound like m.',
    'ɱ':'Before /f/, rest your top teeth on your lower lip. Let air out through your nose, then make the f.',
    'n̪':'The next sound uses your teeth. Touch the back of your top teeth with your tongue a little early.',
    'ŋ':'Raise the back of your tongue, as at the end of “sing”. Keep it there for the next sound.',
    'β':'Bring your lips close. Let your voice flow through a small gap. Both b and v can soften this way.',
    'ð':'Touch your tongue lightly to the edge of your top teeth. Keep your voice flowing, as in a gentle “th” in “this”.',
    'ɣ':'Bring the back of your tongue close to the soft roof of your mouth. Keep the air flowing as you voice the g.'
};

// A different reading of the same letter is easiest to find in a single word.
// Only say “first” and “second” when there are exactly two such positions.
export function contrastingLetters(parts) {
    for (const part of parts) {
        if (!part.variant) continue;
        const letter=part.letters.toLowerCase();
        const matches=parts.flatMap((p,i)=>p.letters.toLowerCase()===letter?[i]:[]);
        if (matches.length!==2) continue;
        const [first,second]=matches.map(i=>parts[i]);
        if (first.sound===second.sound && first.variant!==second.variant) {
            return {letter,positions:matches};
        }
    }
}
