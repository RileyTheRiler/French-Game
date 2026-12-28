// A correspondent's next question is scripted. It never asserts that
// the last answer was right, understood, saved elsewhere or acted on.
export const scenes = {
    ns_marie:{
        title:'A weekend at the gallery',
        goal:'Help Marie plan a visit for two people. Agree on a time and decide what to see.',
        check:'Does Marie know when and where to meet you and what you want to see?',
        turns:[
            {
                line:'Salut ! Tu as des plans pour le week-end ?',
                cue:'Suggest going to a gallery together on Saturday.',
                examples:['On pourrait visiter une galerie samedi.', 'Ça te dit de voir une exposition samedi ?']
            },
            {
                line:'La galerie ouvre à dix heures. Tu préfères le matin ou l’après-midi ?',
                cue:'Give a time after the gallery opens and suggest a meeting place.',
                examples:['On se retrouve devant la galerie à onze heures ?', 'Je propose deux heures, à l’entrée de la galerie.']
            },
            {
                line:'Il y a des photos et des peintures. On commence par quoi ?',
                cue:'Pick one and explain why.',
                examples:['Par les photos, parce que j’aime les portraits.', 'Je préfère voir les peintures avant la foule.']
            }
        ]
    },
    ns_lucas:{
        title:'A website before the festival',
        goal:'Tell Lucas what visitors need to find online and propose a test.',
        check:'Would a developer know the problem, when to test it and how to report back?',
        turns:[
            {
                line:'Bonjour ! Je travaille sur le site du festival. Qu’est-ce qui manque ?',
                cue:'Explain that visitors cannot find the bus timetable.',
                examples:['Les visiteurs ne trouvent pas les horaires des bus.', 'Il manque un lien vers les horaires des bus.']
            },
            {
                line:'Quand est-ce que tu peux tester le site sur ton téléphone ?',
                cue:'Offer a day and time before Friday.',
                examples:['Je peux essayer mercredi à midi.', 'Je suis libre jeudi matin à neuf heures.']
            },
            {
                line:'Comment est-ce qu’on partage les résultats ?',
                cue:'Suggest a way to report the result, including one useful detail.',
                examples:['Je peux envoyer un courriel avec une capture d’écran.', 'Je vais écrire un message avec le nom du téléphone utilisé.']
            }
        ]
    },
    ns_camille:{
        title:'A reading group in Brussels',
        goal:'Choose a French book for a group and agree on a manageable first reading.',
        check:'Is your choice clear? Can the group tell what to read before the next meeting?',
        turns:[
            {
                line:'Bonjour ! Quel genre de livre voudrais-tu lire avec le groupe ?',
                cue:'Choose a genre and give one reason.',
                examples:['Un roman policier, car j’aime les mystères.', 'Je propose des contes parce qu’ils sont courts.']
            },
            {
                line:'On a une semaine. Combien de pages peut-on lire ?',
                cue:'Set a reasonable target for the group.',
                examples:['On peut commencer par dix pages.', 'Je propose de lire les cinq premières pages.']
            },
            {
                line:'Et si un mot est difficile à comprendre ?',
                cue:'Tell the group what to try before asking for help.',
                examples:['On peut relire la phrase ensemble.', 'Essayons de deviner le sens avec le contexte.']
            }
        ]
    },
    ns_antoine:{
        title:'An outdoor concert in Montréal',
        goal:'Plan a trip to a concert with Antoine, including a way home and a backup plan.',
        check:'Do your messages include a meeting point, transport and a change of plan for rain?',
        turns:[
            {
                line:'Allô ! Où est-ce qu’on se retrouve pour le concert ?',
                cue:'Suggest a landmark near the park and a meeting time.',
                examples:['Devant la fontaine du parc à six heures ?', 'Retrouvons-nous à l’entrée du parc à sept heures.']
            },
            {
                line:'Le concert finit tard. Comment est-ce qu’on rentre ?',
                cue:'Suggest a way home after the concert.',
                examples:['On peut prendre le dernier métro.', 'On pourrait partager un taxi.']
            },
            {
                line:'Et si jamais il pleut ?',
                cue:'Give an alternative to staying outside.',
                examples:['Dans ce cas, on ira au cinéma.', 'On pourra écouter de la musique chez moi.']
            }
        ]
    },
    ns_sophie:{
        title:'An accessible appointment in Geneva',
        goal:'Use a polite register to help a fictional visitor get to an appointment. Leave out personal health details.',
        check:'Can a visitor use your directions? Did you confirm both the time and the accessible entrance?',
        turns:[
            {
                line:'Bonjour. Quand souhaitez-vous venir à la clinique ?',
                cue:'Request an appointment for Thursday morning.',
                examples:['Auriez-vous une place jeudi matin ?', 'Je souhaiterais venir jeudi dans la matinée.']
            },
            {
                line:'Il reste une place jeudi à dix heures. Cela vous convient ?',
                cue:'Confirm the time and ask about step-free access.',
                examples:['Jeudi à dix heures, merci. Y a-t-il une entrée sans marches ?', 'Je confirme jeudi à dix heures. Où se trouve la rampe ?']
            },
            {
                line:'La rampe est à gauche de la porte principale. Souhaitez-vous un plan ?',
                cue:'Repeat the location to confirm it and ask for the map.',
                examples:['À gauche de la porte principale, c’est bien ça ? Oui, je veux bien un plan.', 'Merci. Je note que la rampe est à gauche. Pourriez-vous m’envoyer le plan ?']
            }
        ]
    }
};

export function sceneLines() {
    return Object.values(scenes).flatMap(scene=>scene.turns.flatMap(turn=>[turn.line,...turn.examples]));
}
