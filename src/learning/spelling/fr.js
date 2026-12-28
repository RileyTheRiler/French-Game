// Brackets indicate the one missing word in a note. The English line supplies
// the intended meaning. Comparison forms appear only after a response.
export const frenchNotes = [
    {
        id:'stand', title:'Opening the coffee stand', focus:'acute', scene:'cup',
        goal:'Get the stand ready for the first visitors.',
        turns:[
            ['Le [café] est prêt.', 'The coffee is ready.', 'The last vowel is /e/. Write an acute accent over the final e.'],
            ['La machine [a] une fuite.', 'The machine has a leak.', 'Here the verb means “has”. The preposition for “at” or “to” carries a grave accent.', 'à'],
            ['Lina a [réparé] la machine.', 'Lina fixed the machine.', 'Keep the acute accent in the first syllable. The past participle also ends in é.'],
            ['Le stand est [ouvert] !', 'The stand is open!', 'This adjective ends with the letters ert. The open vowel /ɛ/ here is written with a plain e.']
        ],
        reply:'Tell the first customer what is ready and what happened to the machine.'
    },
    {
        id:'meeting', title:'Which fountain?', focus:'grave', scene:'map',
        goal:'Find the festival stage and meet Lina there.',
        turns:[
            ['[Où] est Lina ?', 'Where is Lina?', 'The question word for a place has a grave accent. The word for “or” sounds the same.', 'ou'],
            ['Elle est [à] la fontaine.', 'She’s at the fountain.', 'The grave accent marks the preposition of place. The verb meaning “has” has no accent.', 'a'],
            ['La grande fontaine [ou] la petite ?', 'The big fountain or the small one?', 'Use the word for a choice between two things. The word for “where” has a grave accent.', 'où'],
            ['La petite, [près] de la scène.', 'The small one, near the stage.', 'The grave accent marks /ɛ/. The final s is silent here.']
        ],
        reply:'Leave a voice note telling a friend which fountain to look for.'
    },
    {
        id:'lamps', title:'The missing lamp', focus:'circumflex', scene:'stage',
        goal:'Help the lighting crew find the last lamp.',
        turns:[
            ['Quelle est ma [tâche] ?', 'What’s my task?', 'The word for a job has a circumflex. Without it, the word means a stain.', 'tache'],
            ['Compte les lampes [sur] la scène.', 'Count the lamps on the stage.', 'The word for “on” has no accent. The adjective meaning “sure” has a circumflex in the masculine singular.', 'sûr'],
            ['Je suis [sûr] qu’il manque une lampe.', 'I’m sure one lamp is missing. (male speaker)', 'The adjective meaning “sure” has a circumflex in this form. It can sound just like “on”.', 'sur'],
            ['Elle est au-dessus de ta [tête] !', 'It’s above your head!', 'Here ê stands for /ɛ/. Listen for the t on either side of the vowel.']
        ],
        reply:'Help the next volunteer find the lamp without pointing.'
    },
    {
        id:'signs', title:'A sign for visitors', focus:'cedilla', scene:'sign',
        goal:'Arrange a translation for the welcome desk.',
        turns:[
            ['Nous avons [reçu] les affiches.', 'We received the posters.', 'The cedilla keeps the sound /s/ before u. A plain c before u usually sounds like /k/.'],
            ['Il manque la version en [français].', 'The French version is missing.', 'The cedilla keeps /s/ before a. The name of the language starts with a lowercase letter here.'],
            ['Qui peut faire [ça] ?', 'Who can do that?', 'The cedilla tells you to use /s/ before a. The word means “that”.'],
            ['Le [garçon] traduit le texte.', 'The boy is translating the text.', 'The cedilla keeps /s/ before o. The last two letters represent a nasal vowel.']
        ],
        reply:'Tell a volunteer what arrived and what still needs translating.'
    },
    {
        id:'ink', title:'A spill on the map', focus:'plain', scene:'map',
        goal:'Figure out what spilled on the festival map.',
        turns:[
            ['Il y [a] une marque.', 'There is a mark.', 'The expression meaning “there is” uses a form of the verb “to have”. The preposition carries a grave accent.', 'à'],
            ['Une [tache] brune.', 'A brown stain.', 'Here the noun means a stain. With a circumflex, the noun means a task.', 'tâche'],
            ['Elle est [sur] la carte.', 'It’s on the map.', 'The preposition of location has no circumflex. The adjective meaning “sure” is a different word.', 'sûr'],
            ['Du café [ou] du chocolat ?', 'Coffee or chocolate?', 'Use the word that connects two alternatives. The word meaning “where” has a grave accent.', 'où']
        ],
        reply:'Ask a friend what spilled and explain where the stain is.'
    }
];
