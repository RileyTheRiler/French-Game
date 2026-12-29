import { normalizeText } from '../../utils/textMatching.js';
import { gardenWords, objects, places } from './lines.js';

// These are requests the actors in this particular scene can act on.
// Leave new wording, negation and possible alternatives open to revision.
// Never grade a learner's grammar on the basis of a keyword.
const folded=value=>value.normalize('NFD').replace(/[\u0300\u0301\u0302\u0308]/gu,'');

export function askFor(lang,target,input) {
    const value=normalizeText(input);
    if (!value) return 'empty';
    const {noun}=gardenWords(lang);
    function questions(id) {
        const item=noun(id);
        return lang==='fr'?
            ['où','où ça','où est-il','il est où','où est '+item,item+' est où',
                'il est où '+item,item+' il est où','où est-ce que tu as mis '+item,
                'tu as mis '+item+' où','où as-tu mis '+item,'où tu as mis '+item]:
            ['dónde','dónde está','en dónde','en dónde está','dónde está '+item,
                'en dónde está '+item,item+' dónde está','dónde pusiste '+item,
                'dónde dejaste '+item,'dónde escondiste '+item];
    }
    if (questions(target).includes(value)) return 'asked';
    if (questions(target).some(text=>folded(text)===folded(value))) return 'accent';
    if (objects.some(id=>questions(id).includes(value))) return 'other';
    return 'unknown';
}

function locations(lang,id) {
    const {noun}=gardenWords(lang);
    const phrases=lang==='fr'?{
        seat:['sur le banc'],
        below:['sous le banc','en dessous du banc'],
        tree:["derrière l'arbre"]
    }:{
        seat:['encima de la banca','sobre la banca','en la banca','arriba de la banca',
            'sobre el banco','encima del banco','en el banco'],
        below:['debajo de la banca','bajo la banca','abajo de la banca','debajo del banco','bajo el banco'],
        tree:['detrás del árbol','atrás del árbol']
    };
    const openings=lang==='fr'?['','il est ',noun(id)+' est ','regarde ']:
        ['','está ',noun(id)+' está ','mira ','busca '];
    return places.flatMap(place=>phrases[place].flatMap(phrase=>
        openings.map(prefix=>({text:prefix+phrase,place}))));
}

export function tellLina(lang,id,input) {
    const value=normalizeText(input);
    if (!value) return {status:'empty'};
    const table=locations(lang,id);
    const exact=table.find(row=>value===row.text);
    if (exact) return {status:'sent',place:exact.place};
    // A missing accent is actionable in context. Show the standard
    // spelling with the actor's response and leave the words editable.
    const accents=table.find(row=>folded(value)===folded(row.text));
    if (accents) return {status:'marks',place:accents.place};
    if (objects.some(other=>locations(lang,other).some(row=>row.text===value))) return {status:'other'};
    return {status:'unknown'};
}
