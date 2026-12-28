export const COMMUNITY_XP = {
    firstWritingSubmitted: 100,
    submitWriting: 50,
    firstCorrectionGiven: 100,
    giveCorrection: 25,
    receiveCorrection: 10,
    helpfulVote: 5
};

export const WRITING_PROMPTS = [
    {
        id: 'intro',
        title: 'Introduce Yourself',
        prompt: 'Présentez-vous en français. Parlez de votre nom, de votre âge et de vos loisirs.',
        promptEn: 'Introduce a fictional person in the first person. Give a name, age and some interests.',
        reader: 'Your new neighbour wants to organise an outing.',
        check: 'Can the neighbour tell what activity to suggest? Give an example or invite them along.',
        model: 'Bonjour, je m’appelle Léa et j’ai vingt ans. J’aime la photo et les promenades au bord de la rivière. Tu veux venir dimanche ?',
        difficulty: 'Beginner',
        minWords: 20,
        maxWords: 100,
        xpReward: 50,
        hints: ['Je m’appelle Léa.', 'J’ai vingt ans.', 'J’aime la photo.']
    },
    {
        id: 'weekend',
        title: 'My Weekend',
        prompt: 'Qu\'est-ce que vous avez fait ce week-end ? Utilisez le passé composé.',
        promptEn: 'What did you do this weekend? Use the ‹passé composé›.',
        reader: 'A friend missed a weekend outing and wants to hear about it.',
        check: 'Can your friend put the events in order and tell which part you enjoyed?',
        model: 'Samedi, je suis allée au cinéma avec ma sœur. Nous avons vu une comédie et nous avons beaucoup ri. Ensuite, nous avons pris un chocolat chaud près du parc. C’était mon moment préféré.',
        difficulty: 'Intermediate',
        minWords: 30,
        maxWords: 120,
        xpReward: 75,
        hints: ['Je suis allé au marché.', 'J’ai vu une amie.', 'C’était agréable.']
    },
    {
        id: 'dream_vacation',
        title: 'Dream Vacation',
        prompt: 'Décrivez vos vacances idéales. Où iriez-vous et pourquoi ?',
        promptEn: 'Describe your ideal vacation. Where would you go and why?',
        reader: 'A friend is choosing where to go with you.',
        check: 'Did you name a place, explain why it appeals to you and suggest something to do together?',
        model: 'Je voudrais aller à Nice avec toi parce que j’aime la mer. Le matin, on pourrait visiter le marché et acheter des fruits. Après le déjeuner, on irait à la plage pour se baigner.',
        difficulty: 'Beginner',
        minWords: 30,
        maxWords: 100,
        xpReward: 60,
        hints: ['Je voudrais aller à Nice.', 'Il fait beau.', 'J’aime la plage.']
    },
    {
        id: 'opinion_tech',
        title: 'Technology Opinion',
        prompt: 'Pensez-vous que la technologie nous rapproche ou nous éloigne ?',
        promptEn: 'Do you think technology brings us closer or drives us apart?',
        reader: 'A school magazine wants two sides of the argument and your view.',
        check: 'Can the editor identify your position, a concrete example and a counterargument?',
        model: 'À mon avis, la technologie peut nous rapprocher si nous choisissons bien le moment de l’utiliser. Avec un appel vidéo, je peux montrer mon jardin à ma grand-mère qui habite loin. Cependant, quand je regarde mon téléphone à table, je perds le fil de la conversation. Je préfère donc le laisser dans une autre pièce pendant le repas.',
        difficulty: 'Advanced',
        minWords: 50,
        maxWords: 200,
        xpReward: 100,
        hints: ['À mon avis, cela dépend.', 'D’un côté, on reste en contact.', 'Cependant, on se parle moins.']
    }
];

export const SAMPLE_SUBMISSIONS = [
    {
        id: 'sample_1',
        model:'Bonjour tout le monde ! Je m’appelle Hans et j’ai vingt-cinq ans. Je viens de Berlin. J’aime le football et les jeux vidéo. J’apprends le français pour mon travail.',
        checks:['Check the greeting and the verb used for age.', 'Compare the two hobbies and look for the elision in the last sentence.'],
        promptId: 'intro',
        promptTitle: 'Introduce Yourself',
        authorName: 'Hans',
        authorCountry: '🇩🇪',
        authorLevel: 4,
        text: 'Bonjour tous le monde! Je suis Hans et je suis 25 ans. Je suis de Berlin. J\'aime le football et jouer au jeux vidéos. Je apprends le français pour mon travail.',
        submittedAt: Date.now() - 1000 * 60 * 60 * 2, // 2 hours ago
        status: 'pending',
        corrections: []
    },
    {
        id: 'sample_2',
        model:'Ce week-end, je suis allée au cinéma avec mes amis. Nous avons regardé un film d’action. Après, nous avons mangé dans un restaurant italien. La nourriture était très bonne. Dimanche, je suis restée chez moi pour me reposer.',
        checks:['The model uses a feminine speaker. The two past participles with ‹être› agree with the speaker.', 'Check the auxiliary in the last sentence. Other choices about style are optional.'],
        promptId: 'weekend',
        promptTitle: 'My Weekend',
        authorName: 'Maria',
        authorCountry: '🇪🇸',
        authorLevel: 7,
        text: 'Ce week-end, je suis allé au cinéma avec mes amis. Nous avons regardé un film d\'action. Après, nous avons mangé dans un restaurant italien. La nourriture était très bonne. Dimanche, j\'ai resté chez moi pour me reposer.',
        submittedAt: Date.now() - 1000 * 60 * 60 * 24, // 1 day ago
        status: 'pending',
        corrections: []
    },
    {
        id: 'sample_3',
        model:'Je voudrais aller à Paris pour voir la tour Eiffel et manger des croissants. J’aime beaucoup la culture française et je voudrais aussi visiter le musée du Louvre.',
        checks:['The original already gives a destination and some plans. A comment on what works is useful.', 'This version varies the phrasing. Repeating the same verb can be a style choice.'],
        promptId: 'dream_vacation',
        promptTitle: 'Dream Vacation',
        authorName: 'Kenji',
        authorCountry: '🇯🇵',
        authorLevel: 3,
        text: 'Je veux aller à Paris. Je veux voir la Tour Eiffel et manger des croissants. J\'aime beaucoup la culture française. Je voudrais visiter le musée du Louvre aussi.',
        submittedAt: Date.now() - 1000 * 60 * 30, // 30 mins ago
        status: 'pending',
        corrections: []
    }
];
