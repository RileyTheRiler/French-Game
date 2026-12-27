// The free chat is a limited, local pattern matcher. Keep feedback tied to
// observed words and possible next moves. It cannot rate fluency or infer
// that a learner has achieved a communicative goal from word counts.
// Topic detection keywords
const TOPIC_KEYWORDS = {
    name: ['appelle', "m'appelle", 'nom', 'prénom', 'enchanté', 'enchantée', 'appelez-vous'],
    origin: ['viens', 'suis de', 'habite', 'pays', 'ville'],
    weather: ['temps', 'pleut', 'soleil', 'chaud', 'froid', 'beau', 'mauvais', 'pluie', 'neige'],
    farewell: ['au revoir', 'à bientôt', 'bonne journée', 'bonne soirée', 'à demain', 'à la prochaine'],
    order: ['voudrais', 'prends', 'commander', 'café', 'thé', 'eau', 'croissant', 'menu'],
    price: ['combien', 'coûte', 'euros', 'cher', 'prix', 'addition'],
    payment: ['payer', 'carte', 'espèces', 'monnaie'],
    destination: ['où', 'aller', 'gare', 'station', 'musée', 'hôtel'],
    directions: ['gauche', 'droite', 'tout droit', 'tournez', 'continuez'],
    distance: ['loin', 'près', 'minutes', 'mètres', 'kilomètres'],
    confirmation: ['compris', 'merci', "d'accord", 'parfait', 'entendu'],
    reservation: ['réserver', 'table', 'réservation'],
    'party size': [
        'personnes',
        'deux',
        'trois',
        'quatre',
        'cinq',
        'six',
        'sept',
        'huit',
        'neuf',
        'dix',
        '2',
        '3',
        '4',
        '5',
        '6'
    ],
    time: ['heure', 'heures', 'midi', 'soir', 'matin'],
    item: ['chemise', 'pantalon', 'robe', 'veste', 'chaussures'],
    size: ['taille', 'petit', 'moyen', 'grand', 'médium', 'en s', 'en m', 'en l'],
    color: ['bleu', 'rouge', 'bleue', 'vert', 'verte', 'noir', 'noire', 'blanc', 'blanche', 'couleur'],
    fitting: ['essayer', 'cabine', 'va bien', 'trop'],
    purchase: ['prends', 'achète', 'payer'],
    experience: ['travaillé', 'expérience', 'ans', 'entreprise', 'parcours'],
    skills: ['compétences', 'sais', 'capable', 'maîtrise'],
    motivation: ['motivé', 'motivée', 'motive', 'passionné', 'passionnée', 'intéressé', 'intéressée', 'passionne'],
    'future goals': ['avenir', 'objectifs', 'espère', 'voudrais'],
    opinion: ['pense', 'crois', 'avis', 'selon moi'],
    agreement: ["d'accord", 'raison', 'exactement', 'absolument'],
    disagreement: ["pas d'accord", 'mais', 'cependant', 'toutefois'],
    nuance: ["d'un côté", "de l'autre", 'peut-être', 'dépend'],
    problem: ['problème', 'marche pas', 'fonctionne pas', 'cassé', 'cassée', 'panne', 'chauffage'],
    details: ['depuis', 'quand', 'comment', 'exactement'],
    urgency: ['urgent', 'vite', 'immédiatement', 'maintenant'],
    solution: ['réparer', 'envoyer', 'résoudre', 'fixer'],
    'current weather': ['temps', 'pleut', 'pluie', 'soleil', 'nuageux', 'beau', 'froid', 'chaud'],
    preference: ['aime', 'préfère', 'adore', 'déteste'],
    comparison: ['hier', 'demain', 'mieux', 'pire', 'plus', 'moins']
};

// A short model for each communicative purpose. They are also part of the
// cue inventory so that a learner can always try the suggested wording.
export const examples = {
    name: 'Je m’appelle Camille.',
    origin: 'Je viens de Montréal.',
    weather: 'Il fait beau aujourd’hui.',
    farewell: 'Au revoir et bonne journée !',
    order: 'Je voudrais un café, s’il vous plaît.',
    price: 'C’est combien ?',
    payment: 'Je peux payer par carte ?',
    'current weather': 'Il fait froid ce matin.',
    comparison: 'Il faisait moins froid hier.',
    preference: 'Je préfère le soleil.',
    destination: 'Où est la gare ?',
    directions: 'Je tourne à gauche après la banque ?',
    distance: 'C’est loin à pied ?',
    confirmation: 'D’accord, j’ai compris.',
    reservation: 'Je voudrais réserver une table.',
    'party size': 'Nous serons quatre.',
    time: 'Ce soir à vingt heures, si possible.',
    item: 'Je cherche une chemise.',
    size: 'Vous avez cette taille ?',
    color: 'Est-ce que vous l’avez en bleu ?',
    fitting: 'Où est la cabine d’essayage ?',
    purchase: 'Je la prends.',
    experience: 'J’ai travaillé dans une petite entreprise.',
    skills: 'Je maîtrise deux langues.',
    motivation: 'Ce qui me motive, c’est le travail en équipe.',
    'future goals': 'À l’avenir, je voudrais diriger une équipe.',
    opinion: 'À mon avis, il faut en discuter.',
    agreement: 'Je suis d’accord avec toi.',
    disagreement: 'Je ne suis pas d’accord sur ce point.',
    nuance: 'Cela dépend du contexte.',
    problem: 'Il y a un problème de chauffage.',
    details: 'Ça dure depuis lundi.',
    urgency: 'C’est urgent car il fait très froid.',
    solution: 'Pourriez-vous envoyer quelqu’un ?'
};

