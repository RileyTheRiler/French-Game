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
{
    id: 'directions', level: 'A1', title: 'Find the park', goal: 'Ask where something is and follow a short route.',
    words: [['le parc', 'park'], ['la place', 'square'], ['à droite', 'to the right'], ['à gauche', 'to the left'], ['tout droit', 'straight ahead'], ['le pont', 'bridge']],
    lines: [['Où est le parc ?', 'Where is the park?', 'Où se trouve le parc ?'], ['Tournez à gauche.', 'Turn left. (formal)']],
    verb: ['Je ___ au parc.', 'aller (present)', 'vais', 'Aller is irregular. Je takes vais.'],
    grammar: ['Le parc est près ___ pont.', 'Say “near the bridge”.', 'du', 'de le', 'de la', 'De and le contract to du.'],
    fix: ['Je vais à le parc.', 'Je vais au parc.', 'À and le become au.'],
    listen: ['Allez tout droit. Le parc est à droite, après le pont.', 'Where is the park?', 'On the right past the bridge', 'Before the bridge', 'On the left past the bridge', 'Après means after and à droite means on the right.'],
    read: ['Sur la place, il y a un café et une école. Le parc est derrière l’école.', 'What is behind the school?', 'A park', 'A café', 'A bridge', 'Derrière locates something behind a landmark.'],
    talk: [
        ['Bonjour, je peux vous aider ?', 'Ask where the square is.', 'Où est la place ?', 'Où est le parc ?', 'Quelle heure est-il ?', 'Place here means a public square.'],
        ['À gauche, après le pont.', 'Check that you turn left.', 'À gauche, c’est ça ?', 'À droite, c’est ça ?', 'Tout droit ?', 'Repeating the direction as a question helps confirm it.']
    ],
    story: ['Tu es sur le pont. À droite, il y a un jardin. À gauche, il y a un café.',
        ['Aller à droite', 'Tu entres dans le jardin. Tu vois une fleur rouge.', 'What colour is the flower?', 'Red', 'Yellow', 'Rouge means red.'],
        ['Aller à gauche', 'Tu entres dans le café. Ton ami est à la fenêtre.', 'Where is your friend?', 'By the window', 'In the garden', 'Fenêtre means window.']]
},
{
    id: 'time', level: 'A1', title: 'Make a date', goal: 'Tell the time and agree on a meeting place.',
    words: [['aujourd’hui', 'today'], ['demain', 'tomorrow'], ['midi', 'noon'], ['le matin', 'morning'], ['le soir', 'evening'], ['samedi', 'Saturday']],
    lines: [['Quelle heure est-il ?', 'What time is it?', 'Il est quelle heure ?'], ['On se voit demain à cinq heures.', 'See you tomorrow at five.', 'Nous nous voyons demain à cinq heures.']],
    verb: ['Vous ___ libre samedi ?', 'être (present)', 'êtes', 'With vous, être takes the form êtes.'],
    grammar: ['Il est ___ heure.', 'Say it is one o’clock.', 'une', 'un', 'des', 'Heure is a feminine noun.'],
    fix: ['Il est deux heure.', 'Il est deux heures.', 'After deux, write the plural heures.'],
    listen: ['On se retrouve à la gare à dix heures, pas à onze heures.', 'When is the meeting?', 'At ten', 'At eleven', 'At twelve', 'Pas rules out eleven.'],
    read: ['Message de Zoé. « Je suis libre vendredi soir. Samedi, je travaille. »', 'When is she free?', 'Friday night', 'Saturday morning', 'Sunday at noon', 'Vendredi soir means Friday evening.'],
    talk: [
        ['Tu es libre demain ?', 'Say yes and ask what time.', 'Oui, à quelle heure ?', 'Non, désolé.', 'Où est le bus ?', 'Use à quelle heure to ask when an event happens.'],
        ['À midi. Devant le café ?', 'Confirm the plan.', 'D’accord, à midi devant le café.', 'À deux heures au parc.', 'Pas demain.', 'Echoing the time and place confirms both details.']
    ],
    story: ['C’est samedi. Tu as un rendez-vous à midi. Il est onze heures.',
        ['Partir maintenant', 'Tu arrives à onze heures et demie. Tu as trente minutes.', 'How long do you have?', 'Half an hour', 'An hour', 'Et demie adds half an hour.'],
        ['Attendre à la maison', 'Tu pars à midi. Tu arrives à midi et quart.', 'How late are you?', 'Fifteen minutes', 'Five minutes', 'Un quart is a quarter of an hour.']]
},
{
    id: 'market', level: 'A2', title: 'At the market', goal: 'Ask for quantities, compare prices and pay.',
    words: [['la fraise', 'strawberry'], ['la poire', 'pear'], ['le panier', 'basket'], ['un demi-kilo', 'half a kilo'], ['la monnaie', 'change (money)'], ['le vendeur', 'seller (man)']],
    lines: [['Je prends un kilo de poires.', 'I’ll take a kilo of pears.', 'Je vais prendre un kilo de poires.'], ['Je peux payer par carte ?', 'Can I pay by card?', 'Puis-je payer par carte ?', 'Est-ce que je peux payer par carte ?']],
    verb: ['Hier, vous ___ trois kilos de pommes.', 'acheter (passé composé)', 'avez acheté', 'Use the present form of avoir followed by acheté.'],
    grammar: ['Je voudrais un kilo ___ fraises.', 'Complete the quantity.', 'de', 'des', 'les', 'Use de after a measure for an unspecified amount.'],
    fix: ['Ces poires sont très bon.', 'Ces poires sont très bonnes.', 'Poires is feminine plural. The adjective is bonnes.'],
    listen: ['Les pommes sont à trois euros le kilo. Les poires sont un euro plus chères.', 'Which fruit costs more?', 'Pears', 'Apples', 'They cost the same', 'Plus chères means more expensive.'],
    read: ['Marché du samedi. Apportez votre panier. À partir de dix kilos, la livraison est gratuite.', 'Who gets free delivery?', 'Anyone buying ten kilos or more', 'Everyone on Saturdays', 'Only those who bring baskets', 'À partir de includes the starting amount.'],
    talk: [
        ['Combien de fraises voulez-vous ?', 'Ask for half a kilo.', 'Un demi-kilo, s’il vous plaît.', 'Deux kilos, merci.', 'Une poire seulement.', 'Demi halves the unit.'],
        ['Autre chose ?', 'Add two pears to your order.', 'Oui, deux poires aussi.', 'C’est tout.', 'Pas de poires, merci.', 'Aussi adds another item.']
    ],
    story: ['Il te reste assez d’argent pour du jus ou des fraises. Le vendeur attend.',
        ['Acheter le jus', 'La bouteille est en verre. Si tu la rapportes, tu récupères un peu d’argent.', 'How can you get money back?', 'Return the bottle', 'Ask for a bag', 'La refers to the bottle you can bring back.'],
        ['Choisir les fraises', 'Elles sont déjà bien mûres. Le vendeur te conseille de les manger ce soir.', 'When should you eat them?', 'This evening', 'Next week', 'Mûres means ripe, so the advice is to eat them soon.']]
},
{
    id: 'pharmacy', level: 'A2', title: 'Find a pharmacy', goal: 'Describe a problem and ask about opening hours.',
    words: [['la pharmacie', 'pharmacy'], ['la tête', 'head'], ['la gorge', 'throat'], ['la fièvre', 'fever'], ['un rendez-vous', 'an appointment'], ['le médecin', 'doctor', 'la médecin']],
    lines: [['J’ai mal à la tête.', 'I have a headache.'], ['La pharmacie est encore ouverte ?', 'Is the pharmacy still open?', 'Est-ce que la pharmacie est encore ouverte ?', 'La pharmacie est-elle encore ouverte ?']],
    verb: ['Mes yeux me ___ mal.', 'faire (present)', 'font', 'The plural subject mes yeux takes font.'],
    grammar: ['J’ai mal ___ dos.', 'Say your back hurts.', 'au', 'à le', 'aux', 'Use au with the masculine singular dos.'],
    fix: ['La pharmacie est fermé.', 'La pharmacie est fermée.', 'Pharmacie is feminine, so add e.'],
    listen: ['La pharmacie du centre est fermée. Celle de la gare est ouverte jusqu’à vingt heures.', 'Which pharmacy is available?', 'The one at the station', 'The one downtown', 'Neither one', 'Celle de la gare replaces the repeated noun pharmacie.'],
    read: ['Cabinet médical. Consultations sur rendez-vous le matin. Sans rendez-vous de quatorze à seize heures.', 'When can you visit without booking?', 'From 2 to 4 pm', 'Any morning', 'After 6 pm', 'Sans means without.'],
    talk: [
        ['Qu’est-ce qui ne va pas ?', 'Say that your throat hurts.', 'J’ai mal à la gorge.', 'J’ai mal au pied.', 'J’ai faim.', 'Gorge names the throat.'],
        ['Depuis quand ?', 'Say it started yesterday.', 'Depuis hier.', 'Demain matin.', 'Dans une semaine.', 'Depuis marks the starting point.']
    ],
    story: ['Tu cherches une pharmacie ouverte le dimanche. Tu as le numéro de la pharmacie et un plan.',
        ['Téléphoner', 'Un message indique une autre adresse près de l’hôpital. Tu la notes.', 'What do you write down?', 'An address', 'A price', 'Adresse is where you need to go.'],
        ['Regarder le plan', 'Le plan indique deux pharmacies, mais il ne donne pas les horaires.', 'What are you still missing?', 'Opening hours', 'The number of pharmacies', 'Mais introduces the missing information.']]
},
{
    id: 'hotel', level: 'A2', title: 'Check in at a hotel', goal: 'Confirm a booking and ask for a different room.',
    words: [['la chambre', 'room (hotel)'], ['la clé', 'key', 'la clef'], ['l’ascenseur', 'lift (elevator)'], ['le lit', 'bed'], ['l’étage', 'floor (level)'], ['la nuit', 'night']],
    lines: [['J’ai une réservation pour deux nuits.', 'I have a reservation for two nights.'], ['Le petit déjeuner est compris ?', 'Is breakfast included?', 'Le petit-déjeuner est compris ?', 'Le petit déjeuner est-il compris ?', 'Est-ce que le petit déjeuner est compris ?']],
    verb: ['Hier soir, Clara ___ à l’hôtel.', 'arriver (passé composé)', 'est arrivée', 'Arriver uses être. The participle agrees with Clara.'],
    grammar: ['C’est une chambre ___ donne sur la rue.', 'Link the room to what it overlooks.', 'qui', 'que', 'où', 'Qui is the subject of donne.'],
    fix: ['Les chambres sont calme.', 'Les chambres sont calmes.', 'The adjective agrees with plural chambres.'],
    listen: ['Votre chambre est au deuxième étage, en face de l’ascenseur. Voici votre clé.', 'How do you find your room?', 'Opposite the lift', 'Beside reception', 'Past the restaurant', 'En face de means opposite.'],
    read: ['Merci de libérer votre chambre avant onze heures. Vous pouvez laisser vos bagages à la réception jusqu’à ce soir.', 'What can stay after checkout?', 'Your luggage', 'Your room key for another night', 'Your breakfast tray', 'Laisser vos bagages means leave your luggage.'],
    talk: [
        ['La chambre vous convient ?', 'Explain that it is too noisy.', 'Elle est trop bruyante.', 'Elle est très calme.', 'J’aime la vue.', 'Trop signals excess.'],
        ['J’ai une chambre sur la cour. Ça vous va ?', 'Accept and request the key.', 'Oui, merci. Je peux avoir la clé ?', 'Non, je préfère la rue.', 'Je pars ce soir.', 'Je peux avoir makes a request.']
    ],
    story: ['Ton train part à midi. L’hôtel te propose un petit déjeuner ou un panier à emporter.',
        ['Manger sur place', 'Tu prends ton temps. Il est onze heures et demie quand tu quittes l’hôtel.', 'How much time remains?', 'Thirty minutes', 'Ninety minutes', 'The train leaves half an hour after you leave.'],
        ['Prendre le panier', 'Tu arrives en avance. Sur le quai, tu ouvres le panier et tu trouves des fruits.', 'Where do you open it?', 'On the platform', 'At reception', 'Un quai is a station platform here.']]
},
{
    id: 'return', level: 'A2', title: 'Return a purchase', goal: 'Describe a fault and ask for an exchange.',
    words: [['le reçu', 'receipt'], ['la taille', 'clothing size'], ['la chemise', 'shirt'], ['le bouton', 'button'], ['échanger', 'to exchange'], ['trop petit', 'too small (masculine)']],
    lines: [['Je voudrais échanger cette chemise.', 'I would like to exchange this shirt.', 'J’aimerais échanger cette chemise.'], ['Vous avez une taille plus grande ?', 'Do you have a larger size?', 'Avez-vous une taille plus grande ?', 'Est-ce que vous avez une taille plus grande ?']],
    verb: ['J’___ cette chemise hier.', 'acheter (passé composé)', 'ai acheté', 'J’ai acheté is the completed action. The following object does not trigger agreement.'],
    grammar: ['Je ___ rapporte au magasin.', 'Replace “the shirt” with a direct object pronoun.', 'la', 'le', 'lui', 'Use la before rapporte to replace the feminine object.'],
    fix: ['Cette chemise est trop grand.', 'Cette chemise est trop grande.', 'Grand gains e for a feminine noun.'],
    listen: ['On peut vous proposer un échange, mais pas de remboursement sans reçu.', 'You have no receipt. What can you do?', 'Exchange the item', 'Get a refund', 'Get a cash bonus', 'Sans reçu rules out the refund.'],
    read: ['Échanges sous quinze jours. Merci de garder l’étiquette. Les articles en solde ne sont pas repris.', 'What is excluded?', 'Discounted items', 'Items with labels', 'Items bought yesterday', 'En solde means on sale.'],
    talk: [
        ['Quel est le problème ?', 'Explain a button is missing.', 'Il manque un bouton.', 'La couleur me plaît.', 'Il y a deux poches.', 'Il manque identifies a missing item.'],
        ['Vous voulez la même couleur ?', 'Request blue instead.', 'Non, plutôt du bleu.', 'Oui, exactement la même.', 'Non, du vert.', 'Plutôt expresses a preference for an alternative.']
    ],
    story: ['Tu peux choisir une autre chemise ou demander un bon d’achat. Tu n’as plus beaucoup de temps.',
        ['Essayer une autre chemise', 'La taille est bonne, mais la manche droite est trop courte.', 'What is wrong now?', 'One sleeve is short', 'The shirt is dirty', 'Manche is a sleeve here.'],
        ['Prendre le bon', 'Le bon est valable trois mois dans ce magasin seulement.', 'Where can you use it?', 'In this shop alone', 'In any branch', 'Seulement limits the place.']]
},
];
