// Every entry is authored. The matcher and the recordings use the same
// phrases. Notes describe two ways to convey this particular intention.
const emphasise = 'Starting with “Me, I…” draws attention to who is asking. You still need a subject before the verb.';
const explicit = 'The verb ending already tells us “I”. Saying the pronoun too can put the spotlight on the speaker.';
const sequence = '“Then” alone keeps the order clear. The longer version uses “and then”.';
const after = 'Both time words tell us what happened next. Listen for the different word after “and”.';
const directions = '“And” connects the two directions here. “Then” makes the order more explicit.';
const order = 'You can call for someone first and point out the bear second. Listen for the pause after the name.';
const polite = 'Asking “Can you give me…?” is another way to order politely at this stall.';
const please = 'Here the request ends with “please”. Listen for the two extra words after the fruit.';
const confirm = 'The little word for “me” can go before the first verb or join the end of “confirm”.';
const turn = 'One verb means “turn”. You’ll also hear the two-word expression in Mexico.';

function way(text, note) {
    return {text, note};
}

const fr = {
    'Eau !': [way('De l’eau !', 'This longer request means “Some water!” Pointing and naming the drink can be enough here.')],
    'Maman !': [way('Maman chérie !', 'Adding “dear” makes this an affectionate call to Mum.')],
    'Là, maman !': [way('Maman, là !', order)],
    'Là, papa !': [way('Papa, là !', order)],
    'Je veux le ballon.': [way('Moi, je veux le ballon.', emphasise)],
    'Je veux la pomme.': [way('Moi, je veux la pomme.', emphasise)],
    'Il est derrière l’arbre.': [way('Le ballon est derrière l’arbre.', 'Name the ball if it’s unclear what “it” refers to.')],
    'Il est sous le banc.': [way('Le chat est sous le banc.', 'Naming the cat makes it clear you’ve switched from talking about the ball.')],
    'J’ai couru et puis j’ai glissé.': [way('J’ai couru puis j’ai glissé.', sequence)],
    'J’ai ri et puis j’ai recommencé à courir.': [way('J’ai ri puis j’ai recommencé à courir.', sequence)],
    'Traverse le pont, puis tourne à gauche.': [way('Traverse le pont et tourne à gauche.', directions)],
    'Passe devant l’école, puis tourne à droite.': [way('Passe devant l’école et tourne à droite.', directions)],
    'S’il pleut, on restera à l’intérieur.': [
        way('S’il pleut, nous resterons à l’intérieur.', 'Both mean “we’ll stay”. Listen for how switching the subject changes the ending of the future verb.')
    ],
    'Si le ciel se dégage, on ressortira.': [
        way('Si le ciel se dégage, nous ressortirons.', 'Both groups mean “we’ll go out again”. The shorter subject is common in conversation. Each subject takes its own verb ending.')
    ],
    'Je comprends, mais on pourrait partager les frais.': [
        way('Je comprends, mais nous pourrions partager les frais.', 'Both versions soften the suggestion with “we could”. The longer form of “we” changes the verb ending.')
    ],
    'Pourriez-vous confirmer la date, s’il vous plaît ?': [
        way('Pourriez-vous confirmer la date ?', '“Could you…?” is already courteous. The longer request adds “please”.')
    ]
};

const es = {
    'Quiero la pelota.': [way('Yo quiero la pelota.', explicit)],
    'Quiero agua.': [way('Yo quiero agua.', explicit)],
    'Está detrás del árbol.': [
        way('La pelota está detrás del árbol.', 'Naming the ball helps if your friend is looking for more than one thing.'),
        way('Está atrás del árbol.', 'In Mexico you can hear either expression for “behind the tree”. Compare the words after the verb.')
    ],
    'Está debajo de la banca.': [
        way('El gato está debajo de la banca.', 'Naming the cat makes it clear you’ve switched from talking about the ball.'),
        way('Está bajo la banca.', 'Here one word instead of two means “under”. The location stays the same.')
    ],
    'Corro porque está lloviendo.': [
        way('Corro porque llueve.', 'One verb tells us it’s raining here. The two-verb version highlights the rain in progress.'),
        way('Estoy corriendo porque está lloviendo.', 'Both running and raining now have a helping verb. Listen for the matching endings on the two actions.')
    ],
    'Juego porque hace sol.': [
        way('Estoy jugando porque hace sol.', 'The two verbs at the start make it clear that the game is happening right now.')
    ],
    'Corrí y luego me caí.': [way('Corrí y después me caí.', after)],
    'Me reí y luego me levanté.': [way('Me reí y después me levanté.', after)],
    '¿Me da un kilo de manzanas?': [
        way('¿Me puede dar un kilo de manzanas?', polite),
        way('¿Me da un kilo de manzanas, por favor?', please)
    ],
    '¿Me da dos kilos de naranjas?': [
        way('¿Me puede dar dos kilos de naranjas?', polite),
        way('¿Me da dos kilos de naranjas, por favor?', please)
    ],
    'Cruza el puente y luego da vuelta a la izquierda.': [
        way('Cruza el puente, luego gira a la izquierda.', 'A pause takes the place of “and”. One verb gives the instruction to turn.'),
        way('Cruza el puente y luego gira a la izquierda.', turn)
    ],
    'Pasa por la escuela y luego da vuelta a la derecha.': [
        way('Pasa por la escuela y luego gira a la derecha.', turn)
    ],
    'Si llueve, nos quedaremos adentro.': [
        way('Si llueve, nos quedaremos dentro.', 'Both final words mean “inside” here. The version with the extra opening vowel is common in Mexico.')
    ],
    '¿Me podrías confirmar la fecha?': [way('¿Podrías confirmarme la fecha?', confirm)],
    '¿Me podría confirmar la fecha, por favor?': [
        way('¿Podría confirmarme la fecha, por favor?', confirm),
        way('¿Podría usted confirmarme la fecha, por favor?', 'Here you say the respectful “you” aloud and attach “me” to “confirm”. The other version leaves “you” understood.')
    ],
    'Agarra el hilo y déjalo volar.': [
        way('Toma el hilo y déjalo volar.', '“Take the string” invites the child to take it from your hand.'),
        way('Sujeta el hilo y déjalo volar.', '“Hold on to the string” focuses on keeping a grip as the kite rises.')
    ],
    'Nos toca a nosotros darles alas.': [
        way('Nos toca darles alas.', 'The first two words already say “it’s our turn”. The longer line adds emphasis to “our”.'),
        way('A nosotros nos toca darles alas.', 'Putting the group at the front can stress that it’s our turn now.')
    ]
};

const forms = {fr, es};
export const otherWordings = (lang, answer) => forms[lang][answer] ?? [];
export const wordingLines = lang => Object.values(forms[lang]).flat().map(option=>option.text);
