// Four independent calls to the rehearsal desk. Each call concerns
// at least one of Lina's two sisters. Its count stays fixed until Next.
// A shared recording really is the same file for either outcome.
export const rehearsal={
    fr:{
        ask:'Une seule ou les deux ?',
        replies:['Une seule.', 'Les deux.'],
        calls:[
            {
                event:'Dance rehearsal',symbol:'dance',
                notes:['Elle danse ce soir.', 'Elles dansent ce soir.'],
                shared:'Elle danse ce soir.',
                clue:'You hear the same sounds for one dancer and for two. The last letters of the pronoun and the verb only show up in writing.',
                words:['dansent','souvent'],
                aside:'Compare the two endings. In the verb, the last three letters are silent. In the other word, listen for the nasal vowel.',
                example:'Elles dansent souvent.', meaning:'They dance often.'
            },
            {
                event:'Noon rehearsal',symbol:'sun',
                notes:['Elle arrive à midi.', 'Elles arrivent à midi.'],
                clue:'Listen just before the verb. With two people, the final s of the pronoun links to the vowel as /z/. Both verb forms sound alike.',
                words:['arrive','arrivent'],
                aside:'The verb sounds the same on its own. Play both messages and listen to where the words join.'
            },
            {
                event:'Choir rehearsal',symbol:'song',
                notes:['Elle chante demain.', 'Elles chantent demain.'],
                shared:'Elle chante demain.',
                clue:'Before the consonant /ʃ/, there is no linking /z/. The two messages sound alike. You need a reply to tell how many singers to expect.',
                words:['chante','chantent'],
                aside:'Try both verbs. The number changes in writing while the sound stays the same.'
            },
            {
                event:'At the stage door',symbol:'door',
                notes:['Elle attend dehors.', 'Elles attendent dehors.'],
                clue:'Listen for two clues in the plural. There is a linking /z/ before the verb and a /d/ at the end of it.',
                words:['attend','attendent'],
                aside:'The first word ends with a nasal vowel. In the second you can hear the d, even though the last three letters are silent.'
            }
        ]
    },
    es:{
        ask:'¿Una o las dos?',
        replies:['Una sola.', 'Las dos.'],
        calls:[
            {
                event:'Dance rehearsal',symbol:'dance',
                notes:['Baila esta noche.', 'Bailan esta noche.'],
                clue:'Listen for the n at the end of the verb. It tells you both sisters are dancing. The subject can be left out.',
                words:['baila','bailan'],
                aside:'The stress stays on the first syllable. Try adding the final n without moving the stress.'
            },
            {
                event:'Noon rehearsal',symbol:'sun',
                notes:['Va al ensayo de mediodía.', 'Van al ensayo de mediodía.'],
                shared:'El ensayo es a mediodía.',
                clue:'The message gives the rehearsal time. Either number of people fits. Ask Lina before you set aside the passes.',
                words:['va','van'],
                aside:'Listen to the two versions of the desk note. Only one verb ends in n.'
            },
            {
                event:'Choir rehearsal',symbol:'song',
                notes:['Canta mañana.', 'Cantan mañana.'],
                clue:'In the plural the verb ends in n just before the next word starts with m. Listen for the two sounds coming together.',
                words:['canta','cantan'],
                aside:'Compare the verbs alone first. In connected speech that n can move to the lips for the next m.'
            },
            {
                event:'At the stage door',symbol:'door',
                notes:['Espera afuera.', 'Esperan afuera.'],
                clue:'Listen for an n leading into the next vowel. The plural verb ends in n even when the words run together.',
                words:['espera','esperan'],
                aside:'Say the two words in each message together. Listen to where the final n goes.'
            }
        ]
    }
};

export function callAt(lang,index,people) {
    const {calls,ask,replies}=rehearsal[lang];
    if (![1,2].includes(people) || !Number.isInteger(index) || !calls[index]) throw Error('Unknown rehearsal call');
    const call=calls[index];
    const note=call.notes[people-1];
    return {...call,index,people,note,ask,reply:replies[people-1],message:call.shared??note};
}

export function reserve(call,asked,quantity) {
    if (call.shared && !asked) return 'clarify';
    return quantity===call.people?'ready':'listen';
}

export function rehearsalLines(lang) {
    const {ask,replies,calls}=rehearsal[lang];
    return [...new Set([ask,...replies,...calls.flatMap(c=>
        [...c.notes,...c.words,c.shared,c.example].filter(Boolean))])];
}