function clean(text) {
    return (
        ' ' +
        text
            .toLocaleLowerCase('fr')
            .normalize('NFC')
            .replace(/[^\p{L}0-9]+/gu, ' ')
            .trim() +
        ' '
    );
}

const signals = Object.fromEntries(
    Object.entries(TOPIC_KEYWORDS).map(([topic, words]) => [topic, words.map(clean)])
);

export function topicCues(text, topics) {
    const words = clean(text);
    return topics.filter((topic) => {
        if (topic === 'agreement' && words.includes(' pas d accord ')) return false;
        return signals[topic]?.some((term) => words.includes(term));
    });
}

// Keep registers separate from grammar. Informal French commonly drops
// “ne”, and “je veux” can be perfectly grammatical.
const checks = [
    [
        /(?<!\p{L})le\s+(baguette|table|chaise|maison|voiture|fenêtre|ville|rue|place)(?!\p{L})/iu,
        () => 'Use the feminine article for this noun.',
        (noun) => 'la ' + noun
    ],
    [
        /(?<!\p{L})la\s+(pain|fromage|café|thé|vin|jardin|magasin|marché|bureau)(?!\p{L})/iu,
        () => 'Use the masculine article for this noun.',
        (noun) => 'le ' + noun
    ],
    [
        /(?<!\p{L})un\s+(femme|fille|table|maison)(?!\p{L})/iu,
        () => 'Use the feminine form of the indefinite article.',
        (noun) => 'une ' + noun
    ],
    [
        /(?<!\p{L})je\s+suis\s+(\d{1,3})\s+ans(?!\p{L})/iu,
        () => 'French uses avoir for age.',
        (number) => 'J’ai ' + number + ' ans'
    ],
    [
        /(?<!\p{L})je\s+(sais|comprends|peux|veux|suis)\s+pas(?!\p{L})/iu,
        () => 'For a more formal register, include ne.',
        (verb) => 'je ne ' + verb + ' pas'
    ],
    [
        /(?<!\p{L})je\s+veux(?!\p{L})/iu,
        () => 'For a polite request, try the conditional.',
        () => 'je voudrais',
        ['cafe_order', 'shopping_clothes', 'restaurant_reservation']
    ],
    [
        /(?<!\p{L})une?\s+(grand|petit|beau|nouveau|vieux)\s+(fille|femme|maison|voiture)(?!\p{L})/iu,
        () => 'Match the article and adjective to this feminine noun.',
        (adj, noun) =>
            'une ' +
            { grand: 'grande', petit: 'petite', beau: 'belle', nouveau: 'nouvelle', vieux: 'vieille' }[adj] +
            ' ' +
            noun
    ]
];

const spelling = {
    beaucoup: ['baucoup', 'bocoup', 'beaucop'],
    'aujourd’hui': ['aujourdhui', 'ajordhui'],
    merci: ['mercy', 'mersi'],
    bonjour: ['bongour', 'bonjor']
};

export function phraseAdvice(input, prompt) {
    const text = input.normalize('NFC');
    const tips = [];
    for (const [pattern, explain, replace, scenarios] of checks) {
        if (scenarios && !scenarios.includes(prompt?.id)) continue;
        const match = text.match(pattern);
        if (!match) continue;
        const parts = match.slice(1).map((word) => word.toLocaleLowerCase('fr'));
        tips.push({ found: match[0], message: explain(...parts), suggestion: replace(...parts) });
    }
    for (const [suggestion, words] of Object.entries(spelling)) {
        const found = words.find((word) => clean(text).includes(' ' + word + ' '));
        if (found) tips.push({ found, message: 'Check the spelling.', suggestion });
    }
    return tips;
}

export function analyzeConversation(messages, prompt) {
    const replies = messages.filter((m) => m.isUser);
    const topics = prompt?.expectedTopics ?? [];
    const covered = [...new Set(replies.flatMap((m) => topicCues(m.text, topics)))];
    const tips = replies.flatMap((m) => phraseAdvice(m.text, prompt));
    const uniqueTips = [...new Map(tips.map((tip) => [tip.suggestion, tip])).values()];
    const words = new Set(replies.flatMap((m) => clean(m.text).split(' ').filter(Boolean)));
    const missing = topics.filter((topic) => !covered.includes(topic));
    // Collection rewards remain a game feature, separate from proficiency.
    const earnedXP = Math.round(((prompt?.xpReward ?? 0) * covered.length) / Math.max(1, topics.length));
    return { earnedXP, totalTurns: replies.length, wordCount: words.size, covered, missing, tips: uniqueTips };
}

export default { analyzeConversation };
