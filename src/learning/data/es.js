// Latin American Spanish. Use tú with friends and usted in formal exchanges.
export const spanish = [
{
    id: 'bakery', level: 'A1', title: 'At the bakery', goal: 'Order breakfast and ask the price.',
    words: [['el pan', 'bread'], ['la leche', 'milk'], ['el café', 'coffee'], ['el bolillo', 'Mexican bread roll'], ['la mantequilla', 'butter'], ['la manzana', 'apple']],
    lines: [['Quisiera un bolillo.', 'I would like a bread roll.', 'Me gustaría un bolillo.'], ['¿Cuánto cuesta este pan?', 'How much does this bread cost?', '¿Este pan cuánto cuesta?']],
    verb: ['Nosotros ___ dos cafés.', 'pedir (present)', 'pedimos', 'The present stem stays ped- with ‹nosotros›.'],
    grammar: ['Una manzana y ___ bolillo, por favor.', 'Complete the order.', 'un', 'una', 'unos', '‹Bolillo› is masculine and singular.'],
    fix: ['Quiero un manzana.', 'Quiero una manzana.', '‹Manzana› is feminine. Use ‹una›.'],
    listen: ['¡Dos cafés y un té para la mesa tres!', 'What is going to table three?', 'Two coffees and a tea', 'Three teas', 'A coffee and two teas', '‹Dos cafés› means two coffees. ‹Tres› identifies the table.'],
    read: ['La panadería abre a las siete. Los domingos abre a las nueve.', 'When can you shop on Sunday?', 'From 9 am', 'From 7 am', 'Only in the evening', '‹Los domingos› signals an exception.'],
    talk: [
        ['Buenos días, ¿qué le doy?', 'Ask for two rolls.', 'Dos bolillos, por favor.', 'Dos cafés, gracias.', 'Un bolillo, gracias.', 'The noun and number both matter.'],
        ['¿Algo más?', 'Politely finish the order.', 'Eso es todo, gracias.', 'También una manzana.', 'Otro bolillo.', '‹Eso es todo› closes the order. ‹También› adds something.']
    ],
    story: ['Son las ocho. Tienes hambre. Quedan un bolillo y una manzana.',
        ['Tomar la manzana', 'La manzana es verde. La compartes con Ana.', 'What did you do?', 'Shared the apple', 'Bought two apples', '‹Compartir› means to share.'],
        ['Elegir el bolillo', '¡Todavía está caliente! Lo comes en el parque.', 'Where did you eat?', 'In the park', 'Inside the bakery', '‹En el parque› gives the location.']]
},
{
    id: 'meet', level: 'A1', title: 'Meet a neighbour', goal: 'Say hello, give a name and make introductions.',
    words: [['hola', 'hello'], ['gracias', 'thank you'], ['la vecina', 'neighbour (woman)'], ['el nombre', 'name'], ['la calle', 'street'], ['hasta mañana', 'see you tomorrow']],
    lines: [['Me llamo Luz.', 'My name is Luz.', 'Mi nombre es Luz.', 'Soy Luz.'], ['Vivo en esta calle.', 'I live on this street.', 'Yo vivo en esta calle.']],
    verb: ['¿Tú ___ aquí?', 'vivir (present)', 'vives', 'Regular -ir verbs take -es with ‹tú› in the present.'],
    grammar: ['___ amiga se llama Nina.', 'Say “my friend”.', 'Mi', 'Mis', 'Me', 'Use ‹mi› before a singular noun.'],
    fix: ['Soy ocho años.', 'Tengo ocho años.', 'Spanish expresses age with ‹tener›.'],
    listen: ['Me llamo Leo. Esta es mi hermana Emma.', 'Who is Emma?', 'Leo’s sister', 'Leo’s mother', 'Leo’s teacher', '‹Mi hermana› means my sister.'],
    read: ['¡Hola! Soy Lina. Soy de Puebla y vivo en Oaxaca.', 'Where does Lina live now?', 'Oaxaca', 'Puebla', 'Lima', '‹Soy de› gives the origin. ‹Vivo en› gives the home city.'],
    talk: [
        ['Hola, soy Julio. ¿Y tú?', 'Introduce yourself as Sam.', 'Me llamo Sam.', 'Se llama Sam.', 'Te llamas Sam.', '‹Me› refers to the speaker.'],
        ['¿También vives aquí?', 'Confirm that you live next door.', 'Sí, justo al lado.', 'No, muy lejos.', 'No, en Lima.', '‹Justo al lado› means right next door.']
    ],
    story: ['Un vecino nuevo, Pablo, llega con su perro. Te saluda.',
        ['Preguntar el nombre del perro', 'Pablo sonríe. «Se llama Max».', 'Who is Max?', 'The dog', 'The neighbour', 'You asked about the dog.'],
        ['Presentar a tu familia', '«Esta es mi mamá y este es mi hermano». Pablo los saluda.', 'Who did you introduce?', 'Mother and brother', 'Father and sister', '‹Mamá› and ‹hermano› name family members.']]
},
{
    id: 'directions', level: 'A1', title: 'Find the park', goal: 'Ask where something is and follow a short route.',
    words: [['el parque', 'park'], ['la plaza', 'square'], ['a la derecha', 'to the right'], ['a la izquierda', 'to the left'], ['todo recto', 'straight ahead', 'todo derecho', 'recto', 'derecho'], ['el puente', 'bridge']],
    lines: [['¿Dónde está el parque?', 'Where is the park?', '¿Dónde queda el parque?'], ['Gire a la izquierda.', 'Turn left. (formal)', 'Dé vuelta a la izquierda.']],
    verb: ['Yo ___ al parque.', 'ir (present)', 'voy', 'The form of ‹ir› with ‹yo› is ‹voy›.'],
    grammar: ['El parque está cerca ___ puente.', 'Say “near the bridge”.', 'del', 'de el', 'de la', '‹De› and ‹el› contract to ‹del›.'],
    fix: ['Voy a el parque.', 'Voy al parque.', '‹A› and ‹el› become ‹al›.'],
    listen: ['Siga recto. El parque está a la derecha, después del puente.', 'Where is the park?', 'On the right past the bridge', 'Before the bridge', 'On the left past the bridge', '‹Después› means after and ‹a la derecha› means on the right.'],
    read: ['En la plaza hay un café y una escuela. El parque está detrás de la escuela.', 'What is behind the school?', 'A park', 'A café', 'A bridge', '‹Detrás de› locates something behind a landmark.'],
    talk: [
        ['Buenos días, ¿le puedo ayudar?', 'Ask where the square is.', '¿Dónde está la plaza?', '¿Dónde está el parque?', '¿Qué hora es?', '‹Plaza› here means a public square.'],
        ['A la izquierda, después del puente.', 'Check that you turn left.', '¿A la izquierda, verdad?', '¿A la derecha, verdad?', '¿Todo recto?', 'Repeating the direction as a question helps confirm it.']
    ],
    story: ['Estás en el puente. A la derecha hay un jardín. A la izquierda hay un café.',
        ['Ir a la derecha', 'Entras en el jardín. Ves una flor roja.', 'What colour is the flower?', 'Red', 'Yellow', '‹Roja› means red.'],
        ['Ir a la izquierda', 'Entras en el café. Tu amigo está junto a la ventana.', 'Where is your friend?', 'By the window', 'In the garden', '‹Ventana› means window.']]
},
{
    id: 'time', level: 'A1', title: 'Make a date', goal: 'Tell the time and agree on a meeting place.',
    words: [['hoy', 'today'], ['mañana', 'tomorrow'], ['el mediodía', 'noon'], ['la mañana', 'morning'], ['la tarde', 'afternoon'], ['sábado', 'Saturday']],
    lines: [['¿Qué hora es?', 'What time is it?'], ['Nos vemos mañana a las cinco.', 'See you tomorrow at five.']],
    verb: ['¿Usted ___ libre el sábado?', 'estar (present)', 'está', '‹Usted› takes a third-person verb. ‹Está› has a final accent.'],
    grammar: ['Es ___ una.', 'Say it is one o’clock.', 'la', 'las', 'los', 'Use singular ‹la› for one o’clock.'],
    fix: ['Es las dos.', 'Son las dos.', 'For two or more, use ‹son las›.'],
    listen: ['Nos vemos en la estación a las diez, no a las once.', 'When is the meeting?', 'At ten', 'At eleven', 'At twelve', '‹No› rules out eleven.'],
    read: ['Mensaje de Ana. «Estoy libre el viernes por la noche. El sábado trabajo».', 'When is she free?', 'Friday night', 'Saturday morning', 'Sunday at noon', '‹Viernes por la noche› means Friday night.'],
    talk: [
        ['¿Estás libre mañana?', 'Say yes and ask what time.', 'Sí, ¿a qué hora?', 'No, lo siento.', '¿Dónde está el autobús?', 'Use ‹a qué hora› to ask when an event happens.'],
        ['Al mediodía. ¿Frente al café?', 'Confirm the plan.', 'De acuerdo, al mediodía frente al café.', 'A las dos en el parque.', 'Mañana no.', 'Echoing the time and place confirms both details.']
    ],
    story: ['Es sábado. Tienes una cita al mediodía. Son las once.',
        ['Salir ahora', 'Llegas a las once y media. Tienes treinta minutos.', 'How long do you have?', 'Half an hour', 'An hour', '‹Y media› adds half an hour.'],
        ['Esperar en casa', 'Sales al mediodía. Llegas a las doce y cuarto.', 'How late are you?', 'Fifteen minutes', 'Five minutes', '‹Un cuarto› is a quarter of an hour.']]
},
{
    id: 'market', level: 'A2', title: 'At the market', goal: 'Ask for quantities, compare prices and pay.',
    words: [['la fresa', 'strawberry'], ['la pera', 'pear'], ['la canasta', 'basket', 'la cesta'], ['medio kilo', 'half a kilo'], ['el cambio', 'change (money)'], ['el vendedor', 'seller (man)']],
    lines: [['Me llevo un kilo de peras.', 'I’ll take a kilo of pears.', 'Voy a llevarme un kilo de peras.'], ['¿Puedo pagar con tarjeta?', 'Can I pay by card?', '¿Se puede pagar con tarjeta?']],
    verb: ['Ayer ustedes ___ tres kilos de manzanas.', 'comprar (preterite)', 'compraron', 'Regular -ar verbs take -aron with ‹ustedes› in the preterite.'],
    grammar: ['Quiero un kilo ___ fresas.', 'Complete the quantity.', 'de', 'del', 'las', 'Use ‹de› to link a measure and the product.'],
    fix: ['Estas peras son muy bueno.', 'Estas peras son muy buenas.', '‹Peras› is feminine plural, so use ‹buenas›.'],
    listen: ['Las manzanas cuestan treinta pesos el kilo. Las peras cuestan diez pesos más.', 'Which fruit costs more?', 'Pears', 'Apples', 'They cost the same', '‹Más› adds ten pesos to the price of the apples.'],
    read: ['Mercado del sábado. Traiga su canasta. A partir de diez kilos, la entrega es gratis.', 'Who gets free delivery?', 'Anyone buying ten kilos or more', 'Everyone on Saturdays', 'Only those who bring baskets', '‹A partir de› includes ten kilos.'],
    talk: [
        ['¿Cuántas fresas quiere?', 'Ask for half a kilo.', 'Medio kilo, por favor.', 'Dos kilos, gracias.', 'Solo una pera.', '‹Medio› halves the unit.'],
        ['¿Algo más?', 'Add two pears to your order.', 'Sí, dos peras también.', 'Eso es todo.', 'Sin peras, gracias.', '‹También› adds another item.']
    ],
    story: ['Te queda suficiente dinero para jugo o fresas. El vendedor espera.',
        ['Comprar el jugo', 'La botella es de vidrio. Si la devuelves, te regresan algo de dinero.', 'How can you get money back?', 'Return the bottle', 'Ask for a bag', '‹La› refers to the bottle you can return.'],
        ['Elegir las fresas', 'Ya están muy maduras. El vendedor te recomienda comerlas esta noche.', 'When should you eat them?', 'This evening', 'Next week', '‹Maduras› means ripe. ‹Esta noche› is tonight.']]
},
{
    id: 'pharmacy', level: 'A2', title: 'Find a pharmacy', goal: 'Describe a problem and ask about opening hours.',
    words: [['la farmacia', 'pharmacy'], ['la cabeza', 'head'], ['la garganta', 'throat'], ['la fiebre', 'fever'], ['una cita', 'an appointment'], ['el médico', 'doctor', 'la médica', 'la doctora', 'el doctor']],
    lines: [['Me duele la cabeza.', 'I have a headache.', 'Tengo dolor de cabeza.'], ['¿Sigue abierta la farmacia?', 'Is the pharmacy still open?', '¿La farmacia sigue abierta?', '¿Todavía está abierta la farmacia?']],
    verb: ['Me ___ los ojos.', 'doler (present)', 'duelen', 'The subject ‹los ojos› is plural. ‹Doler› changes o to ue here.'],
    grammar: ['Me duele ___ espalda.', 'Say your back hurts.', 'la', 'el', 'las', 'Use a definite article with a body part in this construction.'],
    fix: ['La farmacia está cerrado.', 'La farmacia está cerrada.', '‹Farmacia› is feminine, so use ‹cerrada›.'],
    listen: ['La farmacia del centro está cerrada. La de la estación abre hasta las ocho de la noche.', 'Which pharmacy is available?', 'The one at the station', 'The one downtown', 'Neither one', '‹La de la estación› stands for the pharmacy at the station.'],
    read: ['Consultorio. Por la mañana atendemos con cita. De dos a cuatro de la tarde, sin cita.', 'When can you visit without booking?', 'From 2 to 4 pm', 'Any morning', 'After 6 pm', '‹Sin› means without.'],
    talk: [
        ['¿Qué le pasa?', 'Say that your throat hurts.', 'Me duele la garganta.', 'Me duele el pie.', 'Tengo hambre.', '‹Garganta› names the throat.'],
        ['¿Desde cuándo?', 'Say it started yesterday.', 'Desde ayer.', 'Mañana por la mañana.', 'Dentro de una semana.', '‹Desde› marks the starting point.']
    ],
    story: ['Buscas una farmacia abierta el domingo. Tienes el número de la farmacia y un mapa.',
        ['Llamar por teléfono', 'Una grabación da otra dirección cerca del hospital. La anotas.', 'What do you write down?', 'An address', 'A price', '‹Dirección› is where you need to go.'],
        ['Mirar el mapa', 'El mapa señala dos farmacias, pero no indica los horarios.', 'What are you still missing?', 'Opening hours', 'The number of pharmacies', '‹Pero› introduces the missing information.']]
},
{
    id: 'hotel', level: 'A2', title: 'Check in at a hotel', goal: 'Confirm a booking and ask for a different room.',
    words: [['la habitación', 'room (hotel)', 'el cuarto'], ['la llave', 'key'], ['el ascensor', 'lift (elevator)', 'el elevador'], ['la cama', 'bed'], ['el piso', 'floor (level)', 'la planta'], ['la noche', 'night']],
    lines: [['Tengo una reserva para dos noches.', 'I have a reservation for two nights.', 'Tengo una reservación para dos noches.', 'Tengo una reserva de dos noches.'], ['¿Está incluido el desayuno?', 'Is breakfast included?', '¿El desayuno está incluido?', '¿Incluye el desayuno?']],
    verb: ['Anoche Clara ___ al hotel.', 'llegar (preterite)', 'llegó', 'Third-person singular preterite of ‹llegar› is ‹llegó›.'],
    grammar: ['Es una habitación ___ da a la calle.', 'Link the room to what it overlooks.', 'que', 'quien', 'cuya', '‹Que› is the subject of ‹da› in this relative clause.'],
    fix: ['Las habitaciones son tranquila.', 'Las habitaciones son tranquilas.', 'Use a feminine plural adjective with ‹habitaciones›.'],
    listen: ['Su habitación está en el segundo piso, frente al ascensor. Aquí tiene la llave.', 'How do you find your room?', 'Opposite the lift', 'Beside reception', 'Past the restaurant', '‹Frente a› means opposite.'],
    read: ['Deje la habitación antes de las once. Puede dejar su equipaje en recepción hasta esta noche.', 'What can stay after checkout?', 'Your luggage', 'Your room key for another night', 'Your breakfast tray', '‹Dejar su equipaje› means leave your luggage.'],
    talk: [
        ['¿Le gusta la habitación?', 'Explain that it is too noisy.', 'Es demasiado ruidosa.', 'Es muy tranquila.', 'Me gusta la vista.', '‹Demasiado› signals excess.'],
        ['Tengo una habitación que da al patio. ¿Le parece bien?', 'Accept and request the key.', 'Sí, gracias. ¿Me da la llave?', 'No, prefiero la calle.', 'Me voy esta noche.', '‹¿Me da…?› is a common request.']
    ],
    story: ['Tu tren sale al mediodía. El hotel te ofrece un desayuno o una canasta para llevar.',
        ['Comer en el hotel', 'Comes sin prisa. Sales del hotel a las once y media.', 'How much time remains?', 'Thirty minutes', 'Ninety minutes', 'The train leaves half an hour after you leave.'],
        ['Llevarte la canasta', 'Llegas temprano. En el andén abres la canasta y encuentras fruta.', 'Where do you open it?', 'On the platform', 'At reception', '‹Un andén› is a station platform.']]
},
{
    id: 'return', level: 'A2', title: 'Return a purchase', goal: 'Describe a fault and ask for an exchange.',
    words: [['el recibo', 'receipt'], ['la talla', 'clothing size'], ['la camisa', 'shirt'], ['el botón', 'button'], ['cambiar', 'to exchange', 'intercambiar'], ['demasiado pequeño', 'too small (masculine)']],
    lines: [['Quisiera cambiar esta camisa.', 'I would like to exchange this shirt.', 'Me gustaría cambiar esta camisa.'], ['¿Tiene una talla más grande?', 'Do you have a larger size?', '¿Tiene una talla mayor?']],
    verb: ['Yo ___ esta camisa ayer.', 'comprar (preterite)', 'compré', 'The accent distinguishes ‹compré› from ‹compre›.'],
    grammar: ['Voy a devolver___ a la tienda.', 'Replace “the shirt” with a direct object pronoun.', 'la', 'lo', 'las', 'Attach ‹la› to the infinitive ‹devolver› to form ‹devolverla›.'],
    fix: ['Esta camisa es demasiado grandes.', 'Esta camisa es demasiado grande.', 'The adjective is singular because the noun is singular.'],
    listen: ['Podemos ofrecerle un cambio, pero no podemos devolverle el dinero sin el recibo.', 'You have no receipt. What can you do?', 'Exchange the item', 'Get a refund', 'Get a cash bonus', '‹Sin el recibo› rules out a refund.'],
    read: ['Cambios en un plazo de quince días. Conserve la etiqueta. No se aceptan artículos en oferta.', 'What is excluded?', 'Discounted items', 'Items with labels', 'Items bought yesterday', '‹En oferta› means on sale.'],
    talk: [
        ['¿Cuál es el problema?', 'Explain a button is missing.', 'Falta un botón.', 'Me gusta el color.', 'Tiene dos bolsillos.', '‹Falta› identifies a missing item.'],
        ['¿Quiere el mismo color?', 'Request blue instead.', 'No, prefiero el azul.', 'Sí, el mismo.', 'No, el verde.', '‹Prefiero› introduces your preferred option.']
    ],
    story: ['Puedes elegir otra camisa o pedir un vale. Te queda poco tiempo.',
        ['Probarte otra camisa', 'La talla es correcta, pero la manga derecha es demasiado corta.', 'What is wrong now?', 'One sleeve is short', 'The shirt is dirty', '‹Manga› means sleeve.'],
        ['Aceptar el vale', 'El vale es válido durante tres meses solo en esta tienda.', 'Where can you use it?', 'In this shop alone', 'In any branch', '‹Solo› limits the place.']]
},
{
    id: 'train', level: 'B1', title: 'Missed connection', goal: 'Explain a delay, request an alternative and confirm a change.',
    words: [['el andén', 'train platform'], ['la conexión', 'connection (train)'], ['el retraso', 'delay'], ['la taquilla', 'ticket counter', 'la ventanilla', 'la boletería'], ['el boleto', 'train ticket', 'el billete', 'el boleto de tren', 'el billete de tren', 'el pasaje', 'el pasaje de tren'], ['cancelar', 'to cancel']],
    lines: [['Perdí mi conexión.', 'I missed my connection.', 'Perdí la conexión.'], ['¿A qué hora sale el próximo tren?', 'What time does the next train leave?', '¿A qué hora sale el siguiente tren?']],
    verb: ['Cuando llegué, el tren ya ___.', 'salir (pluperfect)', 'había salido', 'Use imperfect ‹haber› with the participle to locate the departure before arrival.'],
    grammar: ['Si el tren llega a tiempo, ___ la conexión.', 'Predict the result with a future form.', 'alcanzaremos', 'alcanzaríamos', 'alcanzamos', 'The condition uses the present. The prediction can use the future.'],
    fix: ['Yo he llegué demasiado tarde.', 'He llegado demasiado tarde.', 'Use a participle after ‹he› or use the simple past on its own.', 'Yo he llegado demasiado tarde.', 'Llegué demasiado tarde.', 'Yo llegué demasiado tarde.'],
    listen: ['Atención, el tren de las tres con destino a Puebla saldrá hoy del andén ocho en lugar del andén tres.', 'Which platform should you go to?', 'Platform eight', 'Platform three', 'Platform fifteen', '‹En lugar de› introduces the platform that has been replaced.'],
    read: ['Si el retraso supera los treinta minutos, su boleto sigue siendo válido en el siguiente tren sin reserva. Para los demás trenes, acuda a la taquilla.', 'Your train is 40 minutes late. What can you do directly?', 'Take the next service without a reservation', 'Take any train this week', 'Claim a cash refund', 'The delay qualifies, but the rule only covers the next service without a reservation.'],
    talk: [
        ['¿Qué pasó?', 'Explain that a delay made you miss the train.', 'Mi autobús se retrasó, así que perdí el tren.', 'Perdí mi bolsa en el tren.', 'Decidí venir mañana.', '‹Así que› links the cause to the consequence.'],
        ['Le puedo ofrecer una salida a las cinco de la tarde, con un transbordo.', 'Ask whether there is a direct option.', '¿Hay algún tren directo?', '¿Puedo bajar aquí?', '¿Dónde está mi asiento?', 'A direct journey avoids changing trains.']
    ],
    story: ['Tienes que reunirte con tus amigos antes del concierto. Han cancelado el tren. Va a salir un autobús, pero hace varias paradas.',
        ['Tomar el autobús', 'A pesar de las paradas, llegas cinco minutos antes del inicio. Tus amigos te esperan frente a la sala.', 'Did you miss the opening?', 'No, you arrived just in time', 'Yes, by five minutes', '‹A pesar de› marks an obstacle which did not prevent arrival.'],
        ['Buscar otra ruta', 'Un tren con transbordo te permite llegar en el intermedio. Entras para la segunda parte.', 'How much did you miss?', 'The first part', 'The entire concert', '‹El intermedio› is the interval.']]
},
{
    id: 'plans', level: 'B1', title: 'Reschedule an outing', goal: 'Decline an invitation tactfully and suggest another plan.',
    words: [['posponer', 'to postpone', 'aplazar'], ['impedir', 'to prevent', 'evitar'], ['disponible', 'available'], ['una salida', 'an outing'], ['la función', 'screening (film)'], ['avisar', 'to let someone know in advance']],
    lines: [['No podré ir esta noche.', 'I won’t be able to come tonight.', 'No voy a poder ir esta noche.', 'Esta noche no podré ir.'], ['¿Y si vamos mañana?', 'What if we went tomorrow?', '¿Qué tal si vamos mañana?']],
    verb: ['Mañana ustedes ___ venir más temprano.', 'poder (simple future)', 'podrán', 'Use the irregular future stem podr- with -án.'],
    grammar: ['___ pudiera elegir, iría a la función de las ocho.', 'Introduce a hypothetical condition.', 'Si', 'Cuando', 'Por eso', '‹Si› plus an imperfect subjunctive sets up the hypothetical choice.'],
    fix: ['Si tendría tiempo, iría.', 'Si tuviera tiempo, iría.', 'Use an imperfect subjunctive after conditional ‹si›.', 'Si tuviese tiempo, iría.'],
    listen: ['Habíamos quedado el viernes, pero tengo que cuidar a mi hermano. ¿Te parece el sábado? Si no, queda el domingo por la mañana.', 'What is the first alternative?', 'Saturday', 'Friday evening', 'Sunday morning', '‹Si no› introduces the backup plan.'],
    read: ['La película empieza a las siete de la tarde. Las entradas reservadas vuelven a ponerse a la venta diez minutos antes de la función. Recojan sus boletos a tiempo.', 'Which arrival time protects your booking?', '6.45 pm', '6.55 pm', '7.00 pm', 'The booking can be released at 6.50 pm.'],
    talk: [
        ['¿Vienes al cine esta noche?', 'Decline and explain you have to study.', 'Me encantaría, pero tengo que estudiar.', 'Sí, compro las entradas.', 'No me caen bien tus amigos.', 'An expression of interest softens the refusal.'],
        ['¡Qué lástima! ¿Cuándo nos vemos, entonces?', 'Offer a specific alternative.', 'Te propongo el sábado a las seis.', 'Ya veremos.', 'No tengo idea.', 'A day and a time let your friend make a decision.']
    ],
    story: ['Una amiga te acaba de enviar dos entradas para esta noche. Sin embargo, le prometiste a tu primo ayudarlo con la mudanza.',
        ['Proponerle salir mañana', 'No puede cambiar las entradas. Deciden reunirse para almorzar al día siguiente.', 'What changes?', 'Both the day and the activity', 'Only the seats', '‹Al día siguiente› and ‹almorzar› specify a different day and activity.'],
        ['Llamar a tu primo', 'Ya ha trasladado todo. Solo te pide que lo ayudes a ordenar el sábado. Así que puedes salir esta noche.', 'Why can you go out?', 'Your cousin needs help later', 'Your friend cancelled', '‹Solo› limits what help is needed.']]
},
{
    id: 'lost', level: 'B1', title: 'Lost and found', goal: 'Give an identifying description and arrange collection.',
    words: [['los objetos perdidos', 'lost and found'], ['el cierre', 'zipper', 'la cremallera'], ['la cartera', 'wallet', 'la billetera'], ['de cuero', 'made of leather', 'de piel'], ['el bolsillo', 'pocket'], ['recoger', 'to collect or get back', 'recuperar']],
    lines: [['Dejé mi bolsa en el autobús.', 'I left my bag on the bus.', 'Olvidé mi bolsa en el autobús.', 'Dejé mi bolso en el autobús.'], ['¿Cuándo puedo pasar a recogerla?', 'When can I come and collect it? (the bag)', '¿Cuándo puedo venir a recogerla?', '¿Cuándo puedo pasar a recogerlo?']],
    verb: ['De pequeño, yo ___ las llaves a menudo.', 'perder (imperfect)', 'perdía', 'The regular imperfect of ‹perder› uses -ía with ‹yo›.'],
    grammar: ['La bolsa ___ olvidé es azul.', 'Use a relative pronoun for the object.', 'que', 'quien', 'donde', '‹Que› refers to the bag, the direct object of ‹olvidé›.'],
    fix: ['Busco la chaqueta que he perdida.', 'Busco la chaqueta que he perdido.', 'A participle after ‹haber› stays unchanged.'],
    listen: ['Encontré una bolsa negra en la banca frente a la estación. Dentro había una bufanda roja, pero no había cartera.', 'Which item was inside?', 'A red scarf', 'A wallet', 'A train ticket', '‹Dentro› introduces the contents.'],
    read: ['Para recoger un objeto, presente una identificación y describa algún detalle que solo usted conozca. Los objetos no reclamados se guardan durante tres meses.', 'What must you provide besides identification?', 'A detail known only to you', 'Three months of receipts', 'Another lost object', '‹Solo› restricts the detail to the owner.'],
    talk: [
        ['¿Puede describir esa bolsa?', 'Describe a small brown leather bag.', 'Es pequeña, de color café y de cuero.', 'Es negra y de tela.', 'Es una maleta grande.', '‹De cuero› gives the material. The colour ‹café› means brown here.'],
        ['¿Qué había en el bolsillo?', 'Mention a photo of your dog.', 'Había una foto de mi perro.', 'Tengo un perro en casa.', 'No guardé nada ahí.', 'The staff need an identifying object in the pocket.']
    ],
    story: ['Dejaste la cartera en una terraza. Puedes llamar al café o volver en persona.',
        ['Llamar al café', 'La mesera la ha apartado. La guardará hasta que cierren a las siete de la tarde.', 'What should you do?', 'Collect it before closing', 'Wait until next month', '‹Apartar› means to put aside.'],
        ['Volver en persona', 'El mesero te explica que un cliente se la entregó a la policía. Te indica cómo llegar a la comisaría.', 'Where should you go next?', 'The police station', 'The train station', '‹Comisaría› refers to a police station.']]
},
{
    id: 'restaurant', level: 'B1', title: 'Explain a dietary need', goal: 'Clarify ingredients and request a suitable alternative.',
    words: [['los frutos de cáscara', 'tree nuts', 'los frutos secos'], ['la salsa', 'sauce'], ['los ingredientes', 'ingredients'], ['una alergia', 'an allergy'], ['sustituir', 'to replace', 'reemplazar'], ['aparte', 'on the side']],
    lines: [['Tengo alergia a las nueces.', 'I’m allergic to walnuts.', 'Soy alérgico a las nueces.', 'Soy alérgica a las nueces.'], ['¿Podría revisar los ingredientes?', 'Could you check the ingredients?', '¿Podría comprobar los ingredientes?', '¿Podría verificar los ingredientes?']],
    verb: ['Me ___ saber si este plato lleva leche.', 'gustar (conditional)', 'gustaría', '‹Me gustaría› is a courteous way to ask.'],
    grammar: ['Este postre se prepara ___ leche.', 'Say the dessert is made without milk.', 'sin', 'desde', 'hacia', '‹Sin› expresses absence.'],
    fix: ['Soy alérgico las nueces.', 'Soy alérgico a las nueces.', '‹Alérgico› is followed by ‹a› before the allergen.', 'Soy alérgica a las nueces.'],
    listen: ['La sopa no lleva leche. En cambio, el pan que la acompaña sí lleva.', 'What contains milk according to the speaker?', 'The bread', 'The soup', 'Both items', '‹Sí lleva› refers back to milk and affirms its presence.'],
    read: ['En el menú, una hoja indica los platos vegetarianos. Si tiene dudas sobre alérgenos, pregunte al personal. Las recetas varían según los productos disponibles.', 'What does the leaf establish?', 'The dish is vegetarian', 'The dish contains no allergens', 'The ingredients never change', 'The menu gives the symbol a specific meaning. It makes no broader safety promise.'],
    talk: [
        ['¿Le apetece una ensalada con nueces?', 'Decline and mention the allergy.', 'No, gracias. Soy alérgica a las nueces.', 'Con gusto, me encantan las nueces.', 'Voy a pedir dos ensaladas.', 'State the allergy explicitly so the server can respond.'],
        ['Voy a preguntar en la cocina. ¿Algo más?', 'Ask what is in the dressing.', '¿Qué lleva el aderezo?', '¿Dónde está la cocina?', '¿Cuánto cuesta el menú?', '‹Aderezo› is the dressing.']
    ],
    story: ['Organizas una cena con amigos. Uno de ellos no come carne. El menú del grupo ya está decidido.',
        ['Escribir al restaurante', 'El chef ofrece un plato de verduras al mismo precio, a condición de que lo pidas el día anterior.', 'What is the condition?', 'Order the day before', 'Pay a supplement', '‹El día anterior› means the previous day.'],
        ['Llamar a tu amigo', 'Aclara que sí come pescado. El restaurante ya ofrece esa opción sin costo adicional.', 'What has become possible?', 'An existing fish option', 'Only a more expensive dish', '‹Sin costo adicional› means at no extra cost.']]
},
{
    id: 'project', level: 'B2', title: 'A project under pressure', goal: 'Negotiate a deadline and make a conditional commitment.',
    words: [['el plazo', 'deadline'], ['el presupuesto', 'cost estimate', 'la cotización'], ['la maqueta', 'mock-up'], ['el entregable', 'deliverable'], ['tener en cuenta', 'to take into account', 'tomar en cuenta'], ['repartir', 'to distribute', 'distribuir']],
    lines: [['Habría que revisar el calendario.', 'We should review the schedule.', 'Habría que revisar el cronograma.'], ['Siempre que se apruebe el presupuesto.', 'Provided the budget is approved.', 'A condición de que se apruebe el presupuesto.', 'Siempre que el presupuesto sea aprobado.']],
    verb: ['Es fundamental que ___ listos el viernes.', 'estar (present subjunctive, nosotros)', 'estemos', 'The impersonal judgement triggers the subjunctive and ‹nosotros› takes ‹estemos›.'],
    grammar: ['Cumpliremos el plazo ___ aprueben la maqueta esta noche.', 'Set an explicit condition using “provided that”.', 'siempre que', 'porque', 'puesto que', '‹Siempre que› introduces a condition here and takes a subjunctive.'],
    fix: ['Hace falta que ustedes hacen una elección.', 'Hace falta que ustedes hagan una elección.', 'Use the subjunctive ‹hagan› to express a requirement.', 'Hace falta que hagan una elección.'],
    listen: ['No digo que sea imposible terminar el viernes. Ahora bien, sin refuerzos a partir de mañana, no me comprometería con esa fecha.', 'What is the speaker willing to do?', 'Consider Friday if extra staff arrive', 'Promise Friday regardless of staffing', 'Rule out Friday even with extra help', 'The opening leaves Friday possible. The reservation concerns staffing and commitment.'],
    read: ['El presupuesto incluye dos rondas de cambios. Toda solicitud adicional se cotizará por separado. La entrega dependerá de que se reciban los elementos gráficos definitivos.', 'A client asks for a third revision. What follows?', 'It requires a separate estimate', 'It automatically postpones delivery by a week', 'It falls within the agreed price', 'The price rule applies to extra requests. The delivery clause is a separate condition.'],
    talk: [
        ['¿Pueden entregarlo todo el jueves?', 'Offer a partial delivery with a firm date for the rest.', 'La maqueta el jueves y el expediente completo el lunes. ¿Le parece?', 'Haremos todo lo posible.', 'No garantizo ninguna fecha.', 'The concrete split gives the client something to agree to.'],
        ['El lunes es tarde. ¿Y si reducimos el número de páginas?', 'Agree on condition that the brief is amended today.', 'De acuerdo, siempre que revisemos hoy las especificaciones.', 'Preferiría añadir dos páginas.', 'El documento actual me parece bien tal como está.', 'A condition makes clear what must change before you can agree.']
    ],
    story: ['La imprenta advierte que el archivo podría pesar demasiado. El equipo de marketing insiste en la calidad de las fotos. Falta una hora para el envío.',
        ['Probar una compresión ligera', 'La prueba se ve nítida en pantalla, pero en papel se pierden las sombras. Descartas esa versión.', 'What drove the decision?', 'Loss of detail in print', 'Poor screen resolution', 'The printed result overrides the promising screen test.'],
        ['Pedir otra vía de envío', 'La imprenta acepta un enlace seguro. Se envía la versión original a costa de un ligero retraso.', 'What was traded for quality?', 'A little time', 'Access to the original', '‹A costa de› signals the cost of the solution.']]
},
{
    id: 'debate', level: 'B2', title: 'Rethink the commute', goal: 'Compare competing proposals and qualify an argument.',
    words: [['el trayecto', 'commute or journey'], ['la ciclovía', 'cycle lane', 'el carril bici'], ['los embotellamientos', 'traffic jams', 'los atascos'], ['las afueras', 'suburbs'], ['reducir', 'to reduce', 'disminuir'], ['en cambio', 'on the other hand', 'por otro lado', 'por otra parte']],
    lines: [['Entiendo su punto de vista.', 'I understand your point of view. (formal)', 'Comprendo su punto de vista.'], ['Quedan por medir los efectos.', 'The effects still need to be measured.', 'Falta medir los efectos.']],
    verb: ['Si la ciudad invirtiera más, los trayectos ___ más cortos.', 'ser (conditional)', 'serían', 'The unreal present condition invites a conditional result.'],
    grammar: ['___ los autobuses sean más frecuentes, los trayectos siguen siendo largos.', 'Concede an improvement before stating a drawback.', 'Aunque', 'Ya que', 'Para que', '‹Aunque› with the subjunctive presents the improvement as insufficient to change the conclusion.'],
    fix: ['Esta medida permite de reducir los atascos.', 'Esta medida permite reducir los atascos.', '‹Permitir› takes a direct infinitive here.'],
    listen: ['Es cierto que construir el tranvía cuesta mucho. Aun así, habría que comparar ese costo con el mantenimiento de las carreteras durante veinte años.', 'What does the speaker want the audience to do?', 'Use a longer comparison period', 'Ignore maintenance altogether', 'Accept that road construction is cheaper', 'The concession acknowledges construction costs before widening the time frame.'],
    read: ['Al cabo de tres meses, los comerciantes señalan que ha disminuido el tránsito de coches. Las ventas se mantienen estables. El ayuntamiento evita atribuir el resultado exclusivamente a la remodelación de la calle.', 'Which conclusion is supported?', 'Sales held up while car traffic fell', 'The project caused a rise in sales', 'The council proved the redesign had no effect', 'The observations describe a pattern. The council leaves causality open.'],
    talk: [
        ['Eliminemos todos los lugares de estacionamiento frente al taller.', 'Raise an accessibility concern without rejecting the whole proposal.', 'La idea tiene sentido, pero ¿cómo garantizamos el acceso a las personas con movilidad reducida?', 'Tiene razón, quitémoslos todos.', 'Este proyecto es absurdo de principio a fin.', 'An acknowledgement followed by a precise question keeps discussion open.'],
        ['¿Y si reservamos dos lugares junto a la entrada?', 'Suggest testing the compromise before deciding.', 'Probemos un mes antes de decidir.', 'Decidamos de una vez por todas.', 'No hay nada que probar.', 'A time-limited trial creates a point for reassessment.']
    ],
    story: ['Tienes presupuesto para probar un servicio de transporte gratuito o un estacionamiento cubierto para bicicletas. El consejo pide resultados medibles.',
        ['Probar el transporte gratuito', 'Atrae sobre todo a quienes venían a pie. El número de coches apenas varía.', 'Which aim remains unmet?', 'Reducing car traffic', 'Attracting passengers', '‹Apenas› expresses very little change.'],
        ['Instalar el estacionamiento cubierto', 'Está lleno desde las ocho. A falta de datos previos, no se sabe cuántos ciclistas han dejado el coche.', 'What is missing?', 'A baseline for comparison', 'Evidence that the shelter is used', '‹A falta de› introduces the missing evidence.']]
},
{
    id: 'housing', level: 'B2', title: 'A repair in a shared flat', goal: 'Report a recurring fault and distinguish a promise from an estimate.',
    words: [['la fuga', 'leak'], ['el propietario', 'landlord', 'el arrendador'], ['la renta', 'rent', 'el alquiler'], ['el daño', 'damage (one instance)'], ['el plomero', 'plumber (man)', 'el fontanero'], ['por escrito', 'in writing']],
    lines: [['La fuga volvió a empezar anoche.', 'The leak started again last night.', 'La fuga reapareció anoche.', 'Anoche volvió la fuga.'], ['Por favor, confírmeme la fecha por escrito.', 'Please confirm the date in writing. (formal)', 'Le agradecería que me confirmara la fecha por escrito.', 'Por favor, confirme la fecha por escrito.']],
    verb: ['Si lo hubiéramos sabido, le ___ antes.', 'escribir (conditional perfect, nosotros)', 'habríamos escrito', 'Use conditional ‹haber› plus the irregular participle ‹escrito›.'],
    grammar: ['La habitación ___ se detectó la fuga sigue cerrada.', 'Indicate where the problem was reported or found.', 'donde', 'quien', 'cuyo', 'The relative word refers to a place.'],
    fix: ['Le escribo para informarle de que la fuga volvió a apareció ayer.', 'Le escribo para informarle de que la fuga volvió a aparecer ayer.', 'Use an infinitive after ‹volvió a› to describe something happening again.', 'Le escribo para informarle de que la fuga reapareció ayer.'],
    listen: ['En principio, el plomero pasaría mañana por la mañana. Sin embargo, prefiero esperar a que llame antes de confirmarle la hora.', 'How certain is the appointment?', 'Likely but awaiting confirmation', 'Guaranteed for this morning', 'Definitely cancelled', '‹En principio› and the conditional qualify the expectation.'],
    read: ['Los compañeros de piso enviaron fotos fechadas en las que se aprecian manchas de humedad anteriores a su llegada. El propietario acepta una inspección sin pronunciarse por ello sobre quién asumirá el costo de las obras.', 'What remains unresolved?', 'Who will pay for the work', 'Whether anyone has documented the problem', 'Whether an inspection was accepted', 'Agreeing to inspect leaves responsibility for costs open.'],
    talk: [
        ['¿Es la primera vez que nota esta fuga?', 'Correct the assumption with a dated example.', 'De hecho, ya se la había comunicado en marzo.', 'Es la primera vez que vengo aquí.', 'Quizá habría que pintar.', 'The pluperfect places the earlier report before the current conversation.'],
        ['Le devolveré la llamada en cuanto pueda.', 'Request a specific follow-up while remaining polite.', '¿Podríamos acordar una llamada para el viernes?', 'No vuelva a llamarme.', 'En algún momento, entonces.', 'The conditional request turns a vague promise into a proposed appointment.']
    ],
    story: ['Un técnico puede ir el martes, pero solo estará tu compañera de piso. Trabaja desde casa y tiene una reunión importante a las diez.',
        ['Pedir una visita más tarde', 'El técnico puede retrasar la visita hasta el mediodía siempre que pueda estacionarse en el patio.', 'What must you arrange?', 'Access for the vehicle', 'A meeting room', 'The later visit depends on parking.'],
        ['Proponer el día siguiente', 'El técnico no tiene disponibilidad. En su lugar enviará a una compañera el miércoles por la mañana.', 'What changed besides the date?', 'Who will come', 'Who lives in the flat', '‹En su lugar› signals a substitute.']]
},
{
    id: 'interview', level: 'B2', title: 'Interview for a role', goal: 'Describe a setback and discuss working conditions.',
    words: [['el puesto', 'job position'], ['la candidatura', 'application for a position', 'la postulación'], ['la entrevista', 'job interview'], ['la competencia', 'skill or competency', 'la habilidad'], ['un fracaso', 'a failure'], ['hacer frente a', 'to face (a challenge)', 'enfrentarse a', 'enfrentar', 'hacer frente a un reto', 'hacer frente a un desafío', 'enfrentarse a un reto', 'enfrentarse a un desafío', 'enfrentar un reto', 'enfrentar un desafío']],
    lines: [['Aprendí a delegar.', 'I learned to delegate.', 'He aprendido a delegar.'], ['¿El puesto implica viajar?', 'Does the role involve travel?', '¿El puesto requiere viajar?', '¿El puesto implica viajes?']],
    verb: ['Para diciembre, ya ___ el proyecto piloto.', 'terminar (future perfect, nosotros)', 'habremos terminado', 'The future perfect presents an action as completed by a later point.'],
    grammar: ['Busco un puesto ___ me permita crecer.', 'Choose the relative subject of the second verb.', 'que', 'cual', 'cuyo', '‹Que› links the desired position to the quality it should have.'],
    fix: ['Soy responsable para la capacitación.', 'Soy responsable de la capacitación.', '‹Responsable› takes ‹de› to identify the area of responsibility.'],
    listen: ['Aquí valoramos mucho la autonomía. Eso no significa que vaya a tener que arreglárselas por su cuenta. Una tutora le acompañará durante las primeras seis semanas.', 'How will the role begin?', 'With support while developing independence', 'Without any guidance', 'With six weeks away from the team', 'The speaker corrects a possible misunderstanding about autonomy.'],
    read: ['Se valorará la experiencia en gestión de proyectos. En cambio, es imprescindible expresarse muy bien por escrito. Quienes pasen a la siguiente fase redactarán una nota a partir de un expediente incompleto.', 'What is an essential requirement?', 'Excellent writing skills', 'Previous project management experience', 'Providing a complete file in advance', '‹Se valorará› indicates a preference. ‹Imprescindible› marks a requirement.'],
    talk: [
        ['Hábleme de un proyecto que haya empezado mal.', 'Give a concrete problem and say how you responded.', 'Las funciones no estaban claras, así que repartí las tareas por escrito.', 'Siempre asumo mis responsabilidades.', 'Todo salió bien desde el principio.', 'A specific obstacle and response demonstrate a skill.'],
        ['En retrospectiva, ¿qué cambiaría?', 'Describe what you would have done earlier.', 'Habría aclarado las expectativas desde el primer día.', 'Nunca me arrepiento de nada.', 'La reunión duró dos horas.', 'The past conditional presents an unrealised alternative.']
    ],
    story: ['La persona que te entrevista te pregunta si podrías empezar el lunes. Aún debes terminar un encargo de tres días y quieres cumplir tu palabra.',
        ['Proponer empezar el jueves', 'Se valora tu franqueza. Solo te piden participar en una breve videollamada el lunes.', 'What is the Monday commitment?', 'A short online meeting', 'A full working day', '‹Solo› limits the scope of the request.'],
        ['Negociar con tu cliente actual', 'Acepta una entrega anticipada siempre que sigas disponible en caso de problemas.', 'What does the client expect?', 'That you remain reachable', 'A new three-day contract', '‹Disponible› here means reachable if needed.']]
},
{
    id: 'council', level: 'C1', title: 'Speak at a public hearing', goal: 'Distinguish consultation from consent and propose a safeguard.',
    words: [['la consulta pública', 'public consultation'], ['una salvedad', 'a reservation or caveat'], ['el vecino', 'local resident (man)', 'el residente'], ['al término de', 'at the end of', 'al final de'], ['recomendar', 'to recommend (an action)', 'propugnar'], ['con carácter provisional', 'on a provisional basis', 'de manera provisional']],
    lines: [['Quisiera hacer una salvedad.', 'I would like to voice a reservation.', 'Me gustaría hacer una salvedad.', 'Quisiera expresar una reserva.'], ['Eso sí, es preciso que todos puedan expresarse.', 'Even so, everyone must be able to speak.', 'Ahora bien, es necesario que todos puedan expresarse.']],
    verb: ['Con tal de que el ayuntamiento nos ___ el expediente, podremos pronunciarnos.', 'remitir (present subjunctive)', 'remita', '‹Con tal de que› introduces a condition and takes the subjunctive.'],
    grammar: ['___ una consulta previa, algunos vecinos cuestionan el procedimiento.', 'Attribute the dispute to the absence of consultation.', 'A falta de', 'Pese a', 'Gracias a', '‹A falta de› signals a missing condition.'],
    fix: ['Es indispensable que cada opinión queda registrada.', 'Es indispensable que cada opinión quede registrada.', 'The judgement of necessity triggers the subjunctive ‹quede›.'],
    listen: ['No cuestiono ni la utilidad del parque ni la urgencia de las obras. Lo que rechazo es que se interprete la falta de protestas como una señal de conformidad cuando la mitad del barrio ni siquiera sabía que existía la encuesta.', 'Which assumption is being challenged?', 'Silence implies informed approval', 'The park serves a useful purpose', 'The timetable is urgent', 'The double negative clears two points of agreement before the speaker challenges the inference drawn from silence.'],
    read: ['De los seiscientos hogares consultados, ochenta respondieron. Tres cuartas partes de quienes contestaron respaldan el proyecto. La comisión recomienda publicar la cifra junto con la tasa de respuesta y una advertencia sobre la exclusión de hecho de los hogares sin acceso a internet.', 'Which headline preserves the scope of the result?', 'Three in four respondents approve, with limited participation', 'Three in four local households back the plan', 'A majority of households failed to obtain internet access', 'The proportion describes the 80 respondents. Neither the views nor the connectivity of the remaining households can be inferred.'],
    talk: [
        ['¿Podemos concluir que el barrio respalda el proyecto?', 'Qualify the conclusion without dismissing the responses.', 'Las respuestas son favorables, con la salvedad de un posible sesgo de selección.', 'El apoyo es prácticamente unánime.', 'Estas respuestas carecen de todo interés.', 'A qualified evaluation retains the evidence while naming a possible limitation.'],
        ['¿Cómo despejar esa duda sin empezar de cero?', 'Propose a complementary way to reach excluded residents.', 'Complementemos la encuesta con sesiones presenciales de atención al público.', 'Repitamos sin cambios el cuestionario en línea.', 'Excluyamos del recuento a quienes no respondieron.', 'A different channel addresses the access barrier.']
    ],
    story: ['En vísperas de la votación circula una petición. Varias firmas proceden de personas que trabajan en el barrio sin vivir en él. El reglamento distingue entre residentes y usuarios.',
        ['Desglosar las firmas', 'Ambos grupos coinciden en los horarios, pero discrepan sobre el estacionamiento. El informe deja constancia de esa tensión.', 'What becomes visible after separating the groups?', 'An issue-specific disagreement', 'A blanket rejection by both groups', '‹Discrepar sobre› singles out the disputed issue.'],
        ['Solicitar un dictamen jurídico', 'La asesora aclara que se puede escuchar a los usuarios sin que su opinión equivalga a un voto. Anexas sus observaciones al acta.', 'How are the non-residents represented?', 'Their comments are recorded outside the vote', 'Their signatures count as votes', 'The ruling separates consultation rights from voting rights.']]
},
{
    id: 'press', level: 'C1', title: 'Correct a public statement', goal: 'Report claims cautiously and issue a precise correction.',
    words: [['la rectificación', 'published correction'], ['el alcance', 'scope'], ['el desmentido', 'official denial'], ['matizar', 'to qualify (a statement)', 'matizar una afirmación'], ['con toda probabilidad', 'in all likelihood', 'con toda verosimilitud'], ['de buena fuente', 'from a reliable source', 'de fuente fiable', 'de una fuente fiable', 'de fuente confiable', 'de una fuente confiable']],
    lines: [['Estas cifras están por confirmar.', 'These figures still need confirmation.', 'Estas cifras aún deben confirmarse.', 'Falta confirmar estas cifras.'], ['Conviene matizar esta afirmación.', 'This statement should be qualified.', 'Es preciso matizar esta afirmación.']],
    verb: ['Según fuentes sin confirmar, el comité ya ___ su decisión.', 'tomar (conditional perfect, unconfirmed report)', 'habría tomado', 'The reporting conditional distances the writer from the unverified claim.'],
    grammar: ['El comunicado se publicará ___ se hayan verificado las cifras.', 'Make publication follow completion of verification.', 'una vez que', 'antes de que', 'a menos que', 'The future time reference prompts the perfect subjunctive in the subordinate clause.'],
    fix: ['La dirección ha desmentida la noticia.', 'La dirección ha desmentido la noticia.', 'Past participles used with ‹haber› do not agree with the subject.'],
    listen: ['El posible cierre afectaría a dos sucursales y no a toda la red, como se ha publicado esta mañana. Insisto en el condicional porque la decisión presupuestaria no se tomará hasta el jueves.', 'Which update is justified?', 'Only two sites are under consideration, with no final decision', 'Two sites will definitely close on Thursday', 'The entire network is to close unless funding arrives', 'The correction narrows the scope and keeps the decision provisional. Thursday is the decision date.'],
    read: ['Nuestra edición de ayer anunció que el tiempo medio de tramitación se había reducido a la mitad. Se trataba en realidad de la mediana. La distinción importa porque unos cuantos expedientes excepcionalmente largos siguen influyendo en la media. Con todo, la tendencia general a la baja sigue estando acreditada.', 'Which aspect does the correction preserve?', 'The downward trend, with the statistic now identified correctly', 'The claim that the mean fell by half', 'The assertion that long cases have disappeared', 'The final concession retains the direction of change. The corrected statistic is the median.'],
    talk: [
        ['El alcalde habría dimitido. ¿Lo publicamos?', 'Ask for corroboration without endorsing the rumour.', '¿Contamos con una segunda fuente independiente?', 'Redactemos ya el balance de su mandato.', 'El alcalde dimite, queda claro.', 'The question keeps both truth and publication open.'],
        ['Su oficina se niega a hacer comentarios.', 'State exactly what the response establishes.', 'Solo podemos informar de que la oficina no hará comentarios.', 'Es una confirmación apenas disimulada.', 'Eso equivale a desmentir rotundamente la noticia.', 'Silence establishes neither confirmation nor denial.']
    ],
    story: ['Un comunicado anónimo anuncia la suspensión de una subvención. El beneficiario afirma haber recibido una carta que solo menciona un aplazamiento.',
        ['Solicitar la carta', 'La carta aplaza el pago dos meses sin cuestionar la concesión. Corriges el titular en consecuencia.', 'What did the letter change?', 'The payment date', 'The eligibility decision', '‹El pago› is distinct from ‹la concesión›, the award.'],
        ['Consultar al organismo financiador', 'Solo confirma la apertura de una revisión. Atribuyes cada versión a su fuente y dejas abierta la cuestión.', 'What can be reported as confirmed?', 'A review has begun', 'The award has been withdrawn', 'The institution confirms a process and leaves the outcome undecided.']]
},
{
    id: 'mediation', level: 'C1', title: 'Mediate a dispute', goal: 'Restate opposing views fairly and negotiate a trial agreement.',
    words: [['la molestia', 'disturbance'], ['la disputa', 'dispute', 'la controversia'], ['un acuerdo intermedio', 'a compromise', 'una solución de compromiso'], ['una contrapartida', 'something offered in return'], ['conciliar', 'to reconcile'], ['por ambas partes', 'on both sides', 'de ambos lados']],
    lines: [['Sus preocupaciones son legítimas.', 'Your concerns are legitimate. (formal)'], ['Quedan por definir las condiciones.', 'The terms have yet to be defined.', 'Falta definir las condiciones.']],
    verb: ['Sería deseable que ambas partes ___ un compromiso por escrito.', 'asumir (imperfect subjunctive)', 'asumieran', 'The conditional judgement is followed by the imperfect subjunctive.', 'asumiesen'],
    grammar: ['El mediador propuso un plazo ___ cada parte pudiera consultar a su equipo.', 'Express the intended purpose of the delay.', 'para que', 'por miedo a que', 'porque', 'The purpose concerns a different subject, so a finite subjunctive clause is appropriate.'],
    fix: ['Es una objeción cuyo alcance lo comprendo.', 'Es una objeción cuyo alcance comprendo.', 'The relative phrase ‹cuyo alcance› already supplies the direct object in this standard written construction.'],
    listen: ['Se nos atribuye la intención de impedir cualquier evento. Solo pedimos que, a partir de las diez de la noche, las entregas se hagan por la entrada que da a la avenida, para evitarles a los vecinos el ruido de los carritos.', 'Which summary would the residents recognise as fair?', 'Reroute late deliveries to limit noise', 'Suspend all events after ten', 'Ban deliveries throughout the evening', 'The speaker distances the group from an attributed intention and specifies a narrower request.'],
    read: ['La asociación acepta una prueba de seis semanas a condición de que ambas partes intervengan en el registro de las molestias. El administrador accede siempre y cuando los datos no se hagan públicos antes de la reunión de evaluación. Este intercambio no supone un compromiso definitivo.', 'Which proposal meets both conditions?', 'Joint monitoring with publication deferred until the review', 'Permanent restrictions based on a private report', 'Immediate publication of measurements taken by one side', 'Both parties participate in collecting evidence and publication is delayed.'],
    talk: [
        ['¡A los organizadores les da igual que podamos dormir!', 'Reframe the accusation as a need.', 'Si le entiendo bien, quiere poder descansar a partir de cierta hora.', 'Es verdad que son de una negligencia insólita.', 'Está exagerando.', 'A tentative paraphrase identifies the need while leaving motives open.'],
        ['¿Y cómo se supone que vamos a descargar el material en silencio?', 'Invite the other party to propose a workable route.', '¿Qué acceso permitiría limitar el ruido sin dificultar la descarga?', 'Basta con hacer menos ruido.', 'Entonces rechazan cualquier acuerdo.', 'The open question preserves both logistical access and quieter nights.']
    ],
    story: ['Ambas partes piden garantías. Hay un principio de acuerdo, pero aún no se ha fijado un método de seguimiento.',
        ['Designar dos interlocutores', 'La pareja centraliza los avisos. Los incidentes quedan mejor documentados, aunque su frecuencia apenas ha disminuido.', 'What has improved most?', 'Documentation', 'The frequency of disturbances', 'The concessive clause limits the reported improvement.'],
        ['Organizar una evaluación semanal', 'Se suavizan los intercambios. Sin embargo, a los voluntarios les cuesta reservar una tarde cada semana. Se propone una reunión mensual.', 'Why adjust the schedule?', 'To keep the workload sustainable', 'Because the discussions became more hostile', 'The limitation concerns volunteer availability.']]
},
{
    id: 'grant', level: 'C1', title: 'Review a funding decision', goal: 'Separate eligibility, priority and an enforceable commitment.',
    words: [['la subvención', 'grant or subsidy'], ['el recurso', 'appeal (administrative)'], ['el justificante', 'supporting document', 'el comprobante'], ['el expediente', 'file of documents'], ['a falta de', 'in the absence of', 'en ausencia de'], ['acogerse a', 'to invoke or rely on (a right)', 'invocar', 'acogerse a un derecho', 'invocar un derecho']],
    lines: [['Esta decisión no prejuzga el resultado del recurso.', 'This decision does not prejudge the outcome of the appeal.', 'Esta decisión no anticipa el resultado del recurso.'], ['Le agradeceríamos que precisara los criterios.', 'We would appreciate it if you could clarify the criteria.', 'Le agradeceríamos que precisase los criterios.', 'Le agradeceríamos que aclarara los criterios.']],
    verb: ['Le ___ que adjuntara los justificantes.', 'agradecer (conditional, nosotros)', 'agradeceríamos', 'The conditional makes the request courteous and is followed here by ‹adjuntara›.'],
    grammar: ['Los criterios ___ se basó el comité figuran en el anexo.', 'Supply the preposition and relative pronoun used by the verb.', 'en los que', 'a quienes', 'cuyos', '‹Basarse en› retains ‹en› in the relative construction.'],
    fix: ['Los documentos que han adjuntados al expediente son legibles.', 'Los documentos que han adjuntado al expediente son legibles.', '‹Haber› takes an invariable participle.'],
    listen: ['Su asociación sí cumple los requisitos, se lo confirmo. Dicho esto, la prioridad concedida a los barrios periféricos podría perjudicarles este año. Nada les impide presentar una solicitud conjunta con una entidad de uno de esos barrios.', 'Which advice is being offered indirectly?', 'Consider a partner in a priority area', 'Wait until the association qualifies', 'Register a fictitious address', 'The final sentence points to a lawful possibility while leaving the choice to the applicant.'],
    read: ['El acuse de recibo certifica la presentación del expediente en la fecha indicada. En ningún caso supone una promesa de financiación. Si se solicita documentación adicional, el plazo de evaluación se suspende hasta su recepción sin que se altere el orden inicial de presentación.', 'What happens when extra documents are requested?', 'The evaluation clock stops and the original order is retained', 'The application loses its place but gains provisional funding', 'The receipt becomes a binding commitment', 'The text distinguishes the evaluation period from the order of submission.'],
    talk: [
        ['Su presupuesto depende de una ayuda que todavía no se ha concedido.', 'Acknowledge the risk and identify a fallback.', 'Somos conscientes de ello y hemos previsto un escenario sin esa ayuda.', 'Es imposible que rechacen la solicitud.', 'Nuestro presupuesto coincide con el del año pasado.', 'An acknowledgement followed by a contingency directly addresses the objection.'],
        ['¿Qué gastos se aplazarían en ese caso?', 'Protect essential costs and postpone a purchase.', 'Mantendríamos los salarios y aplazaríamos la compra del equipo.', 'Los salarios ya se han pagado.', 'La compra del equipo tendría prioridad absoluta.', 'Two conditional verbs set out a consistent fallback budget.']
    ],
    story: ['Se acerca la fecha límite. Un socio tarda en enviar un certificado que la convocatoria califica de deseable. La firma del responsable, en cambio, es obligatoria.',
        ['Presentar el expediente firmado', 'La solicitud es admisible. Sin embargo, el jurado lamenta no poder verificar el alcance de la colaboración.', 'What is the consequence?', 'The bid is eligible but less well supported', 'It is automatically rejected', 'A desirable item may affect evaluation even when it is optional.'],
        ['Esperar el certificado', 'Llega al día siguiente del cierre. La plataforma rechaza cualquier envío nuevo, por muy buena que sea la documentación.', 'Which requirement proved decisive?', 'Timely submission', 'The wording of the certificate', 'The concession makes the quality of the evidence irrelevant to a missed deadline.']]
},
{
    id: 'reviewer', level: 'C2', title: 'Read between the lines', goal: 'Interpret faint praise and preserve a critic’s implied judgement.',
    words: [['una lítote', 'an understatement by negation', 'una litotes', 'una lítotes', 'una litote'], ['la réplica', 'stage line or retort'], ['la apuesta estética', 'deliberate artistic stance'], ['el intermedio', 'interval in a show'], ['a medias palabras', 'by implication', 'de manera velada'], ['dejar que desear', 'to leave much to be desired']],
    lines: [['Lo menos que se puede decir es que el público estaba dividido.', 'The least one can say is that the audience was divided.', 'Lo menos que puede decirse es que el público estaba dividido.'], ['La puesta en escena no carece de mérito.', 'The staging is not without merit.', 'La puesta en escena no está exenta de mérito.']],
    verb: ['De haber sido deliberado el silencio, otra cosa ___.', 'ser (conditional perfect)', 'habría sido', 'An infinitive with ‹de› can introduce a counterfactual condition. The result takes the conditional perfect.'],
    grammar: ['___ lo que se diga, la última escena debe mucho al azar.', 'Concede whatever may be said about it.', 'Dígase', 'Diciendo', 'Diría', 'Repeating the verb in the subjunctive creates a free-choice concessive expression.'],
    fix: ['Sean cual sean sus defectos, la obra no deja indiferente.', 'Sean cuales sean sus defectos, la obra no deja indiferente.', '‹Cuales› agrees with the plural ‹defectos›.'],
    listen: ['No quisiera parecer desagradecido. Digamos que, entre todas las audacias anunciadas en el programa, la más llamativa fue concedernos, entre una réplica y otra, tiempo de sobra para releer el programa de cabo a rabo.', 'What is the critic slyly attacking?', 'The performance’s ponderous pace', 'The programme’s factual inaccuracies', 'The actor’s failure to learn the lines', 'The exaggerated time available to read between lines turns apparent praise into a complaint about pacing.'],
    read: ['Es de agradecer que la dirección haya resistido la tentación de emocionarnos. El público, de una compostura ejemplar, solo abandonó su reserva cuando, apenas caído el telón, se abrieron las puertas. Se diría que la libertad, incluso a esas horas, sigue teniendo adeptos.', 'Which observation sustains the final irony?', 'The audience showed enthusiasm only when able to leave', 'The director explicitly addressed political freedom', 'The crowd disrupted the performance with applause', 'The last sentence reframes the opening of the doors as liberation, reversing the apparent compliments.'],
    talk: [
        ['Por lo visto, la velada le pareció inolvidable, ¿no?', 'Echo the praise while implying that the memory is painful.', 'Muy a mi pesar, me temo que, en efecto, jamás la olvidaré.', 'Me alegra conservar tan grato recuerdo.', 'Ya ni me acuerdo.', 'The regret changes the value of the memory without denying its persistence.'],
        ['Al menos la iluminación estuvo lograda, ¿verdad?', 'Concede one merit while implying it was isolated.', 'Tuvo el mérito de hacernos olvidar el texto por un instante.', 'Toda la producción tuvo la misma calidad excepcional.', 'Fue tan decepcionante como todo lo demás.', 'The merit lies in distracting the audience from another element.']
    ],
    story: ['Tu redacción quiere conservar el tono de la crónica evitando un ataque personal contra la protagonista. La frase en cuestión atribuye el único escalofrío de la noche a una corriente de aire.',
        ['Conservar la ironía apuntando a la sala', '«El único escalofrío nos llegó desde el fondo de la sala, donde una ventana cerraba mal». Sobrevive la pulla, pero se amplía su blanco.', 'What has been preserved?', 'An indirect judgement about the evening', 'A factual claim about the actor’s health', 'The double meaning of a shiver carries the criticism.'],
        ['Eliminar la insinuación', '«La representación nos dejó fríos». Se mantiene el juicio, a costa del pequeño rodeo que hacía sonreír.', 'What did the editor sacrifice?', 'The elaborate comic indirection', 'The negative assessment', 'The shortened verdict retains an idiom but drops the miniature comic scene.']]
},
{
    id: 'translate', level: 'C2', title: 'Translate for the stage', goal: 'Defend a translation that preserves rhythm, ambiguity and intent.',
    words: [['el sobreentendido', 'implied meaning', 'la insinuación'], ['un giro', 'a turn of phrase'], ['el contrasentido', 'misreading of the sense', 'el error de interpretación'], ['a destiempo', 'at the wrong moment'], ['un doble sentido', 'a double meaning'], ['dar cuenta de', 'to convey or account for']],
    lines: [['La expresión se presta a confusión.', 'The expression lends itself to confusion.', 'La fórmula se presta a confusión.'], ['Toda la dificultad radica en el ritmo.', 'The whole difficulty lies in the rhythm.', 'La dificultad estriba enteramente en el ritmo.']],
    verb: ['Por fiel que fuera, esa versión no ___ la escena.', 'salvar (conditional)', 'salvaría', '‹Por› followed by an adjective and ‹que› introduces the concessive clause.'],
    grammar: ['___ fiel que sea, la traducción pierde el juego de palabras.', 'Concede any degree of fidelity using an intensifier before the adjective.', 'Por', 'Para', 'Según', '‹Por› plus adjective and ‹que› expresses a concession about degree.'],
    fix: ['Se dio de cuenta del error de interpretación demasiado tarde.', 'Se dio cuenta del error de interpretación demasiado tarde.', 'The idiom is ‹darse cuenta de›. The preposition follows ‹cuenta›.'],
    listen: ['Me reprochan haber sacrificado la literalidad. Me declaro culpable, con la salvedad de que una amenaza susurrada en tres sílabas se convierte en sermón si le concedemos quince. Díganme ustedes cuál de las dos versiones traiciona la escena.', 'What standard of fidelity does the speaker propose?', 'Preserving the effect of the line in performance', 'Preserving the exact number of words in every line', 'Avoiding all references to threats', 'The rhetorical question redirects attention from dictionary equivalence to the force of a brief threat.'],
    read: ['En una primera lectura la expresión parece inocua. Solo dos escenas más tarde, cuando el público se entera de que el testigo ha mentido, adquiere valor de confesión. Al explicitar la mentira desde el inicio, la versión propuesta le ahorra al espectador un esfuerzo que quizá apreciara más de lo que se cree.', 'What would the proposed translation deprive the audience of?', 'The pleasure of reinterpreting an earlier line', 'An explicit confession at the opening', 'Knowledge that a witness appears in the play', 'The supposed saving of effort is an ironic description of lost retrospective discovery.'],
    talk: [
        ['Este juego de palabras es intraducible. Mejor suprimirlo.', 'Propose compensating elsewhere for the lost effect.', '¿Y si trasladáramos el juego a la réplica siguiente?', 'Dejemos el original sin más indicaciones.', 'Nunca ha habido ahí efecto cómico alguno.', 'Compensation recreates a local effect in a different position.'],
        ['Corremos el riesgo de estropear el remate.', 'Propose testing that risk in performance.', 'Hagamos que lean ambas versiones en voz alta antes de decidir.', 'El remate no requiere comprobación.', 'No le enseñemos la variante a nadie.', 'A reading makes timing and emphasis audible.']
    ],
    story: ['La última réplica debe poder entenderse a la vez como promesa y amenaza. La actriz te pregunta si conviene despejar la ambigüedad en los sobretítulos.',
        ['Mantener una fórmula abierta', '«Puede contar conmigo». Según la pausa, la seguridad con que se dice tranquiliza o inquieta. La dirección conserva el control.', 'Who still shapes the double reading?', 'The performers and director', 'Only the audience member reading a note', 'The written line leaves delivery free to steer interpretation.'],
        ['Explicitar la intención amenazante', '«No se me escapará». La intención queda clara, pero la sonrisa final ya no puede interpretarse como una muestra de ternura.', 'What is lost?', 'A plausible affectionate interpretation', 'The threatening interpretation', 'A single explicit meaning narrows how the smile can be read.']]
},
{
    id: 'voice', level: 'C2', title: 'An unreliable narrator', goal: 'Trace shifts in perspective and distinguish memory from inference.',
    words: [['la perspectiva retrospectiva', 'hindsight'], ['la verosimilitud', 'plausibility'], ['la reticencia', 'reticence'], ['sin que lo sepa', 'without their knowledge', 'sin su conocimiento'], ['un indicio', 'a clue', 'una pista'], ['pasar por alto', 'to pass over in silence', 'silenciar']],
    lines: [['Nada permite afirmarlo.', 'Nothing allows us to assert that.', 'Nada nos permite afirmarlo.', 'No hay nada que permita afirmarlo.'], ['Ese detalle dice mucho del narrador.', 'That detail says a lot about the narrator.', 'Ese detalle dice mucho sobre el narrador.']],
    verb: ['Apenas ella ___ la puerta, se hizo el silencio.', 'cruzar (preterite)', 'cruzó', '‹Apenas› links two successive completed events.'],
    grammar: ['No es ___ recuerda lo que me intriga, sino lo que omite.', 'Complete the first nominal relative construction.', 'lo que', 'lo cual', 'cuyo', '‹Lo que› forms a nominal relative for the remembered content.'],
    fix: ['El personaje recuerda de haber cerrado la puerta.', 'El personaje recuerda haber cerrado la puerta.', '‹Recordar› takes a direct complement. ‹Acordarse› takes ‹de›.', 'El personaje se acuerda de haber cerrado la puerta.'],
    listen: ['Recuerdo perfectamente la lluvia en los cristales. Salvo que, ahora que lo pienso, aquel cuarto no tenía ventanas. Es cierto que mi hermana me contó tantas veces lo de la tormenta que sería de mal gusto disputarle el recuerdo.', 'How does the last remark change the opening?', 'It suggests a borrowed memory dressed up as personal recollection', 'It proves the sister was absent during the storm', 'It resolves the contradiction by moving the narrator outdoors', 'The speaker makes a joke about ownership of a memory after admitting a physical impossibility.'],
    read: ['Aseguraba que jamás había abierto la carta. La tinta, añadió enseguida, era de ese azul desvaído que daba a las disculpas de su madre un aire de borrador. Me abstuve de señalarle que el sobre era opaco. ¿Para qué estropear una certeza tan hermosa?', 'Which interpretation best accounts for the final question?', 'The observer notices the contradiction and chooses to let it stand', 'The observer accepts the claim because the envelope was opaque', 'The observer establishes who wrote the letter from the colour alone', 'The detailed description of unseen ink undermines the denial. The question signals deliberate restraint.'],
    talk: [
        ['¿Sostiene usted, entonces, que miente?', 'Resist a leap from inconsistency to deliberate deceit.', 'Hablaría de una fisura en su relato sin prejuzgar su intención.', 'La contradicción basta para demostrar su mala fe.', 'Su testimonio me parece incuestionable.', 'The measured reply keeps evidence separate from intent.'],
        ['¿Y el narrador que guarda silencio?', 'Suggest complicity while keeping the interpretation open.', 'Su silencio bien podría hacerlo cómplice de la ficción.', 'Confiesa expresamente haber inventado la escena.', 'No ha advertido el menor detalle.', 'The modal construction marks a plausible inference as an interpretation.']
    ],
    story: ['Adaptas para el teatro un relato en primera persona. La narradora dice haberlo olvidado todo y luego describe minuciosamente el ruido de los pasos en la grava.',
        ['Hacer oír los pasos antes del relato', 'El ruido precede a las palabras y parece desencadenarlas. El público atribuye el recuerdo a un retorno involuntario del pasado.', 'What function does the noise acquire?', 'A trigger for recollection', 'Proof of deliberate fabrication', 'The staging makes the sensory cue precede the memory.'],
        ['Confiar los detalles a una segunda voz', 'Las dos voces se superponen. Ya no se sabe si la narradora recuerda o si hace suyo el relato ajeno.', 'What becomes uncertain?', 'Whose memory is being voiced', 'Whether anyone hears the sound', 'The overlap blurs the origin of the account.']]
},
{
    id: 'mentor', level: 'C2', title: 'Coach a new playwright', goal: 'Turn blunt feedback into precise, constructive advice without losing its force.',
    words: [['el escollo', 'pitfall'], ['el desenlace', 'resolution of a plot'], ['adrede', 'deliberately', 'a propósito'], ['con tino', 'judiciously', 'con buen criterio'], ['fundamentar', 'to substantiate', 'sustentar'], ['lo no dicho', 'what goes unsaid', 'lo que se calla']],
    lines: [['Guardémonos de sacar conclusiones precipitadas.', 'Let’s avoid drawing hasty conclusions.', 'Evitemos sacar conclusiones precipitadas.', 'No nos apresuremos a sacar conclusiones.'], ['La escena ganaría si se condensara.', 'The scene would benefit from being tighter.', 'La escena ganaría si se acortara.', 'La escena se beneficiaría de una mayor concisión.']],
    verb: ['Habría sido una lástima que se ___ esa réplica.', 'suprimir (imperfect subjunctive)', 'suprimiera', 'A retrospective judgement licenses the imperfect subjunctive. Both endings are standard.', 'suprimiese'],
    grammar: ['La escena convence ___ se resiste a la tentación de explicarlo todo.', 'Express a causal intensification meaning “all the more because”.', 'tanto más cuanto que', 'a menos que', 'sin que', '‹Tanto más cuanto que› adds a reason that strengthens the judgement.'],
    fix: ['Las escenas que vi ensayar ayer merecen de una revisión.', 'Las escenas que vi ensayar ayer merecen una revisión.', '‹Merecer› takes the direct object ‹una revisión› without ‹de› here.'],
    listen: ['Si me detengo en las tres últimas líneas es precisamente porque, hasta ese momento, usted había confiado en el espectador. El personaje termina diciéndonos lo que tanto nos había complacido entender sin su ayuda.', 'What change is the mentor indirectly recommending?', 'Cut back an explanation the audience no longer needs', 'Give the character an earlier explanatory speech', 'Make the ending spell out the moral more clearly', 'The earlier trust is praised so as to expose a lapse in the final lines.'],
    read: ['El silencio que sigue a la confesión no es un vacío que haya que llenar. Es justo ahí donde, por primera vez, el otro personaje tiene la posibilidad de no contestar. Privarlo de esa pausa, aunque fuera en nombre del ritmo, equivaldría a quitarle el único gesto de libertad que se le ha concedido.', 'Why does the mentor defend the pause?', 'It gives a character agency by making non-response a choice', 'It fills a gap left by an unfinished speech', 'It accelerates the pace of the confession', 'The passage treats the opportunity to withhold a reply as a dramatic action in its own right.'],
    talk: [
        ['¿Le parece entonces que mi desenlace es un fracaso?', 'Reject the sweeping verdict and isolate a fixable issue.', 'Me incomoda menos el desenlace que la insistencia con que lo comenta.', 'No hay nada que salvar en las últimas páginas.', 'Ha escrito una obra maestra sin el menor defecto.', 'The comparative construction narrows the criticism to an identifiable choice.'],
        ['¿Cortaría las tres réplicas?', 'Invite experimentation while preserving the writer’s agency.', '¿Qué le parecería probar una lectura sin ellas, con la opción de recuperarlas después?', 'Elimínelas y asunto resuelto.', 'Me da exactamente igual que las conserve.', 'A reversible reading test acknowledges both uncertainty and authorship.']
    ],
    story: ['Una autora novel ha escrito dos finales. En uno las hermanas se reconcilian. En el otro una ofrece una llave que la otra duda en aceptar. Te pide que elijas por ella.',
        ['Pedirle que defienda cada final', 'Al defender el primero, descubre que lo que la atrae del segundo es precisamente la falta de garantías. Elige la llave.', 'What does the chosen ending preserve?', 'Uncertainty about reconciliation', 'Certainty that the sisters reconcile', 'The object offers a possibility whose acceptance remains undecided.'],
        ['Organizar dos lecturas a ciegas', 'Los oyentes se dividen por igual, pero todos recuerdan la llave. La autora decide conservar el gesto antes de una reconciliación explícita.', 'How did the feedback influence the revision?', 'It prompted a synthesis built around a memorable gesture', 'It compelled her to accept a majority verdict', 'No ending won a majority. The shared memory of the key suggested a third solution.']]
},
];
