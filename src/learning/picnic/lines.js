// Spoken models, with the gloss in a separate field. Only these authored
// lines can be pronounced or shown back to a player by the conversation.
const french = {
    opening: ['Il pleut ! Je prends le goûter. On se retrouve où ?', 'It’s raining! I’ll bring the snacks. Where shall we meet?'],
    guests: ['On sera combien ?', 'How many of us will there be?'],
    bus: ['À quelle heure part le dernier bus ?', 'When does the last bus leave?'],
    guestsReply: ['On sera six. Léo vient aussi.', 'There will be six of us. Léo is coming too.'],
    busReply: ['Le dernier bus de Léo part à cinq heures et quart.', 'Léo’s last bus leaves at quarter past five.'],
    library: ['À la bibliothèque.', 'At the library.'],
    market: ['Au marché.', 'At the market.'],
    four: ['À quatre heures.', 'At four.'],
    five: ['À cinq heures.', 'At five.'],
    libraryPlan: ['À la bibliothèque à quatre heures.', 'At the library at four.'],
    marketPlan: ['Au marché à cinq heures.', 'At the market at five.'],
    askPlace: ['On se retrouve où ?', 'Where shall we meet?'],
    askTime: ['À quelle heure ?', 'At what time?'],
    clarify: ['Tu peux préciser ?', 'Can you clarify?'],
    mismatch: ['La salle est prise à cette heure-là. On change ?', 'That room is booked at that time. Shall we change the plan?'],
    libraryConfirm: ['À quatre heures à la bibliothèque, c’est bien ça ?', 'Four at the library, is that right?'],
    marketConfirm: ['À cinq heures au marché, c’est bien ça ?', 'Five at the market, is that right?'],
    yes: ['Oui, c’est ça.', 'Yes, that’s right.'],
    change: ['Attends, je corrige.', 'Wait, let me change that.'],
    libraryOutcome: ['On est quatre à la bibliothèque. Je garde deux parts pour les autres.', 'Four of us are at the library. I’m saving two portions for the others.'],
    marketOutcome: ['On est tous au marché ! Mais Léo va rater son bus.', 'We’re all at the market! But Léo is going to miss his bus.'],
    libraryProblem: ['Je passe prendre les deux parts à la bibliothèque. À cinq heures ?', 'I’ll pick up the two portions at the library. At five?'],
    marketProblem: ['Je peux ramener Léo. Je passe à la bibliothèque ?', 'I can take Léo home. Should I come to the library?'],
    check: ['Tu peux vérifier ?', 'Can you double-check?'],
    libraryEnd: ['Merci ! Les deux autres ont leur goûter.', 'Thanks! The other two have their snacks.'],
    marketEnd: ['Merci ! Léo est bien rentré.', 'Thanks! Léo got home safely.']
};

const spanish = {
    opening: ['¡Está lloviendo! Yo llevo la comida. ¿Dónde nos vemos?', 'It’s raining! I’ll bring the food. Where shall we meet?'],
    guests: ['¿Cuántos vamos a ser?', 'How many of us will there be?'],
    bus: ['¿A qué hora sale el último autobús?', 'When does the last bus leave?'],
    guestsReply: ['Vamos a ser seis. Leo también viene.', 'There will be six of us. Leo is coming too.'],
    busReply: ['El último autobús de Leo sale a las cinco y cuarto.', 'Leo’s last bus leaves at quarter past five.'],
    library: ['En la biblioteca.', 'At the library.'],
    market: ['En el mercado.', 'At the market.'],
    four: ['A las cuatro.', 'At four.'],
    five: ['A las cinco.', 'At five.'],
    libraryPlan: ['En la biblioteca a las cuatro.', 'At the library at four.'],
    marketPlan: ['En el mercado a las cinco.', 'At the market at five.'],
    askPlace: ['¿Dónde nos vemos?', 'Where shall we meet?'],
    askTime: ['¿A qué hora?', 'At what time?'],
    clarify: ['¿Me lo puedes aclarar?', 'Can you clarify?'],
    mismatch: ['La sala está ocupada a esa hora. ¿Cambiamos de plan?', 'That room is booked at that time. Shall we change the plan?'],
    libraryConfirm: ['¿A las cuatro en la biblioteca, verdad?', 'Four at the library, is that right?'],
    marketConfirm: ['¿A las cinco en el mercado, verdad?', 'Five at the market, is that right?'],
    yes: ['Sí, así es.', 'Yes, that’s right.'],
    change: ['Espera, lo corrijo.', 'Wait, let me change that.'],
    libraryOutcome: ['Somos cuatro en la biblioteca. Les guardo dos porciones a los demás.', 'Four of us are at the library. I’m saving two portions for the others.'],
    marketOutcome: ['¡Ya estamos todos en el mercado! Pero Leo va a perder el autobús.', 'We’re all at the market! But Leo is going to miss his bus.'],
    libraryProblem: ['Voy a la biblioteca por las dos porciones. ¿A las cinco?', 'I’ll pick up the two portions at the library. At five?'],
    marketProblem: ['Puedo llevar a Leo a su casa. ¿Paso por la biblioteca?', 'I can take Leo home. Should I come to the library?'],
    check: ['¿Lo puedes revisar?', 'Can you double-check?'],
    libraryEnd: ['¡Gracias! Los otros dos ya tienen su comida.', 'Thanks! The other two have their food.'],
    marketEnd: ['¡Gracias! Leo ya llegó a casa.', 'Thanks! Leo got home safely.']
};

export const lines = {fr:french, es:spanish};
export const picnicLines = lang => Object.values(lines[lang]).map(([text])=>text);
