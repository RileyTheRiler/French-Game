export const relaySpanish = {
    picnic: [
        {
            name:'Sandwiches', question:'¿Cuántos sándwiches quiere?', meaning:'How many sandwiches would you like?',
            options:[
                {line:'Quisiera un sándwich, por favor.', label:'Un sándwich', goal:'Ask for one sandwich.'},
                {line:'Quisiera dos sándwiches, por favor.', label:'Dos sándwiches', goal:'Ask for two sandwiches.'}
            ]
        },
        {
            name:'Drink', question:'¿Y para tomar?', meaning:'And what would you like to drink?',
            options:[
                {line:'Agua, por favor.', label:'Agua', goal:'Ask for water.'},
                {line:'Jugo de manzana, por favor.', label:'Jugo de manzana', goal:'Ask for apple juice.'}
            ]
        }
    ],
    dinner: [
        {
            name:'Guests', question:'¿Cuántas personas van a venir?', meaning:'How many people are coming?',
            options:[
                {line:'Esta noche vamos a ser cuatro.', label:'Cuatro lugares', goal:'There will be four people tonight.'},
                {line:'Necesitamos una mesa para seis.', label:'Seis lugares', goal:'You need a table for six.'}
            ]
        },
        {
            name:'Seating', question:'¿Dónde prefieren sentarse?', meaning:'Where would you prefer to sit?',
            options:[
                {line:'Preferimos comer adentro.', label:'En el comedor', goal:'You would prefer to eat indoors.'},
                {line:'Nos gustaría cenar afuera, en la terraza.', label:'En la terraza', goal:'You would like to sit outside on the terrace.'}
            ]
        }
    ],
    pickup: [
        {
            name:'Pickup time', question:'¿A qué hora hay que recogerlos?', meaning:'What time should we pick them up?',
            options:[
                {line:'Al final, van a estar listos a las tres de la tarde.', label:'Quince horas', goal:'The musicians will be ready at three in the afternoon.'},
                {line:'El autobús viene con retraso. Pasen por ellos a las cinco de la tarde.', label:'Diecisiete horas', goal:'Their bus is late. Collect them at five in the afternoon.'}
            ]
        },
        {
            name:'Meeting point', question:'¿Dónde van a esperar los músicos?', meaning:'Where will the musicians wait?',
            options:[
                {line:'Los van a esperar frente a la terminal de autobuses, junto a la salida principal.', label:'Frente a la terminal', goal:'Pick them up outside the main bus terminal exit.'},
                {line:'Decidieron reunirse con ustedes en la plaza del ayuntamiento.', label:'Plaza del ayuntamiento', goal:'Meet them in the square by the town hall.'}
            ]
        }
    ],
    venue: [
        {
            name:'Layout', question:'¿Cómo hay que acomodar las sillas?', meaning:'How should the chairs be arranged?',
            options:[
                {line:'Para que todos vean el escenario de frente, necesitamos varias filas de sillas.', label:'En filas', goal:'Arrange chairs in rows so everyone faces the stage.'},
                {line:'El público tiene que poder verse durante el debate. Coloquen las sillas en círculo.', label:'En círculo', goal:'Seat everyone in a circle so they can see one another.'}
            ]
        },
        {
            name:'Equipment', question:'¿Qué equipo necesitan?', meaning:'What equipment do you need?',
            options:[
                {line:'Como la película está subtitulada, hace falta una pantalla grande al fondo del escenario.', label:'Pantalla grande', goal:'The subtitled film needs a large screen.'},
                {line:'La pianista acompaña a los bailarines. Asegúrense de que el piano esté afinado.', label:'Piano', goal:'The dancers need a pianist with a tuned piano.'}
            ]
        }
    ],
    vote: [
        {
            name:'Absentee vote', question:'¿Cómo podrán votar las personas ausentes?', meaning:'How can people who are away vote?',
            options:[
                {line:'Quienes no puedan acudir enviarán su boleta por correo postal.', label:'Voto por correo', goal:'People who cannot attend will post their own ballots.'},
                {line:'Quienes no asistan podrán autorizar a una persona de confianza para que vote en su nombre.', label:'Voto por delegación', goal:'Absentees may appoint a trusted person to vote for them.'}
            ]
        },
        {
            name:'Release of results', question:'¿Cuándo se darán a conocer las cifras?', meaning:'When will the figures be released?',
            options:[
                {line:'En cuanto termine el recuento, publiquen las cifras dejando claro que aún son provisionales.', label:'Resultados provisionales de inmediato', goal:'Publish figures promptly after the count and mark them as provisional.'},
                {line:'No se divulgará ninguna cifra hasta que la comisión haya validado el recuento.', label:'Publicación tras la validación', goal:'Withhold all figures until the committee approves the count.'}
            ]
        }
    ],
    curtain: [
        {
            name:'Last light', question:'¿Qué transición quiere para la iluminación?', meaning:'What sort of lighting transition do you want?',
            options:[
                {line:'Quisiera que la luz se fuera apagando poco a poco, como un recuerdo que se desvanece.', label:'Fundido a negro', goal:'Let the light fade away like a memory, little by little.'},
                {line:'Corten la luz a mitad del gesto, sin darles tiempo a los ojos para acostumbrarse.', label:'Oscuro repentino', goal:'Cut the lights in the middle of a gesture, without any transition.'}
            ]
        },
        {
            name:'Last sound', question:'¿Qué se debe oír una vez que el escenario quede a oscuras?', meaning:'What should we hear once the stage is dark?',
            options:[
                {line:'Que nada, ni siquiera un suspiro entre bastidores, rompa el silencio.', label:'Silencio absoluto', goal:'Leave the audience in complete silence.'},
                {line:'Bastaría con que alguien rozara un papel entre bastidores para insinuar que el pájaro se escapa.', label:'Roce de papel', goal:'A soft paper rustle offstage should hint that the bird escapes.'}
            ]
        }
    ]
};
