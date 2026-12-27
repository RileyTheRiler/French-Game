// Mexican Spanish. The story beats match the French course, while the
// phrases, clue lengths and response models follow the target language.
export const birdSpanish = [
    {
        opening: ['En la panadería encuentras un pájaro de papel azul. Debajo del ala hay una nota de Lina. «Estoy en el parque. ¡Ven rápido!»',
            'Where is Lina waiting?', 'In the park', 'At the bakery', 'At home',
            '‹Lina› wrote the note. ‹Estoy› tells you where she is.'],
        routes: [
            {
                action: 'Cruzar el puente', gloss: 'Go over the bridge',
                reply: ['En el puente, un señor te saluda. «¿Te puedo ayudar?»',
                    'Ask the man where the park is.', '¿Dónde está el parque?', '¿Dónde está la panadería?', 'Estoy en el parque.',
                    '‹Dónde› asks for a place. ‹El parque› is the destination.'],
                result: '«¡Después del puente, a la izquierda!» Ves a Lina debajo de un árbol.',
                memory: 'Cruzo el puente.',
                next: 'Lina dibujó el puente en el mapa.',
            },
            {
                action: 'Cruzar la plaza', gloss: 'Cross the square',
                reply: ['En la plaza, una niña te señala dos calles. «¿Adónde vas?»',
                    'Tell her you are going to the park.', 'Voy al parque.', 'Vengo del parque.', 'Voy a la plaza.',
                    '‹Voy a› names a destination. ‹Vengo de› gives a starting point.'],
                result: '«¡Es a la derecha!» Ves a Lina cerca de las flores.',
                memory: 'Cruzo la plaza.',
                next: 'Lina dibujó la plaza en el mapa.',
            }
        ],
        build: ['Tell Lina what you found. “I have a blue bird.”', 'Tengo un pájaro azul.', 'The colour comes after ‹pájaro›.'],
        echo: ['Papá pregunta dónde estás. «Estoy ___.»', 'Send Dad the three words from Lina’s note for “in the park”.', 'en el parque', '‹En› gives the location. Keep the article ‹el› before ‹parque›.'],
        close: 'Lina abre las alas del pájaro. ¡Hay un mapa del mercado!',
        recap: ['Encuentro un pájaro azul.', 'Lina me enseña un mapa.']
    },
    {
        opening: ['En el mercado, el mapa de Lina señala una estrella al lado del puesto de fruta. En ese lugar ya solo quedan cajas vacías.',
            'What makes the star hard to follow?', 'The landmark has gone.', 'The map is blank.', 'Lina lost the map.',
            '‹Ya solo quedan› tells you what is left. The empty crates mark a change.'],
        routes: [
            {
                action: 'Preguntarle a la florista', gloss: 'Ask the florist',
                reply: ['La florista acomoda sus rosas. «El vendedor se fue esta mañana. ¿Lo buscas?»',
                    'Find out where the seller went.', 'Sí, ¿adónde se fue?', 'Sí, ¿cuándo se fue?', 'No, busco rosas.',
                    'The time is already known. Ask ‹adónde› to find the seller’s new location.'],
                result: 'Te señala el nuevo puesto. El vendedor te da una llave pequeña.',
                memory: 'La florista me señala el nuevo puesto.',
                next: 'La florista le puso un listón a la llave.',
            },
            {
                action: 'Mirar dentro de las cajas', gloss: 'Look inside the crates',
                reply: ['Llega una vecina. «¿Te quieres llevar esas cajas?»',
                    'Explain that you only want to look inside.', 'Solo quiero ver qué hay dentro.', 'Me llevo dos.', 'Quiero venderlas.',
                    '‹Solo› limits the request. ‹Dentro› means inside.'],
                result: 'En el fondo de la última caja, una llave pequeña brilla al sol.',
                memory: 'Encuentro una llave en una caja.',
                next: 'Una astilla de la caja quedó pegada a la llave.',
            }
        ],
        build: ['Describe the clue to Lina. “There is a number on the key.”', 'Hay un número en la llave.', '‹En› gives the location on a surface.'],
        echo: ['Lina te espera. «Nos vemos ___ quiosco.»', 'Use the map’s three words for “next to the” before quiosco.', 'al lado del', '‹Al lado de› contracts with ‹el› to form ‹al lado del›.'],
        close: 'En la llave hay un tren y el número doce. La estación está al otro lado de la ciudad.',
        recap: ['Busco el puesto de fruta.', 'La llave lleva el número doce.']
    },
    {
        opening: ['Años después, la llave por fin abre el casillero doce de la estación. Le lees una nota a Lina. «Para llegar a tiempo al ensayo, tomen el tren del mediodía». En la pantalla aparece la palabra «cancelado».',
            'Why might you miss rehearsal?', 'The train was cancelled.', 'The locker cannot be opened.', 'The rehearsal was moved to noon.',
            '‹Cancelado› describes the train. The note gives a departure time, not a rehearsal time.'],
        routes: [
            {
                action: 'Preguntar por otra ruta', gloss: 'Ask for another route',
                reply: ['En la taquilla te ofrecen un autobús directo u otro tren con dos transbordos.',
                    'Ask which option gets there first.', '¿Cuál llega más temprano?', '¿Cuál cuesta menos?', '¿Cuál sale más tarde?',
                    'Arrival time matters here. ‹Más temprano› asks for the earlier one.'],
                result: 'El autobús es más rápido. En el camino, Lina despliega el plano de un teatro en miniatura que encontró en el casillero.',
                memory: 'Tomamos un autobús directo.',
                next: 'El boleto de autobús ahora sirve de separador.',
            },
            {
                action: 'Proponer un ensayo a distancia', gloss: 'Suggest rehearsing remotely',
                reply: ['La directora responde. «Ya llegó toda la compañía. ¿Se les ocurre algo?»',
                    'Suggest starting by video while you are stuck.', '¿Y si empezamos por videollamada?', 'Los esperamos en la estación.', 'Habría que cancelarlo todo.',
                    '‹¿Y si…?› introduces a suggestion.'],
                result: 'La compañía se conecta. Frente a la cámara, Lina despliega el plano de un teatro en miniatura que encontró en el casillero.',
                memory: 'Ensayamos por videollamada desde la estación.',
                next: 'La compañía imprimió una imagen de la videollamada.',
            }
        ],
        build: ['Tell the troupe what you found. “The plan was in the locker.”', 'El plano estaba en el casillero.', '‹Estaba› describes where the plan was.'],
        echo: ['Tranquilizas a la compañía. «Empezamos ___ para probarlo todo.»', 'Reuse the note’s two words for “in time”.', 'a tiempo', '‹A tiempo› means early enough for a purpose. ‹A la hora acordada› means at the agreed time.'],
        close: 'En el plano, un pájaro proyecta una sombra enorme. Para construir el teatro necesitan un taller.',
        recap: ['Cancelan nuestro tren.', 'Descubrimos el plano de un teatro.']
    },
    {
        opening: ['En el taller, el teatro de sombras va tomando forma. Lina acepta prestarles su proyector a condición de que el papel no se caliente. A los diez minutos, el papel empieza a ponerse café.',
            'What is now at risk?', 'You may lose permission to use the projector.', 'Lina has promised an extra lamp.', 'You have to make the paper darker.',
            'The loan depends on a condition. In Mexico, ‹ponerse café› means to turn brown.'],
        routes: [
            {
                action: 'Cambiar el foco', gloss: 'Replace the bulb',
                reply: ['El técnico duda. «Este foco se calienta menos, pero no garantizo que dé la misma luz».',
                    'Acknowledge the trade-off and request a test.', 'Aunque dé menos luz, probémoslo.', 'Como da más luz, comprémoslo.', 'Entonces nos garantiza el mismo resultado.',
                    '‹Aunque› with the subjunctive concedes a possible downside without presenting it as certain.'],
                result: 'El foco nuevo casi no se calienta. Al acercar la pantalla, consiguen una sombra nítida.',
                memory: 'Probamos un foco que se calienta menos.',
                next: 'La ficha técnica del foco nuevo acompaña la solicitud.',
            },
            {
                action: 'Rediseñar el escenario', gloss: 'Rethink the stage',
                reply: ['Lina sugiere mover el proyector. «Si lo alejáramos del papel, ¿qué tendríamos que cambiar?»',
                    'Give a hypothetical consequence for the screen.', 'Habría que adelantar la pantalla.', 'Ya vendimos la pantalla.', 'Había que apagarlo ayer.',
                    'An imperfect subjunctive condition invites a conditional consequence.'],
                result: 'Adelantan la pantalla y alejan el proyector. El papel queda intacto y la sombra crece.',
                memory: 'Cambiamos la posición de la pantalla.',
                next: 'Un boceto del nuevo escenario acompaña la solicitud.',
            }
        ],
        build: ['State what the test establishes. “The paper is no longer getting hot.”', 'El papel ya no se calienta.', '‹Ya no› marks the end of an earlier state.'],
        echo: ['El director les contesta. «Les reservo la sala ___ me confirmen mañana».', 'Use Lina’s four-word condition, “provided that”.', 'a condición de que', '‹A condición de que› introduces a requirement and takes the subjunctive.'],
        close: 'La sala está disponible. Falta convencer al ayuntamiento de que financie las funciones gratuitas.',
        recap: ['El papel se pone café frente al proyector.', 'Por fin podemos presentar el proyecto al ayuntamiento.']
    },
    {
        opening: ['El ayuntamiento aprueba en principio las funciones gratuitas, a reserva de la firma de un convenio. Un regidor ya anuncia que los fondos están garantizados. Lina te envía el comunicado antes de publicarlo.',
            'What should you challenge in the announcement?', 'It presents conditional support as final funding.', 'It understates an unconditional guarantee.', 'It says admission will be free.',
            '‹En principio› leaves a condition outstanding. ‹Garantizados› removes that uncertainty.'],
        routes: [
            {
                action: 'Proponer una aclaración pública', gloss: 'Propose a public correction',
                reply: ['El regidor no quiere dar la impresión de que el ayuntamiento ha dado marcha atrás. «¿Cómo matizamos el anuncio sin desautorizar al cabildo?»',
                    'Preserve the approval and name the remaining condition.', 'El cabildo dio su aprobación inicial. Falta firmar el convenio.', 'El cabildo jamás respaldó esta iniciativa.', 'El convenio es un mero trámite sin consecuencias.',
                    '‹Aprobación inicial› preserves the positive decision while identifying an outstanding step.'],
                result: 'Se corrige el comunicado. La compañía puede anunciar el proyecto sin comprometer fondos antes de tiempo.',
                memory: 'Pido que se rectifique el comunicado.',
                next: 'En el vestíbulo se exhibe el comunicado corregido.',
            },
            {
                action: 'Reunir a los firmantes', gloss: 'Bring the signatories together',
                reply: ['La presidenta quiere avanzar sin imponer una decisión. «¿Qué propone a las dos partes?»',
                    'Invite them to resolve the open issues without presuming consent.', 'Revisemos los puntos pendientes antes de firmar.', 'Entendemos que su silencio equivale a una aceptación.', 'Ya firmamos el convenio en su nombre.',
                    '‹Antes de firmar› leaves both parties free to decide.'],
                result: 'Las partes acuerdan los horarios. El comunicado se publicará después de que firmen ambas partes.',
                memory: 'Reúno a los firmantes para aclarar los horarios.',
                next: 'Un cartel en el vestíbulo anuncia los horarios acordados.',
            }
        ],
        build: ['Summarise the distinction. “The agreement remains conditional.”', 'El acuerdo sigue siendo condicional.', '‹Seguir› plus a gerund preserves the current status without predicting the outcome.'],
        echo: ['El convenio está firmado. «El estreno se llevará a cabo ___ la autorización de los bomberos».', 'Reuse the three-word reservation before the noun phrase, meaning “subject to”.', 'a reserva de', '‹A reserva de› introduces a condition that has yet to be met.'],
        close: 'Los bomberos dan el visto bueno. El estreno está confirmado. Lina te confía la última escena, todavía en blanco.',
        recap: ['Se anuncian los fondos antes de la firma.', 'Llegan los permisos y se confirma el estreno.']
    },
    {
        opening: ['La noche del estreno, una joven dramaturga te muestra el desenlace. El pájaro vuelve a la panadería. «Un final muy correcto», escribe Lina. Entre líneas percibes cierta decepción.',
            'Which reading best captures Lina’s restraint?', 'She hints that the ending plays it safe.', 'She insists that a moral lesson is essential.', 'She doubts the bird could find the bakery.',
            'The evaluation of the ending and the understated wording point to a veiled criticism.'],
        routes: [
            {
                action: 'Confiar en el silencio', gloss: 'Trust the silence',
                reply: ['La autora quiere añadir una voz que explique la última imagen. «¿Y si el público no entiende?»',
                    'Invite her to let the audience make the connection.', '¿Y si el silencio permitiera que cada quien atara los cabos?', 'Aclaremos el sentido de cada gesto en cuanto se levante el telón.', 'Ese malentendido justificaría eliminar la escena entera.',
                    '‹Atar los cabos› invites the audience to connect the clues.'],
                result: 'Sin decir palabra, el pájaro deja una hoja en blanco frente a un niño. Una mano pequeña se extiende.',
                memory: 'Propongo dejar que hable el silencio.',
                next: 'El silencio de la sala se convierte en una invitación.',
            },
            {
                action: 'Darle otro sentido a la primera frase', gloss: 'Give the opening line a new meaning',
                reply: ['La autora relee la primera nota. «¡Ven rápido! ¿A quién podríamos dirigirle esas palabras ahora?»',
                    'Turn the line into an invitation to the audience.', 'Que el niño se vuelva hacia el público para decirlas.', 'Que el narrador precise su contexto histórico.', 'Borremos la nota para evitar cualquier repetición.',
                    '‹Volverse hacia el público› changes who receives the invitation.'],
                result: 'El niño se vuelve hacia el público. «¡Ven rápido!» En la primera fila, alguien levanta la mano.',
                memory: 'Sugiero repetir la primera frase frente al público.',
                next: 'La invitación de la primera nota ahora va dirigida a toda la sala.',
            }
        ],
        build: ['Give the writer your final note. “The ending belongs to the audience.”', 'El final le pertenece al público.', '‹Pertenecer a› shifts ownership of the interpretation.'],
        echo: ['Le escribes a Lina. «Se lee ___ que cualquiera puede inventar lo que sigue».', 'Use the two words describing how you inferred Lina’s reaction, “between the lines”.', 'entre líneas', '‹Leer entre líneas› means inferring an implicit message.'],
        close: 'A la salida le das el pájaro a una niña. Lo despliega, escribe una nota y la esconde debajo del ala. Mañana, en la panadería, alguien la encontrará.',
        recap: ['A Lina le parece demasiado previsible el desenlace.', 'Una niña escribe el principio de otra historia.']
    }
];
