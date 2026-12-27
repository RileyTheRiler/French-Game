// In each band learners read, reply, choose a form, then produce one independently.
// A term is the target-language word inside an English instruction.
export const placement = {
    fr: [
        [
            {
                text: 'Le magasin ferme à six heures.',
                prompt: 'When does the shop close?',
                answer: 'At six',
                distractors: ['At seven', 'At noon'],
                why: 'The verb means “closes”. The time at the end tells you the shop closes at six.'
            },
            {
                text: 'Comment tu t’appelles ?',
                prompt: 'Introduce yourself.',
                answer: 'Je m’appelle Lou.',
                distractors: ['J’ai deux chats.', 'Il est midi.'],
                why: 'The speaker wants your name. Use the first person to introduce yourself.'
            },
            {
                text: 'Nous ___ à Paris.',
                prompt: 'Choose the present form of habiter.',
                term: 'habiter',
                answer: 'habitons',
                distractors: ['habitez', 'habitent'],
                why: 'The subject means “we”. Regular verbs ending in -er take -ons here.'
            },
            {
                text: 'Tu ___ une sœur ?',
                prompt: 'Type the present form of avoir.',
                term: 'avoir',
                answer: 'as',
                why: 'This question uses the informal singular “you”. Its present form of “to have” ends in a silent s.'
            }
        ],
        [
            {
                text: 'Fermé le lundi sauf en juillet.',
                prompt: 'When can you visit on a Monday?',
                answer: 'In July',
                distractors: ['In June', 'Every month'],
                why: 'The sign says the shop is closed on Mondays. July is the exception.'
            },
            {
                text: 'Pourriez-vous me dire où est la poste ?',
                prompt: 'Give directions.',
                answer: 'Tournez à gauche au feu.',
                distractors: ['Il faisait très chaud.', 'J’en prends deux.'],
                why: 'The person asks for the post office. A turn at the traffic light gives them a route.'
            },
            {
                text: 'Marie est ___ hier soir.',
                prompt: 'Marie came back yesterday evening.',
                answer: 'rentrée',
                distractors: ['rentré', 'rentrer'],
                why: 'The subject is Marie. With this verb of movement, the past participle takes a feminine singular ending.'
            },
            {
                text: 'Hier, nous avons ___ le train.',
                prompt: 'Use the past participle of prendre.',
                term: 'prendre',
                answer: 'pris',
                why: 'The auxiliary is already in the sentence. Only the irregular past participle is missing.'
            }
        ],
        [
            {
                text: 'Faute de places, le concert a été reporté.',
                prompt: 'What happened?',
                answer: 'It was postponed.',
                distractors: ['Tickets got cheaper.', 'The concert ended early.'],
                why: 'The lack of space explains the decision. The concert was moved to a later date.'
            },
            {
                text: 'Tu pourrais me remplacer demain ?',
                prompt: 'Decline because of a prior commitment.',
                answer: 'Désolé, j’ai déjà prévu autre chose.',
                distractors: ['D’accord, à demain !', 'Je vais te remplacer.'],
                why: 'An apology followed by a prior commitment declines the request without blaming the speaker.'
            },
            {
                text: 'Si elle avait le temps, elle nous ___.',
                prompt: 'Imagine a present possibility.',
                answer: 'aiderait',
                distractors: ['aidera', 'aide'],
                why: 'An imperfect condition imagines a different present. The consequence needs the conditional.'
            },
            {
                text: 'Je ne vois plus mes voisins, mais je ___ écris.',
                prompt: 'Supply the indirect object pronoun.',
                answer: 'leur',
                why: 'You write to your neighbours. Use the plural indirect object pronoun before the verb, without a final s.'
            }
        ],
        [
            {
                text: 'Le plan ne sera retenu que si le budget est revu.',
                prompt: 'What is necessary for approval?',
                answer: 'Revising the budget',
                distractors: ['Rejecting the plan', 'Freezing all spending'],
                why: 'The plan can be accepted only if the budget changes. That is a necessary condition.'
            },
            {
                text: 'Mes données contredisent votre hypothèse.',
                prompt: 'Acknowledge the objection and qualify your claim.',
                answer: 'Vous marquez un point. Ma conclusion ne vaut que pour ce groupe.',
                distractors: ['Vous me donnez entièrement raison.', 'Votre étude ne contient aucun chiffre.'],
                why: 'Acknowledge the objection, then limit the conclusion to the group the evidence covers.'
            },
            {
                text: 'Il a maintenu sa décision, ___ les critiques.',
                prompt: 'Choose the preposition of concession.',
                answer: 'malgré',
                distractors: ['bien que', 'tandis que'],
                why: 'The missing word introduces a noun phrase, “the criticism”. Use a preposition meaning “despite”.'
            },
            {
                text: 'Il faut que nous ___ prêts à midi.',
                prompt: 'Use être in the required mood.',
                term: 'être',
                answer: 'soyons',
                why: 'An expression of necessity triggers the subjunctive. The subject means “we”.'
            }
        ],
        [
            {
                text: 'Pour peu que la mairie y consente, le projet verra le jour.',
                prompt: 'What is the writer implying?',
                answer: 'Even minimal consent would suffice.',
                distractors: ['Consent is impossible.', 'The project was abandoned.'],
                why: 'The opening condition means that even a little support from the town hall would be enough.'
            },
            {
                text: 'Votre rapport est sans intérêt.',
                prompt: 'Recast as constructive professional criticism.',
                answer: 'Le rapport gagnerait à préciser ses implications.',
                distractors: ['Je le trouve tout bonnement navrant.', 'Son utilité va de soi.'],
                why: 'The model keeps the criticism specific and suggests how to make the report more useful.'
            },
            {
                text: 'L’hypothèse ___ je fais allusion reste fragile.',
                prompt: 'Complete the relative clause.',
                answer: 'à laquelle',
                distractors: ['dont', 'que'],
                why: 'The expression for alluding to something requires a preposition. The relative pronoun agrees with the feminine singular noun for “hypothesis”.'
            },
            {
                text: 'Encore ___-il que chacun y trouve son compte.',
                prompt: 'Use falloir in the present to add a reservation.',
                term: 'falloir',
                answer: 'faut',
                why: 'The inverted expression introduces a reservation. Use the impersonal third-person singular form.'
            }
        ],
        [
            {
                text: 'Il n’est pas jusqu’à ses détracteurs qui ne lui reconnaissent ce mérite.',
                prompt: 'Who acknowledges the merit?',
                answer: 'Even the critics',
                distractors: ['Only long-standing supporters', 'Everyone except the critics'],
                why: 'The two negatives intensify the claim. Even the people who criticise him acknowledge this merit.'
            },
            {
                text: 'Quel tact, vraiment, de le lui annoncer en public !',
                prompt: 'Respond to the implied criticism.',
                answer: 'Oui, un entretien en privé aurait été plus délicat.',
                distractors: ['Son sens de la discrétion est admirable.', 'Tu as raison de le féliciter.'],
                why: 'The apparent praise is ironic. Acknowledge that telling the person privately would have been more tactful.'
            },
            {
                text: '___ il l’aurait su, il se serait tu.',
                prompt: 'Concede a hypothetical circumstance.',
                answer: 'Quand bien même',
                distractors: ['De sorte que', 'Encore que'],
                why: 'The conditional perfect introduces an imagined concession, “even if he had known”.'
            },
            {
                text: 'Les sonates que j’ai ___ jouer étaient inédites.',
                prompt: 'Supply the past participle of entendre.',
                term: 'entendre',
                answer: 'entendu',
                why: 'The sonatas are being played. They do not perform the action of the infinitive, so the past participle stays unchanged.'
            }
        ]
    ],
    es: [
        [
            {
                text: 'La tienda cierra a las seis.',
                prompt: 'When does the shop close?',
                answer: 'At six',
                distractors: ['At seven', 'At noon'],
                why: 'The verb means “closes”. The time at the end tells you the shop closes at six.'
            },
            {
                text: '¿Cómo te llamas?',
                prompt: 'Introduce yourself.',
                answer: 'Me llamo Luz.',
                distractors: ['Tengo dos gatos.', 'Es mediodía.'],
                why: 'The speaker wants your name. Use the first person to introduce yourself.'
            },
            {
                text: 'Nosotros ___ en Puebla.',
                prompt: 'Use the present tense of vivir.',
                term: 'vivir',
                answer: 'vivimos',
                distractors: ['viven', 'vives'],
                why: 'The subject means “we”. A regular verb ending in -ir takes -imos in the present.'
            },
            {
                text: '¿Tú ___ una hermana?',
                prompt: 'Type the present form of tener.',
                term: 'tener',
                answer: 'tienes',
                why: 'The present form for the informal singular “you” changes the first e to ie and ends in -es.'
            }
        ],
        [
            {
                text: 'Cerrado los lunes salvo en julio.',
                prompt: 'When can you visit on a Monday?',
                answer: 'In July',
                distractors: ['In June', 'Every month'],
                why: 'The shop is closed on Mondays, with an exception for the month of July.'
            },
            {
                text: '¿Me indica dónde está el banco?',
                prompt: 'Give directions.',
                answer: 'Gire a la izquierda en el semáforo.',
                distractors: ['Hacía mucho calor.', 'Me llevo dos.'],
                why: 'The person asks for the bank. A turn at the traffic light gives them a route.'
            },
            {
                text: 'Ayer Marta ___ tarde a casa.',
                prompt: 'Marta returned home late yesterday.',
                answer: 'volvió',
                distractors: ['volverá', 'vuelve'],
                why: 'Yesterday places this completed return in the past. The third-person singular preterite ends in a stressed ó.'
            },
            {
                text: 'Ayer nosotros ___ el tren.',
                prompt: 'Complete with tomar in the preterite.',
                term: 'tomar',
                answer: 'tomamos',
                why: 'Taking the train yesterday was a completed event. For this verb, the “we” form is spelled the same in the present and the preterite.'
            }
        ],
        [
            {
                text: 'Por falta de espacio, el concierto se ha aplazado.',
                prompt: 'What happened?',
                answer: 'It was postponed.',
                distractors: ['Tickets got cheaper.', 'The concert ended early.'],
                why: 'The lack of space explains the decision. The concert was moved to a later date.'
            },
            {
                text: '¿Podrías cubrir mi turno mañana?',
                prompt: 'Decline because of a prior commitment.',
                answer: 'Lo siento, ya tengo otros planes.',
                distractors: ['Claro, nos vemos mañana.', 'Voy a cubrir tu turno.'],
                why: 'An apology followed by prior plans politely declines the request to cover a shift.'
            },
            {
                text: 'Si ella tuviera tiempo, nos ___.',
                prompt: 'Imagine a present possibility.',
                answer: 'ayudaría',
                distractors: ['ayudará', 'ayude'],
                why: 'The imperfect subjunctive introduces a hypothetical present. Use the conditional for the consequence.'
            },
            {
                text: 'Ya no veo a mis vecinos, pero ___ escribo.',
                prompt: 'Supply the indirect object pronoun.',
                answer: 'les',
                why: 'The neighbours receive the messages. Use the plural indirect object pronoun before the verb.'
            }
        ],
        [
            {
                text: 'El plan se aprobará siempre y cuando se revise el presupuesto.',
                prompt: 'What is necessary for approval?',
                answer: 'Revising the budget',
                distractors: ['Rejecting the plan', 'Freezing all spending'],
                why: 'Approval depends on revising the budget. The opening phrase does not promise approval regardless of cost.'
            },
            {
                text: 'Mis datos contradicen su hipótesis.',
                prompt: 'Acknowledge the objection and qualify your claim.',
                answer: 'Es cierto. Mi conclusión solo se aplica a este grupo.',
                distractors: ['Me da usted toda la razón.', 'No hay cifras en su estudio.'],
                why: 'Acknowledge the objection, then limit the conclusion to the group the evidence covers.'
            },
            {
                text: 'Mantuvo su decisión ___ las críticas.',
                prompt: 'Supply the concessive phrase.',
                answer: 'pese a',
                distractors: ['aunque', 'mientras que'],
                why: 'The criticism is a noun phrase. Use the expression that takes a noun and means “despite”.'
            },
            {
                text: 'Es preciso que nosotros ___ listos a mediodía.',
                prompt: 'Use estar in the required mood.',
                term: 'estar',
                answer: 'estemos',
                why: 'The expression of necessity calls for the present subjunctive. The subject means “we”.'
            }
        ],
        [
            {
                text: 'Con tal de que el pleno dé su visto bueno, la obra saldrá adelante.',
                prompt: 'What constraint remains?',
                answer: 'The council must approve it.',
                distractors: ['The work has been cancelled.', 'Approval is no longer needed.'],
                why: 'The council’s approval is the condition that must be met before the work can go ahead.'
            },
            {
                text: 'Su informe no sirve para nada.',
                prompt: 'Recast as constructive professional criticism.',
                answer: 'El informe ganaría si se precisaran sus implicaciones.',
                distractors: ['Me parece sencillamente lamentable.', 'Su utilidad está fuera de toda duda.'],
                why: 'The model gives a specific suggestion for improving the report while maintaining professional respect.'
            },
            {
                text: 'La hipótesis ___ aludo sigue siendo frágil.',
                prompt: 'Complete the relative clause.',
                answer: 'a la que',
                distractors: ['de la que', 'que'],
                why: 'The verb meaning “allude” requires a preposition. Keep it before the feminine singular relative expression.'
            },
            {
                text: 'De haberlo sabido, no ___ venido.',
                prompt: 'Use haber in the simple conditional, first person singular.',
                term: 'haber',
                answer: 'habría',
                why: 'The opening means “had I known”. Pair the simple conditional of the auxiliary with the participle already supplied.'
            }
        ],
        [
            {
                text: 'No falta quien, aun deplorando las formas, suscriba el fondo.',
                prompt: 'Which reading best captures the nuance?',
                answer: 'Some endorse the substance despite disliking the manner.',
                distractors: ['No one endorses the substance.', 'Most agree with the manner alone.'],
                why: 'The opening means there are people who agree with the substance, even though they dislike the way it was expressed.'
            },
            {
                text: '¡Qué detalle decírselo delante de todo el mundo!',
                prompt: 'Respond to the implied reproach.',
                answer: 'Sí, habría sido más delicado hablar en privado.',
                distractors: ['Su discreción es admirable.', 'Tienes razón en felicitarlo.'],
                why: 'The apparent compliment is ironic. Acknowledge the lack of discretion and suggest a private conversation.'
            },
            {
                text: '___ muy sólido que parezca, el argumento hace aguas.',
                prompt: 'Preserve the concessive emphasis.',
                answer: 'Por',
                distractors: ['De', 'Según'],
                why: 'Use this concessive construction before an intensified adjective and a subjunctive verb to mean “however solid it may seem”.'
            },
            {
                text: 'Sea ___ fuere, ya no podemos dar marcha atrás.',
                prompt: 'Complete the fixed expression meaning “be that as it may”.',
                answer: 'como',
                why: 'The fixed expression means “be that as it may”. Its middle word is unstressed and has no written accent.'
            }
        ]
    ]
};
