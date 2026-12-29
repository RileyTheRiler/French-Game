import { passageText } from './passage.js';
import { shuffle } from '../learning/model.js';

// Each scene has two equally possible requests. Split the recorded lines
// into meaning units so a word such as "celle" keeps its reference.
function note(parts, reply, english) {
    const content = parts.map(([word, translation]) => ({ word, translation }));
    return { content, text: passageText(content), reply: { text: reply, english } };
}

const rivers = [
    ['Hier,', 'Yesterday,'], ['on était', 'we were'], ['au bord de la Seine.', 'by the Seine.'],
    ['Aujourd’hui,', 'Today,'], ['on longe', 'we’re following'], ['la Loire.', 'the Loire.'],
    ['Je veux', 'I want']
];

const holiday = [
    ['Le matin,', 'In the morning,'], ['on a vu', 'we saw'], ['le défilé.', 'the parade.'],
    ['Le soir,', 'In the evening,'], ['on a vu', 'we saw'], ['le feu d’artifice.', 'the fireworks.'],
    ['Envoie-moi', 'Send me']
];

export const album = [
    {
        id: 'c1', place: 'At the bakery', labels: ['Le croissant', 'La baguette'],
        hint: 'One photo is already in her album. Listen for what she asks you to send.',
        notes: [
            note([
                ['J’ai déjà', 'I already have'], ['la photo', 'the photo'], ['de la baguette.', 'of the baguette.'],
                ['Envoie-moi', 'Send me'], ['celle du croissant.', 'the one of the croissant.']
            ], 'Tu peux m’envoyer la photo du croissant ?', 'Can you send me the photo of the croissant?'),
            note([
                ['Envoie-moi', 'Send me'], ['la photo', 'the photo'], ['de la baguette.', 'of the baguette.'],
                ['J’ai déjà', 'I already have'], ['celle du croissant.', 'the one of the croissant.']
            ], 'Tu peux m’envoyer la photo de la baguette ?', 'Can you send me the photo of the baguette?')
        ]
    },
    {
        id: 'c2', place: 'Along the river', labels: ['La Loire', 'La Seine'],
        hint: 'Which day does Lina ask for at the end? Match it to the river.',
        notes: [
            note([...rivers, ['la photo d’aujourd’hui.', 'today’s photo.']],
                'Je voudrais la photo de la Loire.', 'I’d like the photo of the Loire.'),
            note([...rivers, ['la photo d’hier.', 'yesterday’s photo.']],
                'Je voudrais la photo de la Seine.', 'I’d like the photo of the Seine.')
        ]
    },
    {
        id: 'c3', place: 'A visit to Versailles', labels: ['Le portrait du roi', 'Le château'],
        hint: 'Which picture is too dark? Lina wants the other one.',
        notes: [
            note([
                ['La photo du château', 'The photo of the palace'], ['est trop sombre.', 'is too dark.'],
                ['Je préfère', 'I prefer'], ['le portrait du roi.', 'the portrait of the king.']
            ], 'Je voudrais le portrait du roi.', 'I’d like the portrait of the king.'),
            note([
                ['Je préfère', 'I prefer'], ['la photo du château.', 'the photo of the palace.'],
                ['Le portrait du roi', 'The portrait of the king'], ['est trop sombre.', 'is too dark.']
            ], 'Je voudrais la photo du château.', 'I’d like the photo of the palace.')
        ]
    },
    {
        id: 'c4', place: 'A museum mix-up', labels: ['Le Louvre', 'Le musée d’Orsay'],
        hint: 'Lina corrects herself. Which museum does she name after the pause?',
        notes: [
            note([
                ['Envoie-moi', 'Send me'], ['la photo du musée d’Orsay.', 'the photo of the Orsay Museum.'],
                ['Pardon,', 'Sorry,'], ['je voulais dire', 'I meant'], ['celle du Louvre.', 'the one of the Louvre.']
            ], 'Tu peux m’envoyer la photo du Louvre ?', 'Can you send me the photo of the Louvre?'),
            note([
                ['Envoie-moi', 'Send me'], ['la photo du Louvre.', 'the photo of the Louvre.'],
                ['Pardon,', 'Sorry,'], ['je voulais dire', 'I meant'], ['celle du musée d’Orsay.', 'the one of the Orsay Museum.']
            ], 'Tu peux m’envoyer la photo du musée d’Orsay ?', 'Can you send me the photo of the Orsay Museum?')
        ]
    },
    {
        id: 'c5', place: 'The national holiday', labels: ['Le défilé', 'Le feu d’artifice'],
        hint: 'Two events happened that day. Check which time of day she asks for.',
        notes: [
            note([...holiday, ['la photo du matin.', 'the morning photo.']],
                'Envoie-moi la photo du défilé, s’il te plaît.', 'Send me the photo of the parade, please.'),
            note([...holiday, ['la photo du soir.', 'the evening photo.']],
                'Envoie-moi la photo du feu d’artifice, s’il te plaît.', 'Send me the photo of the fireworks, please.')
        ]
    }
];

export function makeAlbum(previous = [], random = Math.random) {
    return album.map(({id, place, labels, notes, hint}) => {
        const last = previous.find(turn => turn.id === id);
        const side = last ? 1 - last.side : Math.floor(random() * 2);
        const message = notes[side];
        const other = notes[1 - side];
        return {
            id, place, side, message,
            quiz: {
                question: 'Which photo does Lina want?',
                options: shuffle(labels, random),
                correctAnswer: labels[side],
                feedback: {
                    correct: message.content.map(part => part.translation).join(' '),
                    incorrect: hint
                }
            },
            change: { label: labels[1 - side], ...other.reply }
        };
    });
}

export function albumLines() {
    return album.flatMap(({labels, notes}) => [
        ...labels, ...notes.flatMap(n => [n.text, n.reply.text])
    ]);
}
