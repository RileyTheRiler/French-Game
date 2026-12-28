// The last *sound* is the target, even when the last letter is silent.
// Each pair has at least one existing recorded example in context.
export const frenchEndings = [
    {
        words: [['soleil','sun'],['bouteille','bottle']],
        tip:'In both words, e makes /ɛ/ just before the y sound. The final e in the second word is silent.',
        lines:[['Le soleil est jaune.','The sun is yellow.']]
    },
    {
        words: [['fille','girl'],['ville','town']],
        tip:'The i makes /i/ in both. The same two letters, ll, make the y sound in the first word and an l sound in the second.',
        lines:[['La fille lit un livre.','The girl is reading a book.']]
    },
    {
        words: [['fil','thread, string'],['détail','detail']],
        tip:'In the first word you hear i, then l. In the second, il together makes the y sound after a.',
        lines:[['Hier, qui a tenu le fil ?','Who held the string yesterday?']]
    },
    {
        words: [['travail','work · noun'],['travaille','work(s) · verb']],
        tip:'These two sound alike all the way through. Listen to the surrounding words to tell a noun from a verb.',
        lines:[
            ['Je vais au travail en bus.','I go to work by bus.'],
            ['Je travaille à la maison.','I work at home.']
        ]
    },
    {
        words: [['feuille','leaf, sheet'],['accueil','welcome']],
        tip:'Listen for /œ/ just before the y sound. Round your lips for that vowel. It’s written eu in the first word and ue in the second.',
        lines:[['On verrait les mains en train de plier la feuille. Ça te convient ?','We’d see the hands folding the sheet of paper. Does that work for you?']]
    },
    {
        words: [['tranquille','quiet'],['famille','family']],
        tip:'Both finish with the letters ille. Say the l sound in the first word and the y sound in the second.',
        lines:[['Ma famille habite à Paris.','My family lives in Paris.']]
    }
];
