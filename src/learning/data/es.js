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
{
    id: 'train', level: 'B1', title: 'Missed connection', goal: 'Explain a delay, request an alternative and confirm a change.',
    words: [['el andén', 'train platform'], ['la conexión', 'connection (train)'], ['el retraso', 'delay'], ['la taquilla', 'ticket counter'], ['el boleto', 'train ticket', 'el billete'], ['cancelar', 'to cancel']],
    lines: [['Perdí mi conexión.', 'I missed my connection.', 'Perdí la conexión.'], ['¿A qué hora sale el próximo tren?', 'What time does the next train leave?', '¿A qué hora sale el siguiente tren?']],
    verb: ['Cuando llegué, el tren ya ___.', 'salir (pluperfect)', 'había salido', 'Use imperfect haber with the participle to locate the departure before arrival.'],
    grammar: ['Si el tren llega a tiempo, ___ la conexión.', 'Predict the result with a future form.', 'alcanzaremos', 'alcanzaríamos', 'alcanzamos', 'The condition uses the present. The prediction can use the future.'],
    fix: ['Yo he llegué demasiado tarde.', 'He llegado demasiado tarde.', 'Use a participle after he or use the simple past on its own.', 'Yo he llegado demasiado tarde.', 'Llegué demasiado tarde.', 'Yo llegué demasiado tarde.'],
    listen: ['Atención, el tren de las tres con destino a Puebla saldrá hoy del andén ocho en lugar del andén tres.', 'Which platform should you go to?', 'Platform eight', 'Platform three', 'Platform fifteen', 'En lugar de introduces the platform that has been replaced.'],
    read: ['Si el retraso supera los treinta minutos, su boleto sigue siendo válido en el siguiente tren sin reserva. Para los demás trenes, acuda a la taquilla.', 'Your train is 40 minutes late. What can you do directly?', 'Take the next service without a reservation', 'Take any train this week', 'Claim a cash refund', 'The delay qualifies, but the rule only covers the next service without a reservation.'],
    talk: [
        ['¿Qué pasó?', 'Explain that a delay made you miss the train.', 'Mi autobús se retrasó, así que perdí el tren.', 'Perdí mi bolsa en el tren.', 'Decidí venir mañana.', 'Así que links the cause to the consequence.'],
        ['Le puedo ofrecer una salida a las cinco de la tarde, con un transbordo.', 'Ask whether there is a direct option.', '¿Hay algún tren directo?', '¿Puedo bajar aquí?', '¿Dónde está mi asiento?', 'A direct journey avoids changing trains.']
    ],
    story: ['Tienes que reunirte con tus amigos antes del concierto. Han cancelado el tren. Va a salir un autobús, pero hace varias paradas.',
        ['Tomar el autobús', 'A pesar de las paradas, llegas cinco minutos antes del inicio. Tus amigos te esperan frente a la sala.', 'Did you miss the opening?', 'No, you arrived just in time', 'Yes, by five minutes', 'A pesar de marks an obstacle which did not prevent arrival.'],
        ['Buscar otra ruta', 'Un tren con transbordo te permite llegar en el intermedio. Entras para la segunda parte.', 'How much did you miss?', 'The first part', 'The entire concert', 'El intermedio is the interval.']]
},
{
    id: 'plans', level: 'B1', title: 'Reschedule an outing', goal: 'Decline an invitation tactfully and suggest another plan.',
    words: [['posponer', 'to postpone', 'aplazar'], ['impedir', 'to prevent'], ['disponible', 'available'], ['una salida', 'an outing'], ['la función', 'screening (film)'], ['avisar', 'to let someone know in advance']],
    lines: [['No podré ir esta noche.', 'I won’t be able to come tonight.', 'No voy a poder ir esta noche.', 'Esta noche no podré ir.'], ['¿Y si vamos mañana?', 'What if we went tomorrow?', '¿Qué tal si vamos mañana?']],
    verb: ['Mañana ustedes ___ venir más temprano.', 'poder (simple future)', 'podrán', 'Use the irregular future stem podr- with -án.'],
    grammar: ['___ pudiera elegir, iría a la función de las ocho.', 'Introduce a hypothetical condition.', 'Si', 'Cuando', 'Por eso', 'Si plus an imperfect subjunctive sets up the hypothetical choice.'],
    fix: ['Si tendría tiempo, iría.', 'Si tuviera tiempo, iría.', 'Use an imperfect subjunctive after conditional si.', 'Si tuviese tiempo, iría.'],
    listen: ['Habíamos quedado el viernes, pero tengo que cuidar a mi hermano. ¿Te parece el sábado? Si no, queda el domingo por la mañana.', 'What is the first alternative?', 'Saturday', 'Friday evening', 'Sunday morning', 'Si no introduces the backup plan.'],
    read: ['La película empieza a las siete de la tarde. Las entradas reservadas vuelven a ponerse a la venta diez minutos antes de la función. Recojan sus boletos a tiempo.', 'Which arrival time protects your booking?', '6.45 pm', '6.55 pm', '7.00 pm', 'The booking can be released at 6.50 pm.'],
    talk: [
        ['¿Vienes al cine esta noche?', 'Decline and explain you have to study.', 'Me encantaría, pero tengo que estudiar.', 'Sí, compro las entradas.', 'No me caen bien tus amigos.', 'An expression of interest softens the refusal.'],
        ['¡Qué lástima! ¿Cuándo nos vemos, entonces?', 'Offer a specific alternative.', 'Te propongo el sábado a las seis.', 'Ya veremos.', 'No tengo idea.', 'A day and a time let your friend make a decision.']
    ],
    story: ['Una amiga te acaba de enviar dos entradas para esta noche. Sin embargo, le prometiste a tu primo ayudarlo con la mudanza.',
        ['Proponerle salir mañana', 'No puede cambiar las entradas. Deciden reunirse para almorzar al día siguiente.', 'What changes?', 'Both the day and the activity', 'Only the seats', 'Al día siguiente and almorzar specify a different day and activity.'],
        ['Llamar a tu primo', 'Ya ha trasladado todo. Solo te pide que lo ayudes a ordenar el sábado. Así que puedes salir esta noche.', 'Why can you go out?', 'Your cousin needs help later', 'Your friend cancelled', 'Solo limits what help is needed.']]
},
{
    id: 'lost', level: 'B1', title: 'Lost and found', goal: 'Give an identifying description and arrange collection.',
    words: [['los objetos perdidos', 'lost and found'], ['el cierre', 'zipper', 'la cremallera'], ['la cartera', 'wallet'], ['de cuero', 'made of leather', 'de piel'], ['el bolsillo', 'pocket'], ['recoger', 'to collect or get back', 'recuperar']],
    lines: [['Dejé mi bolsa en el autobús.', 'I left my bag on the bus.', 'Olvidé mi bolsa en el autobús.', 'Dejé mi bolso en el autobús.'], ['¿Cuándo puedo pasar a recogerla?', 'When can I come and collect it? (the bag)', '¿Cuándo puedo venir a recogerla?', '¿Cuándo puedo pasar a recogerlo?']],
    verb: ['De pequeño, yo ___ las llaves a menudo.', 'perder (imperfect)', 'perdía', 'The regular imperfect of perder uses -ía with yo.'],
    grammar: ['La bolsa ___ olvidé es azul.', 'Use a relative pronoun for the object.', 'que', 'quien', 'donde', 'Que refers to the bag, the direct object of olvidé.'],
    fix: ['Busco la chaqueta que he perdida.', 'Busco la chaqueta que he perdido.', 'A participle after haber stays unchanged.'],
    listen: ['Encontré una bolsa negra en la banca frente a la estación. Dentro había una bufanda roja, pero no había cartera.', 'Which item was inside?', 'A red scarf', 'A wallet', 'A train ticket', 'Dentro introduces the contents.'],
    read: ['Para recoger un objeto, presente una identificación y describa algún detalle que solo usted conozca. Los objetos no reclamados se guardan durante tres meses.', 'What must you provide besides identification?', 'A detail known only to you', 'Three months of receipts', 'Another lost object', 'Solo restricts the detail to the owner.'],
    talk: [
        ['¿Puede describir esa bolsa?', 'Describe a small brown leather bag.', 'Es pequeña, de color café y de cuero.', 'Es negra y de tela.', 'Es una maleta grande.', 'De cuero gives the material. The colour café means brown here.'],
        ['¿Qué había en el bolsillo?', 'Mention a photo of your dog.', 'Había una foto de mi perro.', 'Tengo un perro en casa.', 'No guardé nada ahí.', 'The staff need an identifying object in the pocket.']
    ],
    story: ['Dejaste la cartera en una terraza. Puedes llamar al café o volver en persona.',
        ['Llamar al café', 'La mesera la ha apartado. La guardará hasta que cierren a las siete de la tarde.', 'What should you do?', 'Collect it before closing', 'Wait until next month', 'Apartar means to put aside.'],
        ['Volver en persona', 'El mesero te explica que un cliente se la entregó a la policía. Te indica cómo llegar a la comisaría.', 'Where should you go next?', 'The police station', 'The train station', 'Comisaría refers to a police station.']]
},
{
    id: 'restaurant', level: 'B1', title: 'Explain a dietary need', goal: 'Clarify ingredients and request a suitable alternative.',
    words: [['los frutos de cáscara', 'tree nuts', 'los frutos secos'], ['la salsa', 'sauce'], ['los ingredientes', 'ingredients'], ['una alergia', 'an allergy'], ['sustituir', 'to replace', 'reemplazar'], ['aparte', 'on the side']],
    lines: [['Tengo alergia a las nueces.', 'I’m allergic to walnuts.', 'Soy alérgico a las nueces.', 'Soy alérgica a las nueces.'], ['¿Podría revisar los ingredientes?', 'Could you check the ingredients?', '¿Podría comprobar los ingredientes?', '¿Podría verificar los ingredientes?']],
    verb: ['Me ___ saber si este plato lleva leche.', 'gustar (conditional)', 'gustaría', 'Me gustaría is a courteous way to ask.'],
    grammar: ['Este postre se prepara ___ leche.', 'Say the dessert is made without milk.', 'sin', 'desde', 'hacia', 'Sin expresses absence.'],
    fix: ['Soy alérgico las nueces.', 'Soy alérgico a las nueces.', 'Alérgico is followed by a before the allergen.', 'Soy alérgica a las nueces.'],
    listen: ['La sopa no lleva leche. En cambio, el pan que la acompaña sí lleva.', 'What contains milk according to the speaker?', 'The bread', 'The soup', 'Both items', 'Sí lleva refers back to milk and affirms its presence.'],
    read: ['En el menú, una hoja indica los platos vegetarianos. Si tiene dudas sobre alérgenos, pregunte al personal. Las recetas varían según los productos disponibles.', 'What does the leaf establish?', 'The dish is vegetarian', 'The dish contains no allergens', 'The ingredients never change', 'The menu gives the symbol a specific meaning. It makes no broader safety promise.'],
    talk: [
        ['¿Le apetece una ensalada con nueces?', 'Decline and mention the allergy.', 'No, gracias. Soy alérgica a las nueces.', 'Con gusto, me encantan las nueces.', 'Voy a pedir dos ensaladas.', 'State the allergy explicitly so the server can respond.'],
        ['Voy a preguntar en la cocina. ¿Algo más?', 'Ask what is in the dressing.', '¿Qué lleva el aderezo?', '¿Dónde está la cocina?', '¿Cuánto cuesta el menú?', 'Aderezo is the dressing.']
    ],
    story: ['Organizas una cena con amigos. Uno de ellos no come carne. El menú del grupo ya está decidido.',
        ['Escribir al restaurante', 'El chef ofrece un plato de verduras al mismo precio, a condición de que lo pidas el día anterior.', 'What is the condition?', 'Order the day before', 'Pay a supplement', 'El día anterior means the previous day.'],
        ['Llamar a tu amigo', 'Aclara que sí come pescado. El restaurante ya ofrece esa opción sin costo adicional.', 'What has become possible?', 'An existing fish option', 'Only a more expensive dish', 'Sin costo adicional means at no extra cost.']]
},
{
    id: 'project', level: 'B2', title: 'A project under pressure', goal: 'Negotiate a deadline and make a conditional commitment.',
    words: [['el plazo', 'deadline'], ['el presupuesto', 'cost estimate', 'la cotización'], ['la maqueta', 'mock-up'], ['el entregable', 'deliverable'], ['tener en cuenta', 'to take into account'], ['repartir', 'to distribute', 'distribuir']],
    lines: [['Habría que revisar el calendario.', 'We should review the schedule.', 'Habría que revisar el cronograma.'], ['Siempre que se apruebe el presupuesto.', 'Provided the budget is approved.', 'A condición de que se apruebe el presupuesto.', 'Siempre que el presupuesto sea aprobado.']],
    verb: ['Es fundamental que ___ listos el viernes.', 'estar (present subjunctive, nosotros)', 'estemos', 'The impersonal judgement triggers the subjunctive and nosotros takes estemos.'],
    grammar: ['Cumpliremos el plazo ___ aprueben la maqueta esta noche.', 'Set an explicit condition using “provided that”.', 'siempre que', 'porque', 'puesto que', 'Siempre que introduces a condition here and takes a subjunctive.'],
    fix: ['Hace falta que ustedes hacen una elección.', 'Hace falta que ustedes hagan una elección.', 'Use the subjunctive hagan to express a requirement.', 'Hace falta que hagan una elección.'],
    listen: ['No digo que sea imposible terminar el viernes. Ahora bien, sin refuerzos a partir de mañana, no me comprometería con esa fecha.', 'What is the speaker willing to do?', 'Consider Friday if extra staff arrive', 'Promise Friday regardless of staffing', 'Rule out Friday even with extra help', 'The opening leaves Friday possible. The reservation concerns staffing and commitment.'],
    read: ['El presupuesto incluye dos rondas de cambios. Toda solicitud adicional se cotizará por separado. La entrega dependerá de que se reciban los elementos gráficos definitivos.', 'A client asks for a third revision. What follows?', 'It requires a separate estimate', 'It automatically postpones delivery by a week', 'It falls within the agreed price', 'The price rule applies to extra requests. The delivery clause is a separate condition.'],
    talk: [
        ['¿Pueden entregarlo todo el jueves?', 'Offer a partial delivery with a firm date for the rest.', 'La maqueta el jueves y el expediente completo el lunes. ¿Le parece?', 'Haremos todo lo posible.', 'No garantizo ninguna fecha.', 'The concrete split gives the client something to agree to.'],
        ['El lunes es tarde. ¿Y si reducimos el número de páginas?', 'Agree on condition that the brief is amended today.', 'De acuerdo, siempre que revisemos hoy las especificaciones.', 'Preferiría añadir dos páginas.', 'El documento actual me parece bien tal como está.', 'A condition makes clear what must change before you can agree.']
    ],
    story: ['La imprenta advierte que el archivo podría pesar demasiado. El equipo de marketing insiste en la calidad de las fotos. Falta una hora para el envío.',
        ['Probar una compresión ligera', 'La prueba se ve nítida en pantalla, pero en papel se pierden las sombras. Descartas esa versión.', 'What drove the decision?', 'Loss of detail in print', 'Poor screen resolution', 'The printed result overrides the promising screen test.'],
        ['Pedir otra vía de envío', 'La imprenta acepta un enlace seguro. Se envía la versión original a costa de un ligero retraso.', 'What was traded for quality?', 'A little time', 'Access to the original', 'A costa de signals the cost of the solution.']]
},
{
    id: 'debate', level: 'B2', title: 'Rethink the commute', goal: 'Compare competing proposals and qualify an argument.',
    words: [['el trayecto', 'commute or journey'], ['la ciclovía', 'cycle lane', 'el carril bici'], ['los embotellamientos', 'traffic jams', 'los atascos'], ['las afueras', 'suburbs'], ['reducir', 'to reduce'], ['en cambio', 'on the other hand', 'por otro lado']],
    lines: [['Entiendo su punto de vista.', 'I understand your point of view. (formal)', 'Comprendo su punto de vista.'], ['Quedan por medir los efectos.', 'The effects still need to be measured.', 'Falta medir los efectos.']],
    verb: ['Si la ciudad invirtiera más, los trayectos ___ más cortos.', 'ser (conditional)', 'serían', 'The unreal present condition invites a conditional result.'],
    grammar: ['___ los autobuses sean más frecuentes, los trayectos siguen siendo largos.', 'Concede an improvement before stating a drawback.', 'Aunque', 'Ya que', 'Para que', 'Aunque with the subjunctive presents the improvement as insufficient to change the conclusion.'],
    fix: ['Esta medida permite de reducir los atascos.', 'Esta medida permite reducir los atascos.', 'Permitir takes a direct infinitive here.'],
    listen: ['Es cierto que construir el tranvía cuesta mucho. Aun así, habría que comparar ese costo con el mantenimiento de las carreteras durante veinte años.', 'What does the speaker want the audience to do?', 'Use a longer comparison period', 'Ignore maintenance altogether', 'Accept that road construction is cheaper', 'The concession acknowledges construction costs before widening the time frame.'],
    read: ['Al cabo de tres meses, los comerciantes señalan que ha disminuido el tránsito de coches. Las ventas se mantienen estables. El ayuntamiento evita atribuir el resultado exclusivamente a la remodelación de la calle.', 'Which conclusion is supported?', 'Sales held up while car traffic fell', 'The project caused a rise in sales', 'The council proved the redesign had no effect', 'The observations describe a pattern. The council leaves causality open.'],
    talk: [
        ['Eliminemos todos los lugares de estacionamiento frente al taller.', 'Raise an accessibility concern without rejecting the whole proposal.', 'La idea tiene sentido, pero ¿cómo garantizamos el acceso a las personas con movilidad reducida?', 'Tiene razón, quitémoslos todos.', 'Este proyecto es absurdo de principio a fin.', 'An acknowledgement followed by a precise question keeps discussion open.'],
        ['¿Y si reservamos dos lugares junto a la entrada?', 'Suggest testing the compromise before deciding.', 'Probemos un mes antes de decidir.', 'Decidamos de una vez por todas.', 'No hay nada que probar.', 'A time-limited trial creates a point for reassessment.']
    ],
    story: ['Tienes presupuesto para probar un servicio de transporte gratuito o un estacionamiento cubierto para bicicletas. El consejo pide resultados medibles.',
        ['Probar el transporte gratuito', 'Atrae sobre todo a quienes venían a pie. El número de coches apenas varía.', 'Which aim remains unmet?', 'Reducing car traffic', 'Attracting passengers', 'Apenas expresses very little change.'],
        ['Instalar el estacionamiento cubierto', 'Está lleno desde las ocho. A falta de datos previos, no se sabe cuántos ciclistas han dejado el coche.', 'What is missing?', 'A baseline for comparison', 'Evidence that the shelter is used', 'A falta de introduces the missing evidence.']]
},
{
    id: 'housing', level: 'B2', title: 'A repair in a shared flat', goal: 'Report a recurring fault and distinguish a promise from an estimate.',
    words: [['la fuga', 'leak'], ['el propietario', 'landlord', 'el arrendador'], ['la renta', 'rent', 'el alquiler'], ['el daño', 'damage (one instance)'], ['el plomero', 'plumber (man)', 'el fontanero'], ['por escrito', 'in writing']],
    lines: [['La fuga volvió a empezar anoche.', 'The leak started again last night.', 'La fuga reapareció anoche.', 'Anoche volvió la fuga.'], ['Por favor, confírmeme la fecha por escrito.', 'Please confirm the date in writing. (formal)', 'Le agradecería que me confirmara la fecha por escrito.', 'Por favor, confirme la fecha por escrito.']],
    verb: ['Si lo hubiéramos sabido, le ___ antes.', 'escribir (conditional perfect, nosotros)', 'habríamos escrito', 'Use conditional haber plus the irregular participle escrito.'],
    grammar: ['La habitación ___ se detectó la fuga sigue cerrada.', 'Indicate where the problem was reported or found.', 'donde', 'quien', 'cuyo', 'The relative word refers to a place.'],
    fix: ['Le escribo para informarle de que la fuga volvió a apareció ayer.', 'Le escribo para informarle de que la fuga volvió a aparecer ayer.', 'Use an infinitive after volvió a to describe something happening again.', 'Le escribo para informarle de que la fuga reapareció ayer.'],
    listen: ['En principio, el plomero pasaría mañana por la mañana. Sin embargo, prefiero esperar a que llame antes de confirmarle la hora.', 'How certain is the appointment?', 'Likely but awaiting confirmation', 'Guaranteed for this morning', 'Definitely cancelled', 'En principio and the conditional qualify the expectation.'],
    read: ['Los compañeros de piso enviaron fotos fechadas en las que se aprecian manchas de humedad anteriores a su llegada. El propietario acepta una inspección sin pronunciarse por ello sobre quién asumirá el costo de las obras.', 'What remains unresolved?', 'Who will pay for the work', 'Whether anyone has documented the problem', 'Whether an inspection was accepted', 'Agreeing to inspect leaves responsibility for costs open.'],
    talk: [
        ['¿Es la primera vez que nota esta fuga?', 'Correct the assumption with a dated example.', 'De hecho, ya se la había comunicado en marzo.', 'Es la primera vez que vengo aquí.', 'Quizá habría que pintar.', 'The pluperfect places the earlier report before the current conversation.'],
        ['Le devolveré la llamada en cuanto pueda.', 'Request a specific follow-up while remaining polite.', '¿Podríamos acordar una llamada para el viernes?', 'No vuelva a llamarme.', 'En algún momento, entonces.', 'The conditional request turns a vague promise into a proposed appointment.']
    ],
    story: ['Un técnico puede ir el martes, pero solo estará tu compañera de piso. Trabaja desde casa y tiene una reunión importante a las diez.',
        ['Pedir una visita más tarde', 'El técnico puede retrasar la visita hasta el mediodía siempre que pueda estacionarse en el patio.', 'What must you arrange?', 'Access for the vehicle', 'A meeting room', 'The later visit depends on parking.'],
        ['Proponer el día siguiente', 'El técnico no tiene disponibilidad. En su lugar enviará a una compañera el miércoles por la mañana.', 'What changed besides the date?', 'Who will come', 'Who lives in the flat', 'En su lugar signals a substitute.']]
},
{
    id: 'interview', level: 'B2', title: 'Interview for a role', goal: 'Describe a setback and discuss working conditions.',
    words: [['el puesto', 'job position'], ['la candidatura', 'application for a position', 'la postulación'], ['la entrevista', 'job interview'], ['la competencia', 'skill or competency', 'la habilidad'], ['un fracaso', 'a failure'], ['hacer frente a', 'to face a challenge', 'enfrentarse a']],
    lines: [['Aprendí a delegar.', 'I learned to delegate.', 'He aprendido a delegar.'], ['¿El puesto implica viajar?', 'Does the role involve travel?', '¿El puesto requiere viajar?', '¿El puesto implica viajes?']],
    verb: ['Para diciembre, ya ___ el proyecto piloto.', 'terminar (future perfect, nosotros)', 'habremos terminado', 'The future perfect presents an action as completed by a later point.'],
    grammar: ['Busco un puesto ___ me permita crecer.', 'Choose the relative subject of the second verb.', 'que', 'cual', 'cuyo', 'Que links the desired position to the quality it should have.'],
    fix: ['Soy responsable para la capacitación.', 'Soy responsable de la capacitación.', 'Responsable takes de to identify the area of responsibility.'],
    listen: ['Aquí valoramos mucho la autonomía. Eso no significa que vaya a tener que arreglárselas por su cuenta. Una tutora le acompañará durante las primeras seis semanas.', 'How will the role begin?', 'With support while developing independence', 'Without any guidance', 'With six weeks away from the team', 'The speaker corrects a possible misunderstanding about autonomy.'],
    read: ['Se valorará la experiencia en gestión de proyectos. En cambio, es imprescindible expresarse muy bien por escrito. Quienes pasen a la siguiente fase redactarán una nota a partir de un expediente incompleto.', 'What is an essential requirement?', 'Excellent writing skills', 'Previous project management experience', 'Providing a complete file in advance', 'Se valorará indicates a preference. Imprescindible marks a requirement.'],
    talk: [
        ['Hábleme de un proyecto que haya empezado mal.', 'Give a concrete problem and say how you responded.', 'Las funciones no estaban claras, así que repartí las tareas por escrito.', 'Siempre asumo mis responsabilidades.', 'Todo salió bien desde el principio.', 'A specific obstacle and response demonstrate a skill.'],
        ['En retrospectiva, ¿qué cambiaría?', 'Describe what you would have done earlier.', 'Habría aclarado las expectativas desde el primer día.', 'Nunca me arrepiento de nada.', 'La reunión duró dos horas.', 'The past conditional presents an unrealised alternative.']
    ],
    story: ['La persona que te entrevista te pregunta si podrías empezar el lunes. Aún debes terminar un encargo de tres días y quieres cumplir tu palabra.',
        ['Proponer empezar el jueves', 'Se valora tu franqueza. Solo te piden participar en una breve videollamada el lunes.', 'What is the Monday commitment?', 'A short online meeting', 'A full working day', 'Solo limits the scope of the request.'],
        ['Negociar con tu cliente actual', 'Acepta una entrega anticipada siempre que sigas disponible en caso de problemas.', 'What does the client expect?', 'That you remain reachable', 'A new three-day contract', 'Disponible here means reachable if needed.']]
},
];
