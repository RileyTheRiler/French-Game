// The quotes in the explanations identify French words in the English copy.
export const GRAMMAR_TIPS = [
    {
        id: 'g1',
        title: 'Noun gender and articles',
        content: 'For a singular noun beginning with a consonant, use “le” or “un” with masculine nouns and “la” or “une” with feminine nouns. Before a vowel sound, both definite articles usually become “l’”.',
        whyItMatters: 'The article helps you choose the right adjective and pronoun later in the sentence.',
        commonMistakes: ['Guessing only from the last letter. “Le musée” ends in e.', 'Using a plural article for one object.'],
        memoryTrick: 'Learn a noun with its article. Say “la maison” as one phrase.',
        examples: [
            { wrong: 'le maison', correct: 'la maison', reason: 'The word for house is feminine.' },
            { correct: 'le livre', reason: 'A book is masculine. “La livre” means a pound of weight or currency.' }
        ],
        relatedTopics: ['gender_system']
    },
    {
        id: 'g2',
        title: 'Adjective placement',
        content: 'Most French adjectives follow the noun. A colour normally comes after it. Some common short adjectives of size, age or quality come before it.',
        whyItMatters: 'Position can change the meaning. “Un grand homme” is a great man. “Un homme grand” is a tall man.',
        commonMistakes: ['Copying English word order for colours.', 'Forgetting to make a preceding adjective agree with the noun.'],
        memoryTrick: 'Try a size and a colour together in “une petite voiture rouge”.',
        examples: [
            { wrong: 'un noir chat', correct: 'un chat noir', reason: 'The colour follows the noun.' },
            { correct: 'une grande maison', reason: 'This adjective of size usually comes first.' }
        ],
        relatedTopics: ['adjective_agreement']
    },
    {
        id: 'g3',
        title: 'Negation',
        content: 'In standard written French, put “ne” before the conjugated verb and “pas” after it. Use “n’” before a vowel sound.',
        whyItMatters: 'In informal speech you will often hear “pas” without “ne”. In a formal letter, keep both parts.',
        commonMistakes: ['Putting both parts before the verb.', 'Surrounding the participle when the conjugated verb is an auxiliary.'],
        memoryTrick: 'Find the verb that changes with the subject. Place one part on each side.',
        examples: [
            { wrong: 'Je pas sais.', correct: 'Je ne sais pas.', reason: 'The two words surround the present tense verb.' },
            { correct: 'Je n’ai pas compris.', reason: 'The two words surround the auxiliary.' }
        ],
        relatedTopics: ['negation']
    },
    {
        id: 'g4',
        title: 'Choosing a form of address',
        content: 'Use “vous” for a group or for one person you address formally. Use “tu” for someone you address informally.',
        whyItMatters: 'Expectations vary with the relationship, workplace and region. A job title alone cannot tell you what a colleague prefers.',
        commonMistakes: ['Using the singular familiar form for several friends.', 'Changing the pronoun without changing the verb ending.'],
        memoryTrick: 'At a first formal meeting, start with “vous”. A new colleague might suggest “On se tutoie ?”',
        examples: [
            { correct: 'Tu viens ?', reason: 'One close friend.' },
            { correct: 'Vous venez ?', reason: 'One person addressed formally, or a group of people.' }
        ],
        relatedTopics: ['verb_conjugation']
    },
    {
        id: 'g5',
        title: 'The verb for being',
        content: 'The present forms of “être” change with the subject. Compare “je suis”, “tu es”, “il est”, “nous sommes”, “vous êtes” and “ils sont”.',
        whyItMatters: 'Use these forms to say where someone is, how they feel or what they do.',
        commonMistakes: ['Confusing the forms for one person and several people.', 'Leaving the accent off “êtes”.'],
        memoryTrick: 'Practise one description with different subjects, first about yourself, then about your group.',
        examples: [
            { correct: 'Je suis ici.', reason: 'I am here.' },
            { correct: 'Nous sommes ici.', reason: 'We are here.' }
        ],
        relatedTopics: ['passe_compose']
    },
    {
        id: 'g6',
        title: 'Passé composé',
        content: 'To describe a completed event, use a present form of “avoir” or “être” and a past participle. Most verbs use “avoir”. Verbs such as “aller” and “arriver” take “être”.',
        whyItMatters: 'The auxiliary tells you how to build the sentence. With “aller” and “arriver”, the participle agrees with the subject.',
        commonMistakes: ['Assuming all movement verbs take “être”. You say “j’ai marché”.', 'Forgetting the feminine ending in “elle est arrivée”.'],
        memoryTrick: 'Practise each new verb as a short sentence about yesterday.',
        examples: [
            { correct: 'J’ai parlé avec Marie.', reason: 'The auxiliary is “avoir”.' },
            { correct: 'Elle est arrivée hier.', reason: 'The feminine subject adds e to the participle.' },
            { wrong: 'J’ai allé au cinéma.', correct: 'Je suis allé au cinéma.', reason: '“Aller” uses “être”. Here the speaker is male.' }
        ],
        relatedTopics: ['verb_conjugation', 'etre']
    },
    {
        id: 'g7',
        title: 'Object pronouns',
        content: 'In a statement, a short object pronoun usually goes before the verb it belongs to. “Le”, “la” and “les” can replace a direct object. “Lui” and “leur” can replace the person or people you speak to.',
        whyItMatters: 'Use two pronouns to avoid repeating both the thing and the person. In “je le lui donne”, the thing comes first.',
        commonMistakes: ['Using “le” for the person after “parler à”.', 'Reversing “le” and “lui” before the verb.'],
        memoryTrick: 'Ask what you give, then who receives it.',
        examples: [
            { correct: 'Je la vois.', reason: 'I see her.' },
            { correct: 'Je lui parle.', reason: 'I speak to him or to her.' },
            { correct: 'Je lui donne le livre.', reason: 'I give the book to him or to her.' }
        ],
        relatedTopics: ['verb_conjugation']
    },
    {
        id: 'g8',
        title: 'Background and events in the past',
        content: 'Use the “imparfait” to describe a background, a repeated habit or an action in progress. Use the “passé composé” for an event you present as complete.',
        whyItMatters: 'A story often needs both. What was happening when something changed?',
        commonMistakes: ['Choosing a tense from a time word alone. Both can describe yesterday.', 'Treating every action with a long duration as background.'],
        memoryTrick: 'Describe the scene first. Then tell the listener what happened next.',
        examples: [
            { correct: 'Quand j’étais jeune, j’aimais le chocolat.', reason: 'A state in the past.' },
            { correct: 'Hier, j’ai acheté du chocolat.', reason: 'A completed purchase.' },
            { correct: 'Je dormais quand le téléphone a sonné.', reason: 'The phone rang while I was sleeping.' }
        ],
        relatedTopics: ['passe_compose']
    }
];

