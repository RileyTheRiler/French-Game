// Mexican Spanish. The pictures and story are shared. The language
// targets include subject omission, clitics, aspect and tú / usted.
export const spanishScenes = {
    hello: {
        setting: 'Mum takes you outside the bakery. A little orange visitor brushes past your feet.',
        speaker: 'Mum', pictures: true,
        focus: 'A single word can call someone, name a thing or ask for it. Mum adds the rest of the sentence.',
        cue: ['¿Ves el gato?', 'Can you see the cat?', 'Who just walked past?', 'cat', 'bear', 'ball'],
        reply: ['Mum waves. Say hi.', '¡Hola!', 'Hi!', '¡No!', '¡Ahí!'],
        build: ['Call for Mum.', '¡Mamá!', 'Mum!', 'Papá', 'Bebé'],
        transfer: ['Point to the glass and ask for water in one word.', '¡Agua!', 'Water!', 'Leche', 'Gato'],
        close: ['¿Quieres agua? ¡Toma!', 'You want some water? Here you go!']
    },
    more: {
        setting: 'You bring your teddy to the bakery window. Dad makes the little bear dance while you have a snack.',
        speaker: 'Dad', pictures: true,
        focus: 'One short word for “more” can go right before different things you want. Dad turns your two-word idea into a question.',
        cue: ['¡Mira tu osito!', 'Look at your teddy bear!', 'Who is dancing?', 'bear', 'cat', 'book'],
        reply: ['Ask Dad to do it again.', '¡Otra vez!', 'Again!', '¡Ya no!', '¡Aquí está!'],
        build: ['Ask for more water in two words.', 'Más|agua.', 'More water.', 'leche'],
        transfer: ['Now ask for more bread in the same way.', 'Más|pan.', 'More bread.', 'agua'],
        close: ['¿Quieres más pan? Aquí tienes.', 'You want more bread? Here you go.']
    },
    'my-turn': {
        setting: 'Lina kicks a ball to you. Her mum offers you a snack before the next game.',
        speaker: 'Lina’s mum', pictures: true,
        focus: 'The verb ending tells us who is asking. You can leave out the separate word for “I”. Try it with two different objects.',
        cue: ['¿Quieres una manzana?', 'Do you want an apple?', 'Which snack is she offering?', 'apple', 'water', 'milk'],
        reply: ['Turn it down for now.', '¡Ahorita no!', 'Not right now!', '¡Sí, gracias!', '¡Otra más!'],
        build: ['Tell Lina “I want the ball.”', 'Quiero|la pelota.', 'I want the ball.', 'Tengo'],
        transfer: ['After the game, ask for a drink. “I want water.”', 'Quiero|agua.', 'I want water.', 'pan'],
        close: ['¿Quieres agua? Aquí tienes tu vaso.', 'You want water? Here’s your glass.']
    },
    where: {
        setting: 'The ball bounces down the steps. You and Lina search the little garden.',
        speaker: 'Lina',
        focus: 'Put the question word first. For the answer, use the location verb with a phrase that tells us where to look.',
        cue: ['¡Busca debajo de la banca!', 'Look under the bench!', 'Where should you look?', 'Under the bench', 'On the bench', 'Behind the door'],
        reply: ['Ask where your ball is.', '¿Dónde está mi pelota?', 'Where’s my ball?', '¿De quién es la pelota?', '¿Es roja mi pelota?'],
        build: ['You spot the ball. Say “It’s behind the tree.”', 'Está|detrás|del árbol.', 'It’s behind the tree.', 'delante'],
        transfer: ['Lina asks about the cat. Say “It’s under the bench.”', 'Está|debajo|de la banca.', 'It’s under the bench.', 'encima'],
        close: ['¡El gato está debajo de la banca y la pelota está detrás del árbol!', 'The cat is under the bench and the ball is behind the tree!']
    },
    why: {
        setting: 'You hop over a puddle. A bright paper kite sails past the garden wall for the first time.',
        speaker: 'Lina',
        focus: 'A question asking why uses two written words. The reason starts with one joined word. Listen for the emphasis.',
        cue: ['¿Por qué sube el papalote?', 'Why is the kite going up?', 'What is Lina asking about?', 'Why the kite rises', 'Where the kite landed', 'Who made the kite'],
        reply: ['Explain that the wind is blowing.', 'Porque hace viento.', 'Because it’s windy.', 'Porque es de noche.', 'Porque llueve.'],
        build: ['Say “I’m running because it’s raining.”', 'Corro|porque|está lloviendo.', 'I’m running because it’s raining.', 'hace sol'],
        transfer: ['The sun comes out. Say “I’m playing because it’s sunny.”', 'Juego|porque|hace sol.', 'I’m playing because it’s sunny.', 'hace frío'],
        close: ['¡Ya salió el sol y podemos volar el papalote!', 'The sun is out and we can fly the kite!']
    },
    yesterday: {
        setting: 'You put a scrap of red paper in your bag. It reminds you of yesterday’s flight.',
        speaker: 'Dad',
        focus: 'Use two completed past actions to tell what happened in order. Notice where the stress falls in the verbs.',
        cue: ['Ayer, ¿quién sostuvo el hilo?', 'Yesterday, who held the string?', 'What does Dad want to know?', 'Who held the string', 'Who cut the paper', 'Who packed the bag'],
        reply: ['Tell him Lina held it.', '¡Fue Lina!', 'It was Lina!', '¡Fui yo!', '¡Fue mamá!'],
        build: ['Tell him “I ran and then I fell.”', 'Corrí|y luego|me caí.', 'I ran and then I fell.', 'me reí'],
        transfer: ['Tell the next bit. “I laughed and then I got up.”', 'Me reí|y luego|me levanté.', 'I laughed and then I got up.', 'lloré'],
        close: ['Qué bueno que te levantaste. ¡El papalote despegó!', 'Good thing you got up again. The kite took off!']
    },
    list: {
        setting: 'You and Lina run to the fruit stand. She reads out the list for your small picnic.',
        speaker: 'Lina',
        focus: 'Connect a measure to the fruit with a preposition. At a Mexican market, a short question is a friendly way to place an order.',
        cue: ['Necesitamos tres manzanas y dos peras.', 'We need three apples and two pears.', 'Which list did you hear?', 'Three apples and two pears', 'Two apples and three pears', 'Three apples and two oranges'],
        reply: ['Ask the vendor how much the pears cost.', '¿A cómo están las peras?', 'How much are the pears?', '¿Tiene peras?', '¿Quiere peras?'],
        build: ['The whole club is coming! Ask the vendor “Can I have a kilo of apples?”', '¿Me da|un kilo|de manzanas?', 'Can I have a kilo of apples?', 'de peras'],
        transfer: ['There aren’t enough pears. Ask “Can I have two kilos of oranges?”', '¿Me da|dos kilos|de naranjas?', 'Can I have two kilos of oranges?', 'de manzanas'],
        close: ['¡Ya tenemos suficiente para compartir con todo el club!', 'We have enough to share with the whole club!']
    },
    directions: {
        setting: 'There is a map on the back of the picnic list. Lina needs to find the kite field.',
        speaker: 'Lina',
        focus: 'Give a friend brief commands. Follow each action with a landmark or direction. Use a time word to signal the next turn.',
        cue: ['Estoy frente a la fuente, cerca del mercado.', 'I’m in front of the fountain, near the market.', 'Where is Lina waiting?', 'In front of the fountain', 'Across the bridge', 'Inside the market'],
        reply: ['Tell her to go straight ahead.', 'Sigue derecho.', 'Go straight ahead.', 'Da vuelta a la derecha.', 'Regresa por donde viniste.'],
        build: ['“Cross the bridge, then turn left.”', 'Cruza|el puente|y luego da vuelta|a la izquierda.', 'Cross the bridge, then turn left.', 'a la derecha'],
        transfer: ['“Go past the school, then turn right.”', 'Pasa por|la escuela|y luego da vuelta|a la derecha.', 'Go past the school, then turn right.', 'a la izquierda'],
        close: ['¡Ya veo el campo y tu papalote rojo!', 'I can see the field and your red kite!']
    },
    promise: {
        setting: 'You lead the way home. The kite has a tear and a younger neighbour wants to borrow it.',
        speaker: 'Lina',
        focus: 'Report a promise made earlier. The conditional form places an action in the future as seen from that earlier time.',
        cue: ['Voy a arreglar el papalote antes de prestarlo.', 'I’ll repair the kite before lending it.', 'What will happen first?', 'Lina will fix the kite', 'Lina will lend the kite', 'Lina will buy a kite'],
        reply: ['Explain to your younger neighbour what Lina means.', 'Hay que esperar un poco.', 'We need to wait a bit.', 'Ya podemos llevárnoslo.', 'No quiere prestarlo.'],
        build: ['Report her plan. “Lina said she would fix the kite.”', 'Lina dijo|que|arreglaría|el papalote.', 'Lina said she would fix the kite.', 'prestaría'],
        transfer: ['Lina calls back, “I’ll bring the string too, I promise!” Tell your neighbour “She promised she would bring the string.” Leave the subject implied.', 'Prometió|que|traería|el hilo.', 'She promised she would bring the string.', 'cortaría'],
        close: ['¡Aquí están el hilo y el papalote, como te prometí!', 'Here are the string and the kite, as promised!']
    },
    plans: {
        setting: 'A few years later, you and your friends cycle to the field. Thunder rumbles in the distance.',
        speaker: 'Lina',
        focus: 'A present condition paired with a future result can describe a realistic possibility. Notice the order of the verbs.',
        cue: ['Si vuelve a tronar, nos vamos a casa.', 'If we hear thunder again, we’re going home.', 'What would send the group home?', 'More thunder', 'A flat tyre', 'Less wind'],
        reply: ['Suggest shelter in the library.', '¿Y si vamos a la biblioteca?', 'How about going to the library?', '¿Seguimos hasta el campo?', '¿Y si volvemos a casa?'],
        build: ['“If it rains, we’ll stay inside.” Start with the condition.', 'Si llueve,|nos|quedaremos|adentro.', 'If it rains, we’ll stay inside.', 'afuera'],
        transfer: ['“If the sky clears, we’ll go out again.” Start with the condition.', 'Si se despeja|el cielo,|volveremos|a salir.', 'If the sky clears, we’ll go out again.', 'a dormir'],
        close: ['Ya quedamos. Vamos a esperar aquí a que pase la tormenta.', 'It’s settled. We’ll wait out the storm here.']
    },
    bargain: {
        setting: 'Across town, the club has enough money for new paper or stronger string. The vote is tied.',
        speaker: 'Lina',
        focus: 'Recognise your friend’s point of view and suggest an alternative. A conditional form softens the proposal.',
        cue: ['El papel está bonito, pero se nos puede romper el hilo.', 'The paper is pretty, but the string might break on us.', 'What worries Lina?', 'The string might break', 'The paper might tear', 'The vote might be late'],
        reply: ['Show you understand her concern.', 'Entiendo lo que te preocupa.', 'I understand what worries you.', 'Me da igual.', 'Otra vez estás exagerando.'],
        build: ['“You’re right, but we could reuse the paper.” Begin by agreeing.', 'Tienes razón,|pero|podríamos|reutilizar el papel.', 'You’re right, but we could reuse the paper.', 'tirar el papel'],
        transfer: ['“I understand, but we could share the cost.” Begin with understanding.', 'Entiendo,|pero|podríamos|compartir los gastos.', 'I understand, but we could share the cost.', 'duplicar los gastos'],
        close: ['¡Trato hecho! Compramos el hilo entre todos y nos quedamos con el papel.', 'Deal! We’ll buy the string together and keep the paper.']
    },
    permission: {
        setting: 'You plan an exhibition in the station square. Ask a friend and then a town official for help.',
        speaker: 'Lina',
        focus: 'Many speakers here use the familiar form with a close friend and the respectful form with an official. Listen for a final consonant on the familiar verb.',
        cue: ['Tenemos que pedir permiso en el ayuntamiento.', 'We need to ask the town hall for permission.', 'Who can grant permission?', 'The town authorities', 'The kite club', 'The train driver'],
        reply: ['Ask a close friend informally for help.', '¿Me puedes ayudar?', 'Can you help me?', '¿Me podría ayudar usted?', '¿Te puedo ayudar?'],
        build: ['Ask your friend “Could you confirm the date for me?” Use the familiar conditional.', '¿Me|podrías|confirmar|la fecha?', 'Could you confirm the date for me?', 'cambiar'],
        transfer: ['Ask the official “Could you confirm the date for me, please?” Use the respectful conditional.', '¿Me|podría|confirmar la fecha,|por favor?', 'Could you confirm the date for me, please?', 'cambiar la fecha'],
        close: ['¡El ayuntamiento dio permiso para el sábado!', 'The town hall approved it for Saturday!']
    },
    studio: {
        setting: 'The first exhibition draws a crowd. Years later, you take the tram to a workshop that the club could share.',
        speaker: 'Workshop manager',
        focus: 'Explain what a plan makes possible for someone else. The change of subject after “so that” calls for the subjunctive here.',
        cue: ['El salón está libre por las tardes, menos los jueves.', 'The room is available in the afternoons, except on Thursdays.', 'Which slot is unavailable?', 'Thursday afternoon', 'Friday afternoon', 'Tuesday afternoon'],
        reply: ['Propose a different afternoon.', '¿Le parece bien el martes por la tarde?', 'Would Tuesday afternoon suit you?', '¿Nos quedamos con el jueves?', '¿Se puede por la mañana?'],
        build: ['“Let’s move the tables so the group can get in.” Put the plan first.', 'Movamos las mesas|para que|el grupo|pueda entrar.', 'Let’s move the tables so the group can get in.', 'pueda salir'],
        transfer: ['“Let’s open the door so the children can see.” Put the plan first.', 'Abramos la puerta|para que|los niños|puedan ver.', 'Let’s open the door so the children can see.', 'puedan dormir'],
        close: ['Muy bien, les reservo el salón todos los martes por la tarde.', 'All right, I’ll book the room for you every Tuesday afternoon.']
    },
    pitch: {
        setting: 'You pitch a kite festival to the neighbourhood council. A small trial could win their support.',
        speaker: 'Council member',
        focus: 'A concession can acknowledge a concern while keeping a plan alive. Here the indicative presents each limitation as a known fact.',
        cue: ['Lo que más nos preocupa es que el proyecto cueste demasiado.', 'Our main worry is that the project may cost too much.', 'What is the council worried about?', 'The budget', 'The dates', 'The weather'],
        reply: ['Offer a small trial before expanding.', 'Empecemos con una prueba a pequeña escala.', 'Let’s start with a small trial.', 'Hagámoslo todo mañana.', 'Cancelemos la presentación.'],
        build: ['“Although the budget is limited, we can run a trial.” Start with a known limitation.', 'Aunque|el presupuesto|es limitado,|podemos|hacer una prueba.', 'Although the budget is limited, we can run a trial.', 'es enorme'],
        transfer: ['“Although the space is small, we can welcome two classes.” Start with a known limitation.', 'Aunque|el espacio|es pequeño,|podemos|recibir a dos grupos.', 'Although the space is small, we can welcome two classes.', 'rechazar a dos grupos'],
        close: ['Nos parece razonable hacer la prueba con dos grupos.', 'A trial with two classes seems reasonable to us.']
    },
    hearing: {
        setting: 'The festival now fills the square. You drive across town for a hearing about its effect on neighbours.',
        speaker: 'Neighbour',
        focus: 'Report the specific concern with a clause that brings it into focus. Check your interpretation before offering a solution.',
        cue: ['Me importa mucho la fiesta, pero ya no aguanto tanto ruido por la noche.', 'I care about the festival, but I can’t stand so much noise at night anymore.', 'What does the neighbour want addressed?', 'Late noise', 'The existence of the festival', 'The price of entry'],
        reply: ['Check your interpretation before replying.', 'Si le entiendo bien, ¿es cuestión de horarios?', 'If I understand you correctly, it’s a matter of timing?', 'Entonces quiere cancelar la fiesta.', 'Ni hablar de cambiar los horarios.'],
        build: ['“What bothers you is the noise at night.” Begin with what bothers them.', 'Lo que|le molesta|es|el ruido nocturno.', 'What bothers you is the noise at night.', 'el precio de entrada'],
        transfer: ['“What you want to change is the schedule.” Begin with what they want.', 'Lo que|quiere cambiar|es|el horario.', 'What you want to change is the schedule.', 'el recorrido'],
        close: ['Exacto. Con que todo termine antes de las nueve, me parece bien.', 'Exactly. As long as everything ends before nine, that works for me.']
    },
    agreement: {
        setting: 'The delivery team can clear the square early, provided the club agrees to a firm deadline.',
        speaker: 'Driver',
        focus: 'Give a firm commitment subject to a condition. The proviso introduces a subjunctive because the outcome is still open.',
        cue: ['Sin acceso a la zona de carga, no puedo garantizar nada.', 'Without access to the loading area, I can’t guarantee anything.', 'What is essential for the driver?', 'Access to the loading area', 'Another driver', 'A larger van'],
        reply: ['Offer a concrete guarantee about access.', 'La zona de carga estará libre hasta las ocho.', 'The loading area will stay clear until eight.', 'Quizá tenga que esperar.', 'Cerraremos el acceso al mediodía.'],
        build: ['“We accept, provided the truck leaves before nine.” Begin with acceptance.', 'Aceptamos|con tal de que|el camión|salga|antes de las nueve.', 'We accept, provided the truck leaves before nine.', 'después de las nueve'],
        transfer: ['“We’ll sign, provided the street stays open.” Begin with the commitment.', 'Firmaremos|con tal de que|la calle|siga abierta.', 'We’ll sign, provided the street stays open.', 'siga cerrada'],
        close: ['En ese caso, habremos despejado la plaza a tiempo.', 'In that case, we’ll have cleared the square in time.']
    },
    coach: {
        setting: 'You return to the workshop as a mentor. A newcomer folds a red sheet and quietly puts it aside.',
        speaker: 'Newcomer',
        focus: 'Read the hesitation behind the words. An invitation framed as a possibility can leave the other person free to decline.',
        cue: ['Prefiero mirar. Los demás ya tienen muchísima experiencia.', 'I’d rather watch. The others already have so much experience.', 'What might be holding them back?', 'Feeling less experienced', 'A dislike of red paper', 'A request to cancel the event'],
        reply: ['Acknowledge the feeling without pressing.', 'Podemos tomarnos todo el tiempo que haga falta.', 'We can take all the time we need.', 'Todos te están mirando.', 'Ya deberías saber hacer eso.'],
        build: ['“If you feel like it, we could fold the paper together.” Start with the invitation.', 'Si te dan ganas,|podríamos|doblar el papel|juntos.', 'If you feel like it, we could fold the paper together.', 'por separado'],
        transfer: ['“If you prefer, we could try again tomorrow.” Begin with their preference.', 'Si prefieres,|podríamos|volver a intentarlo|mañana.', 'If you prefer, we could try again tomorrow.', 'ahora mismo'],
        close: ['Sí quiero intentarlo, si lo hacemos juntos.', 'I’d like to try if we do it together.']
    },
    closing: {
        setting: 'A new red kite climbs above the bakery. A little child reaches for the string. Lina asks you to say a few words.',
        speaker: 'Lina',
        focus: 'Move from an image to a concrete invitation. A memorable expression can carry a second meaning for an older audience.',
        cue: ['Ya nos toca pasar la estafeta.', 'It’s our turn to pass the baton.', 'What is Lina suggesting?', 'Let the next group take the lead', 'Find a stick for a new kite', 'End the workshop for good'],
        reply: ['Offer the string in words a little child can follow.', '¡Toma, te toca!', 'Here you go, your turn!', 'Cada quien tiene sus responsabilidades.', 'El proyecto llega a su fin.'],
        build: ['Tell the child “Hold the string and let it fly.” Give the two actions in order.', 'Agarra|el hilo|y déjalo|volar.', 'Hold the string and let it fly.', 'caer'],
        transfer: ['Tell the mentors “It’s our turn to give them wings.” Start with whose turn it is.', 'Nos toca|a nosotros|darles|alas.', 'It’s our turn to give them wings.', 'órdenes'],
        close: ['¡Mira, el papalote rojo ya vuela solo!', 'Look, the little red kite is flying on its own!']
    }
};
