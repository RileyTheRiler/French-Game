export const VERB_DATA = [
    {
        infinitive: 'aimer',
        translation: 'to like/love',
        group: 1,
        conjugations: {
            present: {
                je: 'aime',
                tu: 'aimes',
                il: 'aime',
                nous: 'aimons',
                vous: 'aimez',
                ils: 'aiment'
            },
            future: {
                je: 'aimerai',
                tu: 'aimeras',
                il: 'aimera',
                nous: 'aimerons',
                vous: 'aimerez',
                ils: 'aimeront'
            },
            imparfait: {
                je: 'aimais',
                tu: 'aimais',
                il: 'aimait',
                nous: 'aimions',
                vous: 'aimiez',
                ils: 'aimaient'
            },
            passe_compose: {
                auxiliary: 'avoir',
                participle: 'aimé'
            }
        }
    },
    {
        infinitive: 'finir',
        translation: 'to finish',
        group: 2,
        conjugations: {
            present: {
                je: 'finis',
                tu: 'finis',
                il: 'finit',
                nous: 'finissons',
                vous: 'finissez',
                ils: 'finissent'
            },
            future: {
                je: 'finirai',
                tu: 'finiras',
                il: 'finira',
                nous: 'finirons',
                vous: 'finirez',
                ils: 'finiront'
            },
            imparfait: {
                je: 'finissais',
                tu: 'finissais',
                il: 'finissait',
                nous: 'finissions',
                vous: 'finissiez',
                ils: 'finissaient'
            },
            passe_compose: {
                auxiliary: 'avoir',
                participle: 'fini'
            }
        }
    },
    {
        infinitive: 'être',
        translation: 'to be',
        group: 3,
        conjugations: {
            present: {
                je: 'suis',
                tu: 'es',
                il: 'est',
                nous: 'sommes',
                vous: 'êtes',
                ils: 'sont'
            },
            future: {
                je: 'serai',
                tu: 'seras',
                il: 'sera',
                nous: 'serons',
                vous: 'serez',
                ils: 'seront'
            },
            imparfait: {
                je: 'étais',
                tu: 'étais',
                il: 'était',
                nous: 'étions',
                vous: 'étiez',
                ils: 'étaient'
            },
            passe_compose: {
                auxiliary: 'avoir',
                participle: 'été'
            }
        }
    },
    {
        infinitive: 'avoir',
        translation: 'to have',
        group: 3,
        conjugations: {
            present: {
                je: 'ai',
                tu: 'as',
                il: 'a',
                nous: 'avons',
                vous: 'avez',
                ils: 'ont'
            },
            future: {
                je: 'aurai',
                tu: 'auras',
                il: 'aura',
                nous: 'aurons',
                vous: 'aurez',
                ils: 'auront'
            },
            imparfait: {
                je: 'avais',
                tu: 'avais',
                il: 'avait',
                nous: 'avions',
                vous: 'aviez',
                ils: 'avaient'
            },
            passe_compose: {
                auxiliary: 'avoir',
                participle: 'eu'
            }
        }
    },
    {
        infinitive: 'aller',
        translation: 'to go',
        group: 3,
        conjugations: {
            present: {
                je: 'vais',
                tu: 'vas',
                il: 'va',
                nous: 'allons',
                vous: 'allez',
                ils: 'vont'
            },
            future: {
                je: 'irai',
                tu: 'iras',
                il: 'ira',
                nous: 'irons',
                vous: 'irez',
                ils: 'iront'
            },
            imparfait: {
                je: 'allais',
                tu: 'allais',
                il: 'allait',
                nous: 'allions',
                vous: 'alliez',
                ils: 'allaient'
            },
            passe_compose: {
                auxiliary: 'être',
                participle: 'allé(e)(s)'
            }
        }
    },
    {
        infinitive: 'faire',
        translation: 'to do/make',
        group: 3,
        conjugations: {
            present: {
                je: 'fais',
                tu: 'fais',
                il: 'fait',
                nous: 'faisons',
                vous: 'faites',
                ils: 'font'
            },
            future: {
                je: 'ferai',
                tu: 'feras',
                il: 'fera',
                nous: 'ferons',
                vous: 'ferez',
                ils: 'feront'
            },
            imparfait: {
                je: 'faisais',
                tu: 'faisais',
                il: 'faisait',
                nous: 'faisions',
                vous: 'faisiez',
                ils: 'faisaient'
            },
            passe_compose: {
                auxiliary: 'avoir',
                participle: 'fait'
            }
        }
    }
];

export const PRONOUNS = ['je', 'tu', 'il', 'nous', 'vous', 'ils'];
export const TENSES = [
    { id: 'present', label: 'Présent' },
    { id: 'future', label: 'Futur simple' },
    { id: 'imparfait', label: 'Imparfait' }
];

// Each frame works with every subject. The complement gives the learner
// a reason to distinguish time as well as an example they can say aloud.
const frames = {
    aimer: ['cette chanson.', 'toujours cette ville.', 'ces histoires.'],
    finir: ['le repas.', 'le projet demain.', 'toujours à midi.'],
    être: ['à la maison.', 'à la gare demain.', 'souvent en retard.'],
    avoir: ['un billet.', 'le temps demain.', 'un petit vélo.'],
    aller: ['au marché.', 'au cinéma ce soir.', 'à la piscine le jeudi.'],
    faire: ['du vélo.', 'les courses demain.', 'du pain le dimanche.']
};
export const timeHints = {
    present: 'Something that is true now',
    future: 'An action or situation in the future',
    imparfait: 'A past habit or situation'
};

export function verbForm(pronoun, answer) {
    // Only the six verbs above occur here. None begins with h aspiré.
    const subject = pronoun === 'je' && /^[aeéiou]/.test(answer) ? 'j’' : pronoun;
    const lead = subject === 'j’' ? subject : subject + ' ';
    return { subject, phrase: lead + answer };
}

export const verbChallenges = VERB_DATA.flatMap((verb) =>
    TENSES.flatMap((tense, t) =>
        PRONOUNS.map((pronoun) => {
            const answer = verb.conjugations[tense.id][pronoun];
            const { subject, phrase } = verbForm(pronoun, answer);
            const ending = frames[verb.infinitive][t];
            const sentence = phrase[0].toUpperCase() + phrase.slice(1) + ' ' + ending;
            return { verb, tense, pronoun, answer, subject, phrase, sentence, ending };
        })
    )
);

export function verbLines() {
    return [
        ...VERB_DATA.map((v) => v.infinitive),
        ...TENSES.map((t) => t.label),
        ...verbChallenges.flatMap(({ answer, phrase, sentence }) => [answer, phrase, sentence])
    ];
}