export const GRAMMAR_DRILLS = [
    // Être Conjugation
    {
        id: 'drill_etre_1',
        category: 'verbs',
        tip: 'g5',
        type: 'fill_blank',
        prompt: 'Je ___ content. (I am happy)',
        answer: 'suis',
        options: ['suis', 'es', 'est', 'sommes'],
        xpReward: 10,
        difficulty: 'beginner'
    },
    {
        id: 'drill_etre_2',
        category: 'verbs',
        tip: 'g5',
        type: 'fill_blank',
        prompt: 'Nous ___ français. (We are French)',
        answer: 'sommes',
        options: ['suis', 'êtes', 'sommes', 'sont'],
        xpReward: 10,
        difficulty: 'beginner'
    },
    {
        id: 'drill_etre_3',
        category: 'verbs',
        tip: 'g5',
        type: 'fill_blank',
        prompt: 'Ils ___ à Paris. (They are in Paris)',
        answer: 'sont',
        options: ['est', 'sommes', 'êtes', 'sont'],
        xpReward: 10,
        difficulty: 'beginner'
    },
    // Articles (Gender)
    {
        id: 'drill_article_1',
        category: 'articles',
        tip: 'g1',
        type: 'fill_blank',
        prompt: '___ chat est noir. (The cat is black)',
        answer: 'Le',
        options: ['Le', 'La', 'Les', 'Un'],
        xpReward: 10,
        difficulty: 'beginner'
    },
    {
        id: 'drill_article_2',
        category: 'articles',
        tip: 'g1',
        type: 'fill_blank',
        prompt: '___ maison est grande. (The house is big)',
        answer: 'La',
        options: ['Le', 'La', 'Les', 'Une'],
        xpReward: 10,
        difficulty: 'beginner'
    },
    {
        id: 'drill_article_3',
        category: 'articles',
        tip: 'g1',
        type: 'fill_blank',
        prompt: '___ voiture rouge. (A red car)',
        answer: 'Une',
        options: ['Un', 'Une', 'Le', 'La'],
        xpReward: 10,
        difficulty: 'beginner'
    },
    // Negation
    {
        id: 'drill_neg_1',
        category: 'negation',
        tip: 'g3',
        type: 'fill_blank',
        prompt: 'Je ___ comprends ___. (I do not understand)',
        answer: 'ne...pas',
        options: ['ne...pas', 'pas...ne', 'non...pas', 'ne...non'],
        xpReward: 15,
        difficulty: 'intermediate'
    },
    {
        id: 'drill_neg_2',
        category: 'negation',
        tip: 'g3',
        type: 'translate',
        prompt: 'In a formal letter, how would you write “I do not speak French”?',
        answer: 'Je ne parle pas français',
        options: ['Je parle pas français', 'Je ne parle pas français', 'Je non parle français', 'Pas je parle français'],
        xpReward: 20,
        difficulty: 'intermediate'
    },
    // Adjective Placement
    {
        id: 'drill_adj_1',
        category: 'adjectives',
        tip: 'g2',
        type: 'order',
        prompt: 'Choose the usual word order for “red car”.',
        answer: 'voiture rouge',
        options: ['voiture rouge', 'rouge voiture'],
        xpReward: 10,
        difficulty: 'beginner'
    },
    {
        id: 'drill_adj_2',
        category: 'adjectives',
        tip: 'g2',
        type: 'order',
        prompt: 'Choose the usual word order for “small house”.',
        answer: 'petite maison',
        options: ['petite maison', 'maison petite'],
        xpReward: 10,
        difficulty: 'beginner'
    },
    // Tu vs Vous
    {
        id: 'drill_tu_1',
        category: 'formality',
        tip: 'g4',
        type: 'choice',
        prompt: 'You meet your manager for the first time in a formal workplace. How do you address her?',
        answer: 'Vous',
        options: ['Tu', 'Vous'],
        xpReward: 10,
        difficulty: 'beginner'
    },
    {
        id: 'drill_tu_2',
        category: 'formality',
        tip: 'g4',
        type: 'choice',
        prompt: 'You and a friend have agreed to use the informal singular. How do you address your friend?',
        answer: 'Tu',
        options: ['Tu', 'Vous'],
        xpReward: 10,
        difficulty: 'beginner'
    },
    // Passé Composé
    {
        id: 'drill_pc_1',
        category: 'passe_compose',
        tip: 'g6',
        type: 'fill_blank',
        prompt: 'J’___ mangé une pomme. (I ate an apple)',
        answer: 'ai',
        options: ['ai', 'suis', 'avons', 'a'],
        xpReward: 15,
        difficulty: 'intermediate'
    },
    {
        id: 'drill_pc_2',
        category: 'passe_compose',
        tip: 'g6',
        type: 'fill_blank',
        prompt: 'Elle ___ arrivée hier. (She arrived yesterday. Use the passé composé.)',
        answer: 'est',
        options: ['a', 'est', 'avait', 'était'],
        xpReward: 15,
        difficulty: 'intermediate'
    },
    {
        id: 'drill_pc_3',
        category: 'passe_compose',
        tip: 'g6',
        type: 'choice',
        prompt: 'Which auxiliary does “aller” use in the passé composé?',
        answer: 'être',
        options: ['avoir', 'être'],
        xpReward: 10,
        difficulty: 'beginner'
    },
    {
        id: 'drill_pc_4',
        category: 'passe_compose',
        tip: 'g6',
        type: 'translate',
        prompt: 'A man describes a trip with his brother. Which sentence means “We went to Paris”?',
        answer: 'Nous sommes allés à Paris',
        options: ['Nous avons allé à Paris', 'Nous sommes allés à Paris', 'Nous allons à Paris', 'Nous étions à Paris'],
        xpReward: 20,
        difficulty: 'advanced'
    },
    // Object Pronouns
    {
        id: 'drill_op_1',
        category: 'pronouns',
        tip: 'g7',
        type: 'fill_blank',
        prompt: 'Je ___ vois. (I see her. The person is Marie.)',
        answer: 'la',
        options: ['la', 'lui', 'le', 'les'],
        xpReward: 15,
        difficulty: 'intermediate'
    },
    {
        id: 'drill_op_2',
        category: 'pronouns',
        tip: 'g7',
        type: 'fill_blank',
        prompt: 'Je ___ parle. (I speak to him)',
        answer: 'lui',
        options: ['le', 'lui', 'la', 'leur'],
        xpReward: 15,
        difficulty: 'intermediate'
    },
    {
        id: 'drill_op_3',
        category: 'pronouns',
        tip: 'g7',
        type: 'translate',
        prompt: 'Replace both the book and Marie with pronouns. How do you say “I give it to her”?',
        answer: 'Je le lui donne',
        options: ['Je donne le livre à elle', 'Je le lui donne', 'Je lui le donne', 'Je la lui donne'],
        xpReward: 20,
        difficulty: 'advanced'
    },
    // Imparfait vs Passé Composé
    {
        id: 'drill_imp_1',
        category: 'imparfait',
        tip: 'g8',
        type: 'choice',
        prompt: 'Which tense describes this past state? “When I was young, I loved chocolate.”',
        answer: 'Imparfait',
        options: ['Passé composé', 'Imparfait'],
        xpReward: 15,
        difficulty: 'intermediate'
    },
    {
        id: 'drill_imp_2',
        category: 'imparfait',
        tip: 'g8',
        type: 'choice',
        prompt: 'Which tense presents this purchase as complete? “Yesterday, I bought a book.”',
        answer: 'Passé composé',
        options: ['Passé composé', 'Imparfait'],
        xpReward: 15,
        difficulty: 'intermediate'
    },
    {
        id: 'drill_imp_3',
        category: 'imparfait',
        tip: 'g8',
        type: 'fill_blank',
        prompt: 'Il ___ beau quand je suis sorti. (Describe the background. The weather was nice when I went out.)',
        answer: 'faisait',
        options: ['a fait', 'faisait', 'fait', 'fera'],
        xpReward: 20,
        difficulty: 'advanced'
    }
];

