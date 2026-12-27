export const spanishMessages = {
    bakery: {
        line:'¿Qué le preparo para el pícnic?',
        answer:'Quisiera dos sándwiches, por favor.',
        also:['Quisiera dos sándwiches.', 'Dos sándwiches, por favor.', 'Me gustaría pedir dos sándwiches.', 'Me gustarían dos sándwiches, por favor.'],
        reply:'Se los envuelvo.',
        cue:'Keep the polite first-person opening. Change the quantity and use the plural noun. The first vowel of the food word carries an accent.',
        note:'The polite opening stays singular because you are the one ordering. The number replaces the article and the food word takes a plural ending.'
    },
    meet: {
        line:'¿Cómo te llamas?',
        answer:'Me llamo Álex y vivo aquí.',
        also:['Me llamo Alex y vivo aquí.', 'Soy Álex y vivo aquí.', 'Mi nombre es Álex y vivo aquí.', 'Me llamo Álex. Vivo aquí.'],
        reply:'¡Te damos la bienvenida al equipo!',
        cue:'Give your name, then link it to a first-person verb for living here. The word for “here” has a written accent.',
        note:'Both verb endings tell us who is speaking. A separate subject pronoun is optional. The model uses a common Spanish spelling of the name.'
    },
    directions: {
        line:'¿Buscas algo?',
        answer:'¿Dónde está el escenario?',
        also:['¿Dónde se encuentra el escenario?', '¿Me dices dónde está el escenario?', '¿Dónde está el escenario, por favor?'],
        reply:'Justo detrás de la fuente.',
        cue:'Use the question word for “where” and the verb for location. Both need an accent here.',
        note:'The frame asks where an object or place is located. Asking where the event itself takes place can call for a different verb.'
    },
    time: {
        line:'¿Cuándo nos vemos?',
        answer:'Nos vemos hoy a las seis.',
        also:['Hoy nos vemos a las seis.', 'Nos vemos a las seis de hoy.', 'Nos vemos hoy a las seis de la tarde.'],
        reply:'Perfecto, te espero aquí.',
        cue:'Change both the day and the hour. Use the plural feminine article before six.',
        note:'The present works for a firm arrangement. The time expression uses a plural article because the hour is greater than one.'
    },
    market: {
        line:'¿Qué necesita para la sopa?',
        answer:'Me llevo dos kilos de tomates.',
        also:['Me llevo dos kilos de jitomates.', 'Quisiera dos kilos de tomates.', 'Me llevo dos kilos de tomate.', 'Me llevo dos kilos de jitomate.'],
        reply:'Aquí tiene. Están bien maduros.',
        cue:'Use the shopping expression for “I’ll take”, a plural weight and the connector for “of”.',
        note:'The unit of weight takes a plural ending. In many parts of Mexico a more specific word for red tomatoes is also common.'
    },
    pharmacy: {
        line:'¿Quieres sentarte?',
        answer:'Sí, me duelen los pies.',
        also:['Sí, gracias, me duelen los pies.', 'Sí, me duelen mucho los pies.', 'Sí, me duelen ambos pies.'],
        reply:'Te traigo una silla.',
        cue:'Start with an accented yes. The feet are the grammatical subject, so the verb needs a plural ending.',
        note:'The pronoun identifies the person feeling the pain. The verb changes from singular for one head to plural for two feet.'
    },
    hotel: {
        line:'¿Tiene una reservación?',
        answer:'Tengo una reserva para cuatro personas.',
        also:['Tengo una reservación para cuatro personas.', 'Sí, tengo una reserva para cuatro.', 'Sí, tengo una reserva para cuatro personas.', 'Tengo una reserva para cuatro.'],
        reply:'Su mesa está junto a la ventana.',
        cue:'Use the booking phrase again. This time the number counts people instead of nights.',
        note:'The same preposition introduces a duration or a party size. The longer word for “reservation” in the question is also common in Mexico.'
    },
    return: {
        line:'¿Le queda bien este sombrero?',
        answer:'¿Tiene una talla más chica?',
        also:['¿Tiene una talla más pequeña?', '¿Tiene una talla menor?', '¿Tiene una talla más chica, por favor?', '¿Tendrá una talla más chica?'],
        reply:'Mejor pruébese este.',
        cue:'Use a formal singular question. The adjective for “smaller” agrees with the feminine word for size.',
        note:'The model uses a common Mexican shopping phrase. The adjective refers to the size, even though the hat itself has a masculine noun.'
    },
    train: {
        line:'¿Viaja esta noche?',
        answer:'¿A qué hora sale el último autobús?',
        also:['¿A qué hora sale el último camión?', '¿A qué hora sale el último bus?', '¿A qué hora sale el último autobús de hoy?'],
        reply:'A las once, desde la plaza.',
        cue:'Ask for the departure time of the last bus. Check the accents on the question word, the adjective and the vehicle.',
        note:'The superlative time adjective comes before the vehicle. The model uses a widely understood word for bus, alongside regional alternatives.'
    },
    plans: {
        line:'El viernes no puedo.',
        answer:'¿Y si ensayamos el sábado?',
        also:['¿Qué tal si ensayamos el sábado?', '¿Ensayamos el sábado?', '¿Y si ensayamos este sábado?'],
        reply:'El sábado por la mañana me viene bien.',
        cue:'Try “what if” followed by a first-person plural present form. Put the definite article before Saturday.',
        note:'In this suggestion the present points ahead to a possible plan. The short word meaning “if” takes no accent.'
    },
    lost: {
        line:'¿Qué perdiste?',
        answer:'Dejé mis llaves en el café.',
        also:['Dejé mis llaves en la cafetería.', 'Olvidé mis llaves en el café.', 'Me dejé las llaves en el café.'],
        reply:'Llamo al café enseguida.',
        cue:'Use the single completed past action for “I left”. The possessive agrees in number with the keys.',
        note:'The accent on the verb marks first-person past tense. The possessive takes a plural ending because there is more than one key.'
    },
    restaurant: {
        line:'¿Está todo listo para el concierto?',
        answer:'¿Podría revisar los micrófonos?',
        also:['¿Podría comprobar los micrófonos?', '¿Podría revisar los micrófonos, por favor?', '¿Podría probar los micrófonos?', '¿Podría checar los micrófonos?'],
        reply:'Los voy a probar uno por uno.',
        cue:'Use a formal conditional for “could you”. Leave the next verb in the infinitive and name the equipment in the plural.',
        note:'The conditional softens the request. The infinitive names the action. The equipment has a masculine plural article.'
    },
    project: {
        line:'La lluvia lo cambia todo.',
        answer:'Habría que revisar el plan de seguridad.',
        also:['Habría que revisar el plan de protección.', 'Deberíamos revisar el plan de seguridad.', 'Sería conveniente revisar el plan de seguridad.'],
        reply:'Voy a convocar una reunión.',
        cue:'Use the impersonal conditional construction for something that ought to be done, followed by the safety plan.',
        note:'The impersonal construction proposes action without singling anyone out. A first-person plural version would share responsibility explicitly.'
    },
    debate: {
        line:'¿Abrimos el puente esta noche?',
        answer:'Queda por comprobar la resistencia del puente.',
        also:['Queda por verificar la resistencia del puente.', 'Todavía hay que comprobar la resistencia del puente.', 'Aún falta comprobar la solidez del puente.'],
        reply:'Esperemos el informe.',
        cue:'Use the formula for something that remains to be done. The strength of the bridge is singular.',
        note:'The verb for what remains agrees with its subject. Here the subject is singular, unlike the multiple effects in the earlier example.'
    },
    housing: {
        line:'Reservo la sala para el sábado.',
        answer:'Por favor, confírmeme la reserva por escrito.',
        also:['Confírmeme la reserva por escrito, por favor.', '¿Podría confirmarme la reserva por escrito?', 'Por favor, confírmeme la reservación por escrito.'],
        reply:'Le envío un correo hoy.',
        cue:'Use a formal request with the pronoun for “to me” attached. Include how you want the booking confirmed.',
        note:'Attaching the pronoun to the affirmative formal command adds a syllable. The written accent keeps the stress in place.'
    },
    interview: {
        line:'Todavía buscamos voluntarios.',
        answer:'¿El puesto implica cuidar a los niños?',
        also:['¿El puesto implica supervisar a los niños?', '¿El trabajo implica cuidar a los niños?', '¿Hay que cuidar a los niños?'],
        reply:'No, de eso se encargará otro equipo.',
        cue:'Ask what the role involves. Use an infinitive, then the personal preposition before the children.',
        note:'The verb for what the role involves takes an infinitive directly. The preposition before the definite group of people belongs to the second verb.'
    },
    council: {
        line:'Podemos votar en línea.',
        answer:'Eso sí, es preciso que todo el mundo tenga acceso a internet.',
        also:['Eso sí, es preciso que todos tengan acceso a internet.', 'Siempre que todo el mundo tenga acceso a internet.', 'Eso sí, es necesario que todos tengan acceso a internet.'],
        reply:'También ofreceremos una boleta en papel.',
        cue:'Add a reservation, then use a requirement followed by the subjunctive. Match the verb to your expression for everyone.',
        note:'The collective expression in the model takes a singular verb. A plural pronoun for everyone would require a plural subjunctive.'
    },
    press: {
        line:'¿Podemos publicar los resultados?',
        answer:'Los resultados están por confirmar.',
        also:['Estos resultados están por confirmar.', 'Los resultados aún están por confirmar.', 'Los resultados todavía no se han confirmado.'],
        reply:'Esperaré el recuento oficial.',
        cue:'Make the plural results the subject. Use the expression for an action pending confirmation.',
        note:'The plural subject controls the conjugated verb. The infinitive presents confirmation as an outstanding step and leaves the agent unstated.'
    },
    mediation: {
        line:'A los vecinos les preocupa el ruido.',
        answer:'Sus temores son legítimos, pero aún es posible llegar a un acuerdo.',
        also:['Sus preocupaciones son legítimas, pero aún es posible llegar a un acuerdo.', 'Sus temores son legítimos, pero todavía podemos llegar a un acuerdo.', 'Sus preocupaciones son legítimas, pero aún hay margen para un acuerdo.'],
        reply:'Hablemos de la hora de cierre.',
        cue:'Validate the neighbours’ fears. Then use a contrast and an expression that leaves agreement possible.',
        note:'The adjective agrees with the noun for fears. The possessive can mean several things in isolation. Here the previous speaker has already identified the neighbours.'
    },
    grant: {
        line:'Nos falta un documento.',
        answer:'Le agradeceríamos que nos indicara qué documento falta.',
        also:['Le agradeceríamos que precisara qué documento falta.', 'Le agradeceríamos que nos indicase qué documento falta.', 'Le agradeceríamos que nos dijera qué documento falta.'],
        reply:'La carta del propietario.',
        cue:'Use the formal conditional for “we would be grateful”, an imperfect subjunctive and an indirect question.',
        note:'The verb ending identifies the committee as the sender. The question word keeps its written accent inside the indirect question.'
    },
    reviewer: {
        line:'¿Y el final?',
        answer:'El final no carece de encanto.',
        also:['Ese final no carece de encanto.', 'El desenlace no carece de encanto.', 'Al final no le falta encanto.'],
        reply:'Me lo tomaré como un cumplido.',
        cue:'Use a negative with the verb for “to lack”, followed by the noun meaning charm.',
        note:'Denying a lack of charm implies praise indirectly. The restrained wording can leave the actor wondering quite how much you liked it.'
    },
    translate: {
        line:'¿Se entiende bien nuestro lema?',
        answer:'Sin el cartel, el lema se presta a confusión.',
        also:['El lema se presta a confusión sin el cartel.', 'Sin el cartel, nuestro lema se presta a confusión.', 'Sin el cartel, el eslogan se presta a confusión.'],
        reply:'Reformulémoslo para la radio.',
        cue:'Name the missing visual first. Use the pronominal expression for lending itself to confusion.',
        note:'The pronoun is part of the Spanish idiom. Fronting the missing context limits the criticism to the version without the poster.'
    },
    voice: {
        line:'El público detestó la obra, ¿verdad?',
        answer:'Nada permite afirmar que el público haya detestado la obra.',
        also:['Nada demuestra que el público haya detestado la obra.', 'No hay motivos para afirmar que el público haya detestado la obra.', 'No se puede concluir que el público haya detestado la obra.'],
        reply:'Tienes razón. El silencio puede significar varias cosas.',
        cue:'Start by denying grounds for the claim. Try a perfect subjunctive for the reaction that remains in doubt.',
        note:'The perfect subjunctive looks back at a reaction whose truth the speaker is withholding. This wording leaves room for more than one interpretation.'
    },
    mentor: {
        line:'¿Quitamos el último discurso?',
        answer:'El discurso ganaría si se acortara.',
        also:['El último discurso ganaría si se acortara.', 'El discurso ganaría si se acortase.', 'El discurso mejoraría si fuera más breve.'],
        reply:'Me quedaré con la última frase.',
        cue:'Frame the benefit with a conditional and the possible edit with an imperfect subjunctive.',
        note:'A hypothetical improvement lets the actor consider the edit. The impersonal wording avoids assigning blame to the writer.'
    }
};
