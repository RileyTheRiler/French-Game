export const spanishNotes = [
    {
        id:'bus', title:'A guitar on the bus', focus:'acute', scene:'stage',
        goal:'Find the guitar in time for the concert.',
        turns:[
            ['El concierto es el [sábado].', 'The concert is on Saturday.', 'Stress falls on the third syllable from the end. Words with this stress pattern take an accent.'],
            ['Voy en [autobús].', 'I’m going by bus.', 'Stress the last syllable. Without the accent, the usual reading of this word ending in a vowel and s would stress the previous syllable.'],
            ['[Olvidé] la guitarra en el asiento.', 'I left the guitar on the seat.', 'This past form has the stress on the final é. The accent keeps it there even though the word ends in a vowel.'],
            ['El conductor me [llamó].', 'The driver called me.', 'Stress the final ó for “called”. With no accent, the stress moves and the verb means “I call”.', 'llamo']
        ],
        reply:'Tell a friend what you left behind and who called you.'
    },
    {
        id:'tickets', title:'Four questions for the box office', focus:'question', scene:'sign',
        goal:'Find out how to get a ticket for tonight.',
        turns:[
            ['¿[Dónde] venden los boletos?', 'Where do they sell tickets?', 'The question word meaning “where” takes an accent. The relative word in “the place where…” has none.', 'donde'],
            ['¿[Cuánto] cuesta un boleto?', 'How much does a ticket cost?', 'The direct question asks for an amount. The accent goes on a.'],
            ['¿[Cómo] puedo pagar?', 'How can I pay?', 'The question word for “how” has an accent. The word for “like” or “as” is usually unaccented.', 'como'],
            ['Quisiera saber [cuándo] empieza la función.', 'I’d like to know when the show starts.', 'This is an indirect question. Keep the accent even without question marks.', 'cuando']
        ],
        reply:'Ask the person at the box office two questions before you buy a ticket.'
    },
    {
        id:'morning', title:'The young performer', focus:'enye', scene:'stage',
        goal:'Introduce the youngest member of the festival band.',
        turns:[
            ['[Mañana] toca mi hermano.', 'My brother plays tomorrow.', 'The middle consonant is /ɲ/. Raise the middle of your tongue toward the roof of your mouth.'],
            ['Es el más [pequeño] del grupo.', 'He’s the youngest in the group.', 'The letter before the last vowel is ñ. The qu earlier in the word represents /k/.'],
            ['Tiene ocho [años].', 'He is eight years old.', 'Spanish uses “to have” for age. Write ñ in the word for years. It is a different letter from n.'],
            ['Su [sueño] es tocar aquí.', 'His dream is to play here.', 'The noun meaning “dream” has ñ. With n instead, the word is a verb that can mean “I sound”.', 'sueno']
        ],
        reply:'Introduce the musician and say when he will perform.'
    },
    {
        id:'invitation', title:'A spare ticket', focus:'plain', scene:'cup',
        goal:'Offer a spare ticket to a friend at the café.',
        turns:[
            ['[Tu] boleto está en la mesa.', 'Your ticket is on the table.', 'The possessive meaning “your” comes before the noun. The pronoun meaning “you” takes an accent.', 'tú'],
            ['¿[Esta] entrada es para mí?', 'Is this ticket for me?', 'The word for “this” comes before the noun. The verb meaning “is” has the accent on the last vowel.', 'está'],
            ['Sí, [si] quieres venir.', 'Yes, if you want to come.', 'The word for “if” has no accent. Compare it with the first word in the sentence, meaning “yes”.', 'sí'],
            ['Es [mi] primera visita.', 'It’s my first visit.', 'Here the word means “my”. The pronoun used after “for” takes an accent.', 'mí']
        ],
        reply:'Tell a friend where their ticket is and invite them along.'
    }
];
