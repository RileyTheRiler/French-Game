import { frenchNotes } from './fr.js';
import { spanishNotes } from './es.js';

function note({turns,...details}) {
    return {...details, turns:turns.map(([sentence,meaning,why,other])=>{
        const [before,answer,after]=sentence.split(/\[|\]/u);
        return {before,answer,after,text:before+answer+after,meaning,why,other};
    })};
}

export const notes={fr:frenchNotes.map(note), es:spanishNotes.map(note)};
export function spellingLines(lang) {
    return notes[lang].flatMap(item=>item.turns.flatMap(({text,other})=>other?[text,other]:[text]));
}
