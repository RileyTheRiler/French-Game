// The places set the scene. The words can travel across borders.
// See docs/FRENCH_USAGE.md for lexical checks and limits on regional claims.
export const REGIONS = [
    { id:'quebec', title:'Québec', description:'A lift to work and plans for the weekend.' },
    { id:'marseille', title:'Marseille', description:'What do friends say when a trip goes wrong?' },
    { id:'belgium', title:'Belgium', description:'Listen for a price, an age and a cashier handing over change.' },
    { id:'switzerland', title:'Switzerland', description:'Count guests and help someone find a missing object.' },
    { id:'senegal', title:'Senegal', description:'Stop along the road and make plans for lunch in Dakar.' }
];

export const DIALECT_DATA = [
    {
        id:'q1', regionId:'quebec', term:'Le char', standard:'La voiture', meaning:'the car',
        scene:'A colleague explains the commute.',
        example:'Je prends mon char pour aller travailler.',
        answer:'Je vais au travail en voiture.',
        alternatives:['Je vais au travail en bus.', 'Je vais au travail à vélo.'],
        note:'This everyday Canadian French sense is about a car. In a parade, the same word can refer to a float.'
    },
    {
        id:'q2', regionId:'quebec', term:'Magasiner', standard:'Faire les magasins', meaning:'to go shopping',
        scene:'Two friends have plans for the weekend.',
        example:'On va magasiner en fin de semaine.',
        answer:'On va faire les magasins ce week-end.',
        alternatives:['On va ranger le magasin ce week-end.', 'On va travailler au magasin ce week-end.'],
        note:'The friends plan to shop. Nobody has said they work in a shop. The last three words refer to the weekend here.'
    },
    {
        id:'q3', regionId:'quebec', term:'C’est tiguidou', standard:'C’est parfait', meaning:'that’s just fine',
        scene:'You suggest a new plan to a friend.',
        example:'Ta solution est tiguidou !',
        answer:'Ta solution me convient très bien.',
        alternatives:['Ta solution coûte trop cher.', 'Ta solution est compliquée.'],
        note:'Your friend likes the plan. This playful expression suits a casual conversation.'
    },
    {
        id:'m1', regionId:'marseille', term:'Peuchère', standard:'Le pauvre', meaning:'poor guy, in this case',
        scene:'A friend has to wait for the next bus.',
        example:'Il a raté son bus, peuchère !',
        answer:'Le pauvre, il a manqué son bus !',
        alternatives:['Tant mieux, il a raté son bus !', 'Quelle chance, il a eu son bus !'],
        note:'The speaker feels sorry for him. The interjection itself stays the same whoever missed the bus.'
    },
    {
        id:'m2', regionId:'marseille', term:'Fada', standard:'Fou', meaning:'crazy',
        scene:'Someone comments on a driver overtaking on a bend.',
        example:'Il est fada de conduire comme ça !',
        answer:'Il est fou de conduire comme ça !',
        alternatives:['Il est prudent au volant.', 'Il est fatigué de conduire.'],
        note:'Here the speaker disapproves of the risk. Depending on the tone, calling someone crazy can sound insulting.'
    },
    {
        id:'m3', regionId:'marseille', term:'Dégun', standard:'Personne', meaning:'nobody',
        scene:'You ask a friend who came to a party.',
        example:'Il y avait dégun à la fête.',
        answer:'Il n’y avait personne à la fête.',
        alternatives:['Il y avait du monde à la fête.', 'Il y avait une personne à la fête.'],
        note:'In this Provençal usage, the speaker is saying the place was empty. Look for the negative construction in the paraphrase.'
    },
    {
        id:'b1', regionId:'belgium', term:'Septante', standard:'Soixante-dix', meaning:'seventy',
        scene:'You need the price to enter on an expense form.',
        example:'Ça coûte septante euros.',
        answer:'Il faut payer soixante-dix euros.',
        alternatives:['Il faut payer soixante euros.', 'Il faut payer quatre-vingts euros.'],
        note:'The price is 70 euros. Both number systems are valid. You can also hear this form in Switzerland.'
    },
    {
        id:'b2', regionId:'belgium', term:'Nonante', standard:'Quatre-vingt-dix', meaning:'ninety',
        scene:'A guest tells you how old her grandfather is.',
        example:'Mon grand-père a nonante ans.',
        answer:'Mon grand-père a quatre-vingt-dix ans.',
        alternatives:['Mon grand-père a quatre-vingts ans.', 'Mon grand-père a quatre-vingt-neuf ans.'],
        note:'He is 90. The shorter form is also used in Switzerland. Neither form changes his age.'
    },
    {
        id:'b3', regionId:'belgium', term:'S’il vous plaît', standard:'Voici', meaning:'here you are, when handing something over',
        scene:'You have paid. The cashier holds out your change.',
        example:'S’il vous plaît !',
        answer:'Voici votre monnaie.',
        alternatives:['Avez-vous de la monnaie ?', 'Gardez la monnaie.'],
        note:'The gesture is the clue. In this Belgian exchange the cashier is handing something over. The same words can also mean “please” in a request.'
    },
    {
        id:'s1', regionId:'switzerland', term:'Huitante', standard:'Quatre-vingts', meaning:'eighty',
        scene:'An organiser in Lausanne counts the people registered.',
        example:'Il y a huitante participants.',
        answer:'Il y a quatre-vingts personnes inscrites.',
        alternatives:['Il y a dix-huit personnes inscrites.', 'Il y a quatre-vingt-dix personnes inscrites.'],
        note:'The group has 80 people. Usage varies within French-speaking Switzerland. You may hear either form.'
    },
    {
        id:'s2', regionId:'switzerland', term:'Le natel', standard:'Le téléphone portable', meaning:'the mobile phone',
        scene:'A passenger calls from a neighbour’s phone.',
        example:'J’ai oublié mon natel.',
        answer:'J’ai oublié mon téléphone.',
        alternatives:['J’ai oublié mon billet.', 'J’ai oublié mon portefeuille.'],
        note:'The passenger has left a mobile phone behind. Swiss speakers also use other terms for a phone.'
    },
    {
        id:'af1', regionId:'senegal', term:'Une essencerie', standard:'Une station-service', meaning:'a petrol station',
        scene:'Your driver suggests a stop on the way to Dakar.',
        example:'Je m’arrête à l’essencerie.',
        answer:'Je m’arrête à la station-service.',
        alternatives:['Je m’arrête à la gare.', 'Je m’arrête au péage.'],
        note:'The driver means a place to buy fuel. This word is recorded in several parts of Africa. The example gives one possible setting.'
    },
    {
        id:'af3', regionId:'senegal', term:'Le thiéboudiène', standard:'Un plat de riz au poisson', meaning:'a Senegalese rice and fish dish',
        scene:'A host in Dakar asks what you would like for lunch.',
        example:'Je voudrais du thiéboudiène.',
        answer:'Je voudrais du riz au poisson.',
        alternatives:['Je voudrais du riz au poulet.', 'Je voudrais du riz au lait.'],
        note:'Rice and fish identify the dish in this exchange. Recipes and spellings vary. A short description leaves out the details of a particular recipe.'
    },
    {
        id:'af4', regionId:'senegal', term:'Le bissap', standard:'Une boisson à l’hibiscus', meaning:'a hibiscus drink',
        scene:'You take a drink order at a café in Dakar.',
        example:'Un verre de bissap, s’il vous plaît.',
        answer:'Je voudrais une boisson à l’hibiscus.',
        alternatives:['Je voudrais une boisson au citron.', 'Je voudrais une boisson au gingembre.'],
        note:'The request for a glass makes the drink sense clear. The word can also refer to the plant. You’ll encounter the drink beyond Senegal too.'
    }
];

// Keep the original verb as a comparison. The sources checked for this
// edition do not establish the old location-specific quiz answer.
export const duration = {
    term:'Durer', standard:'Se prolonger', meaning:'to last',
    example:'Le trajet va durer deux heures.',
    note:'Here the speaker gives the journey time. A dictionary also records a sense of having spent a long time in a place in parts of Africa. It does not identify a particular country for that use.'
};
