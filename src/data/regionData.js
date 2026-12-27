// French food, places and usage in six destinations. French speech uses
// the course voice. Breton greetings are labelled in their own language.
export const REGIONS = [
    {
        id: 'paris',
        name: 'Paris & Île-de-France',
        capital: 'Paris',
        description: 'The heart of France, known for art, fashion, and gastronomy.',
        unlockLevel: 1,
        color: '#8B5CF6',
        dialectWords: [
            {
                word: 'le métro',
                meaning: 'subway',
                example: 'Je prends le métro pour aller au travail.'
            },
            {
                word: 'un Parisien',
                meaning: 'a male Parisian',
                example: 'Mon voisin est un Parisien.'
            },
            {
                word: 'la rive gauche',
                meaning: 'the Left Bank of the Seine',
                example: 'Le musée se trouve sur la rive gauche.'
            },
            {
                word: 'un bobo',
                meaning: 'a bourgeois bohemian, sometimes mocking',
                example: 'Dans ce contexte, le mot « bobo » désigne une personne.'
            },
            {
                word: 'le périph',
                meaning: 'the ring road, short for périphérique',
                example: 'Il y a des bouchons sur le périph.'
            }
        ],
        cuisineVocabulary: [
            {
                dish: 'Croque-monsieur',
                description: 'Grilled ham and cheese sandwich',
                vocabulary: [
                    {
                        word: 'le jambon',
                        meaning: 'ham'
                    },
                    {
                        word: 'le fromage',
                        meaning: 'cheese'
                    },
                    {
                        word: 'la béchamel',
                        meaning: 'white sauce'
                    }
                ]
            },
            {
                dish: 'Steak-frites',
                description: 'Classic steak with French fries',
                vocabulary: [
                    {
                        word: 'saignant',
                        meaning: 'rare'
                    },
                    {
                        word: 'à point',
                        meaning: 'medium'
                    },
                    {
                        word: 'bien cuit',
                        meaning: 'well done'
                    }
                ]
            },
            {
                dish: 'Crêpes',
                description: 'Thin pancakes, sweet or savory',
                vocabulary: [
                    {
                        word: 'la pâte',
                        meaning: 'batter'
                    },
                    {
                        word: 'le sucre',
                        meaning: 'sugar'
                    },
                    {
                        word: 'le Nutella',
                        meaning: 'chocolate hazelnut spread'
                    }
                ]
            },
            {
                dish: 'Baguette',
                description: 'Iconic French bread',
                vocabulary: [
                    {
                        word: 'la croûte',
                        meaning: 'crust'
                    },
                    {
                        word: 'la mie',
                        meaning: 'soft inside of the bread'
                    },
                    {
                        word: 'croustillant',
                        meaning: 'crunchy'
                    }
                ]
            }
        ],
        culturalTips: [
            {
                title: 'Entering a shop',
                tip: 'Start by greeting the person at the counter.',
                phrase: 'Bonjour, vous pouvez m’aider ?',
                english: 'Hello, can you help me?'
            },
            {
                title: 'A café terrace',
                tip: 'Ask before taking a seat near another table.',
                phrase: 'Cette place est libre ?',
                english: 'Is this seat free?'
            },
            {
                title: 'Choosing clothes',
                tip: 'Ask to try something on.',
                phrase: 'Je peux essayer cette veste ?',
                english: 'Can I try on this jacket?'
            },
            {
                title: 'Sunday plans',
                tip: 'Opening hours vary, especially on Sundays.',
                phrase: 'Vous ouvrez le dimanche ?',
                english: 'Do you open on Sundays?'
            }
        ],
        landmarks: ['tour Eiffel', 'musée du Louvre', 'Notre-Dame', 'Champs-Élysées']
    },
    {
        id: 'provence',
        name: "Provence-Alpes-Côte d'Azur",
        capital: 'Marseille',
        description: 'Sun-drenched region famous for lavender, olive oil, and Mediterranean lifestyle.',
        unlockLevel: 3,
        color: '#F59E0B',
        dialectWords: [
            {
                word: 'peuchère',
                meaning: 'poor thing or oh dear',
                example: 'Peuchère, il a perdu son travail !'
            },
            {
                word: 'fada',
                meaning: 'crazy, sometimes affectionate between friends',
                example: 'Tu es fada, toi !'
            },
            {
                word: 'le pastis',
                meaning: 'an anise-flavoured aperitif',
                example: 'On prend un pastis sur la terrasse ?'
            },
            {
                word: 'la pétanque',
                meaning: 'a game of boules',
                example: 'On fait une partie de pétanque ?'
            },
            {
                word: 'cagole',
                meaning: 'a derogatory term for a woman judged to be flashy',
                example: 'Le mot « cagole » peut être insultant.'
            },
            {
                word: 'dégun',
                meaning: 'nobody, in parts of southern France',
                example: 'Il y a dégun ici !'
            }
        ],
        cuisineVocabulary: [
            {
                dish: 'Bouillabaisse',
                description: 'Traditional fish stew from Marseille',
                vocabulary: [
                    {
                        word: 'les poissons',
                        meaning: 'fish'
                    },
                    {
                        word: 'le safran',
                        meaning: 'saffron'
                    },
                    {
                        word: 'la rouille',
                        meaning: 'a garlic sauce'
                    }
                ]
            },
            {
                dish: 'Ratatouille',
                description: 'Vegetable stew from Nice',
                vocabulary: [
                    {
                        word: 'les courgettes',
                        meaning: 'courgettes'
                    },
                    {
                        word: 'les aubergines',
                        meaning: 'aubergines'
                    },
                    {
                        word: 'les tomates',
                        meaning: 'tomatoes'
                    }
                ]
            },
            {
                dish: 'Tapenade',
                description: 'Olive spread',
                vocabulary: [
                    {
                        word: 'les olives noires',
                        meaning: 'black olives'
                    },
                    {
                        word: 'les câpres',
                        meaning: 'capers'
                    },
                    {
                        word: "l'huile d'olive",
                        meaning: 'olive oil'
                    }
                ]
            },
            {
                dish: 'Navettes',
                description: 'Orange blossom cookies from Marseille',
                vocabulary: [
                    {
                        word: "la fleur d'oranger",
                        meaning: 'orange blossom'
                    },
                    {
                        word: 'le beurre',
                        meaning: 'butter'
                    },
                    {
                        word: 'la farine',
                        meaning: 'flour'
                    }
                ]
            }
        ],
        culturalTips: [
            {
                title: 'A lunch break',
                tip: 'Some shops close for lunch. Find out when to come back.',
                phrase: 'Vous rouvrez à quelle heure ?',
                english: 'What time do you reopen?'
            },
            {
                title: 'Listening to a new accent',
                tip: 'When the sounds are unfamiliar, ask for another try.',
                phrase: 'Vous pouvez répéter plus lentement ?',
                english: 'Could you repeat that more slowly?'
            },
            {
                title: 'A game in the park',
                tip: 'Watch from the side and ask before joining a game of boules.',
                phrase: 'Je peux jouer avec vous ?',
                english: 'Can I play with you?'
            },
            {
                title: 'On a terrace',
                tip: 'Ask for a drink without alcohol.',
                phrase: 'Vous avez une boisson sans alcool ?',
                english: 'Do you have a non-alcoholic drink?'
            }
        ],
        landmarks: ['champs de lavande', 'les Calanques', 'palais des Papes', 'promenade des Anglais']
    },
    {
        id: 'brittany',
        name: 'Bretagne',
        capital: 'Rennes',
        description: 'Celtic heritage region with rugged coastlines and unique traditions.',
        unlockLevel: 4,
        color: '#3B82F6',
        dialectWords: [
            {
                word: 'au revoir',
                meaning: 'goodbye',
                example: 'Au revoir, à bientôt !',
                breton: 'Kenavo'
            },
            {
                word: 'un fest-noz',
                meaning: 'a night festival with Breton dancing',
                example: 'On va au fest-noz ce soir ?'
            },
            {
                word: 'un Bigouden',
                meaning: 'a man from the Pays Bigouden',
                example: 'Mon grand-père est un Bigouden.'
            },
            {
                word: 'le beurre salé',
                meaning: 'salted butter',
                example: 'Je préfère le beurre salé.'
            },
            {
                word: 'à ta santé',
                meaning: 'cheers, speaking to one person informally',
                example: 'À ta santé, mon ami !',
                breton: 'Yec’hed mat'
            }
        ],
        cuisineVocabulary: [
            {
                dish: 'Galettes',
                description: 'Savory buckwheat crêpes',
                vocabulary: [
                    {
                        word: 'le sarrasin',
                        meaning: 'buckwheat'
                    },
                    {
                        word: 'le blé noir',
                        meaning: 'buckwheat'
                    },
                    {
                        word: 'la garniture',
                        meaning: 'filling'
                    }
                ]
            },
            {
                dish: 'Crêpes bretonnes',
                description: 'Sweet wheat flour crêpes',
                vocabulary: [
                    {
                        word: 'le froment',
                        meaning: 'wheat'
                    },
                    {
                        word: 'le caramel au beurre salé',
                        meaning: 'salted butter caramel'
                    }
                ]
            },
            {
                dish: 'Kouign-amann',
                description: 'Butter cake pastry',
                vocabulary: [
                    {
                        word: 'le beurre',
                        meaning: 'butter'
                    },
                    {
                        word: 'le sucre',
                        meaning: 'sugar'
                    },
                    {
                        word: 'feuilleté',
                        meaning: 'flaky or layered'
                    }
                ]
            },
            {
                dish: 'Cidre',
                description: 'Apple cider',
                vocabulary: [
                    {
                        word: 'brut',
                        meaning: 'dry'
                    },
                    {
                        word: 'doux',
                        meaning: 'sweet'
                    },
                    {
                        word: 'la bolée',
                        meaning: 'a bowlful of cider'
                    }
                ]
            }
        ],
        culturalTips: [
            {
                title: 'Breton and French',
                tip: 'Some signs include Breton, a Celtic language. Ask about an unfamiliar place name.',
                phrase: 'Que veut dire ce nom en français ?',
                english: 'What does this name mean in French?'
            },
            {
                title: 'At the crêperie',
                tip: 'A bolée is a traditional serving of cider in a small bowl.',
                phrase: 'Je voudrais du jus de pomme.',
                english: 'I would like some apple juice.'
            },
            {
                title: 'Talking about the weather',
                tip: 'Check the forecast before a walk on the coast.',
                phrase: 'Il va pleuvoir cet après-midi ?',
                english: 'Is it going to rain this afternoon?'
            },
            {
                title: 'Butter at the market',
                tip: 'Ask which type of butter you are buying.',
                phrase: 'C’est du beurre salé ou du beurre doux ?',
                english: 'Is this salted or unsalted butter?'
            }
        ],
        landmarks: ['pointe du Raz', 'alignements de Carnac', 'Saint-Malo', 'cathédrale de Quimper']
    },
    {
        id: 'alsace',
        name: 'Alsace',
        capital: 'Strasbourg',
        description: 'Franco-German border region with unique architecture and cuisine.',
        unlockLevel: 5,
        color: '#EC4899',
        dialectWords: [
            {
                word: 'une winstub',
                meaning: 'a traditional Alsatian tavern',
                example: 'On mange dans une winstub ce soir.'
            },
            {
                word: 'le schnaps',
                meaning: 'fruit brandy',
                example: 'Un petit verre de schnaps ?'
            },
            {
                word: 'hopla',
                meaning: 'there you go or here we are',
                example: 'Hopla, c’est prêt !'
            },
            {
                word: 'une flammekueche',
                meaning: 'an Alsatian thin-crust tart',
                example: 'On partage une flammekueche ?'
            },
            {
                word: 'le bretzel',
                meaning: 'a pretzel',
                example: 'Je prends un bretzel au marché de Noël.'
            }
        ],
        cuisineVocabulary: [
            {
                dish: 'Choucroute',
                description: 'Sauerkraut with sausages',
                vocabulary: [
                    {
                        word: 'la choucroute',
                        meaning: 'sauerkraut'
                    },
                    {
                        word: 'les saucisses',
                        meaning: 'sausages'
                    },
                    {
                        word: 'le lard',
                        meaning: 'bacon'
                    }
                ]
            },
            {
                dish: 'Tarte flambée',
                description: 'Thin-crust tart with cream, onions and bacon',
                vocabulary: [
                    {
                        word: 'la crème fraîche',
                        meaning: 'crème fraîche'
                    },
                    {
                        word: 'les lardons',
                        meaning: 'small strips of bacon'
                    },
                    {
                        word: 'les oignons',
                        meaning: 'onions'
                    }
                ]
            },
            {
                dish: 'Baeckeoffe',
                description: 'Meat and potato casserole',
                vocabulary: [
                    {
                        word: 'le porc',
                        meaning: 'pork'
                    },
                    {
                        word: "l'agneau",
                        meaning: 'lamb'
                    },
                    {
                        word: 'les pommes de terre',
                        meaning: 'potatoes'
                    }
                ]
            },
            {
                dish: 'Kougelhopf',
                description: 'Traditional bundt cake',
                vocabulary: [
                    {
                        word: 'les raisins secs',
                        meaning: 'raisins'
                    },
                    {
                        word: 'les amandes',
                        meaning: 'almonds'
                    },
                    {
                        word: 'le moule',
                        meaning: 'baking tin'
                    }
                ]
            }
        ],
        culturalTips: [
            {
                title: 'Local languages',
                tip: 'Alsatian varieties are Germanic. Ask someone about a local expression.',
                phrase: 'Comment dit-on cela en alsacien ?',
                english: 'How do you say that in Alsatian?'
            },
            {
                title: 'A winter market',
                tip: 'Ask for directions to a Christmas market.',
                phrase: 'Où est le marché de Noël ?',
                english: 'Where is the Christmas market?'
            },
            {
                title: 'The wine route',
                tip: 'Ask how to reach villages along the route.',
                phrase: 'Il y a un bus pour ce village ?',
                english: 'Is there a bus to this village?'
            },
            {
                title: 'Timber-framed houses',
                tip: 'Point out the exposed beams in a historic street.',
                phrase: 'Regarde ces maisons à colombages !',
                english: 'Look at these timber-framed houses!'
            }
        ],
        landmarks: ['cathédrale de Strasbourg', 'la Petite France', 'Colmar', 'château du Haut-Kœnigsbourg']
    },
    {
        id: 'loire',
        name: 'Centre-Val de Loire',
        capital: 'Orléans',
        description: 'The "Garden of France" with Renaissance châteaux and fine wines.',
        unlockLevel: 6,
        color: '#10B981',
        dialectWords: [
            {
                word: 'un château',
                meaning: 'a castle or a country estate',
                example: 'Nous visitons le château de Chambord.'
            },
            {
                word: 'les vendanges',
                meaning: 'the grape harvest',
                example: 'Les vendanges commencent cette semaine.'
            },
            {
                word: 'le vigneron',
                meaning: 'a winegrower',
                example: 'Le vigneron nous propose une dégustation.'
            },
            {
                word: 'la dégustation',
                meaning: 'a tasting',
                example: 'On fait une dégustation de vins ?'
            },
            {
                word: 'les caves',
                meaning: 'cellars',
                example: 'Les caves sont creusées dans le tuffeau.'
            }
        ],
        cuisineVocabulary: [
            {
                dish: 'Rillettes de Tours',
                description: 'Pork spread',
                vocabulary: [
                    {
                        word: 'le porc',
                        meaning: 'pork'
                    },
                    {
                        word: 'effiloché',
                        meaning: 'shredded'
                    },
                    {
                        word: 'tartiner',
                        meaning: 'to spread'
                    }
                ]
            },
            {
                dish: 'Tarte Tatin',
                description: 'Upside-down apple tart',
                vocabulary: [
                    {
                        word: 'les pommes',
                        meaning: 'apples'
                    },
                    {
                        word: 'caramélisé',
                        meaning: 'caramelised'
                    },
                    {
                        word: 'renverser',
                        meaning: 'to turn over'
                    }
                ]
            },
            {
                dish: 'Fromages de chèvre',
                description: 'Goat cheeses such as Valençay',
                vocabulary: [
                    {
                        word: 'le chèvre',
                        meaning: 'goat’s cheese'
                    },
                    {
                        word: 'affiné',
                        meaning: 'aged'
                    },
                    {
                        word: 'cendré',
                        meaning: 'ash-coated'
                    }
                ]
            },
            {
                dish: "Noisettes d'agneau",
                description: 'Lamb medallions',
                vocabulary: [
                    {
                        word: "l'agneau",
                        meaning: 'lamb'
                    },
                    {
                        word: 'rosé',
                        meaning: 'pink in the middle'
                    },
                    {
                        word: 'les haricots verts',
                        meaning: 'green beans'
                    }
                ]
            }
        ],
        culturalTips: [
            {
                title: 'Local voices',
                tip: 'French varies across the Loire Valley. Ask about local wording.',
                phrase: 'Quel mot utilise-t-on ici ?',
                english: 'Which word do people use here?'
            },
            {
                title: 'Visiting a château',
                tip: 'Check the rules for photography inside.',
                phrase: 'On peut prendre des photos ?',
                english: 'Can we take photos?'
            },
            {
                title: 'At a tasting',
                tip: 'Ask to try a local product.',
                phrase: 'Je peux goûter ce fromage ?',
                english: 'May I taste this cheese?'
            },
            {
                title: 'Hillside cellars',
                tip: 'Some cellars are carved into soft limestone. Ask about a tour.',
                phrase: 'La visite de la cave dure combien de temps ?',
                english: 'How long is the cellar tour?'
            }
        ],
        landmarks: ['château de Chambord', 'château de Chenonceau', 'Tours', 'Amboise']
    },
    {
        id: 'bordeaux',
        name: 'Nouvelle-Aquitaine',
        capital: 'Bordeaux',
        description: 'World-renowned wine region with Atlantic beaches and rich gastronomy.',
        unlockLevel: 7,
        color: '#7C3AED',
        dialectWords: [
            {
                word: 'le bassin',
                meaning: 'the bay, referring here to Arcachon',
                example: 'On va au bassin ce week-end.'
            },
            {
                word: 'les cannelés',
                meaning: 'small pastries from Bordeaux',
                example: 'J’achète des cannelés à la boulangerie.'
            },
            {
                word: 'gavé',
                meaning: 'very, in local slang',
                example: 'C’est gavé bon !'
            },
            {
                word: 'le chai',
                meaning: 'a winery building for making or storing wine',
                example: 'On visite le chai du domaine.'
            },
            {
                word: 'une chocolatine',
                meaning: 'a chocolate pastry, also called a pain au chocolat',
                example: 'Une chocolatine, s’il vous plaît.'
            }
        ],
        cuisineVocabulary: [
            {
                dish: 'Entrecôte bordelaise',
                description: 'Ribeye with shallot sauce',
                vocabulary: [
                    {
                        word: 'les échalotes',
                        meaning: 'shallots'
                    },
                    {
                        word: 'le vin rouge',
                        meaning: 'red wine'
                    },
                    {
                        word: 'la moelle',
                        meaning: 'marrow'
                    }
                ]
            },
            {
                dish: 'Cannelés',
                description: 'Caramelized rum pastries',
                vocabulary: [
                    {
                        word: 'le rhum',
                        meaning: 'rum'
                    },
                    {
                        word: 'la vanille',
                        meaning: 'vanilla'
                    },
                    {
                        word: 'caramélisé',
                        meaning: 'caramelised'
                    }
                ]
            },
            {
                dish: 'Huîtres du Bassin',
                description: 'Oysters from Arcachon',
                vocabulary: [
                    {
                        word: 'les huîtres',
                        meaning: 'oysters'
                    },
                    {
                        word: 'le citron',
                        meaning: 'lemon'
                    },
                    {
                        word: 'le vin blanc',
                        meaning: 'white wine'
                    }
                ]
            },
            {
                dish: 'Lamproie à la bordelaise',
                description: 'Lamprey in red wine',
                vocabulary: [
                    {
                        word: 'la lamproie',
                        meaning: 'lamprey'
                    },
                    {
                        word: 'le sang',
                        meaning: 'blood'
                    },
                    {
                        word: 'les poireaux',
                        meaning: 'leeks'
                    }
                ]
            }
        ],
        culturalTips: [
            {
                title: 'At the bakery',
                tip: 'In the southwest you may hear chocolatine for a pain au chocolat. Both names are used in France.',
                phrase: 'Deux chocolatines, s’il vous plaît.',
                english: 'Two chocolate pastries, please.'
            },
            {
                title: 'Food at a market',
                tip: 'Ask about the origin of the produce.',
                phrase: 'Ces produits viennent de la région ?',
                english: 'Are these products from the region?'
            },
            {
                title: 'Oysters on the coast',
                tip: 'Ask about the day’s catch.',
                phrase: 'Elles viennent d’où, ces huîtres ?',
                english: 'Where are these oysters from?'
            },
            {
                title: 'Atlantic beaches',
                tip: 'Ask about a supervised area for swimming.',
                phrase: 'Où est la zone de baignade surveillée ?',
                english: 'Where is the supervised swimming area?'
            }
        ],
        landmarks: ['place de la Bourse', 'dune du Pilat', 'Saint-Émilion', 'Cité du Vin']
    }
];

export function regionalLines() {
    return REGIONS.flatMap((region) => [
        region.name,
        region.capital,
        ...region.landmarks,
        ...region.dialectWords.flatMap(({ word, example }) => [word, example]),
        ...region.cuisineVocabulary.flatMap(({ dish, vocabulary }) => [dish, ...vocabulary.map((v) => v.word)]),
        ...region.culturalTips.map((tip) => tip.phrase)
    ]);
}

// Helper functions
export const getRegionById = (id) => REGIONS.find((r) => r.id === id);

export const getUnlockedRegions = (userLevel) => REGIONS.filter((r) => r.unlockLevel <= userLevel);

export const getNextRegionToUnlock = (userLevel) => {
    return REGIONS.find((r) => r.unlockLevel > userLevel);
};

export const getRegionProgress = (regionId, completedItems) => {
    const region = getRegionById(regionId);
    if (!region) return 0;

    const totalItems = region.dialectWords.length + region.cuisineVocabulary.length + region.culturalTips.length;
    const completed = completedItems?.[regionId]?.length || 0;
    return Math.round((completed / totalItems) * 100);
};
