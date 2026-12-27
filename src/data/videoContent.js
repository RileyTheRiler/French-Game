import { scene } from './scene.js';

export const VIDEO_CONTENT = [
    scene({
        id: 'cafe_order',
        title: 'Ordering at a Café',
        titleLocal: 'Au comptoir',
        difficulty: 'Beginner',
        xpReward: 50,
        setting: 'cafe',
        description: 'Order a drink and check how fresh the pastries are.',
        goal: 'Listen for the drink, what just came out of the oven and the total.',
        retell: 'You’re next in line. Order a different drink and ask the price.',
        cast: [
            ['Server', 0],
            ['Customer', 4]
        ],
        lines: [
            [0, 'Bonjour ! Je peux vous aider ?', 'Hello! Can I help you?'],
            [1, 'Bonjour. Je voudrais un café, s’il vous plaît.', 'Hello. I’d like a coffee, please.', 'coffee'],
            [0, 'Un café noir ou un café au lait ?', 'Black coffee or coffee with milk?', 'coffee'],
            [1, 'Un café au lait, s’il vous plaît.', 'Coffee with milk, please.', 'latte'],
            [0, 'Et avec ça ?', 'Anything else?', 'latte'],
            [
                1,
                'Un croissant, s’il vous plaît. Ils sont frais ?',
                'A croissant, please. Are they fresh?',
                'pastry'
            ],
            [0, 'Bien sûr ! Ils sortent du four.', 'Of course! They’ve just come out of the oven.', 'pastry'],
            [1, 'Parfait. Ça fera combien ?', 'Perfect. How much will that be?', 'pastry'],
            [
                0,
                'Ça fera quatre euros cinquante, s’il vous plaît.',
                'That’ll be four euros fifty, please.',
                'payment'
            ],
            [1, 'Tenez. Merci, bonne journée !', 'Here you go. Thank you, have a good day!', 'payment'],
            [0, 'Merci à vous. Au revoir !', 'Thank you. Goodbye!', 'payment']
        ],
        terms: [
            ['au lait', 'with milk'],
            ['Et avec ça ?', 'Anything else?'],
            ['Ils sortent du four.', 'They’ve just come out of the oven.'],
            ['Ça fera combien ?', 'How much will that be?']
        ],
        checks: [
            [
                'Quelle boisson choisit le client ?',
                ['Un thé', 'Un café au lait', 'Un café noir'],
                1,
                4,
                'The server offers two choices. Listen to the customer’s reply.'
            ],
            [
                'Pourquoi les croissants sont-ils frais ?',
                ['Ils sortent du four.', 'Ils sont froids.', 'Ils viennent d’hier.'],
                0,
                7,
                'Listen for where the croissants have just come from.'
            ],
            [
                'Combien faut-il payer ?',
                ['Quatre euros', 'Cinq euros cinquante', 'Quatre euros cinquante'],
                2,
                9,
                'Listen for the cents after the word for euros.'
            ]
        ]
    }),
    scene({
        id: 'directions',
        title: 'Asking for Directions',
        titleLocal: 'Le chemin du Louvre',
        difficulty: 'Intermediate',
        xpReward: 75,
        setting: 'route',
        description: 'Follow directions from the traffic light to the entrance of the Louvre.',
        goal: 'Work out where to turn, what to cross and how long the walk takes.',
        retell: 'Give the same directions to a friend. Include the landmark after the turn.',
        cast: [
            ['Visitor', 2],
            ['Local', 7]
        ],
        lines: [
            [
                0,
                'Excusez-moi, madame. Je cherche le musée du Louvre.',
                'Excuse me, ma’am. I’m looking for the Louvre Museum.'
            ],
            [1, 'Ah, le Louvre ! Ce n’est pas loin d’ici.', 'Oh, the Louvre! It’s not far from here.'],
            [1, 'Continuez tout droit jusqu’au feu.', 'Go straight ahead to the traffic light.', 'light'],
            [1, 'Ensuite, tournez à droite sur le boulevard.', 'Then turn right onto the boulevard.', 'turn'],
            [1, 'Vous allez voir une grande fontaine.', 'You’ll see a large fountain.', 'fountain'],
            [0, 'Oui, je vois. Et après la fontaine ?', 'Right, I see. And after the fountain?', 'fountain'],
            [
                1,
                'Traversez le pont et vous y êtes. L’entrée est sous la pyramide.',
                'Cross the bridge and you’re there. The entrance is under the pyramid.',
                'bridge'
            ],
            [0, 'C’est à combien de minutes à pied ?', 'How many minutes is it on foot?', 'bridge'],
            [
                1,
                'Environ dix minutes. C’est une belle promenade.',
                'About ten minutes. It’s a lovely walk.',
                'arrived'
            ],
            [0, 'Merci beaucoup pour votre aide !', 'Thank you very much for your help!', 'arrived'],
            [1, 'Je vous en prie. Bonne visite !', 'You’re welcome. Enjoy your visit!', 'arrived']
        ],
        terms: [
            ['tout droit', 'straight ahead'],
            ['à droite', 'to the right'],
            ['la fontaine', 'the fountain'],
            ['à pied', 'on foot']
        ],
        checks: [
            [
                'Que faut-il faire au feu ?',
                ['Tourner à gauche', 'Continuer tout droit', 'Tourner à droite'],
                2,
                4,
                'Listen to the instruction that follows the traffic light.'
            ],
            [
                'Que traverse-t-on après la fontaine ?',
                ['Un parc', 'Un pont', 'Une place'],
                1,
                7,
                'The visitor asks what comes after the fountain. Listen for the answer.'
            ],
            [
                'Combien de temps dure la promenade ?',
                ['Environ dix minutes', 'Une heure', 'Une demi-heure'],
                0,
                9,
                'Listen for an approximate duration.'
            ]
        ]
    }),
    scene({
        id: 'intro',
        title: 'Meeting New People',
        titleLocal: 'Une rencontre à Paris',
        difficulty: 'Beginner',
        xpReward: 50,
        setting: 'party',
        description: 'Meet two guests and work out how they know the host.',
        goal: 'Listen for how each guest knows Paul and when the visitor will leave.',
        retell: 'Introduce yourself to another guest. Explain how you know the host.',
        cast: [
            ['Thomas', 5],
            ['Sophie', 1]
        ],
        lines: [
            [0, 'Salut ! Je m’appelle Thomas.', 'Hi! My name’s Thomas.'],
            [1, 'Salut, Thomas. Moi, c’est Sophie. Enchantée.', 'Hi, Thomas. I’m Sophie. Nice to meet you.'],
            [
                0,
                'Enchanté, Sophie. Tu es amie avec Paul ?',
                'Nice to meet you, Sophie. Are you friends with Paul?',
                'friends'
            ],
            [1, 'Oui, on travaille ensemble. Et toi ?', 'Yes, we work together. What about you?', 'friends'],
            [0, 'Moi, je suis son cousin. Je viens de Lyon.', 'I’m his cousin. I’m from Lyon.', 'city'],
            [1, 'Ah, Lyon ! C’est une très belle ville.', 'Oh, Lyon! It’s a beautiful city.', 'city'],
            [0, 'Oui, j’adore la gastronomie là-bas.', 'Yes, I love the food there.', 'pastry'],
            [1, 'Tu restes longtemps à Paris ?', 'Are you staying in Paris for long?', 'train'],
            [
                0,
                'Juste pour le week-end. Je repars dimanche.',
                'Just for the weekend. I’m leaving on Sunday.',
                'train'
            ]
        ],
        terms: [
            ['Enchantée.', 'Nice to meet you.'],
            ['ensemble', 'together'],
            ['son cousin', 'his cousin'],
            ['Je repars dimanche.', 'I’m leaving on Sunday.']
        ],
        checks: [
            [
                'Quel est le lien entre Sophie et Paul ?',
                ['Ils sont cousins.', 'Ils travaillent ensemble.', 'Ils sont voisins.'],
                1,
                4,
                'Listen to what Sophie says she and Paul do together.'
            ],
            [
                'D’où vient Thomas ?',
                ['De Lyon', 'De Paris', 'De Lille'],
                0,
                5,
                'Thomas names his home city after mentioning his cousin.'
            ],
            [
                'Quand repart Thomas ?',
                ['Vendredi', 'Samedi', 'Dimanche'],
                2,
                9,
                'Listen for the day at the end of his last reply.'
            ]
        ]
    })
];
