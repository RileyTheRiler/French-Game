import { section, gap, task } from '../learning/lessons/content.js';

export const GRAMMAR_DEEP_DIVE = [
    {
        id: 'subjunctive_mood', title: 'The subjunctive', difficulty: 'Advanced',
        description: 'Express a wish, react to news and ask someone to help.',
        sections: [
            section('What is the speaker doing?', 'The opening phrase matters. In these examples a speaker doubts an event, reacts to it or says it is necessary. Even a fact can follow a phrase of emotion in the subjunctive.', [
                ['Je doute qu’il vienne.', 'I doubt he’ll come.'],
                ['Je suis content que tu sois là.', 'I’m glad you’re here.'],
                ['Il faut que nous partions.', 'We need to leave.'],
                ['Je veux qu’il vienne.', 'I want him to come.']
            ], 'A question with ‹penser› can allow more than one mood. ‹Penses-tu qu’il viendra ?› asks for a prediction. ‹Penses-tu qu’il vienne ?› can suggest doubt and sounds more formal.'),
            section('Form the present subjunctive', 'For a regular verb like ‹parler›, take ‹ils parlent› and drop -ent. Add -e, -es, -e, -ions, -iez or -ent. Some verbs have another stem for ‹nous› and ‹vous›, as in ‹que nous venions› and ‹qu’il vienne›.', [
                ['que je parle', 'that I speak'],
                ['que tu parles', 'that you speak · familiar'],
                ['qu’il parle', 'that he speak'],
                ['que nous parlions', 'that we speak'],
                ['que vous parliez', 'that you speak · formal or plural'],
                ['qu’ils parlent', 'that they speak']
            ]),
            section('Check an irregular form', 'Compare ‹être› and ‹avoir›. Notice the different stems. You’ll also hear ‹que je fasse› for ‹faire› and ‹que j’aille› for ‹aller›.', [
                ['que je sois, que j’aie', 'that I be, that I have'],
                ['que tu sois, que tu aies', 'that you be, that you have'],
                ['qu’il soit, qu’il ait', 'that he be, that he have'],
                ['que nous soyons, que nous ayons', 'that we be, that we have'],
                ['que vous soyez, que vous ayez', 'that you be, that you have'],
                ['qu’ils soient, qu’ils aient', 'that they be, that they have']
            ], 'In a complete request, ‹Il faut que tu fasses tes devoirs› means “You need to do your homework”. The translation can sound quite different.')
        ],
        quiz: [
            gap('Tell a friend they need to do their homework. Use ‹faire›.', 'Il faut que tu ___ tes devoirs.', 'fasses', ['fais','fait'], '‹Il faut que› calls for the subjunctive. The stem of ‹faire› is fass- and ‹tu› takes -es.'),
            gap('React to her illness. Use ‹être› in the present subjunctive.', 'Je suis triste qu’elle ___ malade.', 'soit', ['est','sera'], 'The emotion in ‹je suis triste que› calls for the subjunctive even though her illness is real.'),
            gap('Say you want him to come to the party. Use ‹venir›.', 'Je veux qu’il ___ à la fête.', 'vienne', ['vient','viendra'], 'You are expressing a wish about someone else. After ‹je veux que› use the subjunctive, here ‹vienne›.')
        ],
        transfer: task('plans','You’re organizing a rehearsal. Tell a friend they need to be here at six. Begin with ‹Il faut que›.',
            'Il faut que tu sois là à six heures.', 'You need to be here at six.',
            'Could the friend arrive on time using your message? Check the time and the form after ‹que›. With ‹vous› the form is ‹soyez›.')
    },
    {
        id: 'relative_pronouns', title: 'Relative pronouns', difficulty: 'Intermediate',
        description: 'Describe a person, a place or the object you’ve lost.',
        sections: [
            section('Who does what?', 'Look at the verb in the relative clause. Use ‹qui› for its subject and ‹que› for its direct object. Either one can refer to a thing or a person.', [
                ['L’homme qui parle est mon père.', 'The man who is speaking is my father.'],
                ['La pomme que je mange est bonne.', 'The apple that I’m eating is good.'],
                ['Voici la femme que tu connais.', 'Here’s the woman you know.']
            ], 'In ‹que je mange›, I am doing the eating. The apple is what I eat.'),
            section('Look for the preposition', 'When the expression takes ‹de›, you can often link it to a noun with ‹dont›. Try expanding the sentence and finding ‹avoir besoin de› or ‹parler de›.', [
                ['J’ai besoin de ce livre.', 'I need this book.'],
                ['C’est le livre dont j’ai besoin.', 'This is the book I need.'],
                ['Je parle de cet homme.', 'I’m talking about this man.'],
                ['Voici l’homme dont je parle.', 'Here’s the man I’m talking about.']
            ]),
            section('Locate the event', 'Use ‹où› for the place or time of an event. A place name alone doesn’t decide the pronoun. Ask whether it tells you where the action happens or what the action affects.', [
                ['Voilà la ville où j’habite.', 'There’s the town where I live.'],
                ['Voilà la ville que je visite.', 'There’s the town I’m visiting.'],
                ['Je me souviens du jour où je t’ai rencontré.', 'I remember the day I met you. · speaking to a man']
            ])
        ],
        quiz: [
            gap('This is the house where I grew up. Supply one relative pronoun.', 'C’est la maison ___ j’ai grandi.', 'où', ['que','qui'], 'The house tells you where the event happened. Use ‹où›.'),
            gap('The film I saw yesterday was terrible. Supply one relative pronoun.', 'Le film ___ j’ai vu hier était nul.', 'que', ['qui','dont'], 'I saw the film. ‹Le film› is the direct object of ‹voir›.'),
            gap('This is the book I told you about. Supply one relative pronoun.', 'Voici le livre ___ je t’ai parlé.', 'dont', ['que','où'], 'The expression is ‹parler de›. Here ‹dont› includes the link expressed by ‹de›.'),
            gap('The person who is calling is my sister. Supply one relative pronoun.', 'La personne ___ appelle est ma sœur.', 'qui', ['que','dont'], 'The person makes the call. Use ‹qui› for the subject of ‹appelle›.')
        ],
        transfer: task('lost','At lost property, identify a red bag. In one sentence, say that the bag you lost yesterday is red.',
            'Le sac que j’ai perdu hier est rouge.', 'The bag I lost yesterday is red.',
            'Could someone identify your bag? In the example, ‹je› lost the bag. The bag is the direct object, so ‹que› links the two ideas.')
    }
];
