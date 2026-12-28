import { frenchScenes } from './french.js';
import { spanishScenes } from './spanish.js';
import { scenes } from './steps.js';
import { otherWordings } from './wordings.js';
import { normalize } from '../spelling/forms.js';

const books = {fr:frenchScenes,es:spanishScenes};

// Resolve a successful answer to an authored form only. The draft stays
// in the input and never becomes a lesson, a recording or a saved reply.
export function matchedWording(turn, input) {
    if (!turn.wordings?.length) return;
    const value = normalize(input);
    return turn.wordings.find(option=>normalize(option.text)===value);
}

function assemble(lang, label, [prompt, pattern, meaning, ...extra]) {
    const answer=pattern.replaceAll('|',' ');
    // Leave accents and apostrophes in place but remove punctuation and case
    // clues. The complete model is available with normal punctuation afterwards.
    const parts=pattern.split('|').map(normalize);
    const wordings=otherWordings(lang,answer);
    return {kind:'build',label,prompt,answer,meaning,parts,wordings,also:wordings.map(way=>way.text),
        options:[...parts,...extra.map(normalize)]};
}

export function growthScene(lang,id) {
    const book=books[lang]?.[id];
    if (!book) return;
    const {setting,speaker,focus,cue,reply,build,transfer,close}=book;
    const [text,meaning,prompt,...options]=cue;
    const [goal,answer,gloss,...distractors]=reply;
    return {setting,speaker,focus,close,turns:[
        {kind:'listen',label:'Listen',text,meaning,prompt,options,answer:options[0],pictures:book.pictures},
        {kind:'reply',label:'Reply',prompt:goal,answer,meaning:gloss,options:[answer,...distractors]},
        assemble(lang,'Build a line',build),
        assemble(lang,'Try it again',transfer)
    ]};
}

export function growthLines(lang) {
    return scenes.flatMap(({id})=>{
        const {turns:[cue,reply,...builds],close}=growthScene(lang,id);
        return [cue.text,...reply.options,...builds.flatMap(b=>[b.answer,...b.options]),close[0]];
    });
}
