// Preserve the original phrase suggestions for the French collection.
// Differences in register and meaning make these unsuitable for grading.
export const frenchVariants = {
    'bonjour': ['salut', 'coucou'],
    'oui': ['ouais', 'absolument', 'tout à fait', 'bien sûr'],
    'non': ['pas du tout', 'nan'],
    'merci': ['remercie', 'cimer'],
    'au revoir': ['à bientôt', 'ciao', 'adieu', 'salut'],
    'ça va': ['comment allez-vous', 'comment vas-tu'],
    'je voudrais': ['je veux', 'j\'aimerais', 'je prendrais'],
    's\'il vous plaît': ['svp', 's\'il te plaît', 'stp'],
    'pardon': ['excusez-moi', 'désolé', 'navré'],
    'super': ['génial', 'cool', 'parfait', 'excellent'],
};

// Keep accents, elisions and compounds. Even a single accent can
// distinguish words, as in ou / où or si / sí.
export function normalizeText(text) {
    const value = text?.normalize('NFC').toLowerCase().replace(/[’‘]/gu,"'").replace(/[‐‑]/gu,'-');
    return value?.match(/[\p{L}\p{N}]+(?:['-][\p{L}\p{N}]+)*/gu)?.join(' ') ?? '';
}

// A bag of words can suggest search results. Word order, negation and
// meaning require more evidence, so activities use their own answer keys.
function overlap(input, target) {
    if (!input || !target) return 0;
    if (input === target) return 1;
    const words = input.split(' ');
    const other = target.split(' ');
    const available = new Map();
    for (const word of words) available.set(word, (available.get(word) || 0) + 1);
    let matches = 0;
    for (const word of other) {
        const count = available.get(word);
        if (!count) continue;
        matches++;
        available.set(word,count-1);
    }
    return matches / Math.max(words.length,other.length);
}

export function isFuzzyMatch(input, target, threshold = 0.8) {
    if (!Number.isFinite(threshold) || threshold < 0 || threshold > 1) return false;
    const score = overlap(normalizeText(input),normalizeText(target));
    return score > 0 && score >= threshold;
}

export function findBestMatch(input, options) {
    const value = normalizeText(input);
    if (!value) return null;
    let best = null;
    for (const option of options) {
        const target = normalizeText(option.text);
        if (value === target) return { option, score:1 };
        const score = overlap(value,target);
        if (score >= 0.4 && (!best || score > best.score)) best = {option,score};
    }
    return best;
}
