// Each unit is a practical situation. See course.js for the activity schema.
export const french = [
{
    id: 'bakery', level: 'A1', title: 'At the bakery', goal: 'Order breakfast and ask the price.',
    words: [['le pain', 'bread'], ['le lait', 'milk'], ['le café', 'coffee'], ['la baguette', 'baguette'], ['le beurre', 'butter'], ['la pomme', 'apple']],
    lines: [['Je voudrais une baguette.', 'I would like a baguette.', 'Je souhaite une baguette.'], ['Combien coûte ce pain ?', 'How much does this bread cost?', 'Ce pain coûte combien ?', 'Combien coute ce pain ?', 'Ce pain coute combien ?']],
    verb: ['Nous ___ deux cafés.', 'prendre (present)', 'prenons', 'With ‹nous›, ‹prendre› drops the d and adds -ons.'],
    grammar: ['Une baguette et ___ croissant, merci.', 'Complete the order.', 'un', 'une', 'des', '‹Croissant› is masculine and singular.'],
    fix: ['Je voudrais un baguette.', 'Je voudrais une baguette.', '‹Baguette› is feminine. Use ‹une›.'],
    listen: ['Deux cafés et un thé, pour la table trois !', 'What is going to table three?', 'Two coffees and a tea', 'Three teas', 'A coffee and two teas', '‹Deux cafés› means two coffees. ‹Trois› identifies the table.'],
    read: ['La boulangerie ouvre à sept heures. Le dimanche, elle ouvre à neuf heures.', 'When can you shop on Sunday?', 'From 9 am', 'From 7 am', 'Only in the evening', '‹Le dimanche› sets up an exception to the usual time.'],
    talk: [
        ['Bonjour ! Vous désirez ?', 'Ask for two croissants.', 'Deux croissants, s’il vous plaît.', 'Deux cafés, merci.', 'Un croissant, merci.', 'The noun and the number both matter.'],
        ['Et avec ceci ?', 'Politely finish the order.', 'C’est tout, merci.', 'Une baguette aussi.', 'Un autre croissant.', '‹C’est tout› closes an order. ‹Aussi› adds something.']
    ],
    story: ['Il est huit heures. Tu as faim. Il reste un pain au chocolat et une pomme.',
        ['Prendre la pomme', 'La pomme est verte. Tu la partages avec Léa.', 'What did you do?', 'Shared the apple', 'Bought two apples', '‹Partager› means to share.'],
        ['Choisir le pain au chocolat', 'Il est encore chaud ! Tu le manges dans le parc.', 'Where did you eat?', 'In the park', 'Inside the bakery', '‹Dans le parc› gives the location.']]
},
{
    id: 'meet', level: 'A1', title: 'Meet a neighbour', goal: 'Say hello, give a name and make introductions.',
    words: [['bonjour', 'hello'], ['merci', 'thank you'], ['la voisine', 'neighbour (woman)'], ['le prénom', 'first name'], ['la rue', 'street'], ['à demain', 'see you tomorrow']],
    lines: [['Je m’appelle Lou.', 'My name is Lou.', 'Mon prénom est Lou.'], ['J’habite dans cette rue.', 'I live on this street.', 'Je vis dans cette rue.']],
    verb: ['Tu ___ ici ?', 'habiter (present)', 'habites', 'The ending for ‹tu› with a regular -er verb is -es.'],
    grammar: ['___ amie s’appelle Nina.', 'Say “my friend” before a vowel.', 'Mon', 'Ma', 'Mes', 'Use ‹mon› before a vowel sound even with a feminine singular noun.'],
    fix: ['Je suis huit ans.', 'J’ai huit ans.', 'French expresses age with ‹avoir›.'],
    listen: ['Je m’appelle Noé. Voici ma sœur Emma.', 'Who is Emma?', 'Noé’s sister', 'Noé’s mother', 'Noé’s teacher', '‹Ma sœur› means my sister.'],
    read: ['Salut ! Moi, c’est Lina. Je viens de Lyon et j’habite à Tours.', 'Where does Lina live now?', 'Tours', 'Lyon', 'Lille', '‹Je viens de› gives the origin. ‹J’habite à› gives the home city.'],
    talk: [
        ['Bonjour, moi, c’est Jules. Et toi ?', 'Introduce yourself as Sam.', 'Je m’appelle Sam.', 'Il s’appelle Sam.', 'Tu t’appelles Sam.', '‹Je› is the speaker.'],
        ['Tu habites ici aussi ?', 'Confirm that you live next door.', 'Oui, juste à côté.', 'Non, très loin.', 'Non, à Lyon.', '‹Juste à côté› means right next door.']
    ],
    story: ['Un nouveau voisin, Pablo, arrive avec son chien. Il dit bonjour.',
        ['Demander le nom du chien', 'Pablo sourit. « Il s’appelle Max. »', 'Who is Max?', 'The dog', 'The neighbour', '‹Il› refers to the dog you asked about.'],
        ['Présenter ta famille', '« Voici ma mère et mon frère. » Pablo leur dit bonsoir.', 'Who did you introduce?', 'Mother and brother', 'Father and sister', '‹Mère› and ‹frère› name family members.']]
},
{
    id: 'directions', level: 'A1', title: 'Find the park', goal: 'Ask where something is and follow a short route.',
    words: [['le parc', 'park'], ['la place', 'square'], ['à droite', 'to the right'], ['à gauche', 'to the left'], ['tout droit', 'straight ahead'], ['le pont', 'bridge']],
    lines: [['Où est le parc ?', 'Where is the park?', 'Où se trouve le parc ?'], ['Tournez à gauche.', 'Turn left. (formal)']],
    verb: ['Je ___ au parc.', 'aller (present)', 'vais', '‹Aller› is irregular. ‹Je› takes ‹vais›.'],
    grammar: ['Le parc est près ___ pont.', 'Say “near the bridge”.', 'du', 'de le', 'de la', '‹De› and ‹le› contract to ‹du›.'],
    fix: ['Je vais à le parc.', 'Je vais au parc.', '‹À› and ‹le› become ‹au›.'],
    listen: ['Allez tout droit. Le parc est à droite, après le pont.', 'Where is the park?', 'On the right past the bridge', 'Before the bridge', 'On the left past the bridge', '‹Après› means after and ‹à droite› means on the right.'],
    read: ['Sur la place, il y a un café et une école. Le parc est derrière l’école.', 'What is behind the school?', 'A park', 'A café', 'A bridge', '‹Derrière› locates something behind a landmark.'],
    talk: [
        ['Bonjour, je peux vous aider ?', 'Ask where the square is.', 'Où est la place ?', 'Où est le parc ?', 'Quelle heure est-il ?', '‹Place› here means a public square.'],
        ['À gauche, après le pont.', 'Check that you turn left.', 'À gauche, c’est ça ?', 'À droite, c’est ça ?', 'Tout droit ?', 'Repeating the direction as a question helps confirm it.']
    ],
    story: ['Tu es sur le pont. À droite, il y a un jardin. À gauche, il y a un café.',
        ['Aller à droite', 'Tu entres dans le jardin. Tu vois une fleur rouge.', 'What colour is the flower?', 'Red', 'Yellow', '‹Rouge› means red.'],
        ['Aller à gauche', 'Tu entres dans le café. Ton ami est à la fenêtre.', 'Where is your friend?', 'By the window', 'In the garden', '‹Fenêtre› means window.']]
},
{
    id: 'time', level: 'A1', title: 'Make a date', goal: 'Tell the time and agree on a meeting place.',
    words: [['aujourd’hui', 'today'], ['demain', 'tomorrow'], ['midi', 'noon'], ['le matin', 'morning'], ['le soir', 'evening'], ['samedi', 'Saturday']],
    lines: [['Quelle heure est-il ?', 'What time is it?', 'Il est quelle heure ?'], ['On se voit demain à cinq heures.', 'See you tomorrow at five.', 'Nous nous voyons demain à cinq heures.']],
    verb: ['Vous ___ libre samedi ?', 'être (present)', 'êtes', 'With ‹vous›, ‹être› takes the form ‹êtes›.'],
    grammar: ['Il est ___ heure.', 'Say it is one o’clock.', 'une', 'un', 'des', '‹Heure› is a feminine noun.'],
    fix: ['Il est deux heure.', 'Il est deux heures.', 'After ‹deux›, write the plural ‹heures›.'],
    listen: ['On se retrouve à la gare à dix heures, pas à onze heures.', 'When is the meeting?', 'At ten', 'At eleven', 'At twelve', '‹Pas› rules out eleven.'],
    read: ['Message de Zoé. « Je suis libre vendredi soir. Samedi, je travaille. »', 'When is she free?', 'Friday night', 'Saturday morning', 'Sunday at noon', '‹Vendredi soir› means Friday evening.'],
    talk: [
        ['Tu es libre demain ?', 'Say yes and ask what time.', 'Oui, à quelle heure ?', 'Non, désolé.', 'Où est le bus ?', 'Use ‹à quelle heure› to ask when an event happens.'],
        ['À midi. Devant le café ?', 'Confirm the plan.', 'D’accord, à midi devant le café.', 'À deux heures au parc.', 'Pas demain.', 'Echoing the time and place confirms both details.']
    ],
    story: ['C’est samedi. Tu as un rendez-vous à midi. Il est onze heures.',
        ['Partir maintenant', 'Tu arrives à onze heures et demie. Tu as trente minutes.', 'How long do you have?', 'Half an hour', 'An hour', '‹Et demie› adds half an hour.'],
        ['Attendre à la maison', 'Tu pars à midi. Tu arrives à midi et quart.', 'How late are you?', 'Fifteen minutes', 'Five minutes', '‹Un quart› is a quarter of an hour.']]
},
{
    id: 'market', level: 'A2', title: 'At the market', goal: 'Ask for quantities, compare prices and pay.',
    words: [['la fraise', 'strawberry'], ['la poire', 'pear'], ['le panier', 'basket'], ['un demi-kilo', 'half a kilo'], ['la monnaie', 'change (money)'], ['le vendeur', 'seller (man)']],
    lines: [['Je prends un kilo de poires.', 'I’ll take a kilo of pears.', 'Je vais prendre un kilo de poires.'], ['Je peux payer par carte ?', 'Can I pay by card?', 'Puis-je payer par carte ?', 'Est-ce que je peux payer par carte ?']],
    verb: ['Hier, vous ___ trois kilos de pommes.', 'acheter (passé composé)', 'avez acheté', 'Use the present form of ‹avoir› followed by ‹acheté›.'],
    grammar: ['Je voudrais un kilo ___ fraises.', 'Complete the quantity.', 'de', 'des', 'les', 'Use ‹de› after a measure for an unspecified amount.'],
    fix: ['Ces poires sont très bon.', 'Ces poires sont très bonnes.', '‹Poires› is feminine plural. The adjective is ‹bonnes›.'],
    listen: ['Les pommes sont à trois euros le kilo. Les poires sont un euro plus chères.', 'Which fruit costs more?', 'Pears', 'Apples', 'They cost the same', '‹Plus chères› means more expensive.'],
    read: ['Marché du samedi. Apportez votre panier. À partir de dix kilos, la livraison est gratuite.', 'Who gets free delivery?', 'Anyone buying ten kilos or more', 'Everyone on Saturdays', 'Only those who bring baskets', '‹À partir de› includes the starting amount.'],
    talk: [
        ['Combien de fraises voulez-vous ?', 'Ask for half a kilo.', 'Un demi-kilo, s’il vous plaît.', 'Deux kilos, merci.', 'Une poire seulement.', '‹Demi› halves the unit.'],
        ['Autre chose ?', 'Add two pears to your order.', 'Oui, deux poires aussi.', 'C’est tout.', 'Pas de poires, merci.', '‹Aussi› adds another item.']
    ],
    story: ['Il te reste assez d’argent pour du jus ou des fraises. Le vendeur attend.',
        ['Acheter le jus', 'La bouteille est en verre. Si tu la rapportes, tu récupères un peu d’argent.', 'How can you get money back?', 'Return the bottle', 'Ask for a bag', '‹La› refers to the bottle you can bring back.'],
        ['Choisir les fraises', 'Elles sont déjà bien mûres. Le vendeur te conseille de les manger ce soir.', 'When should you eat them?', 'This evening', 'Next week', '‹Mûres› means ripe, so the advice is to eat them soon.']]
},
{
    id: 'pharmacy', level: 'A2', title: 'Find a pharmacy', goal: 'Describe a problem and ask about opening hours.',
    words: [['la pharmacie', 'pharmacy'], ['la tête', 'head'], ['la gorge', 'throat'], ['la fièvre', 'fever'], ['un rendez-vous', 'an appointment'], ['le médecin', 'doctor', 'la médecin', 'le docteur', 'la docteure']],
    lines: [['J’ai mal à la tête.', 'I have a headache.'], ['La pharmacie est encore ouverte ?', 'Is the pharmacy still open?', 'Est-ce que la pharmacie est encore ouverte ?', 'La pharmacie est-elle encore ouverte ?']],
    verb: ['Mes yeux me ___ mal.', 'faire (present)', 'font', 'The plural subject ‹mes yeux› takes ‹font›.'],
    grammar: ['J’ai mal ___ dos.', 'Say your back hurts.', 'au', 'à le', 'aux', 'Use ‹au› with the masculine singular ‹dos›.'],
    fix: ['La pharmacie est fermé.', 'La pharmacie est fermée.', '‹Pharmacie› is feminine, so add e.'],
    listen: ['La pharmacie du centre est fermée. Celle de la gare est ouverte jusqu’à vingt heures.', 'Which pharmacy is available?', 'The one at the station', 'The one downtown', 'Neither one', '‹Celle de la gare› replaces the repeated noun ‹pharmacie›.'],
    read: ['Cabinet médical. Consultations sur rendez-vous le matin. Sans rendez-vous de quatorze à seize heures.', 'When can you visit without booking?', 'From 2 to 4 pm', 'Any morning', 'After 6 pm', '‹Sans› means without.'],
    talk: [
        ['Qu’est-ce qui ne va pas ?', 'Say that your throat hurts.', 'J’ai mal à la gorge.', 'J’ai mal au pied.', 'J’ai faim.', '‹Gorge› names the throat.'],
        ['Depuis quand ?', 'Say it started yesterday.', 'Depuis hier.', 'Demain matin.', 'Dans une semaine.', '‹Depuis› marks the starting point.']
    ],
    story: ['Tu cherches une pharmacie ouverte le dimanche. Tu as le numéro de la pharmacie et un plan.',
        ['Téléphoner', 'Un message indique une autre adresse près de l’hôpital. Tu la notes.', 'What do you write down?', 'An address', 'A price', '‹Adresse› is where you need to go.'],
        ['Regarder le plan', 'Le plan indique deux pharmacies, mais il ne donne pas les horaires.', 'What are you still missing?', 'Opening hours', 'The number of pharmacies', '‹Mais› introduces the missing information.']]
},
{
    id: 'hotel', level: 'A2', title: 'Check in at a hotel', goal: 'Confirm a booking and ask for a different room.',
    words: [['la chambre', 'room (hotel)'], ['la clé', 'key', 'la clef'], ['l’ascenseur', 'lift (elevator)'], ['le lit', 'bed'], ['l’étage', 'floor (level)'], ['la nuit', 'night']],
    lines: [['J’ai une réservation pour deux nuits.', 'I have a reservation for two nights.'], ['Le petit déjeuner est compris ?', 'Is breakfast included?', 'Le petit-déjeuner est compris ?', 'Le petit déjeuner est-il compris ?', 'Est-ce que le petit déjeuner est compris ?']],
    verb: ['Hier soir, Clara ___ à l’hôtel.', 'arriver (passé composé)', 'est arrivée', '‹Arriver› uses ‹être›. The participle agrees with ‹Clara›.'],
    grammar: ['C’est une chambre ___ donne sur la rue.', 'Link the room to what it overlooks.', 'qui', 'que', 'où', '‹Qui› is the subject of ‹donne›.'],
    fix: ['Les chambres sont calme.', 'Les chambres sont calmes.', 'The adjective agrees with plural ‹chambres›.'],
    listen: ['Votre chambre est au deuxième étage, en face de l’ascenseur. Voici votre clé.', 'How do you find your room?', 'Opposite the lift', 'Beside reception', 'Past the restaurant', '‹En face de› means opposite.'],
    read: ['Merci de libérer votre chambre avant onze heures. Vous pouvez laisser vos bagages à la réception jusqu’à ce soir.', 'What can stay after checkout?', 'Your luggage', 'Your room key for another night', 'Your breakfast tray', '‹Laisser vos bagages› means leave your luggage.'],
    talk: [
        ['La chambre vous convient ?', 'Explain that it is too noisy.', 'Elle est trop bruyante.', 'Elle est très calme.', 'J’aime la vue.', '‹Trop› signals excess.'],
        ['J’ai une chambre sur la cour. Ça vous va ?', 'Accept and request the key.', 'Oui, merci. Je peux avoir la clé ?', 'Non, je préfère la rue.', 'Je pars ce soir.', '‹Je peux avoir› makes a request.']
    ],
    story: ['Ton train part à midi. L’hôtel te propose un petit déjeuner ou un panier à emporter.',
        ['Manger sur place', 'Tu prends ton temps. Il est onze heures et demie quand tu quittes l’hôtel.', 'How much time remains?', 'Thirty minutes', 'Ninety minutes', 'The train leaves half an hour after you leave.'],
        ['Prendre le panier', 'Tu arrives en avance. Sur le quai, tu ouvres le panier et tu trouves des fruits.', 'Where do you open it?', 'On the platform', 'At reception', '‹Un quai› is a station platform here.']]
},
{
    id: 'return', level: 'A2', title: 'Return a purchase', goal: 'Describe a fault and ask for an exchange.',
    words: [['le reçu', 'receipt'], ['la taille', 'clothing size'], ['la chemise', 'shirt'], ['le bouton', 'button'], ['échanger', 'to exchange'], ['trop petit', 'too small (masculine)']],
    lines: [['Je voudrais échanger cette chemise.', 'I would like to exchange this shirt.', 'J’aimerais échanger cette chemise.'], ['Vous avez une taille plus grande ?', 'Do you have a larger size?', 'Avez-vous une taille plus grande ?', 'Est-ce que vous avez une taille plus grande ?']],
    verb: ['J’___ cette chemise hier.', 'acheter (passé composé)', 'ai acheté', '‹J’ai acheté› is the completed action. The following object does not trigger agreement.'],
    grammar: ['Je ___ rapporte au magasin.', 'Replace “the shirt” with a direct object pronoun.', 'la', 'le', 'lui', 'Use ‹la› before ‹rapporte› to replace the feminine object.'],
    fix: ['Cette chemise est trop grand.', 'Cette chemise est trop grande.', '‹Grand› gains e for a feminine noun.'],
    listen: ['On peut vous proposer un échange, mais pas de remboursement sans reçu.', 'You have no receipt. What can you do?', 'Exchange the item', 'Get a refund', 'Get a cash bonus', '‹Sans reçu› rules out the refund.'],
    read: ['Échanges sous quinze jours. Merci de garder l’étiquette. Les articles en solde ne sont pas repris.', 'What is excluded?', 'Discounted items', 'Items with labels', 'Items bought yesterday', '‹En solde› means on sale.'],
    talk: [
        ['Quel est le problème ?', 'Explain a button is missing.', 'Il manque un bouton.', 'La couleur me plaît.', 'Il y a deux poches.', '‹Il manque› identifies a missing item.'],
        ['Vous voulez la même couleur ?', 'Request blue instead.', 'Non, plutôt du bleu.', 'Oui, exactement la même.', 'Non, du vert.', '‹Plutôt› expresses a preference for an alternative.']
    ],
    story: ['Tu peux choisir une autre chemise ou demander un bon d’achat. Tu n’as plus beaucoup de temps.',
        ['Essayer une autre chemise', 'La taille est bonne, mais la manche droite est trop courte.', 'What is wrong now?', 'One sleeve is short', 'The shirt is dirty', '‹Manche› is a sleeve here.'],
        ['Prendre le bon', 'Le bon est valable trois mois dans ce magasin seulement.', 'Where can you use it?', 'In this shop alone', 'In any branch', '‹Seulement› limits the place.']]
},
{
    id: 'train', level: 'B1', title: 'Missed connection', goal: 'Explain a delay, request an alternative and confirm a change.',
    words: [['le quai', 'train platform'], ['la correspondance', 'connection (train)'], ['le retard', 'delay'], ['le guichet', 'ticket counter'], ['le billet', 'train ticket', 'le billet de train'], ['annuler', 'to cancel']],
    lines: [['J’ai raté ma correspondance.', 'I missed my connection.', 'J’ai manqué ma correspondance.'], ['À quelle heure part le prochain train ?', 'What time does the next train leave?', 'Le prochain train part à quelle heure ?']],
    verb: ['Quand je suis arrivé, le train ___.', 'partir (pluperfect)', 'était parti', 'The earlier past action needs the pluperfect with ‹être›.'],
    grammar: ['Si le train arrive à l’heure, nous ___ la correspondance.', 'Predict the result with a future form.', 'aurons', 'aurions', 'avons eu', 'The condition uses the present. The prediction can use the future.'],
    fix: ['J’ai arrivé trop tard.', 'Je suis arrivé trop tard.', '‹Arriver› uses ‹être› and the participle agrees with the subject.', 'Je suis arrivée trop tard.'],
    listen: ['Attention, le train de quinze heures à destination de Lyon partira exceptionnellement du quai huit au lieu du quai trois.', 'Which platform should you go to?', 'Platform eight', 'Platform three', 'Platform fifteen', '‹Au lieu de› introduces the platform that has been replaced.'],
    read: ['En cas de retard supérieur à trente minutes, votre billet reste valable sur le prochain train sans réservation. Pour les autres trains, passez au guichet.', 'Your train is 40 minutes late. What can you do directly?', 'Take the next service without a reservation', 'Take any train this week', 'Claim a cash refund', 'The delay qualifies, but the rule only covers the next service without a reservation.'],
    talk: [
        ['Que s’est-il passé ?', 'Explain that a delay made you miss the train.', 'Mon bus a eu du retard, alors j’ai raté le train.', 'J’ai perdu mon sac dans le train.', 'J’ai décidé de venir demain.', '‹Alors› links the cause to the consequence.'],
        ['Je peux vous proposer un départ à dix-sept heures, avec un changement.', 'Ask whether there is a direct option.', 'Y a-t-il un train direct ?', 'Puis-je descendre ici ?', 'Où est ma place ?', 'A direct journey avoids changing trains.']
    ],
    story: ['Tu dois rejoindre tes amis avant le début du concert. Le train a été supprimé. Un car va partir, mais il fait plusieurs arrêts.',
        ['Prendre le car', 'Malgré les arrêts, tu arrives cinq minutes avant le début. Tes amis t’attendent devant la salle.', 'Did you miss the opening?', 'No, you arrived just in time', 'Yes, by five minutes', '‹Malgré› marks an obstacle which did not prevent arrival.'],
        ['Chercher un autre trajet', 'Un train indirect te permet d’arriver à l’entracte. Tu entres pour la deuxième partie.', 'How much did you miss?', 'The first part', 'The entire concert', '‹L’entracte› is the interval.']]
},
{
    id: 'plans', level: 'B1', title: 'Reschedule an outing', goal: 'Decline an invitation tactfully and suggest another plan.',
    words: [['reporter', 'to postpone'], ['empêcher', 'to prevent'], ['disponible', 'available'], ['une sortie', 'an outing'], ['la séance', 'screening (film)'], ['prévenir', 'to let someone know in advance']],
    lines: [['Je ne pourrai pas venir ce soir.', 'I won’t be able to come tonight.', 'Je ne vais pas pouvoir venir ce soir.'], ['Et si on y allait demain ?', 'What if we went tomorrow?', 'Et si nous y allions demain ?']],
    verb: ['Demain, vous ___ venir plus tôt.', 'pouvoir (simple future)', 'pourrez', 'Use the irregular future stem pourr- with -ez.'],
    grammar: ['___ j’avais le choix, je prendrais la séance de huit heures.', 'Introduce a hypothetical condition.', 'Si', 'Quand', 'Donc', '‹Si› plus the imperfect sets up a hypothetical choice.'],
    fix: ['Si j’aurais le temps, je viendrais.', 'Si j’avais le temps, je viendrais.', 'Use the imperfect after conditional ‹si›, followed by the conditional in the result.'],
    listen: ['On avait dit vendredi, mais je garde mon petit frère. Samedi, ça te dirait ? Sinon, il reste dimanche matin.', 'What is the first alternative?', 'Saturday', 'Friday evening', 'Sunday morning', '‹Sinon› introduces the backup plan.'],
    read: ['Le film commence à dix-neuf heures. Les places réservées sont remises en vente dix minutes avant la séance. Merci de retirer vos billets à temps.', 'Which arrival time protects your booking?', '6.45 pm', '6.55 pm', '7.00 pm', 'The booking can be released at 6.50 pm.'],
    talk: [
        ['Tu viens au cinéma ce soir ?', 'Decline and explain you have to study.', 'J’aimerais bien, mais je dois réviser.', 'Oui, je prends les billets.', 'Je n’aime pas tes amis.', 'An expression of interest softens the refusal.'],
        ['Dommage ! On se voit quand, alors ?', 'Offer a specific alternative.', 'Je te propose samedi à six heures.', 'On verra bien.', 'Je n’en sais rien.', 'A day and a time let your friend make a decision.']
    ],
    story: ['Une amie vient de t’envoyer deux places pour ce soir. Or tu as promis d’aider ton cousin à déménager.',
        ['Lui proposer demain', 'Elle ne peut pas échanger les places. Vous décidez de vous retrouver pour déjeuner le lendemain.', 'What changes?', 'Both the day and the activity', 'Only the seats', '‹Le lendemain› is the following day. ‹Déjeuner› here is lunch.'],
        ['Appeler ton cousin', 'Il a déjà tout transporté. Il te demande seulement de l’aider à ranger samedi. Tu peux donc sortir ce soir.', 'Why can you go out?', 'Your cousin needs help later', 'Your friend cancelled', '‹Seulement› limits what help is needed.']]
},
{
    id: 'lost', level: 'B1', title: 'Lost and found', goal: 'Give an identifying description and arrange collection.',
    words: [['les objets trouvés', 'lost and found'], ['la fermeture éclair', 'zipper'], ['le portefeuille', 'wallet'], ['en cuir', 'made of leather'], ['la poche', 'pocket'], ['récupérer', 'to collect or get back']],
    lines: [['J’ai laissé mon sac dans le bus.', 'I left my bag on the bus.', 'J’ai oublié mon sac dans le bus.'], ['Quand puis-je venir le récupérer ?', 'When can I come and collect it? (the bag)', 'Quand est-ce que je peux venir le récupérer ?']],
    verb: ['Quand j’étais petit, je ___ souvent mes clés.', 'perdre (imperfect)', 'perdais', 'An imperfect form describes repeated actions in the past.'],
    grammar: ['Le sac ___ j’ai oublié est bleu.', 'Use a relative pronoun for the object.', 'que', 'qui', 'dont', 'The subject of the relative clause is ‹je›. ‹Que› replaces the object.'],
    fix: ['Je cherche la veste que j’ai perdu.', 'Je cherche la veste que j’ai perdue.', 'A preceding feminine direct object triggers agreement with the past participle.'],
    listen: ['J’ai trouvé un sac noir sur le banc devant la gare. À l’intérieur, il y avait une écharpe rouge, mais pas de portefeuille.', 'Which item was inside?', 'A red scarf', 'A wallet', 'A train ticket', '‹À l’intérieur› introduces the contents.'],
    read: ['Pour retirer un objet, présentez une pièce d’identité et indiquez un détail que vous seul connaissez. Les objets non réclamés sont conservés pendant trois mois.', 'What must you provide besides identification?', 'A detail known only to you', 'Three months of receipts', 'Another lost object', '‹Seul› restricts the detail to the owner.'],
    talk: [
        ['Pouvez-vous décrire ce sac ?', 'Describe a small brown leather bag.', 'Il est petit, marron et en cuir.', 'Il est noir et en tissu.', 'C’est une grande valise.', '‹En cuir› gives the material.'],
        ['Qu’y avait-il dans la poche ?', 'Mention a photo of your dog.', 'Il y avait une photo de mon chien.', 'J’ai un chien à la maison.', 'Je n’ai rien mis dedans.', 'The staff need an identifying object in the pocket.']
    ],
    story: ['Tu as laissé ton portefeuille sur une terrasse. Tu peux appeler le café ou retourner sur place.',
        ['Appeler le café', 'La serveuse l’a mis de côté. Elle le gardera jusqu’à la fermeture à dix-neuf heures.', 'What should you do?', 'Collect it before closing', 'Wait until next month', '‹Mettre de côté› means to set aside.'],
        ['Y retourner', 'Le serveur t’explique qu’un client l’a remis à la police. Il t’indique le chemin du commissariat.', 'Where should you go next?', 'The police station', 'The train station', '‹Commissariat› refers to a police station.']]
},
{
    id: 'restaurant', level: 'B1', title: 'Explain a dietary need', goal: 'Clarify ingredients and request a suitable alternative.',
    words: [['les fruits à coque', 'tree nuts'], ['la sauce', 'sauce'], ['les ingrédients', 'ingredients'], ['une allergie', 'an allergy'], ['remplacer', 'to replace'], ['à part', 'on the side']],
    lines: [['J’ai une allergie aux noix.', 'I’m allergic to walnuts.', 'Je suis allergique aux noix.'], ['Pourriez-vous vérifier les ingrédients ?', 'Could you check the ingredients?', 'Pouvez-vous vérifier les ingrédients ?']],
    verb: ['J’___ savoir si ce plat contient du lait.', 'aimer (conditional)', 'aimerais', '‹Je› becomes j’ before the vowel in ‹aimerais›. The conditional softens the request.'],
    grammar: ['Ce dessert est préparé ___ lait.', 'Say the dessert is made without milk.', 'sans', 'chez', 'vers', '‹Sans› expresses absence.'],
    fix: ['Je suis allergique à les noix.', 'Je suis allergique aux noix.', '‹À› and ‹les› contract to ‹aux›.'],
    listen: ['La soupe ne contient pas de lait. Par contre, le pain qui l’accompagne en contient.', 'What contains milk according to the speaker?', 'The bread', 'The soup', 'Both items', '‹En› refers to milk. ‹Par contre› introduces the contrast.'],
    read: ['Sur la carte, une feuille indique les plats végétariens. Pour toute question concernant les allergènes, adressez-vous à notre équipe. Les recettes varient selon les arrivages.', 'What does the leaf establish?', 'The dish is vegetarian', 'The dish contains no allergens', 'The ingredients never change', 'The menu gives the symbol a specific meaning. It makes no broader safety promise.'],
    talk: [
        ['Une salade aux noix, ça vous tente ?', 'Decline and mention the allergy.', 'Non merci, j’y suis allergique.', 'Avec plaisir, j’adore les noix.', 'Je vais prendre deux salades.', 'State the allergy explicitly so the server can respond.'],
        ['Je vais demander en cuisine. Autre chose ?', 'Ask what is in the dressing.', 'Que contient la vinaigrette ?', 'Où est la cuisine ?', 'Combien coûte le menu ?', '‹Vinaigrette› is the dressing.']
    ],
    story: ['Tu organises un dîner pour des amis. L’un d’eux ne mange pas de viande. Le menu du groupe est déjà fixé.',
        ['Écrire au restaurant', 'Le chef propose un plat de légumes au même prix, à condition de le commander la veille.', 'What is the condition?', 'Order the day before', 'Pay a supplement', '‹La veille› means the previous day.'],
        ['Appeler ton ami', 'Il précise qu’il mange du poisson. Le restaurant propose déjà cette option sans supplément.', 'What has become possible?', 'An existing fish option', 'Only a more expensive dish', '‹Sans supplément› means at no extra cost.']]
},
{
    id: 'project', level: 'B2', title: 'A project under pressure', goal: 'Negotiate a deadline and make a conditional commitment.',
    words: [['l’échéance', 'deadline'], ['le devis', 'cost estimate'], ['la maquette', 'mock-up'], ['le livrable', 'deliverable'], ['tenir compte de', 'to take into account', 'prendre en compte'], ['répartir', 'to distribute']],
    lines: [['Il faudrait revoir le calendrier.', 'We should review the schedule.', 'Il faudrait réviser le calendrier.'], ['Pourvu que le budget soit approuvé.', 'Provided the budget is approved.', 'À condition que le budget soit approuvé.']],
    verb: ['Il est essentiel que nous ___ prêts vendredi.', 'être (present subjunctive)', 'soyons', 'A judgement of necessity triggers the subjunctive.'],
    grammar: ['Nous respecterons le délai ___ vous validiez la maquette ce soir.', 'Set an explicit condition using “provided that”.', 'à condition que', 'parce que', 'même si', '‹À condition que› selects the subjunctive.'],
    fix: ['Il faut que vous faites un choix.', 'Il faut que vous fassiez un choix.', '‹Faire› has the subjunctive stem fass-.'],
    listen: ['Je ne dis pas que vendredi est impossible. Cela dit, sans renfort dès demain, je ne m’engagerais pas sur cette date.', 'What is the speaker willing to do?', 'Consider Friday if extra staff arrive', 'Promise Friday regardless of staffing', 'Rule out Friday even with extra help', 'The opening leaves Friday possible. The reservation concerns staffing and commitment.'],
    read: ['Le devis inclut deux séries de modifications. Toute demande supplémentaire fera l’objet d’un chiffrage distinct. La livraison dépend de la réception des éléments graphiques définitifs.', 'A client asks for a third revision. What follows?', 'It requires a separate estimate', 'It automatically postpones delivery by a week', 'It falls within the agreed price', 'The price rule applies to extra requests. The delivery clause is a separate condition.'],
    talk: [
        ['Vous pouvez tout livrer jeudi ?', 'Offer a partial delivery with a firm date for the rest.', 'La maquette jeudi, le dossier complet lundi. Ça vous irait ?', 'Nous ferons tout notre possible.', 'Je ne garantis aucune date.', 'The concrete split gives the client something to agree to.'],
        ['Lundi, c’est tard. Et si on réduisait le nombre de pages ?', 'Agree on condition that the brief is amended today.', 'D’accord, à condition de revoir le cahier des charges aujourd’hui.', 'Je préférerais ajouter deux pages.', 'Le document actuel me convient tel quel.', 'A condition makes clear what must change before you can agree.']
    ],
    story: ['L’imprimeur signale que le fichier risque d’être trop lourd. L’équipe marketing tient à la qualité des photos. Il reste une heure avant l’envoi.',
        ['Tester une compression légère', 'L’épreuve paraît nette à l’écran, mais les ombres s’effacent sur le papier. Tu exclus cette version.', 'What drove the decision?', 'Loss of detail in print', 'Poor screen resolution', 'The printed result overrides the promising screen test.'],
        ['Demander un autre moyen d’envoi', 'L’imprimeur accepte un lien sécurisé. La version d’origine passe, au prix d’un léger retard.', 'What was traded for quality?', 'A little time', 'Access to the original', '‹Au prix de› signals the cost of the solution.']]
},
{
    id: 'debate', level: 'B2', title: 'Rethink the commute', goal: 'Compare competing proposals and qualify an argument.',
    words: [['le trajet', 'commute or journey'], ['la piste cyclable', 'cycle lane'], ['les embouteillages', 'traffic jams'], ['la banlieue', 'suburbs'], ['réduire', 'to reduce', 'diminuer'], ['en revanche', 'on the other hand', 'par contre']],
    lines: [['Je comprends votre point de vue.', 'I understand your point of view. (formal)', 'Je comprends votre position.'], ['Il reste à mesurer les effets.', 'The effects still need to be measured.', 'Il reste à en mesurer les effets.']],
    verb: ['Si la ville investissait davantage, les trajets ___ plus courts.', 'devenir (conditional)', 'deviendraient', 'The hypothetical result takes the future stem deviendr- with an imperfect ending.'],
    grammar: ['___ les bus soient plus fréquents, les trajets restent longs.', 'Concede an improvement before stating a drawback.', 'Bien que', 'Parce que', 'Afin que', '‹Bien que› introduces a concession in the subjunctive.'],
    fix: ['Cette mesure permet réduire les bouchons.', 'Cette mesure permet de réduire les bouchons.', '‹Permettre› takes ‹de› before an infinitive.'],
    listen: ['Certes, le tram coûte cher à construire. Encore faut-il comparer ce coût à celui de l’entretien des routes sur vingt ans.', 'What does the speaker want the audience to do?', 'Use a longer comparison period', 'Ignore maintenance altogether', 'Accept that road construction is cheaper', 'The concession acknowledges construction costs before widening the time frame.'],
    read: ['Après trois mois, les commerçants font état d’une baisse du trafic automobile. Leurs ventes restent stables. La mairie se garde pourtant d’attribuer ce résultat à la seule rénovation de la rue.', 'Which conclusion is supported?', 'Sales held up while car traffic fell', 'The project caused a rise in sales', 'The council proved the redesign had no effect', 'The observations describe a pattern. The council leaves causality open.'],
    talk: [
        ['Supprimons toutes les places de stationnement devant le studio.', 'Raise an accessibility concern without rejecting the whole proposal.', 'L’idée se défend, mais comment garantir l’accès aux personnes à mobilité réduite ?', 'Vous avez raison, supprimons tout.', 'Ce projet est absurde de bout en bout.', 'An acknowledgement followed by a precise question keeps discussion open.'],
        ['Et si on réservait deux places près de l’entrée ?', 'Suggest testing the compromise before deciding.', 'Essayons pendant un mois avant de trancher.', 'Décidons tout de suite et pour toujours.', 'Il n’y a rien à essayer.', 'A time-limited trial creates a point for reassessment.']
    ],
    story: ['Tu disposes d’un budget pour tester soit une navette gratuite, soit un abri à vélos. Le conseil réclame des résultats mesurables.',
        ['Tester la navette', 'Elle attire surtout des personnes qui venaient à pied. Le nombre de voitures ne varie guère.', 'Which aim remains unmet?', 'Reducing car traffic', 'Attracting passengers', '‹Ne… guère› expresses very little change.'],
        ['Installer l’abri', 'Il est plein dès huit heures. Faute de comptage antérieur, impossible de savoir combien de cyclistes ont abandonné la voiture.', 'What is missing?', 'A baseline for comparison', 'Evidence that the shelter is used', '‹Faute de› introduces the missing evidence.']]
},
{
    id: 'housing', level: 'B2', title: 'A repair in a shared flat', goal: 'Report a recurring fault and distinguish a promise from an estimate.',
    words: [['la fuite', 'leak'], ['le propriétaire', 'landlord'], ['le loyer', 'rent'], ['le dégât', 'damage (one instance)'], ['le plombier', 'plumber (man)'], ['par écrit', 'in writing']],
    lines: [['La fuite a recommencé hier soir.', 'The leak started again last night.', 'La fuite a repris hier soir.'], ['Merci de me confirmer la date par écrit.', 'Please confirm the date in writing. (formal)', 'Veuillez me confirmer la date par écrit.']],
    verb: ['Si nous l’avions su, nous vous ___ plus tôt.', 'écrire (past conditional)', 'aurions écrit', 'A past condition that did not occur calls for a past conditional consequence.'],
    grammar: ['La pièce ___ la fuite a été signalée reste fermée.', 'Indicate where the problem was reported or found.', 'où', 'dont', 'que', 'The relative word refers to a place.'],
    fix: ['Je vous écris afin de vous signalez la fuite.', 'Je vous écris afin de vous signaler la fuite.', 'Use an infinitive after ‹afin de›. ‹Vous› is its object.'],
    listen: ['Le plombier devrait passer demain matin. Je préfère toutefois attendre son appel avant de vous confirmer le créneau.', 'How certain is the appointment?', 'Likely but awaiting confirmation', 'Guaranteed for this morning', 'Definitely cancelled', '‹Devrait› and ‹toutefois› qualify the expectation.'],
    read: ['Les colocataires ont transmis des photos datées montrant des traces d’humidité antérieures à leur arrivée. Le propriétaire accepte une inspection, sans pour autant se prononcer sur la prise en charge des travaux.', 'What remains unresolved?', 'Who will pay for the work', 'Whether anyone has documented the problem', 'Whether an inspection was accepted', 'Agreeing to inspect leaves responsibility for costs open.'],
    talk: [
        ['C’est la première fois que vous constatez cette fuite ?', 'Correct the assumption with a dated example.', 'En fait, je vous l’avais déjà signalée en mars.', 'C’est la première fois que je viens ici.', 'Il faudrait peut-être repeindre.', 'The pluperfect places the earlier report before the current conversation.'],
        ['Je vous rappellerai dès que possible.', 'Request a specific follow-up while remaining polite.', 'Pourrions-nous convenir d’un point vendredi ?', 'Ne me rappelez surtout pas.', 'À un moment ou à un autre, alors.', 'The conditional request turns a vague promise into a proposed appointment.']
    ],
    story: ['Un artisan peut venir mardi, mais seule ta colocataire sera là. Elle travaille à distance et a une réunion importante à dix heures.',
        ['Demander un passage plus tard', 'L’artisan peut décaler son passage à midi à condition de pouvoir se garer dans la cour.', 'What must you arrange?', 'Access for the vehicle', 'A meeting room', 'The later visit depends on parking.'],
        ['Proposer le lendemain', 'L’artisan refuse, faute de disponibilité. Il enverra à sa place une collègue mercredi matin.', 'What changed besides the date?', 'Who will come', 'Who lives in the flat', '‹À sa place› signals a substitute.']]
},
{
    id: 'interview', level: 'B2', title: 'Interview for a role', goal: 'Describe a setback and discuss working conditions.',
    words: [['le poste', 'job position'], ['la candidature', 'application for a position'], ['l’entretien', 'job interview'], ['la compétence', 'skill or competency'], ['un échec', 'a failure'], ['faire face à', 'to face (a challenge)', 'faire face à un défi', 'affronter', 'affronter un défi']],
    lines: [['J’ai appris à déléguer.', 'I learned to delegate.', 'J’ai appris à déléguer des tâches.'], ['Le poste implique-t-il des déplacements ?', 'Does the role involve travel?', 'Est-ce que le poste implique des déplacements ?']],
    verb: ['D’ici décembre, nous ___ le projet pilote.', 'terminer (future perfect)', 'aurons terminé', 'The future perfect presents an action as completed by a later point.'],
    grammar: ['Je cherche un poste ___ me permette de progresser.', 'Choose the relative subject of the second verb.', 'qui', 'que', 'dont', '‹Qui› is the subject of ‹permette›.'],
    fix: ['Je suis responsable pour la formation.', 'Je suis responsable de la formation.', '‹Responsable› takes ‹de› to identify the area of responsibility.'],
    listen: ['L’autonomie compte beaucoup chez nous. Cela ne veut pas dire que vous serez livré à vous-même. Une tutrice vous accompagnera pendant les six premières semaines.', 'How will the role begin?', 'With support while developing independence', 'Without any guidance', 'With six weeks away from the team', 'The speaker corrects a possible misunderstanding about autonomy.'],
    read: ['Une expérience en gestion de projet serait appréciée. En revanche, une excellente maîtrise de l’écrit est indispensable. Les candidats retenus rédigeront une note à partir d’un dossier incomplet.', 'What is an essential requirement?', 'Excellent writing skills', 'Previous project management experience', 'Providing a complete file in advance', '‹Appréciée› conveys preference. ‹Indispensable› marks a requirement.'],
    talk: [
        ['Parlez-moi d’un projet qui a mal démarré.', 'Give a concrete problem and say how you responded.', 'Les rôles étaient flous. J’ai donc réparti les tâches par écrit.', 'Je prends toujours mes responsabilités.', 'Tout s’est bien passé dès le début.', 'A specific obstacle and response demonstrate a skill.'],
        ['Avec le recul, que changeriez-vous ?', 'Describe what you would have done earlier.', 'J’aurais clarifié les attentes dès le premier jour.', 'Je n’ai jamais de regrets.', 'La réunion a duré deux heures.', 'The past conditional presents an unrealised alternative.']
    ],
    story: ['Le recruteur te demande si tu pourrais commencer lundi. Tu dois encore finir une mission de trois jours et tu tiens à respecter ta parole.',
        ['Proposer de commencer jeudi', 'La franchise plaît. On te demande simplement de participer à une courte visioconférence lundi.', 'What is the Monday commitment?', 'A short online meeting', 'A full working day', '‹Simplement› limits the scope of the request.'],
        ['Négocier avec ton client actuel', 'Il accepte une remise anticipée du travail pourvu que tu restes joignable en cas de problème.', 'What does the client expect?', 'That you remain reachable', 'A new three-day contract', '‹Joignable› means available to contact.']]
},
{
    id: 'council', level: 'C1', title: 'Speak at a public hearing', goal: 'Distinguish consultation from consent and propose a safeguard.',
    words: [['la concertation', 'stakeholder consultation'], ['une réserve', 'a reservation or caveat'], ['le riverain', 'local resident (man)'], ['à l’issue de', 'at the end of'], ['préconiser', 'to recommend (an action)', 'recommander'], ['à titre provisoire', 'on a provisional basis']],
    lines: [['Je souhaiterais émettre une réserve.', 'I would like to voice a reservation.', 'J’aimerais émettre une réserve.', 'Je voudrais exprimer une réserve.'], ['Encore faut-il que chacun puisse s’exprimer.', 'Even so, everyone must be able to speak.', 'Encore faut-il que tout le monde puisse s’exprimer.']],
    verb: ['Pour peu que la mairie nous ___ le dossier, nous pourrons nous prononcer.', 'transmettre (present subjunctive)', 'transmette', '‹Pour peu que› introduces a sufficient condition and takes the subjunctive.'],
    grammar: ['___ de consultation préalable, certains habitants contestent la procédure.', 'Attribute the dispute to the absence of consultation.', 'Faute', 'En dépit', 'À force', '‹Faute de› attributes a consequence to a lack.'],
    fix: ['Il est indispensable que chaque avis est consigné.', 'Il est indispensable que chaque avis soit consigné.', 'The necessity triggers the subjunctive even in a passive construction.'],
    listen: ['Je ne conteste ni l’utilité du parc ni l’urgence des travaux. Ce que je récuse, c’est qu’on tienne l’absence de protestation pour un accord, alors que la moitié du quartier ignorait jusqu’à l’existence de l’enquête.', 'Which assumption is being challenged?', 'Silence implies informed approval', 'The park serves a useful purpose', 'The timetable is urgent', 'The double negative clears two points of agreement before the speaker challenges the inference drawn from silence.'],
    read: ['Sur les six cents foyers sollicités, quatre-vingts ont répondu. Les trois quarts des répondants approuvent le projet. La commission recommande de publier ce chiffre, assorti du taux de réponse et d’une mention précisant que les ménages dépourvus d’accès à Internet ont été exclus de fait.', 'Which headline preserves the scope of the result?', 'Three in four respondents approve, with limited participation', 'Three in four local households back the plan', 'A majority of households failed to obtain internet access', 'The proportion describes the 80 respondents. Neither the views nor the connectivity of the remaining households can be inferred.'],
    talk: [
        ['Peut-on conclure que le quartier soutient le projet ?', 'Qualify the conclusion without dismissing the responses.', 'Les retours sont favorables, sous réserve d’un possible biais de sélection.', 'L’adhésion est unanime, à peu de chose près.', 'Ces réponses ne présentent strictement aucun intérêt.', 'A qualified evaluation retains the evidence while naming a possible limitation.'],
        ['Comment lever cette réserve sans repartir de zéro ?', 'Propose a complementary way to reach excluded residents.', 'Complétons l’enquête en tenant des permanences sur place.', 'Reconduisons à l’identique le questionnaire en ligne.', 'Écartons les non-répondants du décompte.', 'A different channel addresses the access barrier.']
    ],
    story: ['À la veille du vote, une pétition circule. Plusieurs signatures émanent de personnes travaillant dans le quartier sans y résider. Le règlement distingue les résidents des usagers.',
        ['Ventiler les signatures', 'Les deux groupes se rejoignent sur les horaires, mais divergent sur le stationnement. Le rapport fait apparaître cette tension.', 'What becomes visible after separating the groups?', 'An issue-specific disagreement', 'A blanket rejection by both groups', '‹Diverger sur› singles out the disputed issue.'],
        ['Solliciter un avis juridique', 'La juriste précise que les usagers peuvent être entendus sans que leur avis ait valeur de suffrage. Tu annexes leurs observations au procès-verbal.', 'How are the non-residents represented?', 'Their comments are recorded outside the vote', 'Their signatures count as votes', 'The ruling separates consultation rights from voting rights.']]
},
{
    id: 'press', level: 'C1', title: 'Correct a public statement', goal: 'Report claims cautiously and issue a precise correction.',
    words: [['le rectificatif', 'published correction'], ['la portée', 'scope'], ['le démenti', 'official denial'], ['nuancer', 'to qualify (a statement)', 'nuancer une affirmation'], ['selon toute vraisemblance', 'in all likelihood'], ['de source sûre', 'from a reliable source', 'de source sure']],
    lines: [['Ces chiffres restent à confirmer.', 'These figures still need confirmation.', 'Ces chiffres doivent encore être confirmés.'], ['Il convient de nuancer cette affirmation.', 'This statement should be qualified.', 'Il y a lieu de nuancer cette affirmation.']],
    verb: ['D’après des sources non confirmées, le comité ___ sa décision.', 'prendre (past conditional, unconfirmed report)', 'aurait pris', 'The reporting conditional distances the writer from the unverified claim.'],
    grammar: ['Le communiqué sera publié ___ les chiffres auront été vérifiés.', 'Make publication follow completion of verification.', 'une fois que', 'avant que', 'à moins que', 'The future perfect places verification before publication.'],
    fix: ['La direction a démentie la rumeur.', 'La direction a démenti la rumeur.', 'There is no direct object before the participle to trigger agreement.'],
    listen: ['La fermeture envisagée concernerait deux annexes et non l’ensemble du réseau, comme on a pu le lire ce matin. J’insiste sur le conditionnel, puisque l’arbitrage budgétaire n’aura lieu que jeudi.', 'Which update is justified?', 'Only two sites are under consideration, with no final decision', 'Two sites will definitely close on Thursday', 'The entire network is to close unless funding arrives', 'The correction narrows the scope and keeps the decision provisional. Thursday is the decision date.'],
    read: ['Notre édition d’hier annonçait une diminution de moitié du délai moyen. Il s’agissait en réalité du délai médian. Cette distinction importe puisque quelques dossiers exceptionnellement longs continuent de peser sur la moyenne. La tendance générale à la baisse demeure néanmoins établie.', 'Which aspect does the correction preserve?', 'The downward trend, with the statistic now identified correctly', 'The claim that the mean fell by half', 'The assertion that long cases have disappeared', 'The final concession retains the direction of change. The corrected statistic is the median.'],
    talk: [
        ['Le maire aurait démissionné. On le publie ?', 'Ask for corroboration without endorsing the rumour.', 'Dispose-t-on d’une seconde source indépendante ?', 'Rédigeons dès maintenant son bilan de mandat.', 'Le maire démissionne, c’est entendu.', 'The question keeps both truth and publication open.'],
        ['Son cabinet refuse de commenter.', 'State exactly what the response establishes.', 'Nous pouvons uniquement signaler l’absence de commentaire.', 'C’est une confirmation à peine voilée.', 'Cela revient à démentir formellement la nouvelle.', 'Silence establishes neither confirmation nor denial.']
    ],
    story: ['Un communiqué anonyme annonce la suspension d’une subvention. Le bénéficiaire affirme avoir reçu une lettre qui parle simplement d’un report.',
        ['Demander la lettre', 'Elle diffère le versement de deux mois sans remettre en cause l’attribution. Tu corriges le titre en conséquence.', 'What did the letter change?', 'The payment date', 'The eligibility decision', '‹Le versement› is the payment, distinct from the award.'],
        ['Interroger l’organisme financeur', 'Il ne confirme que l’ouverture d’un réexamen. Tu attribues chaque version à sa source, en laissant la question ouverte.', 'What can be reported as confirmed?', 'A review has begun', 'The award has been withdrawn', 'The institution confirms a process and leaves the outcome undecided.']]
},
{
    id: 'mediation', level: 'C1', title: 'Mediate a dispute', goal: 'Restate opposing views fairly and negotiate a trial agreement.',
    words: [['la nuisance', 'disturbance'], ['le différend', 'dispute'], ['un compromis', 'a compromise'], ['une contrepartie', 'something offered in return'], ['concilier', 'to reconcile'], ['de part et d’autre', 'on both sides']],
    lines: [['Vos préoccupations sont légitimes.', 'Your concerns are legitimate. (formal)', 'Vos inquiétudes sont légitimes.'], ['Reste à définir les modalités.', 'The terms have yet to be defined.', 'Il reste à définir les modalités.']],
    verb: ['Il serait souhaitable que les deux parties ___ un engagement écrit.', 'prendre (present subjunctive)', 'prennent', 'Use the subjunctive after a judgement of desirability.'],
    grammar: ['Le médiateur a proposé un délai ___ chacun puisse consulter son équipe.', 'Express the intended purpose of the delay.', 'pour que', 'de crainte que', 'parce que', 'The purpose concerns a different subject, so a finite subjunctive clause is appropriate.'],
    fix: ['C’est une objection dont je comprends la portée de celle-ci.', 'C’est une objection dont je comprends la portée.', '‹Dont› already supplies the complement ‹de cette objection›.', 'C’est une objection et j’en comprends la portée.'],
    listen: ['On nous prête l’intention d’empêcher toute manifestation. Nous demandons simplement que, passé vingt-deux heures, les livraisons se fassent par l’entrée donnant sur l’avenue, afin d’épargner aux résidents le bruit des chariots.', 'Which summary would the residents recognise as fair?', 'Reroute late deliveries to limit noise', 'Suspend all events after ten', 'Ban deliveries throughout the evening', 'The speaker distances the group from an attributed intention and specifies a narrower request.'],
    read: ['L’association accepte un essai de six semaines, sous réserve d’un relevé contradictoire des nuisances. Le gestionnaire y consent, pour autant que les données ne soient pas rendues publiques avant la réunion de bilan. Aucun engagement définitif ne résulte de cet échange.', 'Which proposal meets both conditions?', 'Joint monitoring with publication deferred until the review', 'Permanent restrictions based on a private report', 'Immediate publication of measurements taken by one side', 'Both parties participate in collecting evidence and publication is delayed.'],
    talk: [
        ['Les organisateurs se moquent bien de notre sommeil !', 'Reframe the accusation as a need.', 'Si je vous suis, vous souhaitez pouvoir vous reposer après une certaine heure.', 'Il est vrai qu’ils sont d’une négligence rare.', 'Vous exagérez les choses.', 'A tentative paraphrase identifies the need while leaving motives open.'],
        ['Et comment décharger le matériel en silence ?', 'Invite the other party to propose a workable route.', 'Quel accès limiterait le bruit tout en restant praticable ?', 'Il suffit de faire moins de bruit.', 'Vous refusez donc tout compromis.', 'The open question preserves both logistical access and quieter nights.']
    ],
    story: ['Les deux parties réclament une garantie. Un accord de principe existe, mais aucune méthode de suivi n’a encore été arrêtée.',
        ['Désigner deux référents', 'Le binôme centralise les signalements. Les incidents sont mieux documentés, quoique leur fréquence n’ait guère diminué.', 'What has improved most?', 'Documentation', 'The frequency of disturbances', 'The concessive clause limits the reported improvement.'],
        ['Organiser un bilan hebdomadaire', 'Les échanges s’apaisent. En revanche, les bénévoles peinent à dégager une soirée par semaine. Un rythme mensuel est proposé.', 'Why adjust the schedule?', 'To keep the workload sustainable', 'Because the discussions became more hostile', 'The limitation concerns volunteer availability.']]
},
{
    id: 'grant', level: 'C1', title: 'Review a funding decision', goal: 'Separate eligibility, priority and an enforceable commitment.',
    words: [['la subvention', 'grant or subsidy'], ['le recours', 'appeal (administrative)'], ['la pièce justificative', 'supporting document'], ['le dossier', 'file of documents'], ['à défaut de', 'in the absence of'], ['se prévaloir de', 'to invoke or rely on (a right)', 'invoquer', 'se prévaloir d’un droit', 'invoquer un droit']],
    lines: [['Cette décision ne préjuge pas de l’issue du recours.', 'This decision does not prejudge the outcome of the appeal.', 'Cette décision ne préjuge en rien de l’issue du recours.'], ['Nous vous saurions gré de préciser les critères.', 'We would appreciate it if you could clarify the criteria.', 'Nous vous serions reconnaissants de préciser les critères.']],
    verb: ['Nous vous ___ gré de joindre les justificatifs.', 'savoir (conditional)', 'saurions', 'The formal idiom uses ‹savoir gré›. The conditional stem is saur-.'],
    grammar: ['Les critères ___ le comité s’est fondé figurent en annexe.', 'Supply the preposition and relative pronoun used by the verb.', 'sur lesquels', 'auxquels', 'dont', '‹Se fonder sur› retains ‹sur› in the relative construction.'],
    fix: ['Les pièces que vous avez joint au dossier sont lisibles.', 'Les pièces que vous avez jointes au dossier sont lisibles.', 'The preceding direct object ‹pièces› requires feminine plural agreement.'],
    listen: ['Votre association est bien éligible, je vous le confirme. Cela étant, la priorité accordée aux quartiers périphériques risque de vous desservir cette année. Rien ne vous empêche de déposer un dossier commun avec une structure implantée dans l’un de ces quartiers.', 'Which advice is being offered indirectly?', 'Consider a partner in a priority area', 'Wait until the association qualifies', 'Register a fictitious address', 'The final sentence points to a lawful possibility while leaving the choice to the applicant.'],
    read: ['L’accusé de réception atteste le dépôt du dossier à la date indiquée. Il ne saurait valoir promesse de financement. En cas de demande de pièces complémentaires, le délai d’instruction est suspendu jusqu’à leur réception, sans que l’ordre initial de dépôt soit modifié.', 'What happens when extra documents are requested?', 'The evaluation clock stops and the original order is retained', 'The application loses its place but gains provisional funding', 'The receipt becomes a binding commitment', 'The text distinguishes the evaluation period from the order of submission.'],
    talk: [
        ['Votre budget repose sur une aide qui n’a pas encore été accordée.', 'Acknowledge the risk and identify a fallback.', 'Nous en sommes conscients et avons prévu un scénario sans cette aide.', 'Il est exclu que notre demande soit rejetée.', 'Notre budget correspond à celui de l’an dernier.', 'An acknowledgement followed by a contingency directly addresses the objection.'],
        ['Quelles dépenses seraient alors reportées ?', 'Protect essential costs and postpone a purchase.', 'Nous maintiendrions les salaires et différerions l’achat du matériel.', 'Les salaires ont déjà été versés.', 'L’achat du matériel passerait avant tout le reste.', 'Two conditional verbs set out a consistent fallback budget.']
    ],
    story: ['Une date limite approche. Un partenaire tarde à envoyer une attestation que l’appel à projets qualifie de souhaitable. La signature du responsable, elle, est exigée.',
        ['Déposer le dossier signé', 'La candidature est recevable. Le jury regrette toutefois de ne pas pouvoir vérifier l’étendue du partenariat.', 'What is the consequence?', 'The bid is eligible but less well supported', 'It is automatically rejected', 'A desirable item may affect evaluation even when it is optional.'],
        ['Attendre l’attestation', 'Elle arrive le lendemain de la clôture. La plateforme refuse tout nouvel envoi, quelle que soit la qualité des pièces.', 'Which requirement proved decisive?', 'Timely submission', 'The wording of the certificate', 'The concession makes the quality of the evidence irrelevant to a missed deadline.']]
},
{
    id: 'reviewer', level: 'C2', title: 'Read between the lines', goal: 'Interpret faint praise and preserve a critic’s implied judgement.',
    words: [['une litote', 'an understatement by negation'], ['la réplique', 'stage line or retort'], ['le parti pris', 'deliberate artistic stance'], ['l’entracte', 'interval in a show'], ['à demi-mot', 'by implication'], ['laisser à désirer', 'to leave much to be desired']],
    lines: [['Le moins que l’on puisse dire, c’est que la salle était partagée.', 'The least one can say is that the audience was divided.', 'Le moins qu’on puisse dire, c’est que la salle était partagée.'], ['La mise en scène n’est pas sans mérite.', 'The staging is not without merit.', 'La mise en scène n’est pas dépourvue de mérite.']],
    verb: ['Encore ___-il que le silence fût voulu.', 'falloir (imperfect indicative, literary inversion)', 'fallait', '‹Encore fallait-il› introduces a necessary qualification. The literary subjunctive ‹fût› follows it.'],
    grammar: ['___ qu’on en dise, la dernière scène doit beaucoup au hasard.', 'Concede whatever may be said about it.', 'Quoi', 'Quoique', 'Quelque', '‹Quoi que› means whatever. ‹Quoique› as one word means although.'],
    fix: ['Quelque soient ses défauts, la pièce ne laisse pas indifférent.', 'Quels que soient ses défauts, la pièce ne laisse pas indifférent.', '‹Quels› agrees with the masculine plural ‹défauts›. ‹Que› remains separate before ‹soient›.'],
    listen: ['Je ne voudrais pas avoir l’air de bouder mon plaisir. Disons que, de toutes les audaces annoncées au programme, la plus saisissante fut de nous laisser le loisir, entre deux répliques, de relire le programme en entier.', 'What is the critic slyly attacking?', 'The performance’s ponderous pace', 'The programme’s factual inaccuracies', 'The actor’s failure to learn the lines', 'The exaggerated time available to read between lines turns apparent praise into a complaint about pacing.'],
    read: ['On saura gré au metteur en scène d’avoir résisté à la tentation de nous émouvoir. La salle, d’une tenue exemplaire, ne s’est départie de sa réserve qu’au moment où, le rideau à peine tombé, les portes se sont ouvertes. Il faut croire que la liberté, même à cette heure tardive, conserve ses adeptes.', 'Which observation sustains the final irony?', 'The audience showed enthusiasm only when able to leave', 'The director explicitly addressed political freedom', 'The crowd disrupted the performance with applause', 'The last sentence reframes the opening of the doors as liberation, reversing the apparent compliments.'],
    talk: [
        ['Vous avez trouvé la soirée inoubliable, paraît-il ?', 'Echo the praise while implying that the memory is painful.', 'À mon grand regret, je crains en effet de ne jamais l’oublier.', 'Je me réjouis d’en garder un si beau souvenir.', 'Je ne m’en souviens déjà plus.', 'The regret changes the value of the memory without denying its persistence.'],
        ['La lumière, au moins, était réussie ?', 'Concede one merit while implying it was isolated.', 'Elle aura eu le mérite de nous faire oublier le texte un instant.', 'Toute la production était du même excellent niveau.', 'Elle était aussi décevante que le reste.', 'The merit lies in distracting the audience from another element.']
    ],
    story: ['Ta rédaction te demande de conserver le ton de la chronique tout en évitant une attaque personnelle contre la comédienne principale. La formule litigieuse attribue le seul frisson de la soirée à un courant d’air.',
        ['Garder le trait en visant la salle', '« Le seul frisson nous vint du fond de la salle, où une fenêtre fermait mal. » La pique survit, mais sa cible s’élargit.', 'What has been preserved?', 'An indirect judgement about the evening', 'A factual claim about the actor’s health', 'The double meaning of a shiver carries the criticism.'],
        ['Supprimer le sous-entendu', '« La représentation nous a laissés froids. » Le constat demeure, au prix du petit détour qui faisait sourire.', 'What did the editor sacrifice?', 'The elaborate comic indirection', 'The negative assessment', 'The shortened verdict retains an idiom but drops the miniature comic scene.']]
},
{
    id: 'translate', level: 'C2', title: 'Translate for the stage', goal: 'Defend a translation that preserves rhythm, ambiguity and intent.',
    words: [['le sous-entendu', 'implied meaning'], ['une tournure', 'a turn of phrase'], ['le contresens', 'misreading of the sense'], ['à contretemps', 'at the wrong moment'], ['un double sens', 'a double meaning'], ['rendre compte de', 'to convey or account for']],
    lines: [['La formule prête à confusion.', 'The expression lends itself to confusion.', 'La formulation prête à confusion.'], ['Toute la difficulté tient au rythme.', 'The whole difficulty lies in the rhythm.', 'Toute la difficulté réside dans le rythme.']],
    verb: ['Fût-elle plus fidèle, cette version ne ___ pas la scène.', 'sauver (present conditional)', 'sauverait', '‹Fût-elle› sets up a literary hypothetical concession with a conditional result.'],
    grammar: ['___ fidèle qu’elle soit, la traduction perd le jeu de mots.', 'Concede any degree of fidelity using an intensifier before the adjective.', 'Si', 'Quels que', 'Malgré', '‹Si› before an adjective followed by ‹que› and the subjunctive can mean however.'],
    fix: ['Elle s’est rendue compte du contresens trop tard.', 'Elle s’est rendu compte du contresens trop tard.', 'In ‹se rendre compte›, ‹compte› is the direct object after the verb and ‹rendu› stays unchanged.'],
    listen: ['On me reproche d’avoir sacrifié la lettre. Je plaide coupable, à ceci près qu’une menace, dite à voix basse en trois syllabes, tourne au sermon si on lui en accorde quinze. À vous de me dire laquelle des deux versions trahit la scène.', 'What standard of fidelity does the speaker propose?', 'Preserving the effect of the line in performance', 'Preserving the exact number of words in every line', 'Avoiding all references to threats', 'The rhetorical question redirects attention from dictionary equivalence to the force of a brief threat.'],
    read: ['À la première lecture, la formule paraît anodine. Ce n’est que deux scènes plus tard, lorsque le public apprend que le témoin a menti, qu’elle prend valeur d’aveu. En explicitant d’emblée le mensonge, la version proposée épargne au spectateur un effort auquel il tenait sans doute davantage qu’on ne croit.', 'What would the proposed translation deprive the audience of?', 'The pleasure of reinterpreting an earlier line', 'An explicit confession at the opening', 'Knowledge that a witness appears in the play', 'The supposed saving of effort is an ironic description of lost retrospective discovery.'],
    talk: [
        ['Ce calembour est intraduisible, autant le supprimer.', 'Propose compensating elsewhere for the lost effect.', 'Et si l’on déplaçait le jeu sur la réplique suivante ?', 'Conservons le texte original sans autre indication.', 'Il n’y a jamais eu là le moindre effet comique.', 'Compensation recreates a local effect in a different position.'],
        ['On risque de gâcher la chute.', 'Propose testing that risk in performance.', 'Faisons lire les deux variantes à voix haute avant de trancher.', 'La chute se passe de vérification.', 'Ne montrons la variante à personne.', 'A reading makes timing and emphasis audible.']
    ],
    story: ['La dernière réplique doit pouvoir s’entendre à la fois comme une promesse et comme une menace. La comédienne te demande s’il faut lever l’ambiguïté dans le surtitrage.',
        ['Conserver une formule ouverte', '« Vous pouvez compter sur moi. » Selon la pause, l’assurance rassure ou inquiète. La mise en scène garde la main.', 'Who still shapes the double reading?', 'The performers and director', 'Only the audience member reading a note', 'The written line leaves delivery free to steer interpretation.'],
        ['Préciser l’intention menaçante', '« Vous ne m’échapperez pas. » L’intention devient limpide, mais le sourire final ne peut plus être pris pour une marque de tendresse.', 'What is lost?', 'A plausible affectionate interpretation', 'The threatening interpretation', 'A single explicit meaning narrows how the smile can be read.']]
},
{
    id: 'voice', level: 'C2', title: 'An unreliable narrator', goal: 'Trace shifts in perspective and distinguish memory from inference.',
    words: [['le recul', 'hindsight'], ['la vraisemblance', 'plausibility'], ['la réticence', 'reticence'], ['à son insu', 'without their knowledge'], ['un indice', 'a clue'], ['passer sous silence', 'to deliberately omit']],
    lines: [['Rien ne permet de l’affirmer.', 'Nothing allows us to assert that.', 'Rien ne nous permet de l’affirmer.'], ['Ce détail en dit long sur le narrateur.', 'That detail says a lot about the narrator.']],
    verb: ['À peine ___-elle la porte que le silence se fit.', 'franchir (passé simple)', 'franchit', 'Fronted ‹à peine› permits inversion in a literary narrative. ‹Franchit› is the third-person simple past here.'],
    grammar: ['Ce n’est pas ___ il se souvient qui m’intrigue, mais ce qu’il omet.', 'Complete the first nominal relative construction.', 'ce dont', 'ce que', 'celui que', '‹Se souvenir de› requires ‹dont›, even without an explicit noun antecedent.'],
    fix: ['Les trois heures que le discours a durées lui ont paru interminables.', 'Les trois heures que le discours a duré lui ont paru interminables.', '‹Trois heures› measures duration. ‹Durer› has no direct object here, so ‹duré› stays invariable.'],
    listen: ['Je me souviens fort bien de la pluie sur les vitres. À ceci près, j’y songe, que la pièce n’avait pas de fenêtre. Il est vrai que ma sœur m’a si souvent raconté l’orage que j’aurais mauvaise grâce à lui en disputer le souvenir.', 'How does the last remark change the opening?', 'It suggests a borrowed memory dressed up as personal recollection', 'It proves the sister was absent during the storm', 'It resolves the contradiction by moving the narrator outdoors', 'The speaker makes a joke about ownership of a memory after admitting a physical impossibility.'],
    read: ['Il n’avait, disait-il, jamais ouvert la lettre. L’encre, ajouta-t-il aussitôt, était de ce bleu passé qui donnait aux excuses de sa mère un air de brouillon. Je m’abstins de lui faire observer que l’enveloppe était opaque. À quoi bon gâter une si belle certitude ?', 'Which interpretation best accounts for the final question?', 'The observer notices the contradiction and chooses to let it stand', 'The observer accepts the claim because the envelope was opaque', 'The observer establishes who wrote the letter from the colour alone', 'The detailed description of unseen ink undermines the denial. The question signals deliberate restraint.'],
    talk: [
        ['Vous soutenez donc qu’il ment ?', 'Resist a leap from inconsistency to deliberate deceit.', 'Je parlerais d’une faille dans son récit, sans préjuger de son intention.', 'La contradiction suffit à établir sa mauvaise foi.', 'Son témoignage me paraît inattaquable.', 'The measured reply keeps evidence separate from intent.'],
        ['Et le narrateur qui se tait ?', 'Suggest complicity while keeping the interpretation open.', 'Son silence pourrait bien le rendre complice de la fiction.', 'Il avoue expressément avoir inventé la scène.', 'Il n’a pas remarqué le moindre détail.', 'The modal construction marks a plausible inference as an interpretation.']
    ],
    story: ['Tu adaptes pour la scène un récit à la première personne. La narratrice dit avoir tout oublié, puis décrit minutieusement le bruit des pas sur le gravier.',
        ['Faire entendre les pas avant le récit', 'Le bruit précède les mots et semble les provoquer. Le public attribue le souvenir à un retour involontaire du passé.', 'What function does the noise acquire?', 'A trigger for recollection', 'Proof of deliberate fabrication', 'The staging makes the sensory cue precede the memory.'],
        ['Confier les détails à une seconde voix', 'Les deux voix se chevauchent. On ne sait plus si la narratrice se souvient ou si elle reprend à son compte le récit d’autrui.', 'What becomes uncertain?', 'Whose memory is being voiced', 'Whether anyone hears the sound', 'The overlap blurs the origin of the account.']]
},
{
    id: 'mentor', level: 'C2', title: 'Coach a new playwright', goal: 'Turn blunt feedback into precise, constructive advice without losing its force.',
    words: [['l’écueil', 'pitfall'], ['le dénouement', 'resolution of a plot'], ['à dessein', 'deliberately'], ['à bon escient', 'judiciously'], ['étayer', 'to substantiate'], ['le non-dit', 'what goes unsaid']],
    lines: [['Gardons-nous de conclure trop vite.', 'Let’s avoid drawing hasty conclusions.', 'Évitons de conclure trop vite.'], ['La scène gagnerait à être resserrée.', 'The scene would benefit from being tighter.', 'La scène gagnerait à être plus concise.']],
    verb: ['Il eût été dommage que l’on ___ cette réplique.', 'supprimer (literary imperfect subjunctive)', 'supprimât', 'The literary third-person imperfect subjunctive of an -er verb takes -ât. Modern speech normally uses ‹supprime›.'],
    grammar: ['La scène convainc ___elle résiste à la tentation de tout expliquer.', 'Express a causal intensification meaning “all the more because”.', 'd’autant plus qu’', 'à moins qu’', 'sans qu’', '‹D’autant plus que› strengthens the judgement by giving a reason.'],
    fix: ['Les scènes que j’ai vues jouer hier méritent une reprise.', 'Les scènes que j’ai vu jouer hier méritent une reprise.', 'The scenes receive the action of ‹jouer›. They do not perform it, so ‹vu› stays unchanged.'],
    listen: ['Si je m’attarde sur les trois dernières lignes, c’est précisément parce que, jusque-là, vous aviez fait confiance au spectateur. Le personnage nous dit enfin ce que nous avions eu tant de plaisir à comprendre sans lui.', 'What change is the mentor indirectly recommending?', 'Cut back an explanation the audience no longer needs', 'Give the character an earlier explanatory speech', 'Make the ending spell out the moral more clearly', 'The earlier trust is praised so as to expose a lapse in the final lines.'],
    read: ['Le silence qui suit l’aveu n’est pas un vide à combler. C’est à cet endroit précis que, pour la première fois, l’autre personnage a la possibilité de ne pas répondre. Le priver de ce délai, fût-ce au nom du rythme, reviendrait à lui ôter le seul geste de liberté que vous lui ayez accordé.', 'Why does the mentor defend the pause?', 'It gives a character agency by making non-response a choice', 'It fills a gap left by an unfinished speech', 'It accelerates the pace of the confession', 'The passage treats the opportunity to withhold a reply as a dramatic action in its own right.'],
    talk: [
        ['Mon dénouement vous paraît donc raté ?', 'Reject the sweeping verdict and isolate a fixable issue.', 'C’est moins le dénouement qui me gêne que l’insistance avec laquelle vous le commentez.', 'Il n’y a rien à sauver dans les dernières pages.', 'Vous avez écrit un chef-d’œuvre sans la moindre faille.', 'The comparative construction narrows the criticism to an identifiable choice.'],
        ['Vous couperiez les trois répliques ?', 'Invite experimentation while preserving the writer’s agency.', 'Que diriez-vous d’essayer une lecture sans elles, quitte à les rétablir ?', 'Supprimez-les, la question est réglée.', 'Il m’est absolument égal que vous les gardiez.', 'A reversible reading test acknowledges both uncertainty and authorship.']
    ],
    story: ['Une débutante a écrit deux fins. Dans l’une, les sœurs se réconcilient. Dans l’autre, l’une tend une clé que l’autre hésite à prendre. Elle te demande de choisir à sa place.',
        ['Lui faire défendre chaque fin', 'En plaidant pour la première, elle découvre que ce qui l’attire dans la seconde est précisément l’absence de garantie. Elle choisit la clé.', 'What does the chosen ending preserve?', 'Uncertainty about reconciliation', 'Certainty that the sisters reconcile', 'The object offers a possibility whose acceptance remains undecided.'],
        ['Organiser deux lectures à l’aveugle', 'Les auditeurs se divisent à parts égales, mais tous se souviennent de la clé. L’autrice décide de garder le geste en amont d’une réconciliation explicite.', 'How did the feedback influence the revision?', 'It prompted a synthesis built around a memorable gesture', 'It compelled her to accept a majority verdict', 'No ending won a majority. The shared memory of the key suggested a third solution.']]
},
];
