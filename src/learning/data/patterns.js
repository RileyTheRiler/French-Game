export const examples = {
    fr: [
        ['ch', '/ʃ/', 'Le chat cherche une chaise.'],
        ['ou', '/u/', 'Un jour, nous partons pour Tours.'],
        ['eau', '/o/', 'Le bateau glisse sur l’eau.'],
        ['on', '/ɔ̃/', 'Le garçon joue au ballon.'],
        ['oi', '/wa/', 'Je vois trois voitures.'],
        ['gn', '/ɲ/', 'La montagne est magnifique.'],
        ['s', '/z/', 'Les amis arrivent.'],
    ],
    es: [
        ['ch', '/t͡ʃ/', 'La chica toma leche.'],
        ['qu', '/k/', 'Quiero un poco de queso.'],
        ['rr', '/r/', 'El perro corre rápido.'],
        ['ll', '/ʝ/', 'La lluvia cae en la calle.'],
        ['ñ', '/ɲ/', 'La niña sueña con España.'],
        ['h', 'silent', 'Hola, hoy hay helado.']
    ]
};

// Short and concrete comparison words for the phoneme tiles. Kept separate
// from assessment content so exploring an example never changes a score.
export const starterExamples = {
    fr: 'bonjour bon ballon maison chat chien chercher chaise chaud rouge jour jouer gâteau bateau beau jaune autre eau pont garçon monde chanson enfant temps chambre pain main train matin bien lundi brun un peur sœur fleur cœur feu deux peu bleu pluie huit rue lune du tout loup vous cou livre vite fille ville famille travail école café parler aimer fenêtre lait neige mère air soir noix trois voir oiseau moi jardin joli gare devant manger montagne ligne poisson classe petit grand tapis prix amis nez français soleil pomme livre lait eau chocolat boulangerie baguette croissant merci fromage salut ami hôtel avec beaucoup bouteille monsieur bonsoir oignon accueil'.split(' '),
    es: 'hola hoy hay hablar hora huevo helado chocolate chico noche leche coche lluvia calle llave llamar playa yo ayer guitarra guerra queso quiero aquí pequeño pingüino vergüenza año mañana niño sueño España español casa cine cielo corazón zapato cinco cena brazo barco vaca beber vivir amigo naranja gente giro México trabajo gato grande ahora agua sol libro perro pero rápido correr río carro caro rosa verde rojo escuela estrella madre padre pan gracias día dos bien tienda cuerpo fuego mundo ocho tres mesa amor café también acción tiempo muy autobús hombre mujer ciudad historia cuento feliz luz quieto escuela buenos tortilla arroz estoy comida familia manzana bocadillo pelota'.split(' ')
};

// Tap the first word to compare it with its isolated form. In the time
// example the second ending stays silent even after a sounded s.
export const frenchJoinExamples = [
    ['Sans sucre', 'silent', 'without sugar'],
    ['Sans alcool', '/z/', 'without alcohol'],
    ['Trois heures et demie.', '/z/', 'three thirty']
];

// These newer examples already had recordings later in the French course.
// Keep their original catalog positions when adding more sound tiles.
export const catalogExamples = {
    fr: [
        ...starterExamples.fr, 'conseil', 'sommeil', 'feuille', 'travaille', 'détail', 'tranquille', 'réveille', 'ratatouille',
        'oui', 'genou', 'attention', 'option', 'réservation', 'taxi', 'fixé', 'accepte', 'exemple', 'existe',
        'point', 'loin', 'voyage', 'moyen', 'rayon', 'essayer', 'essayons', 'pays', 'paysages',
        'calendrier', 'oublié', 'discours', 'discussion', 'dix', 'six'
    ],
    es: [
        ...starterExamples.es, 'conexión', 'próximo', 'exacto',
        'tengo', 'banco', 'domingo', 'enviar', 'invitación', 'conviene', 'conmigo',
        'confirmar', 'confianza', 'confusión', 'dado', 'vaso'
    ]
};

// Add new comparison words at the end of the recording list. Never
// change an installed speech pack merely to offer a new tile example.
export const soundExamples = {
    fr: [
        ...catalogExamples.fr, 'crayon', 'album', 'forum', 'match', 'sandwich', 'parking', 'marketing',
        'TGV', 'VTT', 'LGV', 'SMS', 'GPS', 'SVP', 'S', 'M', 'L'
    ],
    es: [...catalogExamples.es, 'marketing', 'camping']
};

// Additional recorded spelling models. Keep these in their own batch so
// installing this lesson doesn't invalidate packs that learners saved.
export const lookupModels={
    fr:['août','crayon','paysage','album','poêle','œuf','œufs','dessinent','stylo','yaourt','dansaient','ferment','couvent'],
    es:[]
};
