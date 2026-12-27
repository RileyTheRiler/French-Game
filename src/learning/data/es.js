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
{
    id: 'directions', level: 'A1', title: 'Find the park', goal: 'Ask where something is and follow a short route.',
    words: [['el parque', 'park'], ['la plaza', 'square'], ['a la derecha', 'to the right'], ['a la izquierda', 'to the left'], ['todo recto', 'straight ahead'], ['el puente', 'bridge']],
    lines: [['¿Dónde está el parque?', 'Where is the park?', '¿Dónde queda el parque?'], ['Gire a la izquierda.', 'Turn left. (formal)', 'Dé vuelta a la izquierda.']],
    verb: ['Yo ___ al parque.', 'ir (present)', 'voy', 'The form of ir with yo is voy.'],
    grammar: ['El parque está cerca ___ puente.', 'Say “near the bridge”.', 'del', 'de el', 'de la', 'De and el contract to del.'],
    fix: ['Voy a el parque.', 'Voy al parque.', 'A and el become al.'],
    listen: ['Siga recto. El parque está a la derecha, después del puente.', 'Where is the park?', 'On the right past the bridge', 'Before the bridge', 'On the left past the bridge', 'Después means after and a la derecha means on the right.'],
    read: ['En la plaza hay un café y una escuela. El parque está detrás de la escuela.', 'What is behind the school?', 'A park', 'A café', 'A bridge', 'Detrás de locates something behind a landmark.'],
    talk: [
        ['Buenos días, ¿le puedo ayudar?', 'Ask where the square is.', '¿Dónde está la plaza?', '¿Dónde está el parque?', '¿Qué hora es?', 'Plaza here means a public square.'],
        ['A la izquierda, después del puente.', 'Check that you turn left.', '¿A la izquierda, verdad?', '¿A la derecha, verdad?', '¿Todo recto?', 'Repeating the direction as a question helps confirm it.']
    ],
    story: ['Estás en el puente. A la derecha hay un jardín. A la izquierda hay un café.',
        ['Ir a la derecha', 'Entras en el jardín. Ves una flor roja.', 'What colour is the flower?', 'Red', 'Yellow', 'Roja means red.'],
        ['Ir a la izquierda', 'Entras en el café. Tu amigo está junto a la ventana.', 'Where is your friend?', 'By the window', 'In the garden', 'Ventana means window.']]
},
{
    id: 'time', level: 'A1', title: 'Make a date', goal: 'Tell the time and agree on a meeting place.',
    words: [['hoy', 'today'], ['mañana', 'tomorrow'], ['el mediodía', 'noon'], ['la mañana', 'morning'], ['la tarde', 'afternoon'], ['sábado', 'Saturday']],
    lines: [['¿Qué hora es?', 'What time is it?'], ['Nos vemos mañana a las cinco.', 'See you tomorrow at five.']],
    verb: ['¿Usted ___ libre el sábado?', 'estar (present)', 'está', 'Usted takes a third-person verb. Está has a final accent.'],
    grammar: ['Es ___ una.', 'Say it is one o’clock.', 'la', 'las', 'los', 'Use singular la for one o’clock.'],
    fix: ['Es las dos.', 'Son las dos.', 'For two or more, use son las.'],
    listen: ['Nos vemos en la estación a las diez, no a las once.', 'When is the meeting?', 'At ten', 'At eleven', 'At twelve', 'No rules out eleven.'],
    read: ['Mensaje de Ana. «Estoy libre el viernes por la noche. El sábado trabajo».', 'When is she free?', 'Friday night', 'Saturday morning', 'Sunday at noon', 'Viernes por la noche means Friday night.'],
    talk: [
        ['¿Estás libre mañana?', 'Say yes and ask what time.', 'Sí, ¿a qué hora?', 'No, lo siento.', '¿Dónde está el autobús?', 'Use a qué hora to ask when an event happens.'],
        ['Al mediodía. ¿Frente al café?', 'Confirm the plan.', 'De acuerdo, al mediodía frente al café.', 'A las dos en el parque.', 'Mañana no.', 'Echoing the time and place confirms both details.']
    ],
    story: ['Es sábado. Tienes una cita al mediodía. Son las once.',
        ['Salir ahora', 'Llegas a las once y media. Tienes treinta minutos.', 'How long do you have?', 'Half an hour', 'An hour', 'Y media adds half an hour.'],
        ['Esperar en casa', 'Sales al mediodía. Llegas a las doce y cuarto.', 'How late are you?', 'Fifteen minutes', 'Five minutes', 'Un cuarto is a quarter of an hour.']]
},
{
    id: 'market', level: 'A2', title: 'At the market', goal: 'Ask for quantities, compare prices and pay.',
    words: [['la fresa', 'strawberry'], ['la pera', 'pear'], ['la canasta', 'basket'], ['medio kilo', 'half a kilo'], ['el cambio', 'change (money)'], ['el vendedor', 'seller (man)']],
    lines: [['Me llevo un kilo de peras.', 'I’ll take a kilo of pears.', 'Voy a llevarme un kilo de peras.'], ['¿Puedo pagar con tarjeta?', 'Can I pay by card?', '¿Se puede pagar con tarjeta?']],
    verb: ['Ayer ustedes ___ tres kilos de manzanas.', 'comprar (preterite)', 'compraron', 'Regular -ar verbs take -aron with ustedes in the preterite.'],
    grammar: ['Quiero un kilo ___ fresas.', 'Complete the quantity.', 'de', 'del', 'las', 'Use de to link a measure and the product.'],
    fix: ['Estas peras son muy bueno.', 'Estas peras son muy buenas.', 'Peras is feminine plural, so use buenas.'],
    listen: ['Las manzanas cuestan treinta pesos el kilo. Las peras cuestan diez pesos más.', 'Which fruit costs more?', 'Pears', 'Apples', 'They cost the same', 'Más adds ten pesos to the price of the apples.'],
    read: ['Mercado del sábado. Traiga su canasta. A partir de diez kilos, la entrega es gratis.', 'Who gets free delivery?', 'Anyone buying ten kilos or more', 'Everyone on Saturdays', 'Only those who bring baskets', 'A partir de includes ten kilos.'],
    talk: [
        ['¿Cuántas fresas quiere?', 'Ask for half a kilo.', 'Medio kilo, por favor.', 'Dos kilos, gracias.', 'Solo una pera.', 'Medio halves the unit.'],
        ['¿Algo más?', 'Add two pears to your order.', 'Sí, dos peras también.', 'Eso es todo.', 'Sin peras, gracias.', 'También adds another item.']
    ],
    story: ['Te queda suficiente dinero para jugo o fresas. El vendedor espera.',
        ['Comprar el jugo', 'La botella es de vidrio. Si la devuelves, te regresan algo de dinero.', 'How can you get money back?', 'Return the bottle', 'Ask for a bag', 'La refers to the bottle you can return.'],
        ['Elegir las fresas', 'Ya están muy maduras. El vendedor te recomienda comerlas esta noche.', 'When should you eat them?', 'This evening', 'Next week', 'Maduras means ripe. Esta noche is tonight.']]
},
{
    id: 'pharmacy', level: 'A2', title: 'Find a pharmacy', goal: 'Describe a problem and ask about opening hours.',
    words: [['la farmacia', 'pharmacy'], ['la cabeza', 'head'], ['la garganta', 'throat'], ['la fiebre', 'fever'], ['una cita', 'an appointment'], ['el médico', 'doctor', 'la médica', 'la doctora', 'el doctor']],
    lines: [['Me duele la cabeza.', 'I have a headache.', 'Tengo dolor de cabeza.'], ['¿Sigue abierta la farmacia?', 'Is the pharmacy still open?', '¿La farmacia sigue abierta?', '¿Todavía está abierta la farmacia?']],
    verb: ['Me ___ los ojos.', 'doler (present)', 'duelen', 'The subject los ojos is plural. Doler changes o to ue here.'],
    grammar: ['Me duele ___ espalda.', 'Say your back hurts.', 'la', 'el', 'las', 'Use a definite article with a body part in this construction.'],
    fix: ['La farmacia está cerrado.', 'La farmacia está cerrada.', 'Farmacia is feminine, so use cerrada.'],
    listen: ['La farmacia del centro está cerrada. La de la estación abre hasta las ocho de la noche.', 'Which pharmacy is available?', 'The one at the station', 'The one downtown', 'Neither one', 'La de la estación stands for the pharmacy at the station.'],
    read: ['Consultorio. Por la mañana atendemos con cita. De dos a cuatro de la tarde, sin cita.', 'When can you visit without booking?', 'From 2 to 4 pm', 'Any morning', 'After 6 pm', 'Sin means without.'],
    talk: [
        ['¿Qué le pasa?', 'Say that your throat hurts.', 'Me duele la garganta.', 'Me duele el pie.', 'Tengo hambre.', 'Garganta names the throat.'],
        ['¿Desde cuándo?', 'Say it started yesterday.', 'Desde ayer.', 'Mañana por la mañana.', 'Dentro de una semana.', 'Desde marks the starting point.']
    ],
    story: ['Buscas una farmacia abierta el domingo. Tienes el número de la farmacia y un mapa.',
        ['Llamar por teléfono', 'Una grabación da otra dirección cerca del hospital. La anotas.', 'What do you write down?', 'An address', 'A price', 'Dirección is where you need to go.'],
        ['Mirar el mapa', 'El mapa señala dos farmacias, pero no indica los horarios.', 'What are you still missing?', 'Opening hours', 'The number of pharmacies', 'Pero introduces the missing information.']]
},
{
    id: 'hotel', level: 'A2', title: 'Check in at a hotel', goal: 'Confirm a booking and ask for a different room.',
    words: [['la habitación', 'room (hotel)', 'el cuarto'], ['la llave', 'key'], ['el ascensor', 'lift (elevator)', 'el elevador'], ['la cama', 'bed'], ['el piso', 'floor (level)'], ['la noche', 'night']],
    lines: [['Tengo una reserva para dos noches.', 'I have a reservation for two nights.', 'Tengo una reservación para dos noches.', 'Tengo una reserva de dos noches.'], ['¿Está incluido el desayuno?', 'Is breakfast included?', '¿El desayuno está incluido?', '¿Incluye el desayuno?']],
    verb: ['Anoche Clara ___ al hotel.', 'llegar (preterite)', 'llegó', 'Third-person singular preterite of llegar is llegó.'],
    grammar: ['Es una habitación ___ da a la calle.', 'Link the room to what it overlooks.', 'que', 'quien', 'cuya', 'Que is the subject of da in this relative clause.'],
    fix: ['Las habitaciones son tranquila.', 'Las habitaciones son tranquilas.', 'Use a feminine plural adjective with habitaciones.'],
    listen: ['Su habitación está en el segundo piso, frente al ascensor. Aquí tiene la llave.', 'How do you find your room?', 'Opposite the lift', 'Beside reception', 'Past the restaurant', 'Frente a means opposite.'],
    read: ['Deje la habitación antes de las once. Puede dejar su equipaje en recepción hasta esta noche.', 'What can stay after checkout?', 'Your luggage', 'Your room key for another night', 'Your breakfast tray', 'Dejar su equipaje means leave your luggage.'],
    talk: [
        ['¿Le gusta la habitación?', 'Explain that it is too noisy.', 'Es demasiado ruidosa.', 'Es muy tranquila.', 'Me gusta la vista.', 'Demasiado signals excess.'],
        ['Tengo una habitación que da al patio. ¿Le parece bien?', 'Accept and request the key.', 'Sí, gracias. ¿Me da la llave?', 'No, prefiero la calle.', 'Me voy esta noche.', '¿Me da…? is a common request.']
    ],
    story: ['Tu tren sale al mediodía. El hotel te ofrece un desayuno o una canasta para llevar.',
        ['Comer en el hotel', 'Comes sin prisa. Sales del hotel a las once y media.', 'How much time remains?', 'Thirty minutes', 'Ninety minutes', 'The train leaves half an hour after you leave.'],
        ['Llevarte la canasta', 'Llegas temprano. En el andén abres la canasta y encuentras fruta.', 'Where do you open it?', 'On the platform', 'At reception', 'Un andén is a station platform.']]
},
{
    id: 'return', level: 'A2', title: 'Return a purchase', goal: 'Describe a fault and ask for an exchange.',
    words: [['el recibo', 'receipt'], ['la talla', 'clothing size'], ['la camisa', 'shirt'], ['el botón', 'button'], ['cambiar', 'to exchange'], ['demasiado pequeño', 'too small (masculine)']],
    lines: [['Quisiera cambiar esta camisa.', 'I would like to exchange this shirt.', 'Me gustaría cambiar esta camisa.'], ['¿Tiene una talla más grande?', 'Do you have a larger size?', '¿Tiene una talla mayor?']],
    verb: ['Yo ___ esta camisa ayer.', 'comprar (preterite)', 'compré', 'The accent distinguishes compré from compre.'],
    grammar: ['Voy a devolver___ a la tienda.', 'Replace “the shirt” with a direct object pronoun.', 'la', 'lo', 'las', 'Attach la to the infinitive devolver to form devolverla.'],
    fix: ['Esta camisa es demasiado grandes.', 'Esta camisa es demasiado grande.', 'The adjective is singular because the noun is singular.'],
    listen: ['Podemos ofrecerle un cambio, pero no podemos devolverle el dinero sin el recibo.', 'You have no receipt. What can you do?', 'Exchange the item', 'Get a refund', 'Get a cash bonus', 'Sin el recibo rules out a refund.'],
    read: ['Cambios en un plazo de quince días. Conserve la etiqueta. No se aceptan artículos en oferta.', 'What is excluded?', 'Discounted items', 'Items with labels', 'Items bought yesterday', 'En oferta means on sale.'],
    talk: [
        ['¿Cuál es el problema?', 'Explain a button is missing.', 'Falta un botón.', 'Me gusta el color.', 'Tiene dos bolsillos.', 'Falta identifies a missing item.'],
        ['¿Quiere el mismo color?', 'Request blue instead.', 'No, prefiero el azul.', 'Sí, el mismo.', 'No, el verde.', 'Prefiero introduces your preferred option.']
    ],
    story: ['Puedes elegir otra camisa o pedir un vale. Te queda poco tiempo.',
        ['Probarte otra camisa', 'La talla es correcta, pero la manga derecha es demasiado corta.', 'What is wrong now?', 'One sleeve is short', 'The shirt is dirty', 'Manga means sleeve.'],
        ['Aceptar el vale', 'El vale es válido durante tres meses solo en esta tienda.', 'Where can you use it?', 'In this shop alone', 'In any branch', 'Solo limits the place.']]
},
];
