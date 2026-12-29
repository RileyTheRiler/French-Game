// Short invitations for the player. The story character can still be
// pointing. These examples do not describe a child's speech at any age.
const phrases = {
    fr: {
        ball: {
            prompt:'Your ball has rolled away. Ask where it is.',
            line:'Il est où, mon ballon ?',
            meaning:'Where’s my ball?',
            note:'In casual speech you can ask “where” after the verb. Listen for “my” instead of “the”.'
        },
        milk: {
            prompt:'You’re at a café. Ask for some milk, politely.',
            line:'Du lait, s’il vous plaît.',
            meaning:'Some milk, please.',
            note:'The first word means “some” here. You can make this request without a verb.'
        },
        water: {
            prompt:'You’ve been running. Ask politely for some water.',
            line:'De l’eau, s’il vous plaît.',
            meaning:'Some water, please.',
            note:'Listen to how the two little words before “water” run into it.'
        },
        book: {
            prompt:'A friend wants to borrow the book. Tell them it’s on the table.',
            line:'Le livre est sur la table.',
            meaning:'The book is on the table.',
            note:'The word for “on” comes just before the place.'
        },
        cat: {
            prompt:'Lina is looking for the cat. Tell her it’s under the bench.',
            line:'Le chat est sous le banc.',
            meaning:'The cat is under the bench.',
            note:'The word for “under” comes just before the place.'
        },
        bear: {
            prompt:'The teddy has started to dance. Tell a child to look at their bear.',
            line:'Regarde ton nounours !',
            meaning:'Look at your teddy!',
            note:'Start with the action. You can address one child directly without saying “you”.'
        },
        apple: {
            prompt:'You have one apple left. Offer it to a friend.',
            line:'Tu veux la pomme ?',
            meaning:'Do you want the apple?',
            note:'The words can stay in statement order. Your voice can make it a question.'
        },
        sun: {
            prompt:'A cloud has drifted across the sky. Say it’s hiding the sun.',
            line:'Un nuage cache le soleil.',
            meaning:'A cloud is hiding the sun.',
            note:'The action comes between the cloud and the sun. One present-tense verb describes what’s happening now.'
        }
    },
    es: {
        ball: {
            prompt:'Your ball has rolled away. Ask where it is.',
            line:'¿Dónde está mi pelota?',
            meaning:'Where’s my ball?',
            note:'Start with “where”. Listen for “my” instead of “the”.'
        },
        milk: {
            prompt:'The server asks how you’d like your coffee. Ask for it with milk.',
            line:'Con leche, por favor.',
            meaning:'With milk, please.',
            note:'The server knows you mean coffee. You only need to say what to add.'
        },
        water: {
            prompt:'You’ve been running. Ask politely for some water.',
            line:'Agua, por favor.',
            meaning:'Water, please.',
            note:'You can make a request with the name of the drink and a polite ending.'
        },
        book: {
            prompt:'You’re ready for story time. Ask where the book is.',
            line:'¿Dónde está el libro?',
            meaning:'Where’s the book?',
            note:'Ask “where”, then give the verb for location and the thing you’re looking for.'
        },
        cat: {
            prompt:'Lina is looking for the cat. Tell her it’s under the bench.',
            line:'El gato está debajo de la banca.',
            meaning:'The cat is under the bench.',
            note:'Listen for the two words that give the cat’s position just before “the bench”.'
        },
        bear: {
            prompt:'The teddy has started to dance. Tell a child to look at their bear.',
            line:'¡Mira tu osito!',
            meaning:'Look at your teddy!',
            note:'Start with the action. The ending of the word for “bear” can suggest small size or affection.'
        },
        apple: {
            prompt:'You’ve brought a bag of apples. Offer one to a friend.',
            line:'¿Quieres una manzana?',
            meaning:'Would you like an apple?',
            note:'The verb ending shows who you’re asking. You can leave out “you”.'
        },
        sun: {
            prompt:'A friend asks why you’re playing outside. Say it’s because it’s sunny.',
            line:'Juego porque hace sol.',
            meaning:'I’m playing because it’s sunny.',
            note:'Put the reason after “because”. Listen for the short weather expression at the end.'
        }
    }
};

export function picturePhrase(lang,object) {
    return phrases[lang][object];
}

export function pictureLines(lang) {
    return Object.values(phrases[lang]).map(entry=>entry.line);
}
