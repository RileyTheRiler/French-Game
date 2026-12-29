import { firstWords } from '../data/first.js';
import { familyRequest } from '../growth/requests.js';

export const objects=['ball','book','bear'];
export const places=['seat','below','tree'];

function capital(text) {
    return text[0].toUpperCase()+text.slice(1);
}

const copy={
    fr:{
        point:'Là !', callPoint:'Là, maman !', callAsk:'Où, maman ?',
        ask:'Où ?',
        empty:'Je ne le vois pas.',
        found:'Je l’ai trouvé !',
        cue:noun=>'Tu vois '+noun+' ?',
        identify:noun=>'C’est '+noun+'.',
        question:noun=>'Où est '+noun+' ?',
        report:(noun,place)=>capital(noun)+' est '+place+'.',
        seat:'sur le banc', below:'sous le banc', tree:'derrière l’arbre'
    },
    es:{
        point:'¡Ahí!', callPoint:'¡Ahí, mamá!', callAsk:'¿Dónde, mamá?',
        ask:'¿Dónde?',
        empty:'No veo nada aquí.',
        found:'¡Aquí está!',
        cue:noun=>'¿Ves '+noun+'?',
        identify:noun=>'Es '+noun+'.',
        question:noun=>'¿Dónde está '+noun+'?',
        report:(noun,place)=>capital(noun)+' está '+place+'.',
        seat:'encima de la banca', below:'debajo de la banca', tree:'detrás del árbol'
    }
};
export const locationNames={seat:'on the bench',below:'under the bench',tree:'behind the tree'};

export function gardenWords(lang) {
    const lines=copy[lang];
    const words=firstWords(lang).filter(item=>objects.includes(item.object));
    const noun=id=>words.find(item=>item.object===id).answer;
    const name=id=>words.find(item=>item.object===id).meaning;
    const bare=id=>noun(id).split(' ').at(-1);
    return {
        noun,name,bare,
        mine:id=>lang==='fr'?'Mon '+bare(id)+' !':'¡Mi '+bare(id)+'!',
        want:id=>familyRequest(lang,id).line,
        cue:id=>lines.cue(noun(id)),
        identify:id=>lines.identify(noun(id)),
        question:id=>lines.question(noun(id)),
        report:(id,place)=>lines.report(noun(id),lines[place]),
        tell:place=>capital(lines[place])+'.',
        point:lines.point,ask:lines.ask,callPoint:lines.callPoint,callAsk:lines.callAsk,
        empty:lines.empty,found:lines.found,lang,
        emptyMeaning:lang==='fr'?'I can’t see it.':'I can’t see anything here.',
        foundMeaning:lang==='fr'?'I found it!':'Here it is!'
    };
}

// Keep the recorded phrases and clickable elements in a single inventory.
export function gardenLines(lang) {
    const game=gardenWords(lang);
    return [...new Set([
        game.point,game.ask,game.empty,game.found,
        ...places.map(game.tell),
        ...objects.flatMap(id=>[
            game.noun(id),game.cue(id),game.identify(id),game.question(id),
            ...places.map(place=>game.report(id,place))
        ]),
        ...objects.flatMap(id=>[game.bare(id),game.mine(id),game.want(id)]),
        game.callPoint,game.callAsk
    ])];
}
