// Used by the inspector and the audio build so each linked example covers
// exactly the same words. Keep elisions and hyphenated forms together.
export const wordPattern = /\p{L}+(?:[’'‐‑-]\p{L}+)*/gu;

// At the end of these affirmative phrases, the final s of plus is heard.
// Avoid guessing from position alone. In “je ne sais plus” it is silent.
export const soundedPlus = ['À plus !', 'En plus', 'Un peu plus', 'Dites-m’en plus', 'Éclaire plus'];

function plusContext(text, index) {
    const prefix = text.slice(0,index).trimEnd().toLowerCase().replaceAll("'",'’');
    if (/(?:^|\s)à$/.test(prefix)) return soundedPlus[0];
    if (/(?:^|\s)en$/.test(prefix)) return soundedPlus[1];
    if (/(?:^|\s)un peu$/.test(prefix)) return soundedPlus[2];
    if (/(?:^|\s)dites-m’en$/.test(prefix)) return soundedPlus[3];
    if (prefix.endsWith('puisqu’elle éclaire')) return soundedPlus[4];
}

export function phraseTokens(text) {
    const matches = [...text.matchAll(wordPattern)];
    return matches.map(([word], i) => {
        const index = matches[i].index;
        const following = matches[i + 1];
        const gap = following && text.slice(index + word.length, following.index);
        const next = gap && /^\s+$/u.test(gap) ? following[0] : undefined;
        const phrase = !next && word.toLowerCase() === 'plus' ? plusContext(text,index) : undefined;
        return { word, index, next, phrase };
    });
}

// Isolated six and dix end in /s/. Before counted nouns the same x
// can be silent or supply /z/. Keep optional readings out of this list.
export function contextualEnding(word, next) {
    if (!next) return;
    // Use the last part of the number in quatre-vingt-dix ans,
    // quatre-vingt-neuf ans or dix-huit personnes.
    const form=word.toLowerCase().replace(/[‐‑]/g,'-');
    const number=form.split('-').at(-1);
    const noun=next.toLowerCase();
    if (number==='neuf' && form.includes('-') && /^(heures?|ans?)$/.test(noun)) return 'v';
    if (form==='quatre-vingts' && /^(heures?|ans?|euros?|enfants?|amis?|élèves?|étudiants?)$/.test(noun)) return 'z';
    if (/^(six|dix|huit)$/.test(number) &&
        /^(jours?|kilos?|minutes?|semaines?|pommes?|premières?|cents?|mois|places?|personnes?|livres?|francs?|fois|mètres?)$/.test(noun)) return 'silent';
    if (/^(six|dix|vingt)$/.test(number) && /^(heures?|ans?|enfants?|euros?|amis?|élèves?|étudiants?)$/.test(noun)) {
        return number==='vingt'?'t':'z';
    }
    if (/^c[’']est$/.test(number) && /^(un|une)$/.test(noun)) return 't';
}

// The course speaker connects the auxiliary and following vowel in
// these phrases. Some links vary with register and the speaker.
export function verbLink(word,next) {
    if (!next) return;
    if (/^suis$/i.test(word) && /^allée?$/i.test(next)) return 'z';
    if (/^est$/i.test(word) && /^arrivée?$/i.test(next)) return 't';
    if (/^c[’']était$/i.test(word) && /^agréable$/i.test(next)) return 't';
}

// These neighbours of est were checked against this course speaker.
// Other speakers may omit the /t/. Avoid guessing across an unknown word.
const connected = new Set(('à ouverte encore au impossible une en essentiel absurde indispensable unanime exclu exigée '+
    'intraduisible admirable acquis annoncé amendé excellente annulé entré un orange étudiante inscrit inscrite écrite '+
    'ouvert allé où incroyable ennuyeux au-dessus').split(' '));
export function estLink(word,next) {
    if (next && /^est$/i.test(word) && connected.has(next.toLowerCase())) return 't';
}

// Additional links in the festival dialogue. The chosen speaker uses
// the optional link in prêts à. Other speakers may leave it out.
export function relayLink(word,next) {
    if (!next) return;
    if (/^grand$/i.test(word) && /^écran$/i.test(next)) return 't';
    if (/^faut$/i.test(word) && /^une$/i.test(next)) return 't';
    if (/^prêts$/i.test(word) && /^à$/i.test(next)) return 'z';
    if (/^bien$/i.test(word) && /^accordé$/i.test(next)) return 'n';
    if (/^doit-on$/i.test(word) && /^entendre$/i.test(next)) return 'n';
}

// Restrict these links to examples from the recordings. Some (especially
// after a verb or adverb) can vary with register and speed.
const courseNeighbours = new Map([
    ['allons', ['z', 'à']],
    ['dans', ['z', 'un une']],
    ['sans', ['z', 'y autre elles intérêt incidence engager imposer un en alcool accord accès']],
    ['sous', ['z', 'un']],
    ['vingt-deux', ['z', 'heures']],
    ['plusieurs', ['z', 'arrêts']],
    ['certains', ['z', 'habitants']],
    ['quelles', ['z', 'alternatives']],
    ['aucun', ['n', 'intérêt engagement accord']],
    ['bien', ['n', 'éligible aussi à un essayer']],
    ['tout', ['t', 'en oublié expliquer essayer annuler est appris']],
    ['c’est', ['t', 'entendu à envoyé intéressant urgent alex']]
].map(([word,[sound,neighbours]])=>[word,{sound,words:new Set(neighbours.split(' '))}]));

export function courseLink(word,next) {
    if (!next) return;
    const entry=courseNeighbours.get(word.toLowerCase().replace("'",'’'));
    if (entry?.words.has(next.toLowerCase())) return entry.sound;
}

// These four pairs use an optional link in the recorded corrections.
// Do not infer it for other prepositions or across a pause.
export function correctionLink(word,next) {
    if (/^(pas|mais)$/i.test(word) && /^(à|au)$/i.test(next)) return 'z';
}

// In these clips, compare a silent ending with a consonant that is
// pronounced even when the word stands alone, as in française and baguette.
export function beforeEt(word,next) {
    return next?.toLowerCase()==='et' && /^(heures|fruits|lait|française|baguette)$/i.test(word);
}

// This contrast has no liaison. Let the learner compare /s/ at the
// beginning of sucre with the link /z/ in the companion example.
export function beforeSucre(word,next) {
    return /^sans$/i.test(word) && /^sucre$/i.test(next);
}

// Include frequent links before a vowel or a known mute h. A space with
// punctuation, an aspirated h or a protected word breaks the link.
export function liaisonSound(word, next) {
    if (!next) return;
    const neighbour = next.toLowerCase();
    if (!/^[aàâæeéèêëiîïoôœuùûü]/.test(neighbour) &&
        !/^(y|yeux)$/.test(neighbour) && !/^h(abit|eure|omm|ôt|ôp|iver|orair|istoire|ier|umain|onnêt)/.test(neighbour)) return;
    if (neighbour==='et' || /^(oui|onze|huit|ouistiti)/.test(neighbour)) return;
    const contextual=contextualEnding(word,next) || verbLink(word,next) || relayLink(word,next) || estLink(word,next) || courseLink(word,next) || correctionLink(word,next);
    if (contextual && contextual!=='silent') return contextual;
    const lower = word.toLowerCase();
    // In “chez vous avec …”, vous is a stressed pronoun.
    if (/^(nous|vous|elles)$/.test(lower) && neighbour==='avec') return;
    if (lower === 'quand' || (lower === 'comment' && /^allez(?:[-‐‑]vous)?$/.test(neighbour))) return 't';
    if (lower === 'plus' && /^(utile|utiles|agréable|agréables|en|être)$/.test(neighbour)) return 'z';
    if (lower === 'grand' && neighbour === 'homme') return 't';
    if (lower === 'neuf' && /^(heures?|ans?)$/.test(neighbour)) return 'v';
    if (/^qu[’'](?:ils|elles)$/.test(lower)) return 'z';
    if (/^(les|mes|tes|ses|ces|des|nos|vos|aux|leurs|deux|trois|ils|elles|nous|vous|très)$/.test(lower)) return 'z';
    if (/^(on|en|un|mon|ton|son)$/.test(lower)) return 'n';
}
