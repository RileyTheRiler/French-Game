// The destination is inferred from the instruction, then confirmed in town.
// Travelling to a different stop is exploration and costs nothing.
export const errands = [
    { id: 'bread', from: 1, to: 2, name: 'A basket of bread',
        fr: ['Apporte le pain au marché.', 'Merci, le stand est prêt !'],
        es: ['Lleva el pan al mercado.', '¡Gracias! El puesto está listo.'],
        help: 'Take the bread to the market.' },
    { id: 'fruit', from: 2, to: 1, name: 'Apples for a pie',
        fr: ['Porte les pommes à la boulangerie.', 'Ça va faire une belle tarte !'],
        es: ['Lleva las manzanas a la panadería.', '¡Va a salir un pastel delicioso!'],
        help: 'Bring the apples to the bakery.' },
    { id: 'ticket', from: 3, to: 2, name: 'A forgotten ticket',
        fr: ['Le vendeur de fruits a oublié son billet ici. Rapporte-le-lui.', 'Ouf, je vais pouvoir prendre mon train !'],
        es: ['El vendedor de fruta se dejó aquí su boleto. Devuélveselo.', '¡Menos mal! Voy a poder tomar el tren.'],
        help: 'Return the ticket to the fruit seller at the market.' },
    { id: 'poster', from: 4, to: 3, name: 'Festival publicity',
        fr: ['Dépose ces affiches là où les voyageurs attendent leur train.', 'Elles seront bien visibles sur le quai.'],
        es: ['Deja estos carteles donde los viajeros esperan el tren.', 'Se van a ver muy bien en el andén.'],
        help: 'Leave the posters at the station.' },
    { id: 'proposal', from: 5, to: 4, name: 'A proposal to revise',
        fr: ['Pourriez-vous soumettre la maquette à l’équipe de création avant le vote ?', 'Le contraste gagnerait à être renforcé.'],
        es: ['¿Podría presentar la maqueta al equipo creativo antes de la votación?', 'Nos vendría bien acentuar el contraste.'],
        help: 'Take the model to the design team at the studio.' },
    { id: 'invite', from: 6, to: 5, name: 'Opening night',
        fr: ['La première serait incomplète sans nos élus. Saurez-vous leur faire parvenir ces invitations ?', 'Voilà une initiative que le conseil ne manquera pas de saluer.'],
        es: ['Sin los concejales, al estreno le faltaría algo. ¿Les haría llegar estas invitaciones?', 'Es una iniciativa que el pleno no dejará de aplaudir.'],
        help: 'Bring the invitations to the representatives at city hall.' }
];
