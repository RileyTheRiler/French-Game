// Used by the inspector and the audio build so each linked example covers
// exactly the same words. Keep elisions and hyphenated forms together.
export const wordPattern = /\p{L}+(?:[’'‐‑-]\p{L}+)*/gu;

export function phraseTokens(text) {
    const matches = [...text.matchAll(wordPattern)];
    return matches.map(([word], i) => {
        const index = matches[i].index;
        const following = matches[i + 1];
        const gap = following && text.slice(index + word.length, following.index);
        return { word, index, next: gap && /^\s+$/u.test(gap) ? following[0] : undefined };
    });
}

// Include frequent links before a vowel or a known mute h. A space with
// punctuation, an aspirated h or a protected word breaks the link.
export function liaisonSound(word, next) {
    if (!next) return;
    const neighbour = next.toLowerCase();
    if (!/^[aàâæeéèêëiîïoôœuùûü]/.test(neighbour) &&
        !/^(y|yeux)$/.test(neighbour) && !/^h(abit|eure|omm|ôt|ôp|iver|orair|istoire|ier|umain|onnêt)/.test(neighbour)) return;
    if (/^(oui|onze|huit|ouistiti)/.test(neighbour)) return;
    const lower = word.toLowerCase();
    if (lower === 'quand' || (lower === 'comment' && /^allez(?:[-‐‑]vous)?$/.test(neighbour))) return 't';
    if (lower === 'neuf' && /^(heures?|ans?)$/.test(neighbour)) return 'v';
    if (/^(les|mes|tes|ses|ces|des|nos|vos|aux|leurs|deux|trois|ils|elles|nous|vous|très)$/.test(lower)) return 'z';
    if (/^(on|en|un|mon|ton|son)$/.test(lower)) return 'n';
}
