import { scene } from './scene.js';

// These are counterpart situations, with their own speakers, prices and clues.
// Shared ids let a learner reopen the same kind of scene in either language.
export const escenas = [
    scene({
        lang: 'es',
        id: 'cafe_order',
        title: 'Ordering at a Café',
        titleLocal: 'Un desayuno en la plaza',
        difficulty: 'Beginner',
        setting: 'cafe',
        goal: 'Listen for the drink, the pastry and the price at a café in Villa Sol.',
        retell: 'It’s your turn. Order a drink and a pastry. Ask how much they cost together.',
        cast: [
            ['Server', 0],
            ['Customer', 4]
        ],
        lines: [
            [0, '¡Buenos días! ¿Qué le sirvo?', 'Good morning! What can I get you?'],
            [1, 'Un café, por favor.', 'A coffee, please.', 'coffee'],
            [0, '¿Lo quiere negro o con leche?', 'Would you like it black or with milk?', 'coffee'],
            [1, 'Con leche, por favor.', 'With milk, please.', 'latte'],
            [0, '¿Algo más?', 'Anything else?', 'latte'],
            [1, '¿Tiene pan dulce?', 'Do you have any sweet bread?', 'pastry'],
            [
                0,
                'Sí, las conchas acaban de salir del horno.',
                'Yes, the conchas just came out of the oven.',
                'pastry'
            ],
            [
                1,
                'Me da una, por favor. ¿Cuánto es en total?',
                'I’ll have one, please. How much is it altogether?',
                'pastry'
            ],
            [0, 'Son cincuenta y cinco pesos.', 'It’s fifty-five pesos.', 'payment'],
            [1, 'Aquí tiene. Muchas gracias.', 'Here you go. Thank you very much.', 'payment'],
            [0, '¡Gracias a usted! Que le vaya bien.', 'Thank you! Have a good day.', 'payment']
        ],
        terms: [
            ['¿Qué le sirvo?', 'What can I get you?'],
            ['con leche', 'with milk'],
            ['las conchas', 'sweet buns with a shell pattern'],
            ['¿Cuánto es en total?', 'How much is it altogether?']
        ],
        checks: [
            [
                '¿Cómo quiere el café el cliente?',
                ['Negro', 'Con leche', 'Con hielo'],
                1,
                4,
                'Listen to the customer’s answer to the two choices.'
            ],
            [
                '¿Qué acaba de salir del horno?',
                ['Las conchas', 'Las tortillas', 'Las galletas'],
                0,
                7,
                'The server names a type of sweet bread.'
            ],
            [
                '¿Cuánto cuesta todo?',
                ['Quince pesos', 'Cincuenta pesos', 'Cincuenta y cinco pesos'],
                2,
                9,
                'The price includes two numbers joined by the word for “and”.'
            ]
        ]
    }),
    scene({
        lang: 'es',
        id: 'directions',
        title: 'Asking for Directions',
        titleLocal: 'Camino al museo',
        difficulty: 'Intermediate',
        setting: 'route',
        goal: 'Follow directions from the traffic light to a museum across the river.',
        retell: 'Repeat the directions to a friend. Explain which way to turn and how to get across the river.',
        cast: [
            ['Visitor', 2],
            ['Local', 7]
        ],
        lines: [
            [
                0,
                'Disculpe, señora. ¿Cómo llego al museo de historia?',
                'Excuse me, ma’am. How do I get to the history museum?'
            ],
            [1, 'Ah, el museo. Está muy cerca de aquí.', 'Oh, the museum. It’s very close to here.'],
            [1, 'Siga derecho hasta el semáforo.', 'Go straight ahead to the traffic light.', 'light'],
            [1, 'Ahí dé vuelta a la derecha.', 'Turn right there.', 'turn'],
            [1, 'Enseguida va a ver una fuente muy grande.', 'You’ll soon see a very large fountain.', 'fountain'],
            [0, 'Bien. ¿Y después de la fuente?', 'Okay. And after the fountain?', 'fountain'],
            [
                1,
                'Cruce el puente y ya llegó. La entrada está frente al río.',
                'Cross the bridge and you’re there. The entrance faces the river.',
                'bridge'
            ],
            [0, '¿Cuánto se hace a pie?', 'How long does it take on foot?', 'bridge'],
            [1, 'Unos diez minutos. El paseo es muy bonito.', 'About ten minutes. It’s a lovely walk.', 'arrived'],
            [0, '¡Muchas gracias por su ayuda!', 'Thank you very much for your help!', 'arrived'],
            [1, 'De nada. ¡Disfrute la visita!', 'You’re welcome. Enjoy your visit!', 'arrived']
        ],
        terms: [
            ['Siga derecho', 'Go straight ahead'],
            ['a la derecha', 'to the right'],
            ['la fuente', 'the fountain'],
            ['a pie', 'on foot']
        ],
        checks: [
            [
                '¿Qué hay que hacer en el semáforo?',
                ['Dar vuelta a la izquierda', 'Seguir derecho', 'Dar vuelta a la derecha'],
                2,
                4,
                'Listen for the turn after the instruction to go straight.'
            ],
            [
                '¿Qué hay que cruzar después de la fuente?',
                ['Un parque', 'Un puente', 'Una plaza'],
                1,
                7,
                'Listen to the reply about getting across the river.'
            ],
            [
                '¿Cuánto se hace a pie?',
                ['Unos diez minutos', 'Una hora', 'Media hora'],
                0,
                9,
                'The speaker gives an approximate time in minutes.'
            ]
        ]
    }),
    scene({
        lang: 'es',
        id: 'intro',
        title: 'Meeting New People',
        titleLocal: 'En la fiesta de Pablo',
        difficulty: 'Beginner',
        setting: 'party',
        goal: 'Find out how two guests know the host and when the visitor is leaving.',
        retell: 'Introduce yourself at a party. Explain how you know the host and where you’re from.',
        cast: [
            ['Tomás', 5],
            ['Sofía', 1]
        ],
        lines: [
            [0, '¡Hola! Me llamo Tomás.', 'Hi! My name’s Tomás.'],
            [1, 'Hola, Tomás. Soy Sofía. Mucho gusto.', 'Hi, Tomás. I’m Sofía. Nice to meet you.'],
            [0, 'Igualmente. ¿Eres amiga de Pablo?', 'Likewise. Are you friends with Pablo?', 'friends'],
            [1, 'Sí, trabajamos juntos. ¿Y tú?', 'Yes, we work together. What about you?', 'friends'],
            [0, 'Soy su primo. Vengo de Puebla.', 'I’m his cousin. I’m from Puebla.', 'city'],
            [1, '¡Qué bonita es Puebla!', 'Puebla is so beautiful!', 'city'],
            [0, 'Sí, me encanta la comida de allá.', 'Yes, I love the food there.', 'pastry'],
            [1, '¿Te quedas mucho tiempo?', 'Are you staying long?', 'train'],
            [
                0,
                'Solo el fin de semana. Me regreso el domingo.',
                'Just for the weekend. I’m going back on Sunday.',
                'train'
            ]
        ],
        terms: [
            ['Mucho gusto.', 'Nice to meet you.'],
            ['trabajamos juntos', 'we work together'],
            ['su primo', 'his cousin'],
            ['Me regreso el domingo.', 'I’m going back on Sunday.']
        ],
        checks: [
            [
                '¿Cómo se conocen Sofía y Pablo?',
                ['Son primos.', 'Trabajan juntos.', 'Son vecinos.'],
                1,
                4,
                'Listen to what Sofía says she does with Pablo.'
            ],
            [
                '¿De dónde viene Tomás?',
                ['De Puebla', 'De Oaxaca', 'De Mérida'],
                0,
                5,
                'He names his home city after mentioning his cousin.'
            ],
            [
                '¿Cuándo se regresa Tomás?',
                ['El viernes', 'El sábado', 'El domingo'],
                2,
                9,
                'Listen for the day at the end of the last reply.'
            ]
        ]
    }),
    scene({
        lang: 'es',
        id: 'weather_report',
        title: 'Today’s weather',
        titleLocal: 'El tiempo de hoy',
        difficulty: 'Beginner',
        setting: 'weather',
        category: 'news',
        goal: 'Decide what to wear in Mexico City and what to pack for the coast.',
        retell: 'Give a short forecast for two places. Warn a friend about a storm.',
        cast: [['Presenter', 4]],
        lines: [
            [0, '¡Buenos días a todos!', 'Good morning, everyone!'],
            [0, 'Este es el pronóstico para hoy.', 'Here’s today’s forecast.'],
            [
                0,
                'La mañana estará nublada en la Ciudad de México.',
                'It’ll be cloudy this morning in Mexico City.',
                'rain'
            ],
            [0, 'La temperatura será de quince grados.', 'The temperature will be fifteen degrees.', 'rain'],
            [0, 'Por la tarde saldrá el sol.', 'The sun will come out this afternoon.', 'sun'],
            [
                0,
                'En la costa tendremos veintiocho grados y sol todo el día.',
                'On the coast it’ll be twenty-eight degrees and sunny all day.',
                'south'
            ],
            [
                0,
                'En la sierra, tengan cuidado con las tormentas.',
                'In the mountains, watch out for storms.',
                'storm'
            ],
            [0, '¡Que tengan un buen día!', 'Have a good day!', 'sun']
        ],
        terms: [
            ['pronóstico', 'forecast'],
            ['nublada', 'cloudy'],
            ['la costa', 'the coast'],
            ['tormentas', 'storms']
        ],
        checks: [
            [
                '¿Cómo estará la mañana en la Ciudad de México?',
                ['Soleada', 'Nublada', 'Lluviosa', 'Nevada'],
                1,
                3,
                'Focus on the morning in the capital, before the afternoon change.'
            ],
            [
                '¿Qué temperatura hará en la capital?',
                ['Doce grados', 'Quince grados', 'Dieciocho grados', 'Veintiocho grados'],
                1,
                4,
                'Listen for the first temperature.'
            ],
            [
                '¿Dónde habrá sol todo el día?',
                ['En la capital', 'En la sierra', 'En la costa', 'En el norte'],
                2,
                6,
                'Listen for the place with the warmer temperature.'
            ]
        ]
    }),

    scene({
        lang: 'es',
        id: 'cafe_scene',
        title: 'At an outdoor café',
        titleLocal: 'En la terraza',
        difficulty: 'Intermediate',
        category: 'movie',
        setting: 'terrace',
        cast: [
            ['Guest', 5],
            ['Server', 0],
            ['Friend', 7]
        ],
        goal: 'Match each person with a drink and listen for what happens to the change.',
        retell: 'Order for two. Specify milk or sugar, ask for the bill and leave a tip.',
        lines: [
            [0, 'Un café, por favor.', 'A coffee, please.', 'coffee'],
            [1, '¿Negro o con leche?', 'Black or with milk?', 'coffee'],
            [0, 'Negro, con un poco de azúcar.', 'Black, with a little sugar.', 'coffee'],
            [1, '¿Y para usted, señora?', 'And for you, ma’am?', 'coffee'],
            [2, 'Un té verde, por favor.', 'A green tea, please.', 'tea'],
            [1, '¿Se les ofrece algo más?', 'Would you like anything else?', 'tea'],
            [2, 'Sí, dos conchas y la cuenta, por favor.', 'Yes, two conchas and the bill, please.', 'pastry'],
            [1, 'Son ciento veinte pesos.', 'That’ll be one hundred and twenty pesos.', 'payment'],
            [0, 'Aquí tiene. Quédese con el cambio.', 'Here you go. Keep the change.', 'payment'],
            [1, '¡Muchas gracias! Que les vaya bien.', 'Thank you very much! Have a nice day.', 'payment']
        ],
        terms: [
            ['azúcar', 'sugar'],
            ['té verde', 'green tea'],
            ['la cuenta', 'the bill'],
            ['Quédese con el cambio.', 'Keep the change.']
        ],
        checks: [
            [
                '¿Cómo toma el café el señor?',
                ['Con leche', 'Negro con azúcar', 'Negro sin azúcar', 'Con crema'],
                1,
                3,
                'Listen to how he answers the question about milk.'
            ],
            [
                '¿Qué pide de tomar la señora?',
                ['Un café', 'Un chocolate', 'Un té verde', 'Un jugo'],
                2,
                5,
                'Pay attention to the order after the server turns to the second guest.'
            ],
            [
                '¿Cuánto cuesta todo?',
                ['Cien pesos', 'Ciento diez pesos', 'Ciento veinte pesos', 'Ciento treinta pesos'],
                2,
                8,
                'The price comes before the guests leave the change.'
            ]
        ]
    }),
    scene({
        lang: 'es',
        id: 'interview_chef',
        title: 'Interview with a chef',
        titleLocal: 'Sabores de Puebla',
        difficulty: 'Advanced',
        category: 'interview',
        setting: 'kitchen',
        cast: [
            ['Reporter', 8],
            ['Chef', 0]
        ],
        goal: 'Work out who taught the chef to cook and whose recipe he likes making.',
        retell: 'Describe a family recipe. What have you changed and what have you kept?',
        lines: [
            [
                0,
                'Para empezar, cuéntenos cómo se inició en la cocina.',
                'To start, tell us how you got into cooking.'
            ],
            [1, 'Empecé a cocinar a los catorce años.', 'I started cooking at fourteen.', 'pot'],
            [
                1,
                'Fue mi abuela quien me enseñó todo lo que sé.',
                'It was my grandmother who taught me everything I know.',
                'book'
            ],
            [0, '¿Cuál es su especialidad?', 'What’s your speciality?', 'book'],
            [
                1,
                'Me dedico a rescatar recetas tradicionales de Puebla.',
                'I work to preserve traditional recipes from Puebla.',
                'pot'
            ],
            [
                1,
                'Les doy mi toque personal sin que pierdan su esencia.',
                'I add my own touch without losing their essence.',
                'herb'
            ],
            [0, '¿Y qué platillo disfruta más preparar?', 'And which dish do you most enjoy making?', 'herb'],
            [
                1,
                'El mole poblano, tal como lo preparaba mi mamá.',
                'Mole poblano, just the way my mother used to make it.',
                'pot'
            ],
            [
                1,
                'Es un platillo que exige tiempo y paciencia.',
                'It’s a dish that takes time and patience.',
                'pot'
            ],
            [
                1,
                'Pero, cuando lo pruebas, sabes que valió la pena.',
                'But when you taste it, you know it was worth it.',
                'herb'
            ]
        ],
        terms: [
            ['cuéntenos', 'tell us'],
            ['rescatar recetas', 'preserve recipes'],
            ['toque personal', 'personal touch'],
            ['valió la pena', 'it was worth it']
        ],
        checks: [
            [
                '¿A qué edad empezó a cocinar el chef?',
                ['A los diez años', 'A los doce años', 'A los catorce años', 'A los dieciséis años'],
                2,
                2,
                'Listen to the age in his first reply.'
            ],
            [
                '¿Quién le enseñó a cocinar?',
                ['Su padre', 'Su madre', 'Su abuela', 'Otro chef'],
                2,
                3,
                'The teacher and the person behind the favourite recipe are different people.'
            ],
            [
                '¿Qué platillo prefiere preparar?',
                ['Los tamales', 'El mole poblano', 'El pozole', 'Las enchiladas'],
                1,
                8,
                'Listen for the dish he makes the way his mother did.'
            ]
        ]
    }),
    scene({
        lang: 'es',
        id: 'news_headline',
        title: 'News in brief',
        titleLocal: 'Las noticias de la tarde',
        difficulty: 'Intermediate',
        category: 'news',
        setting: 'news',
        cast: [['Newsreader', 10]],
        goal: 'Listen for the length of a meeting, a result and tomorrow’s weather in a fictional bulletin.',
        retell: 'Report two headlines. Mention the duration of the meeting and whether there was an agreement.',
        lines: [
            [0, 'Buenas tardes. Estos son los titulares.', 'Good afternoon. Here are the headlines.'],
            [0, 'El alcalde se reunió con los sindicatos.', 'The mayor met with the unions.', 'talks'],
            [0, 'Las negociaciones duraron tres horas.', 'The negotiations lasted three hours.', 'clock'],
            [0, 'No se llegó a ningún acuerdo.', 'No agreement was reached.', 'talks'],
            [
                0,
                'En los deportes, ganó la selección mexicana.',
                'In sports, the Mexican national team won.',
                'sport'
            ],
            [0, 'El marcador final fue de tres goles a uno.', 'The final score was three goals to one.', 'sport'],
            [
                0,
                'Y en cuanto al tiempo, mañana estará templado.',
                'And as for the weather, it’ll be mild tomorrow.',
                'sun'
            ]
        ],
        terms: [
            ['sindicatos', 'unions'],
            ['negociaciones', 'negotiations'],
            ['acuerdo', 'agreement'],
            ['marcador', 'score']
        ],
        checks: [
            [
                '¿Cuánto duraron las negociaciones?',
                ['Una hora', 'Dos horas', 'Tres horas', 'Cuatro horas'],
                2,
                3,
                'Listen for the time between the meeting and its outcome.'
            ],
            [
                '¿Cuál fue el marcador final?',
                ['Dos a uno', 'Tres a uno', 'Tres a dos', 'Cuatro a uno'],
                1,
                6,
                'Listen for the two numbers on either side of the word for goals.'
            ]
        ]
    }),
    scene({
        lang: 'es',
        id: 'movie_trailer',
        title: 'The music box',
        titleLocal: 'La caja de música',
        difficulty: 'Advanced',
        category: 'movie',
        setting: 'studio',
        cast: [['Narrator', 9]],
        goal: 'Discover what connects an old map, a hidden box and a museum visitor.',
        retell: 'Continue the mystery. What might the visitor know that Nora doesn’t?',
        lines: [
            [
                0,
                'Nora lleva una vida sencilla a orillas del río.',
                'Nora leads a simple life by the river.',
                'river'
            ],
            [0, 'Se dedica a restaurar mapas antiguos en un museo.', 'She restores old maps in a museum.', 'map'],
            [
                0,
                'Un día descubre una caja de música escondida detrás de un mapa.',
                'One day she discovers a music box hidden behind a map.',
                'box'
            ],
            [
                0,
                'Dentro hay un pájaro de papel que lleva su nombre.',
                'Inside is a paper bird bearing her name.',
                'bird'
            ],
            [
                0,
                'Sin embargo, la caja llevaba más de cien años sellada.',
                'Yet the box had been sealed for over a hundred years.',
                'bird'
            ],
            [
                0,
                'Cuando un visitante le entrega otro pájaro, su destino da un giro inesperado.',
                'When a visitor hands her another bird, her fate takes an unexpected turn.',
                'pair'
            ]
        ],
        terms: [
            ['a orillas del río', 'by the river'],
            ['escondida', 'hidden'],
            ['destino', 'fate'],
            ['un giro inesperado', 'an unexpected turn']
        ],
        checks: [
            [
                '¿Dónde trabaja Nora?',
                ['En un restaurante', 'En un café', 'En una panadería', 'En un museo'],
                3,
                2,
                'Listen for the place where she restores maps.'
            ],
            [
                '¿Qué descubre detrás de un mapa?',
                ['Una carta', 'Una caja de música', 'Un libro', 'Una foto'],
                1,
                3,
                'Distinguish the first discovery from what’s hidden inside it.'
            ],
            [
                '¿Por qué resulta sorprendente el hallazgo?',
                ['El museo cerró.', 'El mapa desapareció.', 'Su nombre aparece en un objeto muy antiguo.'],
                2,
                4,
                'Connect the name on the bird with the age of the box.'
            ]
        ]
    }),
    scene({
        lang: 'es',
        id: 'street_interview',
        title: 'A street interview',
        titleLocal: 'Por las calles de Puebla',
        difficulty: 'Beginner',
        category: 'interview',
        setting: 'street',
        cast: [
            ['Reporter', 6],
            ['First guest', 2],
            ['Second guest', 5],
            ['Third guest', 3]
        ],
        goal: 'Match each of the three speakers to a favourite thing about Puebla.',
        retell: 'Join the interview. Name one thing you like about your town and say why.',
        lines: [
            [0, '¿Qué es lo que más le gusta de Puebla?', 'What do you like most about Puebla?'],
            [1, '¡Me encantan los museos!', 'I love the museums!', 'museum'],
            [0, '¿Y a usted, señor?', 'And you, sir?', 'museum'],
            [2, 'A mí, la comida.', 'For me, it’s the food.', 'pastry'],
            [2, 'Los restaurantes son increíbles.', 'The restaurants are incredible.', 'pastry'],
            [0, '¿Y a usted, señora?', 'And you, ma’am?', 'pastry'],
            [3, '¡La arquitectura, por supuesto!', 'The architecture, of course!', 'city']
        ],
        terms: [
            ['museos', 'museums'],
            ['comida', 'food'],
            ['increíbles', 'incredible'],
            ['arquitectura', 'architecture']
        ],
        checks: [
            [
                '¿Qué le gusta a la primera persona?',
                ['La comida', 'Los museos', 'La arquitectura', 'Los parques'],
                1,
                2,
                'Listen to the first reply after the introduction.'
            ],
            [
                '¿Qué prefiere el segundo invitado?',
                ['Los museos', 'La comida', 'Los monumentos', 'Los cafés'],
                1,
                4,
                'Listen to what the man mentions just before discussing restaurants.'
            ]
        ]
    })
];
