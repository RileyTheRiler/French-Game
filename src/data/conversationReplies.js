import { CONVERSATION_PROMPTS } from './conversationPrompts.js';
import { examples } from '../utils/ConversationAnalyzer.js';

// Response templates by prompt type
export const responseTemplates = {
    // Introduction scenarios
    intro_basic: {
        greeting: "Oui, il fait vraiment beau ! Vous êtes d'ici ?",
        nameResponse: 'Enchantée ! Moi, c’est Sophie. Vous venez d’où ?',
        nameAsk: 'Moi, c’est Sophie. Et vous ?',
        origin: 'Et qu’est-ce qui vous amène à Paris ?',
        weather: "Oui, le temps est magnifique aujourd'hui !",
        farewell: 'Au revoir ! Bonne journée à vous !',
        continuation: "C'est super ! Racontez-moi un peu plus.",
        followUps: ["D'où venez-vous ?", 'Vous aimez Paris ?', "C'est votre première visite ?"],
        closing: 'Ça m’a fait plaisir de discuter avec vous ! Bonne continuation !',
        default: "Ah oui, je comprends. C'est intéressant !"
    },
    // Café scenarios
    cafe_order: {
        greeting: "Bien sûr ! Qu'est-ce que je peux vous servir ?",
        order: 'Très bien ! Autre chose avec ça ?',
        price: 'Ça fait quatre euros cinquante, s’il vous plaît.',
        payment: 'Vous pouvez payer par carte ou en espèces.',
        farewell: 'Merci, bonne dégustation !',
        continuation: 'Très bien. Et avec ceci ?',
        followUps: ['Un croissant peut-être ?', 'Vous désirez autre chose ?'],
        closing: 'Voilà votre commande ! Bonne journée !',
        default: "D'accord ! Je vous prépare ça tout de suite."
    },
    // Weather small talk
    weather_small_talk: {
        greeting: "N'est-ce pas ? C'est parfait pour une promenade !",
        'current weather': 'En effet ! Et hier, il faisait quel temps ?',
        comparison: 'C’est vrai que ça a changé depuis hier. Quel temps préférez-vous ?',
        preference: 'Ah oui ? Moi aussi je préfère ça !',
        farewell: 'Bonne journée ! Profitez du beau temps !',
        continuation: 'Et hier, il faisait comment chez vous ?',
        followUps: ["Vous préférez l'été ou l'hiver ?", 'Il pleut souvent dans votre pays ?'],
        closing: "Allez, bon week-end ! Et n'oubliez pas votre parapluie, on ne sait jamais !",
        default: "C'est vrai, le temps change tellement vite ici !"
    },
    // Directions
    directions_complex: {
        greeting: 'Oui, bien sûr ! Où voulez-vous aller ?',
        destination: 'Allez tout droit jusqu’à la banque, puis tournez à gauche.',
        directions: 'Après la banque, prenez la rue à gauche.',
        distance: 'Comptez environ dix minutes à pied.',
        confirmation: 'Exactement ! Vous avez bien compris.',
        farewell: 'De rien ! Bonne route !',
        followUps: ['Vous avez compris ?', "C'est clair ?"],
        closing: 'Vous ne pouvez pas le manquer ! Bonne visite !',
        default: 'Alors, continuez dans cette direction...'
    },
    // Restaurant reservation
    restaurant_reservation: {
        askParty: 'Pour combien de personnes ?',
        askTime: 'Pour quel jour et à quelle heure ?',
        askName: 'À quel nom, s’il vous plaît ?',
        confirm: 'Parfait, votre réservation est confirmée.',
        greeting: 'Bonjour ! En quoi puis-je vous aider ?',
        reservation: 'Très bien ! Pour quelle date et à quelle heure ?',
        'party size': 'Très bien. Pour quel jour ?',
        name: 'Merci, c’est noté.',
        time: "D'accord ! Une table à cette heure, c'est noté.",
        farewell: 'Merci ! À bientôt !',
        followUps: ["C'est à quel nom ?", 'Avez-vous des allergies alimentaires ?'],
        closing: 'Parfait, votre réservation est confirmée ! À bientôt au restaurant !',
        default: "D'accord, je note tout ça."
    },
    // Shopping
    shopping_clothes: {
        greeting: 'Bonjour ! Je peux vous aider ?',
        item: 'Très bien ! Quelle taille cherchez-vous ?',
        size: "On l'a en S, M et L. Quelle est votre taille ?",
        color: "Oui, on l'a aussi en bleu et en noir.",
        fitting: "La cabine d'essayage est juste là, à droite.",
        purchase: 'Parfait ! Je vous fais un paquet cadeau ?',
        farewell: 'Merci pour votre visite ! À bientôt !',
        followUps: ['Vous cherchez une occasion spéciale ?', "Vous voulez l'essayer ?"],
        closing: 'Merci pour votre achat ! Bonne journée !',
        default: 'Oui, on a beaucoup de choix dans cette catégorie.'
    },
    // Job interview
    job_interview: {
        greeting: 'Très bien, racontez-moi votre parcours professionnel.',
        experience: 'Intéressant ! Et quelles étaient vos responsabilités ?',
        skills: 'Ce sont des compétences précieuses pour ce poste.',
        motivation: 'Pourquoi notre entreprise vous intéresse-t-elle ?',
        'future goals': 'Où vous voyez-vous dans cinq ans ?',
        farewell: 'Merci pour cet entretien. Nous vous recontacterons bientôt.',
        followUps: ['Pouvez-vous me donner un exemple ?', 'Comment gérez-vous le stress ?'],
        closing: 'Merci beaucoup. Avez-vous des questions pour moi ?',
        default: "Je vois. Continuez, s'il vous plaît."
    },
    // Debate/Opinion
    debate_opinion: {
        greeting: 'C’est intéressant ! Qu’est-ce que tu en penses ?',
        opinion: 'Je vois ce que tu veux dire. Et si on laissait nos téléphones dans nos sacs ?',
        agreement: 'Je suis d’accord. Tu ferais quoi à ma place ?',
        disagreement: 'Je vois les choses autrement. Tu peux me donner un exemple ?',
        nuance: "C'est vrai, la question est complexe.",
        farewell: 'Merci pour cette discussion enrichissante !',
        followUps: ['Pourquoi tu penses ça ?', 'Et si on voyait ça autrement ?'],
        closing: 'C’était un plaisir de débattre avec toi ! On remet ça ?',
        default: "C'est un argument intéressant..."
    },
    // Problem solving
    problem_solving: {
        greeting: 'Je vous écoute. Quel est le problème ?',
        problem: 'Je vois. Depuis quand avez-vous ce problème ?',
        details: "D'accord, je comprends mieux maintenant.",
        urgency: "Oui, je comprends que c'est urgent. Quelle solution vous conviendrait ?",
        solution: "Je vais envoyer quelqu'un dès que possible.",
        farewell: 'Merci de votre appel. Bonne journée !',
        followUps: ['Pouvez-vous décrire le problème plus en détail ?', "C'est la première fois que ça arrive ?"],
        closing: "Très bien, c'est noté. On vous rappelle pour confirmer le rendez-vous.",
        default: "Je note tout ça. Je vais voir ce qu'on peut faire."
    },
    // Default fallback
    default: {
        thanks: 'Avec plaisir !',
        greeting: 'Bonjour ! Comment allez-vous ?',
        nameResponse: 'Enchanté !',
        farewell: 'Au revoir ! À bientôt !',
        continuation: "Ah oui ? Dites-m'en plus !",
        followUps: ['Et vous ?', 'Vraiment ?', "C'est intéressant !"],
        closing: "C'était un plaisir de discuter ! À la prochaine !",
        default: 'Je comprends. Continuez !'
    }
};

export function freeChatLines() {
    return [
        ...CONVERSATION_PROMPTS.flatMap((scene) => [
            scene.npcName,
            ...scene.starterMessages.map((m) => m.text),
            ...scene.suggestedVocabulary.map((v) => v.french)
        ]),
        ...Object.values(responseTemplates).flatMap((group) => Object.values(group).flat()),
        ...Object.values(examples)
    ];
}
