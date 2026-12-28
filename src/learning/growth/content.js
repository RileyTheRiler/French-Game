import { frenchScenes } from './french.js';
import { spanishScenes } from './spanish.js';
import { scenes } from './steps.js';
import { normalize } from '../spelling/forms.js';

const books = {fr:frenchScenes,es:spanishScenes};

// The examples have a deliberately limited scope. Accept equivalent forms
// for the same cue. Other responses can be compared with the model locally.
const variants = {
    fr: {
        'Eau !': ['De l’eau !'],
        'Maman !': ['Maman chérie !'],
        'Là, maman !': ['Maman, là !'],
        'Là, papa !': ['Papa, là !'],
        'Je veux le ballon.': ['Moi, je veux le ballon.'],
        'Je veux la pomme.': ['Moi, je veux la pomme.'],
        'Il est derrière l’arbre.': ['Le ballon est derrière l’arbre.'],
        'Il est sous le banc.': ['Le chat est sous le banc.'],
        'J’ai couru et puis j’ai glissé.': ['J’ai couru puis j’ai glissé.'],
        'J’ai ri et puis j’ai recommencé à courir.': ['J’ai ri puis j’ai recommencé à courir.'],
        'Traverse le pont, puis tourne à gauche.': ['Traverse le pont et tourne à gauche.'],
        'Passe devant l’école, puis tourne à droite.': ['Passe devant l’école et tourne à droite.'],
        'S’il pleut, on restera à l’intérieur.': ['S’il pleut, nous resterons à l’intérieur.'],
        'Si le ciel se dégage, on ressortira.': ['Si le ciel se dégage, nous ressortirons.'],
        'Je comprends, mais on pourrait partager les frais.': ['Je comprends, mais nous pourrions partager les frais.'],
        'Pourriez-vous confirmer la date, s’il vous plaît ?': ['Pourriez-vous confirmer la date ?']
    },
    es: {
        'Quiero la pelota.': ['Yo quiero la pelota.'],
        'Quiero agua.': ['Yo quiero agua.'],
        'Está detrás del árbol.': ['La pelota está detrás del árbol.', 'Está atrás del árbol.'],
        'Está debajo de la banca.': ['El gato está debajo de la banca.', 'Está bajo la banca.'],
        'Corro porque está lloviendo.': ['Corro porque llueve.', 'Estoy corriendo porque está lloviendo.'],
        'Juego porque hace sol.': ['Estoy jugando porque hace sol.'],
        'Corrí y luego me caí.': ['Corrí y después me caí.'],
        'Me reí y luego me levanté.': ['Me reí y después me levanté.'],
        '¿Me da un kilo de manzanas?': ['¿Me puede dar un kilo de manzanas?', '¿Me da un kilo de manzanas, por favor?'],
        '¿Me da dos kilos de naranjas?': ['¿Me puede dar dos kilos de naranjas?', '¿Me da dos kilos de naranjas, por favor?'],
        'Cruza el puente y luego da vuelta a la izquierda.': ['Cruza el puente, luego gira a la izquierda.','Cruza el puente y luego gira a la izquierda.'],
        'Pasa por la escuela y luego da vuelta a la derecha.': ['Pasa por la escuela y luego gira a la derecha.'],
        'Si llueve, nos quedaremos adentro.': ['Si llueve, nos quedaremos dentro.'],
        '¿Me podrías confirmar la fecha?': ['¿Podrías confirmarme la fecha?'],
        '¿Me podría confirmar la fecha, por favor?': ['¿Podría confirmarme la fecha, por favor?','¿Podría usted confirmarme la fecha, por favor?'],
        'Agarra el hilo y déjalo volar.': ['Toma el hilo y déjalo volar.', 'Sujeta el hilo y déjalo volar.'],
        'Nos toca a nosotros darles alas.': ['Nos toca darles alas.', 'A nosotros nos toca darles alas.']
    }
};

// Append these after the existing lessons to preserve downloaded clip offsets.
export function wordingLines(lang) {
    return Object.values(variants[lang]).flat();
}

function assemble(lang, label, [prompt, pattern, meaning, ...extra]) {
    const answer=pattern.replaceAll('|',' ');
    // Leave accents and apostrophes in place but remove punctuation and case
    // clues. The complete model is available with normal punctuation afterwards.
    const parts=pattern.split('|').map(normalize);
    return {kind:'build',label,prompt,answer,meaning,parts,also:variants[lang][answer] ?? [],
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
