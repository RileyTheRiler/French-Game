import { section, gap, task } from '../learning/lessons/content.js';

// The dialogue examples use tú and ustedes. Other varieties also use vos
// or vosotros. Explain these choices rather than treating one variety as universal.
export const spanishLessons = [
    {
        id: 'articles', level: 1, title: 'Articles',
        description: 'Ask for something and point out which one you mean.',
        sections: [
            section('Which one?', 'When someone knows which thing you mean, use a definite article. Learn it along with the noun. Check both the gender and the number.', [
                ['el libro', 'the book · masculine'],
                ['la casa', 'the house · feminine'],
                ['los libros', 'the books'],
                ['las casas', 'the houses']
            ]),
            section('Introduce a new thing', 'Choose ‹un› or ‹una› to introduce one thing. ‹Unos› and ‹unas› can introduce several. What changes when you mention the same apple again?', [
                ['un café', 'a coffee'],
                ['una manzana', 'an apple'],
                ['unos libros', 'some books'],
                ['unas manzanas', 'some apples'],
                ['Quiero una manzana.', 'I want an apple.'],
                ['La manzana es para mi hermana.', 'The apple is for my sister.']
            ]),
            section('Check the noun', 'A word ending is a clue to gender, with exceptions. Immediately before a feminine noun starting with a stressed a sound, you’ll often see ‹el› in the singular. The adjective still takes its feminine form.', [
                ['el día', 'the day · masculine'],
                ['la mano', 'the hand · feminine'],
                ['el agua fría', 'the cold water · feminine'],
                ['las aguas frías', 'the cold waters · feminine plural']
            ])
        ],
        quiz: [
            gap('The houses are white. Supply the definite article.', '___ casas son blancas.', 'Las', ['Los','La'], '‹Casas› is feminine and plural. Match both features with ‹las›.'),
            gap('Ask for a coffee. Supply the indefinite article.', 'Quiero ___ café.', 'un', ['una','el'], 'You are introducing one item. ‹Café› is masculine and singular.'),
            gap('The water is cold. Supply the definite article.', '___ agua está fría.', 'El', ['La','Las'], 'The first a in ‹agua› is stressed. Use ‹el agua› but keep the adjective feminine, ‹fría›.')
        ],
        transfer: task('bakery','Ask for a coffee and a tea. Tell the server the coffee is for your friend Ana.',
            'Un café y un té, por favor. El café es para Ana.', 'A coffee and a tea, please. The coffee is for Ana.',
            'Can the server tell which drink to give Ana? Notice how ‹un café› becomes ‹el café› once the coffee has been introduced.')
    },
    {
        id: 'ser_estar_tener', level: 1, title: 'Being and having',
        description: 'Introduce yourself, tell your age and say how you feel.',
        sections: [
            section('Identity and description', 'Use ‹ser› to identify or classify a person, say where they’re from or describe a quality. You can often leave out a subject pronoun when the context makes it clear.', [
                ['Soy Ana.', 'I’m Ana.'],
                ['Eres de México.', 'You’re from Mexico.'],
                ['Es mi hermana.', 'She’s my sister.'],
                ['Somos amigos.', 'We’re friends.'],
                ['Son estudiantes.', 'They’re students.']
            ]),
            section('Location and state', 'Use ‹estar› for the location of people or things and many states. Duration alone doesn’t decide the verb. Even a city that stays in one place takes ‹estar›. An event’s venue usually takes ‹ser›.', [
                ['Estoy aquí.', 'I’m here.'],
                ['¿Estás bien?', 'Are you OK?'],
                ['Lima está en Perú.', 'Lima is in Peru.'],
                ['Estamos en el parque.', 'We’re in the park.'],
                ['Están cansados.', 'They’re tired.'],
                ['La fiesta es en mi casa.', 'The party is at my house.']
            ]),
            section('Age and sensations', 'Use ‹tener› for possession, age and some physical sensations. English uses “be” for several of these. Notice the change between ‹tengo› and ‹tienes›.', [
                ['Tengo sed.', 'I’m thirsty.'],
                ['¿Tienes hambre?', 'Are you hungry?'],
                ['Tiene veinte años.', 'He or she is twenty.'],
                ['Tenemos frío.', 'We’re cold.'],
                ['Tienen calor.', 'They’re hot.']
            ])
        ],
        quiz: [
            gap('We are in the café now. Supply the present of ‹estar›.', 'Ahora ___ en el café.', 'estamos', ['somos','están'], 'A location calls for ‹estar› here. Use ‹estamos› for “we”.'),
            gap('I am twenty. Supply the present of ‹tener›.', '___ veinte años.', 'Tengo', ['Soy','Estoy'], 'Use ‹tener› to give your age. ‹Tengo› is the form for ‹yo›.'),
            gap('She is from Peru. Choose the present form of “be”.', 'Ella ___ de Perú.', 'es', ['está','tiene'], 'Use ‹ser› to express origin. Compare ‹es de Perú› and ‹está en Perú›.')
        ],
        transfer: task('meet','A new friend is looking for you. Say you’re in the park and you’re thirsty.',
            'Estoy en el parque y tengo sed.', 'I’m in the park and I’m thirsty.',
            'Could someone find you and bring a drink? Check how you expressed your location and your thirst. The example uses ‹estoy› and ‹tengo›.')
    },
    {
        id: 'ar_verbs', level: 2, title: 'Regular -ar verbs',
        description: 'Tell someone who is speaking, working or preparing lunch.',
        sections: [
            section('Listen for the ending', 'Take -ar off a regular verb like ‹hablar›. Add -o, -as, -a, -amos or -an. These examples use ‹tú› for one familiar listener and ‹ustedes› for a group.', [
                ['Yo hablo.', 'I speak.'],
                ['Tú hablas.', 'You speak. · familiar singular'],
                ['Ella habla.', 'She speaks.'],
                ['Nosotros hablamos.', 'We speak.'],
                ['Ustedes hablan.', 'You speak. · plural'],
                ['Ellos hablan.', 'They speak.']
            ], 'You may hear ‹vos hablás› for one person in parts of Latin America and ‹vosotros habláis› for a familiar group in much of Spain.'),
            section('Leave out a clear subject', 'You can often hear the person in the ending. If the verb alone could refer to several people, a name or pronoun helps.', [
                ['Trabajo en casa.', 'I work at home.'],
                ['¿Trabajas mañana?', 'Are you working tomorrow? · familiar'],
                ['Ana trabaja aquí.', 'Ana works here.'],
                ['Trabajamos juntos.', 'We work together.']
            ]),
            section('Check for a stem change', 'Some verbs with -ar have a vowel change in the stem. In ‹pensar› the stressed e becomes ie in some forms. Listen for the difference between ‹pienso› and ‹pensamos›.', [
                ['Pienso en la fiesta.', 'I’m thinking about the party.'],
                ['Pensamos en la fiesta.', 'We’re thinking about the party.'],
                ['Preparamos la comida.', 'We’re preparing the meal.']
            ])
        ],
        quiz: [
            gap('I prepare the meal. Use ‹preparar› in the present.', 'Yo ___ la comida.', 'preparo', ['preparas','prepara'], 'For ‹yo› add -o to the stem.'),
            gap('We work together. Use ‹trabajar› in the present.', 'Nosotros ___ juntos.', 'trabajamos', ['trabajo','trabajan'], 'Use -amos for ‹nosotros›.'),
            gap('You all speak Spanish. Use ‹hablar› in the present with ‹ustedes›.', 'Ustedes ___ español.', 'hablan', ['hablas','hablamos'], '‹Ustedes› takes the same verb form as ‹ellos› and ‹ellas›.')
        ],
        transfer: task('restaurant','You’re planning dinner. Tell a friend that you prepare the meal and ask if they work tomorrow.',
            'Yo preparo la comida. ¿Trabajas mañana?', 'I’m preparing the meal. Do you work tomorrow?',
            'Can your friend tell who is cooking and what you want to know? Compare the endings in ‹preparo› and ‹trabajas›.')
    },
    {
        id: 'questions', level: 2, title: 'Asking questions',
        description: 'Ask the time, check a detail and choose a register.',
        sections: [
            section('Use your voice', 'In a yes-or-no question you can often keep the same words as a statement. In writing, put an opening mark before the question and a closing mark at the end.', [
                ['Hablas español.', 'You speak Spanish.'],
                ['¿Hablas español?', 'Do you speak Spanish?'],
                ['Perdón, ¿tiene hora?', 'Excuse me, do you have the time? · formal']
            ]),
            section('Ask for the missing detail', 'Question words carry a written accent when used to ask for information. The accent can distinguish a question word from a relative word such as ‹donde›.', [
                ['¿Quién llama?', 'Who’s calling?'],
                ['¿Qué quieres?', 'What do you want?'],
                ['¿Dónde está la estación?', 'Where is the station?'],
                ['¿Cuándo sale el tren?', 'When does the train leave?'],
                ['¿Cómo estás?', 'How are you?'],
                ['¿Cuánto cuesta?', 'How much does it cost?']
            ]),
            section('Ask for a reason', 'Write ‹por qué› as two words in a question about a reason. Write ‹porque› as one word when you give the reason. You can soften a question with ‹me puede decir›.', [
                ['¿Por qué está cerrado el mercado?', 'Why is the market closed?'],
                ['Porque es domingo.', 'Because it’s Sunday.'],
                ['¿Me puede decir dónde está el banco?', 'Can you tell me where the bank is? · formal']
            ])
        ],
        quiz: [
            gap('Ask where the bakery is. Use one question word.', '¿___ está la panadería?', 'Dónde', ['Cuándo','Quién'], 'Ask for a location with ‹dónde›. The question word needs an accent.'),
            gap('Ask why the station is closed. Use two words.', '¿___ está cerrada la estación?', 'Por qué', ['Porque','Para quién'], 'The question asks for a reason. Use two words with an accent on ‹qué›.'),
            gap('Ask how much the ticket costs. Use one question word.', '¿___ cuesta el billete?', 'Cuánto', ['Quién','Dónde'], 'Use ‹cuánto› for the amount you have to pay.')
        ],
        transfer: task('directions','You’re new in town. Ask someone where the market is and how much the bus costs.',
            '¿Dónde está el mercado? ¿Cuánto cuesta el autobús?', 'Where is the market? How much does the bus cost?',
            'Does your listener know to give a place and a price? Check the accents in ‹dónde› and ‹cuánto› and the opening marks.')
    },
    {
        id: 'subjunctive_mood', title: 'The subjunctive', difficulty: 'Advanced',
        description: 'Express a wish, react to news and ask someone to help.',
        sections: [
            section('Whose action is it?', 'When you want to do something yourself, ‹quiero› can be followed by an infinitive. When you want someone else to do it, try ‹quiero que› and the subjunctive. You can also use this mood to react to a fact.', [
                ['Quiero salir.', 'I want to go out.'],
                ['Quiero que salgas.', 'I want you to go out.'],
                ['Me alegra que estés aquí.', 'I’m glad you’re here.'],
                ['Es importante que vengas.', 'It’s important that you come.']
            ]),
            section('Build a regular form', 'Start with the present ‹yo› form. For many verbs, drop the final -o. Use endings with e for -ar verbs and endings with a for -er and -ir verbs. Compare ‹hablo›, ‹como› and ‹vivo›.', [
                ['que yo hable', 'that I speak'],
                ['que tú hables', 'that you speak · familiar'],
                ['que ella coma', 'that she eat'],
                ['que nosotros comamos', 'that we eat'],
                ['que ustedes vivan', 'that you live · plural'],
                ['que ellos vivan', 'that they live']
            ]),
            section('Listen for the stem', 'The present forms ‹tengo› and ‹vengo› help you find ‹tenga› and ‹venga›. Learn irregular forms like ‹sea› and ‹vaya› with a phrase that gives them a purpose.', [
                ['Espero que tengas tiempo.', 'I hope you have time.'],
                ['Quiero que venga Ana.', 'I want Ana to come.'],
                ['Espero que sea fácil.', 'I hope it’s easy.'],
                ['Prefiero que vayamos juntos.', 'I’d rather we went together.']
            ])
        ],
        quiz: [
            gap('Ask a friend to speak more slowly. Use the present of ‹hablar› with ‹tú›.', 'Quiero que ___ más despacio.', 'hables', ['hablas','hable'], 'After ‹quiero que› a wish for another person calls for the subjunctive. With ‹tú› use ‹hables›.'),
            gap('React to a friend being here. Use the present of ‹estar› with ‹tú›.', 'Me alegra que ___ aquí.', 'estés', ['estás','esté'], '‹Me alegra que› introduces a reaction. The subjunctive ‹estés› needs a written accent.'),
            gap('Say it’s important that Ana come. Use the present of ‹venir›.', 'Es importante que Ana ___.', 'venga', ['viene','vengas'], 'Use the stem of ‹vengo› and the ending for ‹ella›. The result is ‹venga›.')
        ],
        transfer: task('plans','You’re organizing a rehearsal. Tell a friend it’s important that they arrive at six. Begin with ‹Es importante que›.',
            'Es importante que llegues a las seis.', 'It’s important that you arrive at six.',
            'Check that your friend has the time and knows what to do. In ‹llegues› the u keeps the hard g sound before e. You can also ask them to be here with ‹estés aquí›.')
    },
    {
        id: 'relative_pronouns', title: 'Connecting descriptions', difficulty: 'Intermediate',
        description: 'Identify a person, a place or the object you’ve lost.',
        sections: [
            section('Identify the person or thing', 'Use ‹que› to join a description to a noun. It can stand for the subject of the description or the direct object. Compare who performs the action in each sentence.', [
                ['La mujer que llama es mi hermana.', 'The woman who is calling is my sister.'],
                ['El libro que compré es bueno.', 'The book I bought is good.'],
                ['El tren que llega ahora va al centro.', 'The train arriving now goes downtown.']
            ], 'English can leave out “that” in “the book I bought”. Keep ‹que› in ‹el libro que compré›.'),
            section('Locate the event', 'Use ‹donde› for the place where an event happens. Use ‹que› for the place as a direct object. Compare the relative ‹donde› with the question word ‹dónde›.', [
                ['Este es el barrio donde vivo.', 'This is the neighborhood where I live.'],
                ['Este es el barrio que visito.', 'This is the neighborhood I visit.'],
                ['¿Dónde vives?', 'Where do you live?']
            ]),
            section('Keep the preposition', 'With a person, you can often put ‹quien› or ‹quienes› after a preposition. Keep the preposition that expresses your relationship to the person. The relative word has no written accent.', [
                ['Viajo con Ana.', 'I’m traveling with Ana.'],
                ['Ana es la amiga con quien viajo.', 'Ana is the friend I’m traveling with.'],
                ['Estos son los amigos con quienes trabajo.', 'These are the friends I work with.']
            ], 'Other wordings are possible. For example, ‹la amiga con la que viajo› also works.')
        ],
        quiz: [
            gap('Name the shop where you work. Supply one word meaning “where”.', 'Esta es la tienda ___ trabajo.', 'donde', ['dónde','quien'], 'Here ‹donde› links a place to an action. It is not a question, so there is no written accent.'),
            gap('The film I saw yesterday was terrible. Supply the relative word.', 'La película ___ vi ayer era malísima.', 'que', ['quien','donde'], 'The film is what I saw. Keep ‹que› even when the English translation omits “that”.'),
            gap('Ana is the friend you travel with. Supply the singular form of ‹quienes›.', 'Ana es la amiga con ___ viajo.', 'quien', ['quienes','quién'], 'After ‹con›, use the unaccented singular ‹quien› for one person.'),
            gap('The train that arrives now goes downtown. Supply the relative word.', 'El tren ___ llega ahora va al centro.', 'que', ['donde','quien'], 'The train is what arrives. Here ‹que› functions as the subject of ‹llega›.')
        ],
        transfer: task('lost','At lost property, identify a red bag. In one sentence, say that the bag you lost yesterday is red.',
            'La bolsa que perdí ayer es roja.', 'The bag I lost yesterday is red.',
            'Can someone identify the missing bag? The example links the description with ‹que›. The adjective ‹roja› agrees with ‹bolsa›.')
    }
];
