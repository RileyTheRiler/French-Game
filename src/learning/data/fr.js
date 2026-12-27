// Each unit is a practical situation. See course.js for the activity schema.
export const french = [
{
    id: 'bakery', level: 'A1', title: 'At the bakery', goal: 'Order breakfast and ask the price.',
    words: [['le pain', 'bread'], ['le lait', 'milk'], ['le café', 'coffee'], ['la baguette', 'baguette'], ['le beurre', 'butter'], ['la pomme', 'apple']],
    lines: [['Je voudrais une baguette.', 'I would like a baguette.', 'Je souhaite une baguette.'], ['Combien coûte ce pain ?', 'How much does this bread cost?', 'Ce pain coûte combien ?']],
    verb: ['Nous ___ deux cafés.', 'prendre', 'prenons', 'With nous, prendre drops the d and adds -ons.'],
    grammar: ['Une baguette et ___ croissant, merci.', 'Complete the order.', 'un', 'une', 'des', 'Croissant is masculine and singular.'],
    fix: ['Je voudrais un baguette.', 'Je voudrais une baguette.', 'Baguette is feminine. Use une.'],
    listen: ['Deux cafés et un thé, pour la table trois !', 'What is going to table three?', 'Two coffees and a tea', 'Three teas', 'A coffee and two teas', 'Deux cafés means two coffees. Trois identifies the table.'],
    read: ['La boulangerie ouvre à sept heures. Le dimanche, elle ouvre à neuf heures.', 'When can you shop on Sunday?', 'From 9 am', 'From 7 am', 'Only in the evening', 'Le dimanche sets up an exception to the usual time.'],
    talk: [
        ['Bonjour ! Vous désirez ?', 'Ask for two croissants.', 'Deux croissants, s’il vous plaît.', 'Deux cafés, merci.', 'Un croissant, merci.', 'The noun and the number both matter.'],
        ['Et avec ceci ?', 'Politely finish the order.', 'C’est tout, merci.', 'Une baguette aussi.', 'Un autre croissant.', 'C’est tout closes an order. Aussi adds something.']
    ],
    story: ['Il est huit heures. Tu as faim. Il reste un pain au chocolat et une pomme.',
        ['Prendre la pomme', 'La pomme est verte. Tu la partages avec Léa.', 'What did you do?', 'Shared the apple', 'Bought two apples', 'Partager means to share.'],
        ['Choisir le pain au chocolat', 'Il est encore chaud ! Tu le manges dans le parc.', 'Where did you eat?', 'In the park', 'Inside the bakery', 'Dans le parc gives the location.']]
},
{
    id: 'meet', level: 'A1', title: 'Meet a neighbour', goal: 'Say hello, give a name and make introductions.',
    words: [['bonjour', 'hello'], ['merci', 'thank you'], ['la voisine', 'neighbour (woman)'], ['le prénom', 'first name'], ['la rue', 'street'], ['à demain', 'see you tomorrow']],
    lines: [['Je m’appelle Lou.', 'My name is Lou.', 'Mon prénom est Lou.'], ['J’habite dans cette rue.', 'I live on this street.', 'Je vis dans cette rue.']],
    verb: ['Tu ___ ici ?', 'habiter', 'habites', 'The ending for tu with a regular -er verb is -es.'],
    grammar: ['___ amie s’appelle Nina.', 'Say “my friend” before a vowel.', 'Mon', 'Ma', 'Mes', 'Use mon before a vowel sound even with a feminine singular noun.'],
    fix: ['Je suis huit ans.', 'J’ai huit ans.', 'French expresses age with avoir.'],
    listen: ['Je m’appelle Noé. Voici ma sœur Emma.', 'Who is Emma?', 'Noé’s sister', 'Noé’s mother', 'Noé’s teacher', 'Ma sœur means my sister.'],
    read: ['Salut ! Moi, c’est Lina. Je viens de Lyon et j’habite à Tours.', 'Where does Lina live now?', 'Tours', 'Lyon', 'Lille', 'Je viens de gives the origin. J’habite à gives the home city.'],
    talk: [
        ['Bonjour, moi, c’est Jules. Et toi ?', 'Introduce yourself as Sam.', 'Je m’appelle Sam.', 'Il s’appelle Sam.', 'Tu t’appelles Sam.', 'Je is the speaker.'],
        ['Tu habites ici aussi ?', 'Confirm that you live next door.', 'Oui, juste à côté.', 'Non, très loin.', 'Non, à Lyon.', 'Juste à côté means right next door.']
    ],
    story: ['Un nouveau voisin, Pablo, arrive avec son chien. Il dit bonjour.',
        ['Demander le nom du chien', 'Pablo sourit. « Il s’appelle Max. »', 'Who is Max?', 'The dog', 'The neighbour', 'Il refers to the dog you asked about.'],
        ['Présenter ta famille', '« Voici ma mère et mon frère. » Pablo leur dit bonsoir.', 'Who did you introduce?', 'Mother and brother', 'Father and sister', 'Mère and frère name family members.']]
},
];
