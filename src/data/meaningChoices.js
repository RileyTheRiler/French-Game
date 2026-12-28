import { normalize, shuffle } from '../learning/model.js';

// A shared gloss is a poor wrong answer. Pardon and excusez-moi can
// both apologise or attract someone's attention. Likewise, poisson and
// le poisson refer to the same animal and café has both senses in this deck.
function gloss(word) {
    const french=normalize(word.french).replace(/^(?:le |la |les |l')/u,'');
    if(french==='pardon'||french==='excusez-moi') return 'excuse me';
    if(french==='café') return 'coffee';
    return normalize(word.english).replace(/^the /u,'');
}

export function meaningChoices(word, pool, limit=4, random=Math.random) {
    const seen=new Set([gloss(word)]);
    const meanings=new Set([word.english]);
    for (const other of shuffle(pool,random)) {
        if(meanings.size>=limit) break;
        const key=gloss(other);
        if(!key||seen.has(key)) continue;
        seen.add(key);
        meanings.add(other.english);
    }
    return shuffle([...meanings],random);
}
