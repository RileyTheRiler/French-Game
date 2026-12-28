// Deliberately narrow checks for learner writing. Match whole forms, keep
// the original offsets for revision and avoid judging fluency or intent.
// Each model is fixed course text. Never send a learner's draft to TTS.
export const writingRules = [
    {
        id:'age', pattern:/je\s+suis\s+(\d{1,3})\s+ans?(?!\s+(?:plus|de\s+plus|de\s+moins))/,
        suggest:match=>'j’ai '+match[1]+(Number(match[1])<2?' an':' ans'),
        cue:'Which verb do you use to give your age?',
        reason:'French uses ‹avoir› to give an age. Keep your number.',
        model:'J’ai vingt ans.'
    },
    {
        id:'hunger', pattern:/je\s+suis\s+faim/,
        suggest:'j’ai faim', cue:'Which verb goes with the noun for hunger?',
        reason:'Use ‹avoir› with ‹faim› to say you feel hungry.',
        model:'J’ai faim.'
    },
    {
        id:'need', pattern:/je\s+suis\s+besoin/,
        suggest:'j’ai besoin', cue:'Check the verb in the expression for needing something.',
        reason:'Use ‹avoir besoin de› before a noun or an infinitive.',
        model:'J’ai besoin de repos.'
    },
    {
        id:'gone', pattern:/j['’]ai\s+allé(?:e)?/,
        suggest:match=>match[0].toLowerCase().endsWith('e')?'je suis allée':'je suis allé',
        cue:'Which auxiliary goes with ‹aller› in the past?',
        reason:'Use ‹être› with ‹aller› in this tense. The participle agrees with the subject. Check whether you want ‹allé› or ‹allée›.',
        model:'Je suis allée au cinéma.'
    },
    {
        id:'stayed', pattern:/j['’]ai\s+resté(?:e)?/,
        suggest:match=>match[0].toLowerCase().endsWith('e')?'je suis restée':'je suis resté',
        cue:'Which auxiliary goes with ‹rester› in the past?',
        reason:'Use ‹être› with ‹rester›. Check the ending of the participle for your speaker.',
        model:'Je suis resté chez moi.'
    },
    {
        id:'wake', pattern:/je\s+reveille/,
        suggest:'je réveille', cue:'Check the first vowel after the r.',
        reason:'Keep the accent in ‹réveille›. Add ‹me› if you wake up yourself. You can also wake somebody else.',
        model:'Je réveille mon frère.'
    },
    {
        id:'take', pattern:/je\s+prend/,
        suggest:'je prends', cue:'Look at the ending of ‹prendre› with ‹je›.',
        reason:'Add s in the first person singular of the present tense.',
        model:'Je prends le bus.'
    },
    {
        id:'watch', pattern:/je\s+regard/,
        suggest:'je regarde', cue:'What is the present ending of ‹regarder› with ‹je›?',
        reason:'This regular verb takes e with ‹je› in the present.',
        model:'Je regarde un film.'
    },
    {
        id:'name', pattern:/je\s+m['’]apple/,
        suggest:'je m’appelle', cue:'Check the spelling of the verb for giving your name.',
        reason:'The present form ‹appelle› has two pairs of doubled consonants.',
        model:'Je m’appelle Léa.'
    },
    {
        id:'elision', pattern:/je\s+(habite|apprends|aime|ai|écoute|arrive)/,
        suggest:match=>'j’'+match[1].toLowerCase(),
        cue:'Check where the pronoun ends and the verb starts.',
        reason:'Before these vowel sounds, shorten ‹je› to j’ and join it to the verb. The h in ‹habite› is silent.',
        model:'J’habite ici et j’apprends le français.'
    },
    {
        id:'everyone', pattern:/tous\s+le\s+monde/,
        suggest:'tout le monde', cue:'Check the form of ‹tout› before ‹le monde›.',
        reason:'The expression for everyone uses the singular form ‹tout›.',
        model:'Bonjour tout le monde !'
    },
    {
        id:'games', pattern:/au\s+jeux\s+vidéos?/,
        suggest:'aux jeux vidéo', cue:'Does the article match the plural noun?',
        reason:'The plural of ‹au› is ‹aux›. The model uses the invariable spelling ‹vidéo›.',
        model:'Je joue aux jeux vidéo.'
    },
    {
        id:'know-how', pattern:/je\s+connais\s+comment(?=\s+(?:faire|dire|aller|écrire|utiliser|jouer)(?![\p{L}\p{M}]))/u,
        suggest:'je sais comment', cue:'Are you talking about knowing how to do something?',
        reason:'To say you know how to do something, try ‹savoir› followed by ‹comment› and an infinitive.',
        model:'Je sais comment faire.'
    }
];

const checks = writingRules.map(rule=>({
    ...rule,
    pattern:new RegExp(`(?<![\\p{L}\\p{M}\\d’'])(?:${rule.pattern.source})(?![\\p{L}\\p{M}\\d])`,'giu')
}));

export function writingHints(text) {
    const hints=[];
    for(const {pattern,suggest,...details} of checks) {
        for(const match of text.matchAll(pattern)) {
            const original=match[0];
            const phrase=typeof suggest==='function' ? suggest(match) : suggest;
            const suggestion=/^\p{Lu}/u.test(original) ? phrase[0].toUpperCase()+phrase.slice(1) : phrase;
            hints.push({...details,original,suggestion,start:match.index,end:match.index+original.length});
        }
    }
    return hints.sort((a,b)=>a.start-b.start);
}

export function wordCount(text) {
    return text.match(/[\p{L}\p{M}\p{N}]+(?:[-’'][\p{L}\p{M}\p{N}]+)*/gu)?.length ?? 0;
}
