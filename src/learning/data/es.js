// Latin American Spanish. Use tú with friends and usted in formal exchanges.
export const spanish = [
{
    id: 'bakery', level: 'A1', title: 'At the bakery', goal: 'Order breakfast and ask the price.',
    words: [['el pan', 'bread'], ['la leche', 'milk'], ['el café', 'coffee'], ['el bolillo', 'Mexican bread roll'], ['la mantequilla', 'butter'], ['la manzana', 'apple']],
    lines: [['Quisiera un bolillo.', 'I would like a bread roll.', 'Me gustaría un bolillo.'], ['¿Cuánto cuesta este pan?', 'How much does this bread cost?', '¿Este pan cuánto cuesta?']],
    verb: ['Nosotros ___ dos cafés.', 'pedir', 'pedimos', 'The present stem stays ped- with nosotros.'],
    grammar: ['Una manzana y ___ bolillo, por favor.', 'Complete the order.', 'un', 'una', 'unos', 'Bolillo is masculine and singular.'],
    fix: ['Quiero un manzana.', 'Quiero una manzana.', 'Manzana is feminine. Use una.'],
    listen: ['¡Dos cafés y un té para la mesa tres!', 'What is going to table three?', 'Two coffees and a tea', 'Three teas', 'A coffee and two teas', 'Dos cafés means two coffees. Tres identifies the table.'],
    read: ['La panadería abre a las siete. Los domingos abre a las nueve.', 'When can you shop on Sunday?', 'From 9 am', 'From 7 am', 'Only in the evening', 'Los domingos signals an exception.'],
    talk: [
        ['Buenos días, ¿qué le doy?', 'Ask for two rolls.', 'Dos bolillos, por favor.', 'Dos cafés, gracias.', 'Un bolillo, gracias.', 'The noun and number both matter.'],
        ['¿Algo más?', 'Politely finish the order.', 'Eso es todo, gracias.', 'También una manzana.', 'Otro bolillo.', 'Eso es todo closes the order. También adds something.']
    ],
    story: ['Son las ocho. Tienes hambre. Quedan un bolillo y una manzana.',
        ['Tomar la manzana', 'La manzana es verde. La compartes con Ana.', 'What did you do?', 'Shared the apple', 'Bought two apples', 'Compartir means to share.'],
        ['Elegir el bolillo', '¡Todavía está caliente! Lo comes en el parque.', 'Where did you eat?', 'In the park', 'Inside the bakery', 'En el parque gives the location.']]
},
{
    id: 'meet', level: 'A1', title: 'Meet a neighbour', goal: 'Say hello, give a name and make introductions.',
    words: [['hola', 'hello'], ['gracias', 'thank you'], ['la vecina', 'neighbour (woman)'], ['el nombre', 'name'], ['la calle', 'street'], ['hasta mañana', 'see you tomorrow']],
    lines: [['Me llamo Luz.', 'My name is Luz.', 'Mi nombre es Luz.', 'Soy Luz.'], ['Vivo en esta calle.', 'I live on this street.', 'Yo vivo en esta calle.']],
    verb: ['¿Tú ___ aquí?', 'vivir', 'vives', 'Regular -ir verbs take -es with tú in the present.'],
    grammar: ['___ amiga se llama Nina.', 'Say “my friend”.', 'Mi', 'Mis', 'Me', 'Use mi before a singular noun.'],
    fix: ['Soy ocho años.', 'Tengo ocho años.', 'Spanish expresses age with tener.'],
    listen: ['Me llamo Leo. Esta es mi hermana Emma.', 'Who is Emma?', 'Leo’s sister', 'Leo’s mother', 'Leo’s teacher', 'Mi hermana means my sister.'],
    read: ['¡Hola! Soy Lina. Soy de Puebla y vivo en Oaxaca.', 'Where does Lina live now?', 'Oaxaca', 'Puebla', 'Lima', 'Soy de gives the origin. Vivo en gives the home city.'],
    talk: [
        ['Hola, soy Julio. ¿Y tú?', 'Introduce yourself as Sam.', 'Me llamo Sam.', 'Se llama Sam.', 'Te llamas Sam.', 'Me refers to the speaker.'],
        ['¿También vives aquí?', 'Confirm that you live next door.', 'Sí, justo al lado.', 'No, muy lejos.', 'No, en Lima.', 'Justo al lado means right next door.']
    ],
    story: ['Un vecino nuevo, Pablo, llega con su perro. Te saluda.',
        ['Preguntar el nombre del perro', 'Pablo sonríe. «Se llama Max».', 'Who is Max?', 'The dog', 'The neighbour', 'You asked about the dog.'],
        ['Presentar a tu familia', '«Esta es mi mamá y este es mi hermano». Pablo los saluda.', 'Who did you introduce?', 'Mother and brother', 'Father and sister', 'Mamá and hermano name family members.']]
},
];
