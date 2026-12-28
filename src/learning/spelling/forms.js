export const normalize = value => value.normalize('NFC').trim().toLowerCase()
    .replace(/[’‘]/g, "'").replace(/[¿¡.?!…,;:«»"]/gu, '').replace(/\s+/g, ' ').trim();

const withoutMarks = text => text.normalize('NFD').replace(/\p{M}/gu, '');
const acceptedForms = item => [item.answer, ...(item.also ?? [])].map(normalize);

export function checkAnswer(item, input) {
    const value = normalize(input);
    const accepted = acceptedForms(item);
    if (accepted.includes(value)) return 'correct';
    const base = withoutMarks(value);
    if (accepted.some(answer => withoutMarks(answer) === base)) return 'accent';
    return 'different';
}

// Explain just the differing letters in the matching wording. A learner
// may have chosen a valid translation other than the first model.
export function spellingChanges(item, input) {
    const value = normalize(input);
    const forms = acceptedForms(item);
    if (forms.includes(value)) return [];
    const base = withoutMarks(value);
    const matching = forms.find(form => withoutMarks(form) === base);
    if (!matching) return [];
    const typed = value.split(' ');
    const changes = [];
    for (const [i, word] of matching.split(' ').entries()) {
        const original = [...typed[i]];
        const expected = [...word];
        if (original.length !== expected.length) continue;
        for (const [j, letter] of expected.entries()) {
            if (letter !== original[j]) changes.push({ word, from:original[j], to:letter });
        }
    }
    return changes;
}
