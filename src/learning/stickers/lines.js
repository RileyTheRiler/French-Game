// Keep the four places in their visual order, including in the text view.
// Both answers about each landmark are possible in every role.
export const places = ['on','under','behind','front'];
export const opposite = {on:'under',under:'on',behind:'front',front:'behind'};
export const placeLabel = {
    on:'on the bench', under:'under the bench', behind:'behind the tree', front:'in front of the tree'
};
export const objects = ['ball','book','apple','bear'];
export const objectLabel = {ball:'ball',book:'book',apple:'apple',bear:'teddy bear'};

export const nouns = {
    fr:{ball:'le ballon', book:'le livre', apple:'la pomme', bear:'le nounours'},
    es:{ball:'la pelota', book:'el libro', apple:'la manzana', bear:'el osito'}
};
const phrases = {
    fr:{on:'sur le banc', under:'sous le banc', behind:'derrière l’arbre', front:'devant l’arbre'},
    es:{on:'encima de la banca', under:'debajo de la banca', behind:'detrás del árbol', front:'delante del árbol'}
};

export const capitalise = text=>text[0].toUpperCase()+text.slice(1);

export function question(lang, thing, casual=false) {
    const noun=nouns[lang][thing];
    let text='¿Dónde está '+noun+'?';
    if(lang==='fr') text=casual ? (thing==='apple'?'Elle':'Il')+' est où, '+noun+' ?' : 'Où est '+noun+' ?';
    return {text, meaning:'Where’s the '+objectLabel[thing]+'?'};
}

export function direction(lang, thing, place, brief=false) {
    const phrase=phrases[lang][place];
    const start=lang==='es'?'Está ':thing==='apple'?'Elle est ':'Il est ';
    return {
        text:(brief?capitalise(phrase):start+phrase)+'.',
        meaning:(brief?capitalise(placeLabel[place]):'It’s '+placeLabel[place])+'.'
    };
}

export function echo(lang, place) {
    const phrase=capitalise(phrases[lang][place]);
    return {
        text:lang==='fr'?phrase+' ?':'¿'+phrase+'?',
        meaning:capitalise(placeLabel[place])+'?'
    };
}

// These short questions deliberately leave the relation unresolved.
export function clarify(lang, landmark) {
    const tree=landmark==='tree';
    const fr=tree?'Devant ou derrière ?':'Sur ou sous le banc ?';
    const es=tree?'¿Delante o detrás?':'¿Encima o debajo de la banca?';
    return {text:lang==='fr'?fr:es, meaning:tree?'In front or behind?':'On or under the bench?'};
}

// The only text sent to the recorded speech pipeline is authored here.
// A player's draft stays in the open page.
export function stickerLines(lang) {
    const lines=new Set();
    for(const thing of objects) {
        lines.add(question(lang,thing,true).text);
        lines.add(question(lang,thing).text);
        for(const place of places) {
            lines.add(direction(lang,thing,place).text);
            lines.add(direction(lang,thing,place,true).text);
            lines.add(echo(lang,place).text);
        }
    }
    for(const landmark of ['bench','tree']) lines.add(clarify(lang,landmark).text);
    return [...lines];
}
