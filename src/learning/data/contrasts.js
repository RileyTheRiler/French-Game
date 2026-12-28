import { MINIMAL_PAIRS } from '../../data/minimalPairs.js';

export const contrasts = {
    fr: MINIMAL_PAIRS,
    es: [
        {
            id:'r_rr', sounds:['ɾ','r'], title:'R and rr',
            description:'Between vowels, tap the ridge behind your upper teeth once for r. Let the air make the tip of your tongue vibrate for rr.',
            pairs:[
                ['pero','but','perro','dog'],
                ['caro','expensive','carro','car'],
                ['coro','choir','corro','I run'],
                ['cero','zero','cerro','hill']
            ]
        },
        {
            id:'n_ny', sounds:['n','ɲ'], title:'N and ñ',
            description:'Use the tip of your tongue for n. For ñ, raise the middle of your tongue against the roof of your mouth.',
            pairs:[
                ['cana','grey hair','caña','cane'],
                ['mono','monkey','moño','bow'],
                ['pena','sorrow','peña','crag'],
                ['una','one','uña','fingernail']
            ]
        },
        {
            id:'p_b', sounds:['p','b'], title:'P and b',
            description:'Keep /p/ light, with little puff of air. The letters b and v both represent /b/. In this phrase the lips may come close without fully closing.',
            pairs:[
                ['pala','shovel','bala','bullet'],
                ['peso','weight','beso','kiss'],
                ['pata','paw','bata','robe'],
                ['pan','bread','van','they go']
            ]
        },
        {
            id:'k_g', sounds:['k','g'], title:'C and g',
            description:'Listen for the last word. The c before a, o or u sounds like /k/. For /g/, turn on your voice. In connected speech the g may sound softer.',
            pairs:[
                ['casa','house','gasa','gauze'],
                ['cama','bed','gama','range'],
                ['coma','comma','goma','rubber'],
                ['col','cabbage','gol','goal']
            ]
        },
        {
            id:'s_j', sounds:['s','x'], title:'S and j',
            description:'Air passes near the front of the mouth for /s/ and further back for /x/. The sound of j can be softer in other accents.',
            pairs:[
                ['casa','house','caja','box'],
                ['pasa','raisin','paja','straw'],
                ['oso','bear','ojo','eye']
            ]
        },
        {
            id:'e_a', sounds:['e','a'], title:'E and a',
            description:'The tongue is higher and farther forward for e. Open your mouth a little wider for a.',
            pairs:[
                ['mesa','table','masa','dough'],
                ['peso','weight','paso','step'],
                ['queso','cheese','caso','case']
            ]
        },
        {
            id:'stress', sounds:[], title:'Word stress',
            description:'Listen for the stronger syllable. A written accent can move the stress and change the meaning or tense.',
            pairs:[
                ['papa','potato','papá','dad'],
                ['peso','weight','pesó','it weighed'],
                ['hablo','I speak','habló','she spoke'],
                ['canto','I sing','cantó','he sang']
            ]
        }
    ].map(group => ({
        // Keep both words in the same carrier phrase. The extra context
        // makes very short vowels and voiced consonants easier to hear.
        ...group, cue:'La palabra es', cueMeaning:'The word is'
    }))
};

export const contrastWords = lang => contrasts[lang].flatMap(group => group.pairs.flatMap(([a,,b]) => [a,b]));

export const contrastPrompt = (group, word) => group.cue ? group.cue + ' ' + word + '.' : word;
export function contrastPhrases(lang) {
    return contrasts[lang].filter(group=>group.cue).flatMap(group=>[
        group.cue,
        ...group.pairs.flatMap(([a,,b])=>[contrastPrompt(group,a), contrastPrompt(group,b)])
    ]);
}

// Use the very same prompt as the course voice. In Spanish, keeping
// the carrier phrase avoids clipped initial consonants on short words.
const prompts = Object.fromEntries(Object.entries(contrasts).map(([lang,groups])=>[
    lang, new Map(groups.flatMap(group=>group.pairs.flatMap(([a,,b])=>
        [a,b].map(word=>[word,contrastPrompt(group,word)]))))
]));
export const contrastRecordings = lang => [...prompts[lang].values()];
export const contrastClip = (lang,word) => prompts[lang]?.get(word.normalize('NFC').toLowerCase());
