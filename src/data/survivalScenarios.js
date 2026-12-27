// French scenes. Each hint supports the current communicative task.
export const SURVIVAL_SCENARIOS = [
    {
        id: 'metro_strike',
        title: 'La grève du métro',
        titleEn: 'The metro strike',
        difficulty: 'Intermediate',
        timeLimit: 120,
        xpReward: 100,
        icon: '🚇',
        description: 'Le métro est fermé. Trouvez un autre moyen de transport.',
        stages: [
            {
                id: 'discovery',
                situation: 'Les portes sont fermées. Sur un panneau, vous lisez « Grève, service interrompu ».',
                options: [
                    {
                        text: 'Excusez-moi, le métro est-il à l’arrêt toute la journée ?',
                        isCorrect: true,
                        nextStage: 'ask_agent'
                    },
                    {
                        text: 'Ouvrez les portes tout de suite !',
                        isCorrect: false,
                        nextStage: 'rude',
                        timePenalty: 10
                    }
                ],
                hint: 'Ask the station employee politely about the service.'
            },
            {
                id: 'ask_agent',
                npcMessage: 'Oui, c’est la grève nationale. Pas de métro aujourd’hui.',
                npcSpeaker: 'Agent RATP',
                options: [
                    {
                        text: 'Y a-t-il des bus qui fonctionnent ?',
                        isCorrect: true,
                        nextStage: 'bus_info'
                    },
                    {
                        text: 'Je peux réserver une voiture avec chauffeur ?',
                        isCorrect: true,
                        nextStage: 'uber'
                    }
                ],
                hint: 'Ask about a bus or a car. Both are possible routes.'
            },
            {
                id: 'rude',
                npcMessage: 'Les portes doivent rester fermées. Essayez le bus.',
                npcSpeaker: 'Agent RATP',
                options: [
                    {
                        text: 'Je ne veux pas de renseignements.',
                        isCorrect: false,
                        nextStage: 'rude',
                        timePenalty: 10,
                        feedback: 'The employee suggested a bus. Ask which one you can take.'
                    },
                    {
                        text: 'Pardon. Quel bus puis-je prendre ?',
                        isCorrect: true,
                        nextStage: 'bus_info'
                    }
                ],
                hint: 'Apologise and ask for a bus number.'
            },
            {
                id: 'bus_info',
                npcMessage: 'Le bus quarante-deux passe à cent mètres sur votre droite.',
                npcSpeaker: 'Agent RATP',
                options: [
                    {
                        text: 'Merci beaucoup !',
                        isCorrect: true,
                        nextStage: 'success'
                    }
                ],
                hint: 'The number tells you which bus to take. Thank the employee.'
            },
            {
                id: 'uber',
                systemMessage:
                    'La course coûte trois fois et demie le prix habituel. Le chauffeur arrive dans vingt-cinq minutes.',
                options: [
                    {
                        text: "C'est trop cher. Je prends le bus.",
                        isCorrect: true,
                        nextStage: 'success'
                    }
                ],
                hint: 'The usual fare has more than tripled. Switch to the bus.'
            },
            {
                id: 'success',
                isEnd: true,
                success: true,
                message: 'Vous avez trouvé une solution !'
            }
        ],
        vocabulary: [
            {
                french: 'la grève',
                english: 'strike'
            },
            {
                french: "l'arrêt de bus",
                english: 'bus stop'
            }
        ]
    },
    {
        id: 'lost_wallet',
        title: 'Un portefeuille perdu',
        titleEn: 'Lost wallet',
        difficulty: 'Advanced',
        timeLimit: 180,
        xpReward: 150,
        icon: '👛',
        description: 'Vous avez perdu votre portefeuille. Faites une déclaration au commissariat.',
        stages: [
            {
                id: 'enter',
                npcMessage: 'Bonjour, je peux vous aider ?',
                npcSpeaker: 'Agent de police',
                options: [
                    {
                        text: 'Bonjour. J’ai perdu mon portefeuille.',
                        isCorrect: true,
                        nextStage: 'details'
                    },
                    {
                        text: 'Je viens renouveler mon passeport.',
                        isCorrect: false,
                        nextStage: 'calm',
                        timePenalty: 15
                    }
                ],
                hint: 'Say exactly what you lost.'
            },
            {
                id: 'calm',
                npcMessage: 'Pour un passeport, adressez-vous à la mairie. Vous avez perdu quelque chose ?',
                npcSpeaker: 'Agent',
                options: [
                    {
                        text: "Pardon. J'ai perdu mon portefeuille ce matin.",
                        isCorrect: true,
                        nextStage: 'details'
                    }
                ],
                hint: 'Clarify that you want to report a loss.'
            },
            {
                id: 'details',
                npcMessage: "Où l'avez-vous perdu ?",
                npcSpeaker: 'Agent',
                options: [
                    {
                        text: 'Une carte et un billet.',
                        isCorrect: false,
                        nextStage: 'details',
                        timePenalty: 10,
                        feedback:
                            'The officer is asking where you lost it. Listen for the question word at the beginning.'
                    },
                    {
                        text: 'Dans le métro, sur la ligne quatre, vers dix heures.',
                        isCorrect: true,
                        nextStage: 'contents'
                    }
                ],
                hint: 'Give a place and a time.'
            },
            {
                id: 'contents',
                npcMessage: "Qu'est-ce qu'il contenait ?",
                npcSpeaker: 'Agent',
                options: [
                    {
                        text: 'Ma carte d’identité et cinquante euros.',
                        isCorrect: true,
                        nextStage: 'cards'
                    },
                    {
                        text: 'Dans le métro, hier matin.',
                        isCorrect: false,
                        nextStage: 'contents',
                        timePenalty: 10,
                        feedback: 'The officer wants to know what the wallet contained.'
                    }
                ],
                hint: 'Name the things that were inside the wallet.'
            },
            {
                id: 'cards',
                npcMessage: 'Des cartes bancaires ? Il faut faire opposition.',
                npcSpeaker: 'Agent',
                options: [
                    {
                        text: "Oui, j'ai déjà appelé ma banque.",
                        isCorrect: true,
                        nextStage: 'receipt'
                    }
                ],
                hint: 'Tell the officer you have already contacted your bank.'
            },
            {
                id: 'receipt',
                npcMessage: 'Voici votre récépissé de déclaration.',
                npcSpeaker: 'Agent',
                options: [
                    {
                        text: 'Merci pour votre aide !',
                        isCorrect: true,
                        nextStage: 'success'
                    }
                ],
                hint: 'The officer gives you a document as proof. Thank them.'
            },
            {
                id: 'success',
                isEnd: true,
                success: true,
                message: 'Déclaration de perte effectuée !'
            }
        ],
        vocabulary: [
            {
                french: 'faire opposition',
                english: 'to block (a card)'
            },
            {
                french: 'le récépissé',
                english: 'receipt'
            }
        ]
    },
    {
        id: 'medical_emergency',
        title: 'Une urgence médicale',
        titleEn: 'Calling for help',
        difficulty: 'Advanced',
        timeLimit: 90,
        xpReward: 175,
        icon: '🏥',
        description: 'À Paris, votre ami se sent mal. Appelez les secours.',
        stages: [
            {
                id: 'assess',
                systemMessage:
                    'À Paris, votre ami a du mal à respirer. Vous êtes au vingt-trois, rue de la Paix, dans le deuxième arrondissement.',
                options: [
                    {
                        text: 'J’appelle le quinze, le numéro du SAMU.',
                        isCorrect: true,
                        nextStage: 'call'
                    },
                    {
                        text: 'Je cherche un rendez-vous pour demain.',
                        isCorrect: false,
                        nextStage: 'waste',
                        timePenalty: 20
                    }
                ],
                hint: 'In France you can call 15 for urgent medical help.'
            },
            {
                id: 'waste',
                systemMessage: 'Votre ami va plus mal. Il faut appeler les secours tout de suite.',
                options: [
                    {
                        text: 'J’appelle le quinze !',
                        isCorrect: true,
                        nextStage: 'call'
                    }
                ],
                hint: 'Get urgent help now.'
            },
            {
                id: 'call',
                npcMessage: 'SAMU, quelle est votre urgence ?',
                npcSpeaker: 'Opérateur',
                options: [
                    {
                        text: 'Mon ami a du mal à respirer !',
                        isCorrect: true,
                        nextStage: 'location'
                    }
                ],
                hint: 'State the immediate problem first.'
            },
            {
                id: 'location',
                npcMessage: 'Où êtes-vous exactement ?',
                npcSpeaker: 'Opérateur',
                options: [
                    {
                        text: 'À la mairie, de l’autre côté de la ville.',
                        isCorrect: false,
                        nextStage: 'location',
                        timePenalty: 10,
                        feedback: 'Read the pharmacy address again. The operator needs your precise location.'
                    },
                    {
                        text: 'Au vingt-trois, rue de la Paix, à Paris, dans le deuxième arrondissement.',
                        isCorrect: true,
                        nextStage: 'symptoms'
                    }
                ],
                hint: 'Give the precise street address in Paris.',
                situation:
                    'La pharmacie devant vous se trouve au vingt-trois, rue de la Paix, Paris, deuxième arrondissement.'
            },
            {
                id: 'symptoms',
                npcMessage: 'Décrivez les symptômes.',
                npcSpeaker: 'Opérateur',
                options: [
                    {
                        text: 'Il transpire et a du mal à respirer.',
                        isCorrect: true,
                        nextStage: 'help'
                    }
                ],
                hint: 'Describe what you can see and hear.'
            },
            {
                id: 'help',
                npcMessage: 'Les secours arrivent dans cinq minutes.',
                npcSpeaker: 'Opérateur',
                options: [
                    {
                        text: 'Merci. Je reste en ligne.',
                        isCorrect: true,
                        nextStage: 'success'
                    }
                ],
                hint: 'Help is on the way. Acknowledge the operator and stay on the line.'
            },
            {
                id: 'success',
                isEnd: true,
                success: true,
                message: 'Les secours sont en route !'
            }
        ],
        vocabulary: [
            {
                french: 'le SAMU',
                english: 'emergency medical service in France (15)'
            },
            {
                french: 'les secours',
                english: 'emergency services'
            }
        ]
    },
    {
        id: 'airport_delay',
        title: 'Un vol annulé',
        titleEn: 'Cancelled flight',
        difficulty: 'Intermediate',
        timeLimit: 150,
        xpReward: 120,
        icon: '✈️',
        description: 'Votre vol est annulé. Trouvez une solution au comptoir.',
        stages: [
            {
                id: 'announce',
                systemMessage: 'Votre vol est annulé. Vous devez partir ce soir.',
                options: [
                    {
                        text: 'Je vais au comptoir.',
                        isCorrect: true,
                        nextStage: 'counter'
                    }
                ],
                hint: 'Go to the airline desk.'
            },
            {
                id: 'counter',
                npcMessage: "Vous avez votre carte d'embarquement ?",
                npcSpeaker: 'Agent',
                options: [
                    {
                        text: 'Oui. Quelles sont mes options ?',
                        isCorrect: true,
                        nextStage: 'options'
                    },
                    {
                        text: "C'est scandaleux !",
                        isCorrect: false,
                        nextStage: 'angry',
                        timePenalty: 20
                    }
                ],
                hint: 'Show your boarding pass and ask what is possible.'
            },
            {
                id: 'angry',
                npcMessage: 'Je comprends. Voyons les alternatives.',
                npcSpeaker: 'Agent',
                options: [
                    {
                        text: 'Pardon. Quelles alternatives ?',
                        isCorrect: true,
                        nextStage: 'options'
                    }
                ],
                hint: 'Ask about alternatives.'
            },
            {
                id: 'options',
                npcMessage: 'Je vous propose un vol demain à sept heures ou un TGV ce soir à dix-neuf heures.',
                npcSpeaker: 'Agent',
                options: [
                    {
                        text: 'Le vol de demain matin, s’il vous plaît.',
                        isCorrect: false,
                        nextStage: 'options',
                        timePenalty: 10,
                        feedback: 'That flight leaves tomorrow. You need to leave tonight.'
                    },
                    {
                        text: "Le TGV ce soir, s'il vous plaît.",
                        isCorrect: true,
                        nextStage: 'compensation'
                    }
                ],
                hint: 'You need to leave tonight. Compare the two times.',
                situation: 'Vous devez partir ce soir.'
            },
            {
                id: 'compensation',
                npcMessage: 'Voici un bon de quinze euros pour les repas.',
                npcSpeaker: 'Agent',
                options: [
                    {
                        text: 'Merci beaucoup !',
                        isCorrect: true,
                        nextStage: 'success'
                    }
                ],
                hint: 'The voucher pays for meals. Thank the agent.'
            },
            {
                id: 'success',
                isEnd: true,
                success: true,
                message: 'Alternative trouvée !'
            }
        ],
        vocabulary: [
            {
                french: 'vol annulé',
                english: 'cancelled flight'
            },
            {
                french: 'indemnisation',
                english: 'compensation'
            }
        ]
    },
    {
        id: 'broken_phone',
        title: 'Un téléphone déchargé',
        titleEn: 'A flat battery',
        difficulty: 'Beginner',
        timeLimit: 100,
        xpReward: 80,
        icon: '📱',
        description: 'Votre téléphone est déchargé. Demandez à passer un appel.',
        stages: [
            {
                id: 'realize',
                systemMessage: 'Votre batterie est à plat. Il faut prévenir votre ami.',
                options: [
                    {
                        text: "Je cherche quelqu'un pour m'aider.",
                        isCorrect: true,
                        nextStage: 'ask'
                    }
                ],
                hint: 'Find someone who can help.'
            },
            {
                id: 'ask',
                situation: 'Vous voyez une femme avec son téléphone.',
                options: [
                    {
                        text: "Excusez-moi, pourriez-vous m'aider ?",
                        isCorrect: true,
                        nextStage: 'explain'
                    },
                    {
                        text: 'Prête-moi ton téléphone !',
                        isCorrect: false,
                        nextStage: 'rude',
                        timePenalty: 15
                    }
                ],
                hint: 'Use a polite request with a stranger.'
            },
            {
                id: 'rude',
                npcMessage: 'Pardon ?',
                npcSpeaker: 'Femme',
                options: [
                    {
                        text: "Pardon, excusez-moi. Pourriez-vous m'aider ?",
                        isCorrect: true,
                        nextStage: 'explain'
                    }
                ],
                hint: 'Try again with the formal form of “you”.'
            },
            {
                id: 'explain',
                npcMessage: 'Pourquoi ?',
                npcSpeaker: 'Femme',
                options: [
                    {
                        text: 'Le téléphone est en vente.',
                        isCorrect: false,
                        nextStage: 'explain',
                        timePenalty: 10,
                        feedback: 'Explain why you need to make a call.'
                    },
                    {
                        text: 'Mon téléphone est déchargé. Je peux passer un appel avec le vôtre ?',
                        isCorrect: true,
                        nextStage: 'agree'
                    }
                ],
                hint: 'Explain why you need to borrow a phone.'
            },
            {
                id: 'agree',
                npcMessage: 'Pas de problème, tenez.',
                npcSpeaker: 'Femme',
                options: [
                    {
                        text: 'Merci infiniment !',
                        isCorrect: true,
                        nextStage: 'call'
                    }
                ],
                hint: 'The other person has agreed. Thank them.'
            },
            {
                id: 'call',
                npcMessage: 'Allô ?',
                npcSpeaker: 'Ami',
                options: [
                    {
                        text: 'Salut ! On se retrouve où ?',
                        isCorrect: true,
                        nextStage: 'success'
                    }
                ],
                hint: 'Ask your friend where to meet.'
            },
            {
                id: 'success',
                isEnd: true,
                success: true,
                message: 'Problème résolu !'
            }
        ],
        vocabulary: [
            {
                french: 'à plat',
                english: 'flat, out of charge'
            },
            {
                french: 'merci infiniment',
                english: 'thank you so much'
            }
        ]
    },
    {
        id: 'train_connection_chaos',
        title: 'Le dernier train possible',
        titleEn: 'Find a train',
        difficulty: 'Expert',
        timeLimit: 60,
        xpReward: 200,
        icon: '🚆',
        description: 'À la gare de Lyon, choisissez le seul trajet disponible qui arrive à temps.',
        stages: [
            {
                id: 'start',
                situation:
                    'Paris, gare de Lyon, en 2019. Il est quatorze heures. Vous devez arriver à Avignon avant dix-sept heures.\n\nTrajet 1. TGV direct, de 14:15 à 16:45. Places disponibles.\nTrajet 2. Train régional puis TGV, départ à 14:05, arrivée à 17:15.\nTrajet 3. TGV direct, de 14:45 à 16:55. Complet.\nTrajet 4. Covoiturage, départ à 14:00. Durée du trajet, trois heures et demie.\n\nQuel trajet réservez-vous ?',
                options: [
                    {
                        text: '1. Le premier TGV direct.',
                        isCorrect: true,
                        nextStage: 'seats'
                    },
                    {
                        text: '2. Le trajet avec une correspondance.',
                        isCorrect: false,
                        nextStage: 'fail_b',
                        timePenalty: 20
                    },
                    {
                        text: '3. Le deuxième TGV direct.',
                        isCorrect: false,
                        nextStage: 'full',
                        timePenalty: 10
                    },
                    {
                        text: '4. Le covoiturage.',
                        isCorrect: false,
                        nextStage: 'fail_d',
                        timePenalty: 20
                    }
                ],
                hint: 'The deadline is before 17:00. A train marked “complet” has no seats left.'
            },
            {
                id: 'fail_b',
                systemMessage: 'La correspondance vous fait arriver à dix-sept heures quinze. C’est trop tard.',
                options: [
                    {
                        text: 'Je consulte les horaires.',
                        isCorrect: true,
                        nextStage: 'start'
                    }
                ],
                hint: 'Check the final arrival in Avignon, not the transfer time.'
            },
            {
                id: 'fail_d',
                systemMessage: 'Le covoiturage arrive à dix-sept heures trente. C’est trop tard.',
                options: [
                    {
                        text: 'Je consulte les horaires.',
                        isCorrect: true,
                        nextStage: 'start'
                    }
                ],
                hint: 'Add the journey time to the departure time.'
            },
            {
                id: 'full',
                systemMessage: 'Ce train arrive à temps, mais il est complet. Il ne reste aucune place.',
                options: [
                    {
                        text: 'Je consulte les horaires.',
                        isCorrect: true,
                        nextStage: 'start'
                    }
                ],
                hint: 'Choose a service with seats left.'
            },
            {
                id: 'seats',
                systemMessage:
                    'Votre train part voie douze. Vous avez un billet papier. Un panneau indique « Compostez votre billet avant de monter ».',
                options: [
                    {
                        text: 'Je monte directement dans le train.',
                        isCorrect: false,
                        nextStage: 'fine',
                        timePenalty: 15
                    },
                    {
                        text: 'Je composte mon billet avant de monter.',
                        isCorrect: true,
                        nextStage: 'success'
                    }
                ],
                hint: 'In this historical scene, the sign says to stamp a paper ticket before boarding.'
            },
            {
                id: 'fine',
                npcMessage:
                    'Contrôle des billets ! Votre billet n’est pas composté. L’amende est de cinquante euros.',
                npcSpeaker: 'Contrôleur',
                options: [
                    {
                        text: 'Je suis désolé !',
                        isCorrect: true,
                        nextStage: 'shame'
                    }
                ],
                hint: 'Acknowledge the inspector.'
            },
            {
                id: 'shame',
                systemMessage: 'Vous arrivez à l’heure, mais vous avez dû payer une amende.',
                options: [
                    {
                        text: 'Je termine le trajet.',
                        isCorrect: true,
                        nextStage: 'success_poor'
                    }
                ],
                hint: 'Finish your trip and review the consequence.'
            },
            {
                id: 'success',
                isEnd: true,
                success: true,
                message: 'Vous arrivez à l’heure avec un billet valide !'
            },
            {
                id: 'success_poor',
                isEnd: true,
                success: true,
                message: 'Vous arrivez à l’heure, mais vous devez payer une amende.'
            }
        ],
        vocabulary: [
            {
                french: 'Composter',
                english: 'To validate (ticket)'
            },
            {
                french: 'La correspondance',
                english: 'Connection'
            }
        ]
    },
    {
        id: 'police_report_logic',
        title: 'Le rapport de police',
        titleEn: 'Reconstruct the timeline',
        difficulty: 'Expert',
        timeLimit: 90,
        xpReward: 200,
        icon: '🚓',
        description: 'Reconstituez les faits à partir des déclarations des témoins.',
        stages: [
            {
                id: 'start',
                situation:
                    'Trois témoins racontent les faits.\n\n« Le voleur est sorti après le déclenchement de l’alarme. »\n« Il était déjà dans le magasin quand l’alarme a sonné. »\n« Il a brisé la vitrine avant d’entrer. »\n\nQue s’est-il passé en premier ?',
                options: [
                    {
                        text: 'Il est sorti.',
                        isCorrect: false,
                        nextStage: 'wrong_1',
                        timePenalty: 10
                    },
                    {
                        text: "L'alarme a sonné.",
                        isCorrect: false,
                        nextStage: 'wrong_1',
                        timePenalty: 10
                    },
                    {
                        text: 'Il a brisé la vitrine.',
                        isCorrect: true,
                        nextStage: 'step_2'
                    }
                ],
                hint: 'Look for the action that takes place before the thief enters.'
            },
            {
                id: 'wrong_1',
                systemMessage:
                    'Il a brisé la vitrine avant d’entrer. Quand l’alarme a sonné, il était déjà à l’intérieur.',
                options: [
                    {
                        text: 'Je relis le témoignage.',
                        isCorrect: true,
                        nextStage: 'start'
                    }
                ],
                hint: 'Find the first event in the statement about the window.'
            },
            {
                id: 'step_2',
                situation:
                    'La vitrine a été brisée en premier. Un témoin précise que le voleur était déjà dans le magasin quand l’alarme a sonné.\n\nQuel événement vient juste après le bris de la vitrine ?',
                options: [
                    {
                        text: "L'alarme a sonné.",
                        isCorrect: false,
                        nextStage: 'wrong_2',
                        timePenalty: 10
                    },
                    {
                        text: 'Le voleur est entré.',
                        isCorrect: true,
                        nextStage: 'step_3'
                    }
                ],
                hint: 'The thief was already inside when the alarm sounded.'
            },
            {
                id: 'wrong_2',
                systemMessage:
                    'Le voleur était déjà à l’intérieur quand l’alarme a sonné. Il est donc entré avant la sonnerie.',
                options: [
                    {
                        text: 'Je relis le témoignage.',
                        isCorrect: true,
                        nextStage: 'step_2'
                    }
                ],
                hint: 'Check whether the thief was inside or outside at the time of the alarm.'
            },
            {
                id: 'step_3',
                situation:
                    '« Le voleur est sorti après le déclenchement de l’alarme. »\n\nQuand l’alarme a-t-elle sonné ?',
                options: [
                    {
                        text: 'Avant la sortie du voleur.',
                        isCorrect: true,
                        nextStage: 'conclusion'
                    },
                    {
                        text: 'Après la sortie du voleur.',
                        isCorrect: false,
                        nextStage: 'wrong_3',
                        timePenalty: 10
                    }
                ],
                hint: 'The final witness saw the thief leave after the alarm.'
            },
            {
                id: 'wrong_3',
                systemMessage: 'Le premier témoin dit que le voleur est sorti après la sonnerie.',
                options: [
                    {
                        text: 'Je relis le témoignage.',
                        isCorrect: true,
                        nextStage: 'step_3'
                    }
                ],
                hint: 'Read the time expression in the last statement again.'
            },
            {
                id: 'conclusion',
                npcMessage:
                    'Exactement. Il a brisé la vitrine, puis il est entré. L’alarme a sonné et il est sorti.',
                npcSpeaker: 'Inspecteur',
                options: [
                    {
                        text: 'Affaire classée.',
                        isCorrect: true,
                        nextStage: 'success'
                    }
                ],
                hint: 'Check the sequence one last time and close the case.'
            },
            {
                id: 'success',
                isEnd: true,
                success: true,
                message: 'Vous avez reconstitué la chronologie des faits !'
            }
        ],
        vocabulary: [
            {
                french: 'La vitrine',
                english: 'Shop window'
            },
            {
                french: 'Briser',
                english: 'To break/smash'
            }
        ]
    }
];

export const getScenarioById = (id) => SURVIVAL_SCENARIOS.find((s) => s.id === id);
export const getScenariosByDifficulty = (d) => SURVIVAL_SCENARIOS.filter((s) => s.difficulty === d);
export const calculateScore = (scenario, timeRemaining, hints) => {
    const base = scenario.xpReward;
    const bonus = Math.floor((timeRemaining / scenario.timeLimit) * 50);
    return Math.max(base + bonus - hints * 10, Math.floor(base * 0.5));
};

// Only the authored French strings enter the optional speech download.
export function survivalLines() {
    return SURVIVAL_SCENARIOS.flatMap(scenario => [
        scenario.title,
        scenario.description,
        ...scenario.vocabulary.map(({ french }) => french),
        ...scenario.stages.flatMap(stage => [
            stage.situation, stage.systemMessage, stage.npcMessage, stage.message,
            ...((stage.options ?? []).map(({text}) => text))
        ])
    ]).filter(Boolean);
}