export const DRILL_CATEGORIES = {
    verbs: { name: 'Verb Conjugation', icon: '🏃', color: 'indigo' },
    articles: { name: 'Articles & Gender', icon: '📝', color: 'amber' },
    negation: { name: 'Negation', icon: '🚫', color: 'red' },
    adjectives: { name: 'Adjective Placement', icon: '🎨', color: 'emerald' },
    formality: { name: 'Tu vs Vous', icon: '🤝', color: 'purple' },
    passe_compose: { name: 'Passé Composé', icon: '⏮️', color: 'sky' },
    pronouns: { name: 'Object Pronouns', icon: '👉', color: 'rose' },
    imparfait: { name: 'Two past tenses', icon: '⏳', color: 'violet' }
};

// Each explanation is tied to the exact form selected in the round.
export const grammarExamples = {
    drill_etre_1: ['Je suis content.', 'I am happy.', 'The speaker uses the first person singular. A female speaker would usually say “contente”.'],
    drill_etre_2: ['Nous sommes français.', 'We are French.', 'The subject “nous” needs “sommes”. A group of women would use “françaises”.'],
    drill_etre_3: ['Ils sont à Paris.', 'They are in Paris.', 'Use “sont” with “ils” or “elles”.'],
    drill_article_1: ['Le chat est noir.', 'The cat is black.', 'The definite article for this masculine singular noun is “le”.'],
    drill_article_2: ['La maison est grande.', 'The house is big.', 'The word “maison” is feminine. The adjective also has a feminine ending.'],
    drill_article_3: ['Une voiture rouge.', 'A red car.', '“Une” introduces one unspecified car. “La” would refer to a particular car.'],
    drill_neg_1: ['Je ne comprends pas.', 'I do not understand.', 'Place “ne” before “comprends” and “pas” after it.'],
    drill_neg_2: ['Je ne parle pas français.', 'I do not speak French.', 'In everyday speech you might hear “je parle pas français”. In formal writing keep “ne”.'],
    drill_adj_1: ['Une voiture rouge.', 'A red car.', 'The colour comes after “voiture”.'],
    drill_adj_2: ['Une petite maison.', 'A small house.', 'The adjective “petite” usually comes before the noun and agrees with “maison”.'],
    drill_tu_1: ['Vous allez bien ?', 'Are you well?', '“Vous” is a safe opening in this formal setting. Some colleagues later switch to “tu”.'],
    drill_tu_2: ['Tu vas bien ?', 'Are you well?', 'Two friends who have agreed to be informal can use “tu” with each other.'],
    drill_pc_1: ['J’ai mangé une pomme.', 'I ate an apple.', '“Manger” takes “avoir”. The subject “je” contracts to “j’” before “ai”.'],
    drill_pc_2: ['Elle est arrivée hier.', 'She arrived yesterday.', '“Arriver” takes “être”. The subject is feminine, so the past participle ends in -ée.'],
    drill_pc_3: ['Il est allé au marché.', 'He went to the market.', 'The auxiliary in “est allé” is a form of “être”.'],
    drill_pc_4: ['Nous sommes allés à Paris.', 'We went to Paris.', 'The plural ending in “allés” agrees with the two brothers.'],
    drill_op_1: ['Je la vois.', 'I see her.', 'The object comes directly after “voir” in “je vois Marie”. Replace it with “la” before the verb.'],
    drill_op_2: ['Je lui parle.', 'I speak to him.', 'The construction “parler à” calls for the indirect object “lui” here.'],
    drill_op_3: ['Je le lui donne.', 'I give it to her.', '“Le” replaces the book and comes before “lui”, which replaces “à Marie”.'],
    drill_imp_1: ['Quand j’étais jeune, j’aimais le chocolat.', 'When I was young, I loved chocolate.', 'The speaker is describing a past state. Both verbs are in the “imparfait”.'],
    drill_imp_2: ['Hier, j’ai acheté un livre.', 'Yesterday, I bought a book.', '“J’ai acheté” presents the purchase as one finished event.'],
    drill_imp_3: ['Il faisait beau quand je suis sorti.', 'The weather was nice when I went out.', 'The weather sets the scene. Going outside is the event that took place in that setting.']
};
