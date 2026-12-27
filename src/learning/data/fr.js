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
{
    id: 'train', level: 'B1', title: 'Missed connection', goal: 'Explain a delay, request an alternative and confirm a change.',
    words: [['le quai', 'train platform'], ['la correspondance', 'connection (train)'], ['le retard', 'delay'], ['le guichet', 'ticket counter'], ['le billet', 'train ticket'], ['annuler', 'to cancel']],
    lines: [['J’ai raté ma correspondance.', 'I missed my connection.', 'J’ai manqué ma correspondance.'], ['À quelle heure part le prochain train ?', 'What time does the next train leave?', 'Le prochain train part à quelle heure ?']],
    verb: ['Quand je suis arrivé, le train ___.', 'partir (pluperfect)', 'était parti', 'The earlier past action needs the pluperfect with être.'],
    grammar: ['Si le train arrive à l’heure, nous ___ la correspondance.', 'Predict the result with a future form.', 'aurons', 'aurions', 'avons eu', 'The condition uses the present. The prediction can use the future.'],
    fix: ['J’ai arrivé trop tard.', 'Je suis arrivé trop tard.', 'Arriver uses être and the participle agrees with the subject.', 'Je suis arrivée trop tard.'],
    listen: ['Attention, le train de quinze heures à destination de Lyon partira exceptionnellement du quai huit au lieu du quai trois.', 'Which platform should you go to?', 'Platform eight', 'Platform three', 'Platform fifteen', 'Au lieu de introduces the platform that has been replaced.'],
    read: ['En cas de retard supérieur à trente minutes, votre billet reste valable sur le prochain train sans réservation. Pour les autres trains, passez au guichet.', 'Your train is 40 minutes late. What can you do directly?', 'Take the next service without a reservation', 'Take any train this week', 'Claim a cash refund', 'The delay qualifies, but the rule only covers the next service without a reservation.'],
    talk: [
        ['Que s’est-il passé ?', 'Explain that a delay made you miss the train.', 'Mon bus a eu du retard, alors j’ai raté le train.', 'J’ai perdu mon sac dans le train.', 'J’ai décidé de venir demain.', 'Alors links the cause to the consequence.'],
        ['Je peux vous proposer un départ à dix-sept heures, avec un changement.', 'Ask whether there is a direct option.', 'Y a-t-il un train direct ?', 'Puis-je descendre ici ?', 'Où est ma place ?', 'A direct journey avoids changing trains.']
    ],
    story: ['Tu dois rejoindre tes amis avant le début du concert. Le train a été supprimé. Un car va partir, mais il fait plusieurs arrêts.',
        ['Prendre le car', 'Malgré les arrêts, tu arrives cinq minutes avant le début. Tes amis t’attendent devant la salle.', 'Did you miss the opening?', 'No, you arrived just in time', 'Yes, by five minutes', 'Malgré marks an obstacle which did not prevent arrival.'],
        ['Chercher un autre trajet', 'Un train indirect te permet d’arriver à l’entracte. Tu entres pour la deuxième partie.', 'How much did you miss?', 'The first part', 'The entire concert', 'L’entracte is the interval.']]
},
{
    id: 'plans', level: 'B1', title: 'Reschedule an outing', goal: 'Decline an invitation tactfully and suggest another plan.',
    words: [['reporter', 'to postpone'], ['empêcher', 'to prevent'], ['disponible', 'available'], ['une sortie', 'an outing'], ['la séance', 'screening (film)'], ['prévenir', 'to let someone know in advance']],
    lines: [['Je ne pourrai pas venir ce soir.', 'I won’t be able to come tonight.', 'Je ne vais pas pouvoir venir ce soir.'], ['Et si on y allait demain ?', 'What if we went tomorrow?', 'Et si nous y allions demain ?']],
    verb: ['Demain, vous ___ venir plus tôt.', 'pouvoir (simple future)', 'pourrez', 'Use the irregular future stem pourr- with -ez.'],
    grammar: ['___ j’avais le choix, je prendrais la séance de huit heures.', 'Introduce a hypothetical condition.', 'Si', 'Quand', 'Donc', 'Si plus the imperfect sets up a hypothetical choice.'],
    fix: ['Si j’aurais le temps, je viendrais.', 'Si j’avais le temps, je viendrais.', 'Use the imperfect after conditional si, followed by the conditional in the result.'],
    listen: ['On avait dit vendredi, mais je garde mon petit frère. Samedi, ça te dirait ? Sinon, il reste dimanche matin.', 'What is the first alternative?', 'Saturday', 'Friday evening', 'Sunday morning', 'Sinon introduces the backup plan.'],
    read: ['Le film commence à dix-neuf heures. Les places réservées sont remises en vente dix minutes avant la séance. Merci de retirer vos billets à temps.', 'Which arrival time protects your booking?', '6.45 pm', '6.55 pm', '7.00 pm', 'The booking can be released at 6.50 pm.'],
    talk: [
        ['Tu viens au cinéma ce soir ?', 'Decline and explain you have to study.', 'J’aimerais bien, mais je dois réviser.', 'Oui, je prends les billets.', 'Je n’aime pas tes amis.', 'An expression of interest softens the refusal.'],
        ['Dommage ! On se voit quand, alors ?', 'Offer a specific alternative.', 'Je te propose samedi à six heures.', 'On verra bien.', 'Je n’en sais rien.', 'A day and a time let your friend make a decision.']
    ],
    story: ['Une amie vient de t’envoyer deux places pour ce soir. Or tu as promis d’aider ton cousin à déménager.',
        ['Lui proposer demain', 'Elle ne peut pas échanger les places. Vous décidez de vous retrouver pour déjeuner le lendemain.', 'What changes?', 'Both the day and the activity', 'Only the seats', 'Le lendemain is the following day. Déjeuner here is lunch.'],
        ['Appeler ton cousin', 'Il a déjà tout transporté. Il te demande seulement de l’aider à ranger samedi. Tu peux donc sortir ce soir.', 'Why can you go out?', 'Your cousin needs help later', 'Your friend cancelled', 'Seulement limits what help is needed.']]
},
{
    id: 'lost', level: 'B1', title: 'Lost and found', goal: 'Give an identifying description and arrange collection.',
    words: [['les objets trouvés', 'lost and found'], ['la fermeture éclair', 'zipper'], ['le portefeuille', 'wallet'], ['en cuir', 'made of leather'], ['la poche', 'pocket'], ['récupérer', 'to collect or get back']],
    lines: [['J’ai laissé mon sac dans le bus.', 'I left my bag on the bus.', 'J’ai oublié mon sac dans le bus.'], ['Quand puis-je venir le récupérer ?', 'When can I come and collect it? (the bag)', 'Quand est-ce que je peux venir le récupérer ?']],
    verb: ['Quand j’étais petit, je ___ souvent mes clés.', 'perdre (imperfect)', 'perdais', 'An imperfect form describes repeated actions in the past.'],
    grammar: ['Le sac ___ j’ai oublié est bleu.', 'Use a relative pronoun for the object.', 'que', 'qui', 'dont', 'The subject of the relative clause is je. Que replaces the object.'],
    fix: ['Je cherche la veste que j’ai perdu.', 'Je cherche la veste que j’ai perdue.', 'A preceding feminine direct object triggers agreement with the past participle.'],
    listen: ['J’ai trouvé un sac noir sur le banc devant la gare. À l’intérieur, il y avait une écharpe rouge, mais pas de portefeuille.', 'Which item was inside?', 'A red scarf', 'A wallet', 'A train ticket', 'À l’intérieur introduces the contents.'],
    read: ['Pour retirer un objet, présentez une pièce d’identité et indiquez un détail que vous seul connaissez. Les objets non réclamés sont conservés pendant trois mois.', 'What must you provide besides identification?', 'A detail known only to you', 'Three months of receipts', 'Another lost object', 'Seul restricts the detail to the owner.'],
    talk: [
        ['Pouvez-vous décrire ce sac ?', 'Describe a small brown leather bag.', 'Il est petit, marron et en cuir.', 'Il est noir et en tissu.', 'C’est une grande valise.', 'En cuir gives the material.'],
        ['Qu’y avait-il dans la poche ?', 'Mention a photo of your dog.', 'Il y avait une photo de mon chien.', 'J’ai un chien à la maison.', 'Je n’ai rien mis dedans.', 'The staff need an identifying object in the pocket.']
    ],
    story: ['Tu as laissé ton portefeuille sur une terrasse. Tu peux appeler le café ou retourner sur place.',
        ['Appeler le café', 'La serveuse l’a mis de côté. Elle le gardera jusqu’à la fermeture à dix-neuf heures.', 'What should you do?', 'Collect it before closing', 'Wait until next month', 'Mettre de côté means to set aside.'],
        ['Y retourner', 'Le serveur t’explique qu’un client l’a remis à la police. Il t’indique le chemin du commissariat.', 'Where should you go next?', 'The police station', 'The train station', 'Commissariat refers to a police station.']]
},
{
    id: 'restaurant', level: 'B1', title: 'Explain a dietary need', goal: 'Clarify ingredients and request a suitable alternative.',
    words: [['les fruits à coque', 'tree nuts'], ['la sauce', 'sauce'], ['les ingrédients', 'ingredients'], ['une allergie', 'an allergy'], ['remplacer', 'to replace'], ['à part', 'on the side']],
    lines: [['J’ai une allergie aux noix.', 'I’m allergic to walnuts.', 'Je suis allergique aux noix.'], ['Pourriez-vous vérifier les ingrédients ?', 'Could you check the ingredients?', 'Pouvez-vous vérifier les ingrédients ?']],
    verb: ['Je ___ savoir si ce plat contient du lait.', 'aimer (conditional)', 'aimerais', 'The conditional softens a request.'],
    grammar: ['Ce dessert est préparé ___ lait.', 'Say the dessert is made without milk.', 'sans', 'chez', 'vers', 'Sans expresses absence.'],
    fix: ['Je suis allergique à les noix.', 'Je suis allergique aux noix.', 'À and les contract to aux.'],
    listen: ['La soupe ne contient pas de lait. Par contre, le pain qui l’accompagne en contient.', 'What contains milk according to the speaker?', 'The bread', 'The soup', 'Both items', 'En refers to milk. Par contre introduces the contrast.'],
    read: ['Sur la carte, une feuille indique les plats végétariens. Pour toute question concernant les allergènes, adressez-vous à notre équipe. Les recettes varient selon les arrivages.', 'What does the leaf establish?', 'The dish is vegetarian', 'The dish contains no allergens', 'The ingredients never change', 'The menu gives the symbol a specific meaning. It makes no broader safety promise.'],
    talk: [
        ['Une salade aux noix, ça vous tente ?', 'Decline and mention the allergy.', 'Non merci, j’y suis allergique.', 'Avec plaisir, j’adore les noix.', 'Je vais prendre deux salades.', 'State the allergy explicitly so the server can respond.'],
        ['Je vais demander en cuisine. Autre chose ?', 'Ask what is in the dressing.', 'Que contient la vinaigrette ?', 'Où est la cuisine ?', 'Combien coûte le menu ?', 'Vinaigrette is the dressing.']
    ],
    story: ['Tu organises un dîner pour des amis. L’un d’eux ne mange pas de viande. Le menu du groupe est déjà fixé.',
        ['Écrire au restaurant', 'Le chef propose un plat de légumes au même prix, à condition de le commander la veille.', 'What is the condition?', 'Order the day before', 'Pay a supplement', 'La veille means the previous day.'],
        ['Appeler ton ami', 'Il précise qu’il mange du poisson. Le restaurant propose déjà cette option sans supplément.', 'What has become possible?', 'An existing fish option', 'Only a more expensive dish', 'Sans supplément means at no extra cost.']]
},
{
    id: 'project', level: 'B2', title: 'A project under pressure', goal: 'Negotiate a deadline and make a conditional commitment.',
    words: [['l’échéance', 'deadline'], ['le devis', 'cost estimate'], ['la maquette', 'mock-up'], ['le livrable', 'deliverable'], ['tenir compte de', 'to take into account'], ['répartir', 'to distribute']],
    lines: [['Il faudrait revoir le calendrier.', 'We should review the schedule.', 'Il faudrait réviser le calendrier.'], ['Pourvu que le budget soit approuvé.', 'Provided the budget is approved.', 'À condition que le budget soit approuvé.']],
    verb: ['Il est essentiel que nous ___ prêts vendredi.', 'être (present subjunctive)', 'soyons', 'A judgement of necessity triggers the subjunctive.'],
    grammar: ['Nous respecterons le délai ___ vous validiez la maquette ce soir.', 'Set an explicit condition using “provided that”.', 'à condition que', 'parce que', 'même si', 'À condition que selects the subjunctive.'],
    fix: ['Il faut que vous faites un choix.', 'Il faut que vous fassiez un choix.', 'Faire has the subjunctive stem fass-.'],
    listen: ['Je ne dis pas que vendredi est impossible. Cela dit, sans renfort dès demain, je ne m’engagerais pas sur cette date.', 'What is the speaker willing to do?', 'Consider Friday if extra staff arrive', 'Promise Friday regardless of staffing', 'Rule out Friday even with extra help', 'The opening leaves Friday possible. The reservation concerns staffing and commitment.'],
    read: ['Le devis inclut deux séries de modifications. Toute demande supplémentaire fera l’objet d’un chiffrage distinct. La livraison dépend de la réception des éléments graphiques définitifs.', 'A client asks for a third revision. What follows?', 'It requires a separate estimate', 'It automatically postpones delivery by a week', 'It falls within the agreed price', 'The price rule applies to extra requests. The delivery clause is a separate condition.'],
    talk: [
        ['Vous pouvez tout livrer jeudi ?', 'Offer a partial delivery with a firm date for the rest.', 'La maquette jeudi, le dossier complet lundi. Ça vous irait ?', 'Nous ferons tout notre possible.', 'Je ne garantis aucune date.', 'The concrete split gives the client something to agree to.'],
        ['Lundi, c’est tard. Et si on réduisait le nombre de pages ?', 'Agree on condition that the brief is amended today.', 'D’accord, à condition de revoir le cahier des charges aujourd’hui.', 'Je préférerais ajouter deux pages.', 'Le document actuel me convient tel quel.', 'A condition makes clear what must change before you can agree.']
    ],
    story: ['L’imprimeur signale que le fichier risque d’être trop lourd. L’équipe marketing tient à la qualité des photos. Il reste une heure avant l’envoi.',
        ['Tester une compression légère', 'L’épreuve paraît nette à l’écran, mais les ombres s’effacent sur le papier. Tu exclus cette version.', 'What drove the decision?', 'Loss of detail in print', 'Poor screen resolution', 'The printed result overrides the promising screen test.'],
        ['Demander un autre moyen d’envoi', 'L’imprimeur accepte un lien sécurisé. La version d’origine passe, au prix d’un léger retard.', 'What was traded for quality?', 'A little time', 'Access to the original', 'Au prix de signals the cost of the solution.']]
},
{
    id: 'debate', level: 'B2', title: 'Rethink the commute', goal: 'Compare competing proposals and qualify an argument.',
    words: [['le trajet', 'commute or journey'], ['la piste cyclable', 'cycle lane'], ['les embouteillages', 'traffic jams'], ['la banlieue', 'suburbs'], ['réduire', 'to reduce'], ['en revanche', 'on the other hand']],
    lines: [['Je comprends votre point de vue.', 'I understand your point of view. (formal)', 'Je comprends votre position.'], ['Il reste à mesurer les effets.', 'The effects still need to be measured.', 'Il reste à en mesurer les effets.']],
    verb: ['Si la ville investissait davantage, les trajets ___ plus courts.', 'devenir (conditional)', 'deviendraient', 'The hypothetical result takes the future stem deviendr- with an imperfect ending.'],
    grammar: ['___ les bus soient plus fréquents, les trajets restent longs.', 'Concede an improvement before stating a drawback.', 'Bien que', 'Parce que', 'Afin que', 'Bien que introduces a concession in the subjunctive.'],
    fix: ['Cette mesure permet réduire les bouchons.', 'Cette mesure permet de réduire les bouchons.', 'Permettre takes de before an infinitive.'],
    listen: ['Certes, le tram coûte cher à construire. Encore faut-il comparer ce coût à celui de l’entretien des routes sur vingt ans.', 'What does the speaker want the audience to do?', 'Use a longer comparison period', 'Ignore maintenance altogether', 'Accept that road construction is cheaper', 'The concession acknowledges construction costs before widening the time frame.'],
    read: ['Après trois mois, les commerçants font état d’une baisse du trafic automobile. Leurs ventes restent stables. La mairie se garde pourtant d’attribuer ce résultat à la seule rénovation de la rue.', 'Which conclusion is supported?', 'Sales held up while car traffic fell', 'The project caused a rise in sales', 'The council proved the redesign had no effect', 'The observations describe a pattern. The council leaves causality open.'],
    talk: [
        ['Supprimons toutes les places de stationnement devant le studio.', 'Raise an accessibility concern without rejecting the whole proposal.', 'L’idée se défend, mais comment garantir l’accès aux personnes à mobilité réduite ?', 'Vous avez raison, supprimons tout.', 'Ce projet est absurde de bout en bout.', 'An acknowledgement followed by a precise question keeps discussion open.'],
        ['Et si on réservait deux places près de l’entrée ?', 'Suggest testing the compromise before deciding.', 'Essayons pendant un mois avant de trancher.', 'Décidons tout de suite et pour toujours.', 'Il n’y a rien à essayer.', 'A time-limited trial creates a point for reassessment.']
    ],
    story: ['Tu disposes d’un budget pour tester soit une navette gratuite, soit un abri à vélos. Le conseil réclame des résultats mesurables.',
        ['Tester la navette', 'Elle attire surtout des personnes qui venaient à pied. Le nombre de voitures ne varie guère.', 'Which aim remains unmet?', 'Reducing car traffic', 'Attracting passengers', 'Ne… guère expresses very little change.'],
        ['Installer l’abri', 'Il est plein dès huit heures. Faute de comptage antérieur, impossible de savoir combien de cyclistes ont abandonné la voiture.', 'What is missing?', 'A baseline for comparison', 'Evidence that the shelter is used', 'Faute de introduces the missing evidence.']]
},
{
    id: 'housing', level: 'B2', title: 'A repair in a shared flat', goal: 'Report a recurring fault and distinguish a promise from an estimate.',
    words: [['la fuite', 'leak'], ['le propriétaire', 'landlord'], ['le loyer', 'rent'], ['le dégât', 'damage (one instance)'], ['le plombier', 'plumber (man)'], ['par écrit', 'in writing']],
    lines: [['La fuite a recommencé hier soir.', 'The leak started again last night.', 'La fuite a repris hier soir.'], ['Merci de me confirmer la date par écrit.', 'Please confirm the date in writing. (formal)', 'Veuillez me confirmer la date par écrit.']],
    verb: ['Si nous l’avions su, nous vous ___ plus tôt.', 'écrire (past conditional)', 'aurions écrit', 'A past condition that did not occur calls for a past conditional consequence.'],
    grammar: ['La pièce ___ la fuite a été signalée reste fermée.', 'Indicate where the problem was reported or found.', 'où', 'dont', 'que', 'The relative word refers to a place.'],
    fix: ['Je vous écris afin de vous signalez la fuite.', 'Je vous écris afin de vous signaler la fuite.', 'Use an infinitive after afin de. Vous is its object.'],
    listen: ['Le plombier devrait passer demain matin. Je préfère toutefois attendre son appel avant de vous confirmer le créneau.', 'How certain is the appointment?', 'Likely but awaiting confirmation', 'Guaranteed for this morning', 'Definitely cancelled', 'Devrait and toutefois qualify the expectation.'],
    read: ['Les colocataires ont transmis des photos datées montrant des traces d’humidité antérieures à leur arrivée. Le propriétaire accepte une inspection, sans pour autant se prononcer sur la prise en charge des travaux.', 'What remains unresolved?', 'Who will pay for the work', 'Whether anyone has documented the problem', 'Whether an inspection was accepted', 'Agreeing to inspect leaves responsibility for costs open.'],
    talk: [
        ['C’est la première fois que vous constatez cette fuite ?', 'Correct the assumption with a dated example.', 'En fait, je vous l’avais déjà signalée en mars.', 'C’est la première fois que je viens ici.', 'Il faudrait peut-être repeindre.', 'The pluperfect places the earlier report before the current conversation.'],
        ['Je vous rappellerai dès que possible.', 'Request a specific follow-up while remaining polite.', 'Pourrions-nous convenir d’un point vendredi ?', 'Ne me rappelez surtout pas.', 'À un moment ou à un autre, alors.', 'The conditional request turns a vague promise into a proposed appointment.']
    ],
    story: ['Un artisan peut venir mardi, mais seule ta colocataire sera là. Elle travaille à distance et a une réunion importante à dix heures.',
        ['Demander un passage plus tard', 'L’artisan peut décaler son passage à midi à condition de pouvoir se garer dans la cour.', 'What must you arrange?', 'Access for the vehicle', 'A meeting room', 'The later visit depends on parking.'],
        ['Proposer le lendemain', 'L’artisan refuse, faute de disponibilité. Il enverra à sa place une collègue mercredi matin.', 'What changed besides the date?', 'Who will come', 'Who lives in the flat', 'À sa place signals a substitute.']]
},
{
    id: 'interview', level: 'B2', title: 'Interview for a role', goal: 'Describe a setback and discuss working conditions.',
    words: [['le poste', 'job position'], ['la candidature', 'application for a position'], ['l’entretien', 'job interview'], ['la compétence', 'skill or competency'], ['un échec', 'a failure'], ['faire face à', 'to face a challenge']],
    lines: [['J’ai appris à déléguer.', 'I learned to delegate.', 'J’ai appris à déléguer des tâches.'], ['Le poste implique-t-il des déplacements ?', 'Does the role involve travel?', 'Est-ce que le poste implique des déplacements ?']],
    verb: ['D’ici décembre, nous ___ le projet pilote.', 'terminer (future perfect)', 'aurons terminé', 'The future perfect presents an action as completed by a later point.'],
    grammar: ['Je cherche un poste ___ me permette de progresser.', 'Choose the relative subject of the second verb.', 'qui', 'que', 'dont', 'Qui is the subject of permette.'],
    fix: ['Je suis responsable pour la formation.', 'Je suis responsable de la formation.', 'Responsable takes de to identify the area of responsibility.'],
    listen: ['L’autonomie compte beaucoup chez nous. Cela ne veut pas dire que vous serez livré à vous-même. Une tutrice vous accompagnera pendant les six premières semaines.', 'How will the role begin?', 'With support while developing independence', 'Without any guidance', 'With six weeks away from the team', 'The speaker corrects a possible misunderstanding about autonomy.'],
    read: ['Une expérience en gestion de projet serait appréciée. En revanche, une excellente maîtrise de l’écrit est indispensable. Les candidats retenus rédigeront une note à partir d’un dossier incomplet.', 'What is an essential requirement?', 'Excellent writing skills', 'Previous project management experience', 'Providing a complete file in advance', 'Appréciée conveys preference. Indispensable marks a requirement.'],
    talk: [
        ['Parlez-moi d’un projet qui a mal démarré.', 'Give a concrete problem and say how you responded.', 'Les rôles étaient flous. J’ai donc réparti les tâches par écrit.', 'Je prends toujours mes responsabilités.', 'Tout s’est bien passé dès le début.', 'A specific obstacle and response demonstrate a skill.'],
        ['Avec le recul, que changeriez-vous ?', 'Describe what you would have done earlier.', 'J’aurais clarifié les attentes dès le premier jour.', 'Je n’ai jamais de regrets.', 'La réunion a duré deux heures.', 'The past conditional presents an unrealised alternative.']
    ],
    story: ['Le recruteur te demande si tu pourrais commencer lundi. Tu dois encore finir une mission de trois jours et tu tiens à respecter ta parole.',
        ['Proposer de commencer jeudi', 'La franchise plaît. On te demande simplement de participer à une courte visioconférence lundi.', 'What is the Monday commitment?', 'A short online meeting', 'A full working day', 'Simplement limits the scope of the request.'],
        ['Négocier avec ton client actuel', 'Il accepte une remise anticipée du travail pourvu que tu restes joignable en cas de problème.', 'What does the client expect?', 'That you remain reachable', 'A new three-day contract', 'Joignable means available to contact.']]
},
];
