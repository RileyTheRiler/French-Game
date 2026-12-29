// Preserve the fifteen original target lines and their IDs. Punctuation
// and elisions follow the same rules as the main tile and keyboard rounds.
function line(id, context, targetSentence, translation, speaker, reply, meaning) {
    return { id, context, targetSentence, translation, speaker, reply, meaning };
}

export const stops = [
    {
        id: 'station',
        title: 'The late arrival',
        place: 'At the station',
        goal: 'Meet Lina for the first time. Find out what went wrong.',
        turns: [
            line(4, 'Lina waves from the platform. Introduce yourself.',
                'Je m’appelle Pierre.', 'My name is Pierre.', 'Lina',
                'Moi, c’est Lina. Tu parles anglais ?', 'I’m Lina. Do you speak English?'),
            line(7, 'You’d rather speak French. Ask Lina if she does.',
                'Est-ce que tu parles français ?', 'Do you speak French?', 'Lina',
                'Oui. On avait rendez-vous devant le kiosque.', 'Yes. We were supposed to meet in front of the kiosk.'),
            line(6, 'The last word is unfamiliar. Let her know.',
                'Je ne comprends pas.', 'I don’t understand.', 'Lina',
                'Le kiosque, c’est la petite boutique près du café.', 'The kiosk is the little shop near the café.'),
            line(14, 'She looks at her watch. Ask for the time.',
                'Quelle heure est-il ?', 'What time is it?', 'Lina',
                'Il est dix heures et demie. On avait rendez-vous à dix heures.',
                'It’s half past ten. We were supposed to meet at ten.'),
            line(13, 'You realise why Lina checked her watch. Apologise.',
                'Je suis vraiment désolé.', 'I’m really sorry.', 'Lina',
                'Pas de souci. On va au café ?', 'No problem. Shall we go to the café?')
        ],
        recall: {
            question: 'How long has Lina been waiting if she arrived on time?',
            options: ['Ten minutes', 'Half an hour', 'An hour'],
            answer: 'Half an hour', evidence: [14],
            clue: 'Compare the time on her watch with the time you agreed to meet.',
            why: 'You agreed on ten. It was half past ten when you asked.',
            prompt: 'Set a new plan. Ask if you can meet at eleven.',
            model: 'On se retrouve à onze heures ?', meaning: 'Shall we meet at eleven?'
        }
    },
    {
        id: 'cafe',
        title: 'Drinks for two',
        place: 'At the café',
        goal: 'Order for Lina. Keep track of who will pay for each drink.',
        turns: [
            line(2, 'You have just sat down with Lina. Check how she’s doing.',
                'Comment ça va aujourd’hui ?', 'How are you today?', 'Lina',
                'Ça va bien, merci ! Tu préfères le thé ou le café ?', 'I’m fine, thanks! Do you prefer tea or coffee?'),
            line(9, 'Tell Lina which drink you like better.',
                'Je préfère le thé au café.', 'I prefer tea to coffee.', 'Lina',
                'Un thé pour toi, alors. Moi, j’aimerais un café.', 'Tea for you, then. I’d like a coffee.'),
            line(1, 'The server has taken your order for tea. Order for Lina too.',
                'Je voudrais un café, s’il vous plaît.', 'I’d like a coffee, please.', 'Server',
                'Un thé et un café. Voilà !', 'One tea and one coffee. Here you are!'),
            line(12, 'Check the prices so you can split the bill.',
                'Combien ça coûte ?', 'How much does it cost?', 'Server',
                'Deux euros pour le thé et trois euros pour le café.', 'Two euros for tea and three euros for coffee.'),
            line(8, 'You’ve finished your drinks. Ask the server for the bill.',
                'L’addition, s’il vous plaît.', 'The bill, please.', 'Server',
                'Voilà, ça fait cinq euros en tout.', 'Here you go. That comes to five euros in all.')
        ],
        recall: {
            question: 'You each pay for your own drink. How much does Lina owe?',
            options: ['Five euros', 'Two euros', 'Three euros'],
            answer: 'Three euros', evidence: [9,12],
            clue: 'Which drink did Lina want? Match it to the server’s price.',
            why: 'Lina had the coffee. The tea was yours. Five euros was the total.',
            prompt: 'Try a different order. Ask politely for two coffees.',
            model: 'Deux cafés, s’il vous plaît.', meaning: 'Two coffees, please.'
        }
    },
    {
        id: 'library',
        title: 'The surprise',
        place: 'On the way to the library',
        goal: 'Find your family and make a plan for tomorrow.',
        turns: [
            line(5, 'Look outside and tell Lina about the weather.',
                'Il fait beau ce matin.', 'It’s nice out this morning.', 'Lina',
                'Allons à pied ! Tu as des frères ou des sœurs ?', 'Let’s walk! Do you have brothers or sisters?'),
            line(15, 'Tell her about your family.',
                'J’ai deux frères et une sœur.', 'I have two brothers and a sister.', 'Lina',
                'Ils nous attendent à la bibliothèque, c’est ça ?', 'They’re waiting for us at the library, right?'),
            line(3, 'You know where to meet them, but you need directions.',
                'Où est la bibliothèque ?', 'Where is the library?', 'Lina',
                'Au bout de la rue, juste avant le marché.', 'At the end of the street, just before the market.'),
            line(10, 'That reminds you of tomorrow’s plan.',
                'Je vais au marché demain.', 'I’m going to the market tomorrow.', 'Lina',
                'Ta sœur aussi. Elle a une surprise pour toi !', 'Your sister too. She has a surprise for you!'),
            line(11, 'Tell Lina how you feel about the surprise.',
                'Je suis très content.', 'I’m very happy.', 'Lina',
                'Regarde, ils sont là !', 'Look, there they are!')
        ],
        recall: {
            question: 'Where will Pierre and his sister both be tomorrow?',
            options: ['At the station', 'At the market', 'At the library'],
            answer: 'At the market', evidence: [10],
            clue: 'Keep today’s meeting place separate from tomorrow’s plan.',
            why: 'Pierre is going to the market. Lina says his sister will be there too.',
            prompt: 'Change tomorrow’s plan. Tell Lina you’re going to the library tomorrow.',
            model: 'Demain, je vais à la bibliothèque.', meaning: 'Tomorrow I’m going to the library.'
        }
    }
];

export const SCENARIOS = stops.flatMap(stop => stop.turns).sort((a,b) => a.id - b.id);

export function pierreLines() {
    return stops.flatMap(({turns, recall}) => [
        ...turns.flatMap(turn => [turn.targetSentence, turn.reply]), recall.model
    ]);
}

export function pierreModels() {
    return stops.flatMap(({turns,recall})=>[
        ...turns.map(turn=>turn.targetSentence), recall.model
    ]);
}
