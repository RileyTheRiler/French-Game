// Independent starting check. Each band samples reading, interaction,
// language in context, and a short production item. The final column in a
// typed item contains other accepted forms.
export const placement = {
    fr: [
        [
            ['Le magasin ferme à six heures.', 'When does the shop close?', 'At six', 'At seven', 'At noon'],
            ['Comment tu t’appelles ?', 'Introduce yourself.', 'Je m’appelle Lou.', 'J’ai deux chats.', 'Il est midi.'],
            ['Nous ___ à Paris.', 'Choose the present form of habiter.', 'habitons', 'habitez', 'habitent'],
            ['Tu ___ une sœur ?', 'Type the present form of avoir.', 'as']
        ],
        [
            ['Fermé le lundi sauf en juillet.', 'When can you visit on a Monday?', 'In July', 'In June', 'Every month'],
            ['Pourriez-vous me dire où est la poste ?', 'Give directions.', 'Tournez à gauche au feu.', 'Il faisait très chaud.', 'J’en prends deux.'],
            ['Marie est ___ hier soir.', 'Marie came back yesterday evening.', 'rentrée', 'rentré', 'rentrer'],
            ['Hier, nous avons ___ le train.', 'Use the past participle of prendre.', 'pris']
        ],
        [
            ['Faute de places, le concert a été reporté.', 'What happened?', 'It was postponed.', 'Tickets got cheaper.', 'The concert ended early.'],
            ['Tu pourrais me remplacer demain ?', 'Decline because of a prior commitment.', 'Désolé, j’ai déjà prévu autre chose.', 'D’accord, à demain !', 'Je vais te remplacer.'],
            ['Si elle avait le temps, elle nous ___.', 'Imagine a present possibility.', 'aiderait', 'aidera', 'aide'],
            ['Je ne vois plus mes voisins, mais je ___ écris.', 'Supply the indirect object pronoun.', 'leur']
        ],
        [
            ['Le plan ne sera retenu que si le budget est revu.', 'What is necessary for approval?', 'Revising the budget', 'Rejecting the plan', 'Freezing all spending'],
            ['Mes données contredisent votre hypothèse.', 'Acknowledge the objection and qualify your claim.', 'Vous marquez un point. Ma conclusion ne vaut que pour ce groupe.', 'Vous me donnez entièrement raison.', 'Votre étude ne contient aucun chiffre.'],
            ['Il a maintenu sa décision, ___ les critiques.', 'Choose the preposition of concession.', 'malgré', 'bien que', 'tandis que'],
            ['Il faut que nous ___ prêts à midi.', 'Use être in the required mood.', 'soyons']
        ],
        [
            ['Pour peu que la mairie y consente, le projet verra le jour.', 'What is the writer implying?', 'Even minimal consent would suffice.', 'Consent is impossible.', 'The project was abandoned.'],
            ['Votre rapport est sans intérêt.', 'Recast as constructive professional criticism.', 'Le rapport gagnerait à préciser ses implications.', 'Je le trouve tout bonnement navrant.', 'Son utilité va de soi.'],
            ['L’hypothèse ___ je fais allusion reste fragile.', 'Complete the relative clause.', 'à laquelle', 'dont', 'que'],
            ['Encore ___-il que chacun y trouve son compte.', 'Use falloir in the present to add a reservation.', 'faut']
        ],
        [
            ['Il n’est pas jusqu’à ses détracteurs qui ne lui reconnaissent ce mérite.', 'Who acknowledges the merit?', 'Even the critics', 'Only long-standing supporters', 'Everyone except the critics'],
            ['Quel tact, vraiment, de le lui annoncer en public !', 'Respond to the implied criticism.', 'Oui, un entretien en privé aurait été plus délicat.', 'Son sens de la discrétion est admirable.', 'Tu as raison de le féliciter.'],
            ['___ il l’aurait su, il se serait tu.', 'Concede a hypothetical circumstance.', 'Quand bien même', 'De sorte que', 'Encore que'],
            ['Les sonates que je les ai ___ jouer étaient inédites.', 'Supply the past participle of entendre. The sonatas are played.', 'entendu']
        ]
    ],
    es: [
        [
            ['La tienda cierra a las seis.', 'When does the shop close?', 'At six', 'At seven', 'At noon'],
            ['¿Cómo te llamas?', 'Introduce yourself.', 'Me llamo Luz.', 'Tengo dos gatos.', 'Es mediodía.'],
            ['Nosotros ___ en Puebla.', 'Use the present tense of vivir.', 'vivimos', 'viven', 'vives'],
            ['¿Tú ___ una hermana?', 'Type the present form of tener.', 'tienes']
        ],
        [
            ['Cerrado los lunes salvo en julio.', 'When can you visit on a Monday?', 'In July', 'In June', 'Every month'],
            ['¿Me indica dónde está el banco?', 'Give directions.', 'Gire a la izquierda en el semáforo.', 'Hacía mucho calor.', 'Me llevo dos.'],
            ['Ayer Marta ___ tarde a casa.', 'Marta returned home late yesterday.', 'volvió', 'volverá', 'vuelve'],
            ['Ayer nosotros ___ el tren.', 'Complete with tomar in the preterite.', 'tomamos']
        ],
        [
            ['Por falta de espacio, el concierto se ha aplazado.', 'What happened?', 'It was postponed.', 'Tickets got cheaper.', 'The concert ended early.'],
            ['¿Podrías cubrir mi turno mañana?', 'Decline because of a prior commitment.', 'Lo siento, ya tengo otros planes.', 'Claro, nos vemos mañana.', 'Voy a cubrir tu turno.'],
            ['Si ella tuviera tiempo, nos ___.', 'Imagine a present possibility.', 'ayudaría', 'ayudará', 'ayude'],
            ['Ya no veo a mis vecinos, pero ___ escribo.', 'Supply the indirect object pronoun.', 'les']
        ],
        [
            ['El plan se aprobará siempre y cuando se revise el presupuesto.', 'What is necessary for approval?', 'Revising the budget', 'Rejecting the plan', 'Freezing all spending'],
            ['Mis datos contradicen su hipótesis.', 'Acknowledge the objection and qualify your claim.', 'Es cierto. Mi conclusión solo se aplica a este grupo.', 'Me da usted toda la razón.', 'No hay cifras en su estudio.'],
            ['Mantuvo su decisión ___ las críticas.', 'Supply the concessive phrase.', 'pese a', 'aunque', 'mientras que'],
            ['Es preciso que nosotros ___ listos a mediodía.', 'Use estar in the required mood.', 'estemos']
        ],
        [
            ['Con tal de que el pleno dé su visto bueno, la obra saldrá adelante.', 'What constraint remains?', 'The council must approve it.', 'The work has been cancelled.', 'Approval is no longer needed.'],
            ['Su informe no sirve para nada.', 'Recast as constructive professional criticism.', 'El informe ganaría si se precisaran sus implicaciones.', 'Me parece sencillamente lamentable.', 'Su utilidad está fuera de toda duda.'],
            ['La hipótesis ___ aludo sigue siendo frágil.', 'Complete the relative clause.', 'a la que', 'de la que', 'que'],
            ['De haberlo sabido, no ___ venido.', 'Use haber in the simple conditional, first person singular.', 'habría']
        ],
        [
            ['No falta quien, aun deplorando las formas, suscriba el fondo.', 'Which reading best captures the nuance?', 'Some endorse the substance despite disliking the manner.', 'No one endorses the substance.', 'Most agree with the manner alone.'],
            ['¡Qué detalle decírselo delante de todo el mundo!', 'Respond to the implied reproach.', 'Sí, habría sido más delicado hablar en privado.', 'Su discreción es admirable.', 'Tienes razón en felicitarlo.'],
            ['___ muy sólido que parezca, el argumento hace aguas.', 'Preserve the concessive emphasis.', 'Por', 'De', 'Según'],
            ['Sea ___ fuere, ya no podemos dar marcha atrás.', 'Complete the fixed expression meaning “be that as it may”.', 'como']
        ]
    ]
};
