import { scene } from './scene.js';

// Scripted listening lessons. The news bulletin and story are fictional.
export const MEDIA_CLIPS = [
    scene({
        id: 'weather_report',
        title: 'Météo du jour',
        titleLocal: 'Météo du jour',
        titleEn: 'Today’s weather',
        category: 'news',
        difficulty: 'Beginner',
        xpReward: 30,
        setting: 'weather',
        cast: [['Presenter', 4]],
        goal: 'Choose what to wear in Paris and what to pack for a trip south.',
        retell: 'Give a friend a short weather report for two places. Include a warning.',
        lines: [
            [0, 'Bonjour à tous !', 'Hello everyone!'],
            [0, 'Voici la météo pour aujourd’hui.', 'Here’s today’s forecast.'],
            [0, 'À Paris, le temps sera nuageux ce matin.', 'In Paris, it’ll be cloudy this morning.', 'rain'],
            [0, 'Il fera quinze degrés.', 'It’ll be fifteen degrees.', 'rain'],
            [
                0,
                'Des éclaircies sont attendues cet après-midi.',
                'Sunny spells are expected this afternoon.',
                'sun'
            ],
            [
                0,
                'Dans le sud, il fera vingt-deux degrés et le soleil brillera toute la journée.',
                'In the south, it’ll be twenty-two degrees with sunshine all day.',
                'south'
            ],
            [0, 'Attention aux orages en montagne.', 'Watch out for thunderstorms in the mountains.', 'storm'],
            [0, 'Bonne journée à tous !', 'Have a nice day, everyone!', 'sun']
        ],
        terms: [
            ['nuageux', 'cloudy'],
            ['degrés', 'degrees'],
            ['éclaircies', 'sunny spells'],
            ['orages', 'thunderstorms']
        ],
        checks: [
            [
                'Quel temps fera-t-il à Paris ce matin ?',
                ['Il fera beau.', 'Le temps sera nuageux.', 'Il pleuvra.', 'Il neigera.'],
                1,
                3,
                'Focus on Paris in the morning, before the forecast changes.'
            ],
            [
                'Quelle température fera-t-il à Paris ?',
                ['Douze degrés', 'Quinze degrés', 'Dix-huit degrés', 'Vingt-deux degrés'],
                1,
                4,
                'Listen for the first temperature, before the presenter moves south.'
            ],
            [
                'Où le soleil est-il annoncé pour toute la journée ?',
                ['À Paris', 'En montagne', 'Dans le sud', 'Au nord'],
                2,
                6,
                'Which region is mentioned with the warmer temperature?'
            ]
        ]
    }),
    scene({
        id: 'cafe_scene',
        title: 'À la terrasse',
        titleLocal: 'À la terrasse',
        titleEn: 'At the café',
        category: 'movie',
        difficulty: 'Intermediate',
        xpReward: 50,
        setting: 'terrace',
        cast: [
            ['Guest', 5],
            ['Server', 0],
            ['Friend', 7]
        ],
        goal: 'Listen for two drinks, the cost and what the customers do with the change.',
        retell: 'Order for two people. Specify milk or sugar, then pay and leave the change.',
        lines: [
            [0, 'Un café, s’il vous plaît.', 'A coffee, please.', 'coffee'],
            [1, 'Noir ou au lait ?', 'Black or with milk?', 'coffee'],
            [0, 'Noir, avec un sucre.', 'Black, with one sugar.', 'coffee'],
            [1, 'Et pour vous, madame ?', 'And for you, madam?', 'coffee'],
            [2, 'Un thé vert, s’il vous plaît.', 'A green tea, please.', 'tea'],
            [1, 'Vous désirez autre chose ?', 'Would you like anything else?', 'tea'],
            [2, 'Oui, deux croissants.', 'Yes, two croissants.', 'pastry'],
            [1, 'Ça fera huit euros cinquante.', 'That’ll be eight euros fifty.', 'payment'],
            [0, 'Voilà. Gardez la monnaie.', 'Here you go. Keep the change.', 'payment'],
            [1, 'Merci beaucoup ! Bonne journée !', 'Thank you very much! Have a good day!', 'payment']
        ],
        terms: [
            ['noir', 'black'],
            ['au lait', 'with milk'],
            ['Gardez la monnaie.', 'Keep the change.'],
            ['Vous désirez autre chose ?', 'Would you like anything else?']
        ],
        checks: [
            [
                'Comment le monsieur prend-il son café ?',
                ['Au lait', 'Noir avec du sucre', 'Noir sans sucre', 'Avec de la crème'],
                1,
                3,
                'The server offers milk. Listen to the correction that follows.'
            ],
            [
                'Quelle boisson commande la dame ?',
                ['Un café', 'Un chocolat', 'Un thé vert', 'Un jus'],
                2,
                5,
                'Listen to the order just after the server addresses the second guest.'
            ],
            [
                'Combien coûte la commande ?',
                ['Six euros cinquante', 'Sept euros cinquante', 'Huit euros cinquante', 'Neuf euros cinquante'],
                2,
                8,
                'Listen for the amount before the guests leave a tip.'
            ]
        ]
    }),
    scene({
        id: 'interview_chef',
        title: 'En cuisine',
        titleLocal: 'En cuisine',
        titleEn: 'Interview with a Parisian chef',
        category: 'interview',
        difficulty: 'Advanced',
        xpReward: 75,
        setting: 'kitchen',
        cast: [
            ['Reporter', 8],
            ['Chef', 0]
        ],
        goal: 'Distinguish who taught the chef from whose recipe he enjoys making.',
        retell: 'Introduce a favourite dish. Explain who taught you to make it and why it takes time.',
        lines: [
            [0, 'Bonjour, chef. Parlez-nous de votre parcours.', 'Hello, chef. Tell us about your background.'],
            [1, 'J’ai commencé à cuisiner à quatorze ans.', 'I started cooking at fourteen.', 'pot'],
            [
                1,
                'C’est ma grand-mère qui m’a tout appris.',
                'It was my grandmother who taught me everything.',
                'book'
            ],
            [0, 'Quelle est votre spécialité ?', 'What’s your speciality?', 'book'],
            [
                1,
                'Je privilégie la cuisine traditionnelle française.',
                'I favour traditional French cuisine.',
                'pot'
            ],
            [
                1,
                'J’y apporte ma touche personnelle pour la moderniser.',
                'I add my own touch to bring it up to date.',
                'herb'
            ],
            [
                0,
                'Et quel est le plat que vous préférez préparer ?',
                'And which dish do you most enjoy making?',
                'herb'
            ],
            [1, 'Le bœuf bourguignon de ma mère.', 'My mother’s beef bourguignon.', 'pot'],
            [1, 'C’est un plat qui demande du temps.', 'It’s a dish that takes time.', 'pot'],
            [1, 'Mais le résultat en vaut la peine.', 'But the result is worth it.', 'herb']
        ],
        terms: [
            ['parcours', 'background'],
            ['spécialité', 'speciality'],
            ['touche personnelle', 'personal touch'],
            ['en vaut la peine', 'is worth it']
        ],
        checks: [
            [
                'À quel âge le chef a-t-il commencé à cuisiner ?',
                ['Dix ans', 'Douze ans', 'Quatorze ans', 'Seize ans'],
                2,
                2,
                'Listen for the age in his first reply.'
            ],
            [
                'Qui lui a appris à cuisiner ?',
                ['Son père', 'Sa mère', 'Sa grand-mère', 'Un autre chef'],
                2,
                3,
                'The teacher and the source of his favourite recipe are two different people.'
            ],
            [
                'Quel plat préfère-t-il préparer ?',
                ['Le coq au vin', 'Le bœuf bourguignon', 'La ratatouille', 'Le cassoulet'],
                1,
                8,
                'Listen for the name of his mother’s dish.'
            ]
        ]
    }),
    scene({
        id: 'news_headline',
        title: 'Flash info',
        titleLocal: 'Flash info',
        titleEn: 'News in brief',
        category: 'news',
        difficulty: 'Intermediate',
        xpReward: 45,
        setting: 'news',
        cast: [['Newsreader', 10]],
        goal: 'Listen for a duration, a result and tomorrow’s forecast in a fictional news bulletin.',
        retell: 'Give two brief headlines. Explain whether the talks ended in an agreement.',
        lines: [
            [0, 'Bonsoir, voici les titres.', 'Good evening. Here are the headlines.'],
            [0, 'Le président a rencontré les syndicats.', 'The president met with the unions.', 'talks'],
            [0, 'Les négociations ont duré trois heures.', 'The negotiations lasted three hours.', 'clock'],
            [0, 'Aucun accord n’a été trouvé.', 'No agreement was reached.', 'talks'],
            [0, 'En sport, victoire de l’équipe de France.', 'In sport, a win for the French team.', 'sport'],
            [0, 'La France a gagné trois buts à un.', 'France won by three goals to one.', 'sport'],
            [0, 'Côté météo, il fera doux demain.', 'And the weather will be mild tomorrow.', 'sun']
        ],
        terms: [
            ['syndicats', 'unions'],
            ['négociations', 'negotiations'],
            ['accord', 'agreement'],
            ['victoire', 'victory']
        ],
        checks: [
            [
                'Combien de temps les négociations ont-elles duré ?',
                ['Une heure', 'Deux heures', 'Trois heures', 'Quatre heures'],
                2,
                3,
                'The duration comes between the subject of the talks and their outcome.'
            ],
            [
                'Quel est le score du match ?',
                ['Deux à un', 'Trois à un', 'Trois à deux', 'Quatre à un'],
                1,
                6,
                'Listen for the two numbers around the word for goals.'
            ]
        ]
    }),
    scene({
        id: 'movie_trailer',
        title: 'La boîte à musique',
        titleLocal: 'La boîte à musique',
        titleEn: 'The music box',
        category: 'movie',
        difficulty: 'Advanced',
        xpReward: 60,
        setting: 'studio',
        cast: [['Narrator', 9]],
        goal: 'Work out what connects a hidden box, a map and a visitor to the museum.',
        retell: 'Imagine what the visitor says next. Explain how the discovery changes the rest of the story.',
        lines: [
            [0, 'Nora mène une vie simple au bord du fleuve.', 'Nora leads a simple life by the river.', 'river'],
            [0, 'Elle restaure des cartes anciennes dans un musée.', 'She restores old maps in a museum.', 'map'],
            [
                0,
                'Un jour, elle découvre une boîte à musique cachée derrière une carte.',
                'One day she discovers a music box hidden behind a map.',
                'box'
            ],
            [
                0,
                'À l’intérieur, un oiseau en papier porte son nom.',
                'Inside, a paper bird bears her name.',
                'bird'
            ],
            [
                0,
                'Pourtant, la boîte était scellée depuis plus de cent ans.',
                'Yet the box had been sealed for more than a hundred years.',
                'bird'
            ],
            [
                0,
                'Quand un visiteur apporte un autre oiseau, son destin prend un tour surprenant.',
                'When a visitor brings another bird, her fate takes a surprising turn.',
                'pair'
            ]
        ],
        terms: [
            ['vie simple', 'simple life'],
            ['cachée', 'hidden'],
            ['destin', 'fate'],
            ['surprenant', 'surprising']
        ],
        checks: [
            [
                'Où travaille Nora ?',
                ['Dans un restaurant', 'Dans un café', 'Dans une boulangerie', 'Dans un musée'],
                3,
                2,
                'Listen for where she restores the maps.'
            ],
            [
                'Que trouve-t-elle derrière une carte ?',
                ['Une lettre', 'Une boîte à musique', 'Un livre', 'Une photo'],
                1,
                3,
                'Distinguish the first object from what is tucked inside it.'
            ],
            [
                'Pourquoi la découverte est-elle surprenante ?',
                ['Le musée a fermé.', 'La carte a disparu.', 'Son nom figure sur un objet très ancien.'],
                2,
                4,
                'Connect the name on the bird with the age of the sealed box.'
            ]
        ]
    }),
    scene({
        id: 'street_interview',
        title: 'Dans les rues de Paris',
        titleLocal: 'Dans les rues de Paris',
        titleEn: 'A street interview in Paris',
        category: 'interview',
        difficulty: 'Beginner',
        xpReward: 35,
        setting: 'street',
        cast: [
            ['Reporter', 6],
            ['First guest', 2],
            ['Second guest', 5],
            ['Third guest', 3]
        ],
        goal: 'Match each of three people to what they like about Paris.',
        retell: 'Add your own answer. Name something you like about a city and give one reason.',
        lines: [
            [0, 'Qu’est-ce que vous aimez à Paris ?', 'What do you like about Paris?'],
            [1, 'J’adore les musées !', 'I love the museums!', 'museum'],
            [0, 'Et vous, monsieur ?', 'And you, sir?', 'museum'],
            [2, 'Moi, c’est la gastronomie.', 'For me, it’s the food.', 'pastry'],
            [2, 'Les restaurants sont incroyables.', 'The restaurants are incredible.', 'pastry'],
            [0, 'Et vous, madame ?', 'And you, madam?', 'pastry'],
            [3, 'L’architecture, bien sûr !', 'The architecture, of course!', 'city']
        ],
        terms: [
            ['musées', 'museums'],
            ['gastronomie', 'food culture'],
            ['incroyables', 'incredible'],
            ['architecture', 'architecture']
        ],
        checks: [
            [
                'Qu’est-ce que la première personne aime ?',
                ['La nourriture', 'Les musées', 'L’architecture', 'Les parcs'],
                1,
                2,
                'Listen to the first person after the opening question.'
            ],
            [
                'Que préfère le deuxième invité ?',
                ['Les musées', 'La gastronomie', 'Les monuments', 'Les cafés'],
                1,
                4,
                'Listen to what the man mentions just before he describes the restaurants.'
            ]
        ]
    })
];

export const getClipById = (id) => MEDIA_CLIPS.find((c) => c.id === id);
export const getClipsByCategory = (cat) => MEDIA_CLIPS.filter((c) => c.category === cat);
export const getClipsByDifficulty = (diff) => MEDIA_CLIPS.filter((c) => c.difficulty === diff);
export const getCategories = () => [...new Set(MEDIA_CLIPS.map((c) => c.category))];
