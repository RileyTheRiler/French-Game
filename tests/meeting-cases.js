// Handwritten examples to exercise the three messengers. Not learner data.
// When a message is ambiguous, the expected response is to ask again.
// Jobs differ in the person waiting, available places and permitted hours.
export const meetings = {
    picnic: {
        fr: {
            direct: [
                ['C’est confirmé, à la bibliothèque à 16 h.', 'library', 'four'],
                ['Parfait, rendez-vous à 17 h au marché couvert !', 'market', 'five'],
                ['Ce sera à la biblio, à quatre heures.', 'library', 'four'],
                ['Le pique-nique aura lieu au marché à cinq heures.', 'market', 'five'],
                ['Pique-nique à la bibliothèque à 16 h 00.', 'library', 'four'],
                ['Salut Lina, on se voit à dix-sept heures au marché.', 'market', 'five'],
                ['C’est à 4 h précises.', null, 'four'],
                ['Cet après-midi, au marché.', 'market'],
                ['À 16h00, à la bibliothèque.', 'library', 'four'],
                ['À tout à l’heure, Lina ! Au marché à 17 heures.', 'market', 'five']
            ],
            revise: [
                ['À 4 heures. Pas à 5 heures.', null, 'four'],
                ['Pas à la bibliothèque, mais au marché.', 'market'],
                ['Changement de programme, à la biblio.', 'library'],
                ['Finalement, à cinq heures, au même endroit.', null, 'five']
            ],
            ask: [
                'C’est confirmé, pas à 4 h.', 'Peut-être au marché à 17 h.',
                'Le pique-nique à la bibliothèque est annulé.', '4 h ou 5 h, au marché.',
                'Pas au marché. Pas à la bibliothèque.', 'À la bibliothèque à 16 h demain.'
            ]
        },
        es: {
            direct: [
                ['Confirmado, en la biblioteca a las cuatro.', 'library', 'four'],
                ['Perfecto, nos vemos en el mercado a las cinco.', 'market', 'five'],
                ['La cita es a las cuatro en la biblio.', 'library', 'four'],
                ['El picnic será en el mercado techado a las cinco.', 'market', 'five'],
                ['Pícnic en la biblioteca a las cuatro.', 'library', 'four'],
                ['¡Hola, Lina! A las cinco de la tarde en el mercado.', 'market', 'five'],
                ['A las 16:00 en punto.', null, 'four'],
                ['Esta tarde en el mercado cubierto.', 'market'],
                ['A las cuatro de la tarde, en la biblioteca.', 'library', 'four'],
                ['Hasta luego, Lina. A las 5 p. m. en el mercado.', 'market', 'five']
            ],
            revise: [
                ['A las cuatro. No a las cinco.', null, 'four'],
                ['No en la biblioteca, sino en el mercado.', 'market'],
                ['Cambio de planes, en la biblio.', 'library'],
                ['Mejor a las cinco, en el mismo lugar.', null, 'five']
            ],
            ask: [
                'Confirmado, no a las cuatro.', 'Tal vez en el mercado a las 17.',
                'Se canceló el picnic de la biblioteca.', 'A las cuatro o a las cinco en el mercado.',
                'No en el mercado. No en la biblioteca.', 'Mañana en la biblioteca a las cuatro.'
            ]
        }
    },
    kite: {
        fr: {
            direct: [
                ['Sam t’attend à la boulangerie à quatre heures.', 'bakery', 'four'],
                ['Va au marché à 17 h, s’il te plaît.', 'market', 'five'],
                ['Lina, à 4 h à la boulangerie.', 'bakery', 'four'],
                ['Retrouve Sam à 17 h au marché couvert.', 'market', 'five'],
                ['Sam sera à la boulangerie à 16 heures.', 'bakery', 'four'],
                ['On se retrouve au marché à cinq heures.', 'market', 'five'],
                ['Lina, c’est à 16 h.', null, 'four'],
                ['Le rendez-vous est au marché.', 'market'],
                ['À 4 heures pile, dans la boulangerie.', 'bakery', 'four'],
                ['Tu peux aller au marché à 17 h.', 'market', 'five']
            ],
            revise: [
                ['Au marché. Pas à la boulangerie.', 'market'],
                ['Non, quatre heures, pas cinq.', null, 'four'],
                ['À la boulangerie, toujours à la même heure.', 'bakery'],
                ['Finalement, à 17 h au marché.', 'market', 'five']
            ],
            ask: [
                'Sam ne sera pas au marché.', 'La boulangerie est fermée à 16 h.',
                'Retrouve Sam à 16 h 30 au marché.', 'Tu peux aller au marché à 17 h ?',
                'Au marché. Pas à 16 h.', 'Au marché, entre quatre et cinq heures.'
            ]
        },
        es: {
            direct: [
                ['Sam te espera en la panadería a las cuatro.', 'bakery', 'four'],
                ['Ve al mercado a las cinco, por favor.', 'market', 'five'],
                ['Lina, a las cuatro en la panadería.', 'bakery', 'four'],
                ['Busca a Sam a las cinco en el mercado cubierto.', 'market', 'five'],
                ['Sam va a estar en la panadería a las 16:00.', 'bakery', 'four'],
                ['Nos vemos en el mercado a las cinco.', 'market', 'five'],
                ['Lina, es a las cuatro.', null, 'four'],
                ['La cita es en el mercado.', 'market'],
                ['A las cuatro en punto en la panadería.', 'bakery', 'four'],
                ['Puedes ir al mercado a las cinco.', 'market', 'five']
            ],
            revise: [
                ['En el mercado. No en la panadería.', 'market'],
                ['No, a las cuatro, no a las cinco.', null, 'four'],
                ['En la panadería, a la misma hora.', 'bakery'],
                ['Mejor a las cinco en el mercado.', 'market', 'five']
            ],
            ask: [
                'Sam no estará en el mercado.', 'La panadería cierra a las cuatro.',
                'Busca a Sam a las cuatro y media en el mercado.', '¿Puedes ir al mercado a las cinco?',
                'En el mercado. No a las cuatro.', 'En el mercado, entre las cuatro y las cinco.'
            ]
        }
    },
    book: {
        fr: {
            direct: [
                ['Alex t’attend à la gare à 15 h.', 'station', 'three'],
                ['Noa, à deux heures au parc.', 'park', 'two'],
                ['Va à la gare à trois heures, s’il te plaît.', 'station', 'three'],
                ['Retrouve Alex au parc à deux heures.', 'park', 'two'],
                ['Alex sera à la gare à quinze heures.', 'station', 'three'],
                ['On se voit au parc à deux heures de l’après-midi.', 'park', 'two'],
                ['À 15 h précises.', null, 'three'],
                ['Au parc, cet après-midi.', 'park'],
                ['À 15h00 à la gare SNCF.', 'station', 'three'],
                ['Salut Noa ! Tu peux aller au parc à deux heures.', 'park', 'two']
            ],
            revise: [
                ['À la gare. Pas au parc.', 'station'],
                ['Plutôt à deux heures, au même endroit.', null, 'two'],
                ['Finalement, au parc, à la même heure.', 'park'],
                ['Non, à 15 h, pas à 14 h.', null, 'three']
            ],
            ask: [
                'Alex ne sera pas au parc.', 'Noa, pas à la gare à trois heures.',
                'À la gare routière à 15 h.', 'À la gare ou au parc à deux heures.',
                'À 15 h. Pas à la gare.', 'Alex t’attend à la gare demain matin.'
            ]
        },
        es: {
            direct: [
                ['Alex te espera en la estación de tren a las tres.', 'station', 'three'],
                ['Noa, a las 2 en el parque.', 'park', 'two'],
                ['Ve a la estación a las tres, por favor.', 'station', 'three'],
                ['Busca a Alex en el parque a las dos.', 'park', 'two'],
                ['Alex estará en la estación a las quince horas.', 'station', 'three'],
                ['Nos vemos a las dos de la tarde en el parque.', 'park', 'two'],
                ['A las tres en punto.', null, 'three'],
                ['En el parque esta tarde.', 'park'],
                ['3:00 p. m. en la estación de trenes.', 'station', 'three'],
                ['¡Hola, Noa! Puedes ir al parque a las dos.', 'park', 'two']
            ],
            revise: [
                ['En la estación. No en el parque.', 'station'],
                ['Mejor a las dos, en el mismo lugar.', null, 'two'],
                ['Mejor en el parque, a la misma hora.', 'park'],
                ['No a las dos, sino a las tres.', null, 'three']
            ],
            ask: [
                'Alex no estará en el parque.', 'Noa, no en la estación a las tres.',
                'En la estación de autobuses a las tres.', 'En la estación o en el parque a las dos.',
                'A las tres. No en la estación.', 'Alex te espera en la estación mañana por la mañana.'
            ]
        }
    }
};
