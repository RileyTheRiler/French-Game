// Each walk revisits a spelling just once. The word on the sign is different
// from every model word. The last message asks for a detail from the walk.
export const walks = {
    fr:[
        {
            id:'ball', title:'The runaway ball', place:'In the park',
            steps:[
                ['ll','ballon','ball','Lina’s ball rolls out of sight. Ask where it is.',
                    'Où est le ballon ?', 'Where’s the ball?'],
                ['c','cour','courtyard','You spot it through a gate. Tell Lina it’s in the courtyard.',
                    'Il est dans la cour !', 'It’s in the courtyard!'],
                ['t','chat','cat','A cat leaps over the wall. Warn Lina.',
                    'Attention au chat !', 'Watch out for the cat!'],
                ['s','oiseau','bird','The cat is looking up. Tell Lina it sees a bird.',
                    'Il voit un oiseau.', 'It sees a bird.'],
                ['g','garçon','boy','A boy catches the ball. Tell Lina who has it.',
                    'Le garçon a le ballon.', 'The boy has the ball.'],
                ['e','devant','in front of','Lina can’t see him. Say he’s in front of the bench.',
                    'Il est devant le banc.', 'He’s in front of the bench.'],
                ['x','six','six','More friends join you. Tell Lina there are six of you now.',
                    'On est six !', 'There are six of us!'],
                ['ou','jouer','to play','The boy gives you the ball back. Invite him to play.',
                    'Tu veux jouer avec nous ?', 'Do you want to play with us?']
            ],
            message:{
                from:'A friend bringing drinks', question:'Vous êtes combien ?', meaning:'How many of you are there?',
                turn:6, reply:'On est six !', other:'On est quatre !',
                hint:'They need more than four drinks. Look back at the friends who joined you.',
                ending:'Your friend brings six drinks to the park. Time to play!',
                transfer:'Two of you leave early. How many people are still there?', change:'There are four of us!'
            }
        },
        {
            id:'boat', title:'A day on the river', place:'At the harbour',
            steps:[
                ['ll','famille','family','Tell Lina that your family is arriving this morning.',
                    'Ma famille arrive ce matin.', 'My family is arriving this morning.'],
                ['c','ici','here','You’re by the pier. Suggest meeting here.',
                    'On se retrouve ici ?', 'Shall we meet here?'],
                ['t','bateau','boat','Everyone has arrived. Suggest taking the boat.',
                    'On prend le bateau ?', 'Shall we take the boat?'],
                ['x','prix','price','At the ticket window, ask how much it costs.',
                    'Quel est le prix ?', 'What’s the price?'],
                ['e','soleil','sun','You step onto the deck. Tell Lina the sun is shining.',
                    'Le soleil brille.', 'The sun is shining.'],
                ['g','manger','to eat','You’ve brought a picnic. Ask if you can eat here.',
                    'On peut manger ici ?', 'Can we eat here?'],
                ['s','soir','evening','The boat stops at an island. Say you’re coming back this evening.',
                    'On rentre ce soir.', 'We’re coming back this evening.'],
                ['ou','tout','everything','Lina finds a place to eat. Thank her for everything.',
                    'Merci pour tout !', 'Thanks for everything!']
            ],
            message:{
                from:'Your neighbour at home', question:'Vous rentrez quand ?', meaning:'When are you coming back?',
                turn:6, reply:'On rentre ce soir.', other:'On rentre demain.',
                hint:'Your family is coming back the same day. Check the plan you made at the island.',
                ending:'Your neighbour will meet you at the pier this evening.',
                transfer:'Imagine you decide to stay overnight. What would you tell your neighbour now?', change:'We’re coming back tomorrow.'
            }
        }
    ],
    es:[
        {
            id:'river', title:'Music by the river', place:'In Oaxaca',
            steps:[
                ['x','Oaxaca','city in Mexico','You’re visiting Lina in Mexico. Tell a friend where she lives.',
                    'Lina vive en Oaxaca.', 'Lina lives in Oaxaca.'],
                ['c','calle','street','Lina invites you to a party by the river. Ask if this is the right street.',
                    '¿Es esta la calle?', 'Is this the street?'],
                ['r','río','river','A cyclist stops to help. Ask how to get to the river.',
                    '¿Cómo llego al río?', 'How do I get to the river?'],
                ['g','giro','I turn','You reach a fork in the road. Ask where to turn.',
                    '¿Dónde giro?', 'Where do I turn?'],
                ['y','hay','there is','You hear music and see Lina. Tell your friend there’s a party.',
                    '¡Hay una fiesta!', 'There’s a party!']
            ],
            message:{
                from:'Your friend back home', question:'¿Dónde vive Lina?', meaning:'Where does Lina live?',
                turn:0, reply:'Vive en Oaxaca.', other:'Vive en Madrid.',
                hint:'Madrid is in Spain. Remember the city in Mexico where you met Lina.',
                ending:'Your friend finds Oaxaca on the map and asks you to send a photo of the party.',
                transfer:'Imagine Lina moves to Madrid. What would you tell your friend then?', change:'She lives in Madrid.'
            }
        },
        {
            id:'train', title:'The missing suitcase', place:'At the station',
            steps:[
                ['x','próximo','next','You and Lina need a train. Ask when the next one leaves.',
                    '¿A qué hora sale el próximo tren?', 'What time does the next train leave?'],
                ['r','hora','hour','You check the timetable. Tell Lina the train leaves in an hour.',
                    'Sale en una hora.', 'It leaves in an hour.'],
                ['g','grande','large','One of your bags is missing. Tell the clerk you’re missing a large suitcase.',
                    'Me falta una maleta grande.', 'I’m missing a large suitcase.'],
                ['y','ayuda','you help (formal)','The clerk points to a desk. Ask the person there for help.',
                    '¿Me ayuda, por favor?', 'Could you help me, please?'],
                ['c','gracias','thanks','The attendant makes a call. Thank them for their help.',
                    '¡Muchas gracias!', 'Thank you very much!']
            ],
            message:{
                from:'The lost property office', question:'¿Cómo es la maleta?', meaning:'What’s the suitcase like?',
                turn:2, reply:'Es grande.', other:'Es pequeña.',
                hint:'The small suitcase is someone else’s. Check how you described yours to the clerk.',
                ending:'They find your large suitcase. You and Lina catch the train together.',
                transfer:'Imagine you’re looking for a small suitcase instead. What would you say?', change:'It’s small.'
            }
        }
    ]
};

export function walkLines(lang) {
    return walks[lang].flatMap(({steps,message})=>[
        ...steps.flatMap(([,word,,,line])=>[word,line]),
        message.question,message.reply,message.other
    ]);
}
