// Syllable divisions describe these readings. The letters i and í alone
// cannot predict every vowel sequence in every Spanish variety.
export const riverStops = [
    {
        name: 'Station',
        pair: [
            { word: 'vía', meaning: 'track', syllables: 'ví·a' },
            { word: 'viaje', meaning: 'trip', syllables: 'via·je' }
        ],
        prompt: 'Which track do you need?',
        lines: [
            ['¿De qué vía sale el tren?', 'Which track does the train leave from?'],
            ['De la vía dos. ¡Buen viaje!', 'Track two. Have a good trip!']
        ]
    },
    {
        name: 'Town',
        pair: [
            { word: 'río', meaning: 'river', syllables: 'rí·o' },
            { word: 'barrio', meaning: 'neighbourhood', syllables: 'ba·rrio' }
        ],
        prompt: 'Where do you go after crossing the neighbourhood?',
        lines: [
            ['¿Cómo llego al río?', 'How do I get to the river?'],
            ['Cruza el barrio y sigue todo recto.', 'Cross the neighbourhood and keep going straight.']
        ]
    },
    {
        name: 'River',
        pair: [
            { word: 'día', meaning: 'day', syllables: 'dí·a' },
            { word: 'diez', meaning: 'ten', syllables: 'diez' }
        ],
        prompt: 'How late can you stay?',
        lines: [
            ['¡Qué día tan bonito!', 'What a beautiful day!'],
            ['Podemos quedarnos hasta las diez.', 'We can stay until ten.']
        ]
    }
];
