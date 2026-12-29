export const SENTENCE_BLUEPRINTS = [
    {
        id: 'sb1',
        sentence: "Le petit chat noir dort sur le canapé.",
        translation: "The small black cat sleeps on the sofa.",
        level: 'A1',
        structure: {
            type: 'root',
            label: 'Sentence',
            children: [
                {
                    type: 'subject_group',
                    label: 'Who?',
                    color: 'indigo',
                    children: [
                        { type: 'article', label: 'Article', text: 'Le', color: 'slate' },
                        { type: 'adjective', label: 'Size adjective', text: 'petit', color: 'emerald' },
                        { type: 'noun', label: 'Noun', text: 'chat', color: 'indigo' },
                        { type: 'adjective', label: 'Color adjective', text: 'noir', color: 'emerald' }
                    ]
                },
                {
                    type: 'verb_group',
                    label: 'What happens?',
                    color: 'rose',
                    children: [
                        { type: 'verb', label: 'Verb', text: 'dort', color: 'rose' }
                    ]
                },
                {
                    type: 'complement',
                    label: 'Where?',
                    color: 'amber',
                    children: [
                        { type: 'preposition', label: 'Preposition', text: 'sur', color: 'slate' },
                        { type: 'article', label: 'Article', text: 'le', color: 'slate' },
                        { type: 'noun', label: 'Noun', text: 'canapé', color: 'amber' }
                    ]
                }
            ]
        },
        explanation: 'Here the size comes before the noun and the color follows it. Read the three words together.',
        change: {
            title: 'Help Lina find her dog',
            prompt: 'Lina is looking for her little white dog. Tell her that the little white dog is asleep on the sofa.',
            hints: [['chien', 'dog'], ['blanc', 'white']],
            sentence: 'Le petit chien blanc dort sur le canapé.',
            translation: 'The little white dog is sleeping on the sofa.',
            check: 'Where did you put the size and the color? Listen for the noun between them.'
        }
    },
    {
        id: 'sb2',
        sentence: "Je ne mange pas de viande.",
        translation: "I do not eat meat.",
        level: 'A1',
        structure: {
            type: 'root',
            label: 'Sentence',
            children: [
                {
                    type: 'subject',
                    label: 'Subject',
                    color: 'indigo',
                    children: [
                        { type: 'pronoun', label: 'Pronoun', text: 'Je', color: 'indigo' }
                    ]
                },
                {
                    type: 'verb_group',
                    label: 'Negative verb group',
                    color: 'rose',
                    children: [
                        { type: 'negation', label: 'Negation', text: 'ne', color: 'red' },
                        { type: 'verb', label: 'Verb', text: 'mange', color: 'rose' },
                        { type: 'negation', label: 'Negation', text: 'pas', color: 'red' }
                    ]
                },
                {
                    type: 'object',
                    label: 'Object',
                    color: 'amber',
                    children: [
                        { type: 'partitive', label: 'After negation', text: 'de', color: 'slate', note: 'Here ‹de la viande› becomes ‹de viande› in the negative.' },
                        { type: 'noun', label: 'Noun', text: 'viande', color: 'amber' }
                    ]
                }
            ]
        },
        explanation: 'In this written negative, ‹ne› and ‹pas› go on either side of the verb. You may hear people leave out ‹ne› in conversation.',
        change: {
            title: 'Order lunch',
            prompt: 'A server offers you salmon. Write a full sentence to tell them you don’t eat fish.',
            hints: [['poisson', 'fish']],
            sentence: 'Je ne mange pas de poisson.',
            translation: 'I don’t eat fish.',
            check: 'How did you make the verb negative? What word comes just before the food?'
        }
    },
    {
        id: 'sb3',
        sentence: "Elle lui a donné une fleur.",
        translation: "She gave him or her a flower.",
        level: 'A2',
        structure: {
            type: 'root',
            label: 'Sentence',
            children: [
                {
                    type: 'subject',
                    label: 'Subject',
                    color: 'indigo',
                    children: [
                        { type: 'pronoun', label: 'Pronoun', text: 'Elle', color: 'indigo' }
                    ]
                },
                {
                    type: 'verb_group',
                    label: 'Verb group',
                    color: 'rose',
                    children: [
                        { type: 'pronoun_object', label: 'Indirect object', text: 'lui', color: 'purple' },
                        { type: 'auxiliary', label: 'Auxiliary verb', text: 'a', color: 'rose' },
                        { type: 'participle', label: 'Past participle', text: 'donné', color: 'rose' }
                    ]
                },
                {
                    type: 'object',
                    label: 'Direct object',
                    color: 'amber',
                    children: [
                        { type: 'article', label: 'Article', text: 'une', color: 'slate' },
                        { type: 'noun', label: 'Noun', text: 'fleur', color: 'amber' }
                    ]
                }
            ]
        },
        explanation: 'Here ‹lui› tells us who received the flower. It can mean “to him” or “to her”. It comes just before the auxiliary verb ‹a›.',
        change: {
            title: 'Tell a friend about a gift',
            prompt: 'Lina gave Max a book. Tell a friend what she gave him without repeating either name.',
            hints: [['un livre', 'a book']],
            sentence: 'Elle lui a donné un livre.',
            translation: 'She gave him a book.',
            check: 'Which word tells your friend who received the book? Did you put it before the auxiliary verb?'
        }
    }
];

export const blueprintLines = () => SENTENCE_BLUEPRINTS.flatMap(item => [item.sentence, item.change.sentence]);
