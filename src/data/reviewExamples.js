// These are lines from the original stories and conversations. Keep the
// target explicit. A drink and a place can both be called “café”.
export const reviewExamples = [
    // Word ID, source ID, French line, natural translation, optional surface form.
    ['tm5', 'story1', "C'est le matin.", 'It’s morning.'],
    ['f5', 'story1', 'Je bois du café.', 'I drink coffee.'],
    ['f5', 'story1', 'Le café est chaud.', 'The coffee is hot.'],
    ['f9', 'story1', 'Je mange un croissant.', 'I eat a croissant.'],
    ['tm1', 'story2', "Aujourd'hui, je marche dans Paris.", 'Today I’m walking around Paris.'],
    ['a1', 'story3', 'Minou est un chat très curieux.', 'Minou is a very curious cat.', 'chat'],
    ['c2', 'story3', 'Le papillon est bleu.', 'The butterfly is blue.'],
    ['t2', 'story4', 'Je suis à la gare.', 'I’m at the train station.'],
    ['t7', 'story4', 'Le train arrive bientôt.', 'The train is coming soon.'],
    ['t4', 'story4', "J'ai mon billet et ma valise.", 'I have my ticket and my suitcase.', 'billet'],
    ['t6', 'story4', "J'ai mon billet et ma valise.", 'I have my ticket and my suitcase.', 'valise'],
    ['n2', 'story4', 'Le voyage dure deux heures.', 'The trip takes two hours.'],
    ['v6', 'story4', 'Je regarde par la fenêtre.', 'I look out of the window.', 'regarde'],
    ['c3', 'story4', 'Les champs sont verts et beaux.', 'The fields are green and beautiful.', 'verts'],
    ['tm1', 'story5', "Aujourd'hui, c'est samedi.", 'Today is Saturday.'],
    ['p5', 'story5', 'Je vais au marché.', 'I’m going to the market.', 'marché'],
    ['f1', 'story5', "J'achète des pommes rouges.", 'I’m buying red apples.', 'pommes'],
    ['c1', 'story5', "J'achète des pommes rouges.", 'I’m buying red apples.', 'rouges'],
    ['f3', 'story5', "J'achète aussi du fromage.", 'I’m buying cheese too.'],
    ['n5', 'story5', 'Le fromage coûte cinq euros.', 'The cheese costs five euros.'],
    ['b2', 'story5', 'Merci, au revoir !', 'Thank you, goodbye!'],
    ['e2', 'story6', 'Je suis triste parce que tu me manques.', 'I’m sad because I miss you.'],
    ['e1', 'story6', 'Mais je suis aussi heureux.', 'But I’m happy too.'],
    ['b1', 'cafe_basic', "Bonjour ! Qu'est-ce que je peux vous servir ?", 'Hello! What can I get you?'],
    ['f5', 'cafe_basic', "Un café, s'il vous plaît.", 'A coffee, please.'],
    ['c5', 'cafe_basic', 'Un café noir.', 'A black coffee.'],
    ['n2', 'cafe_basic', 'Voilà deux euros.', 'Here are two euros.'],
    ['b6', 'cafe_basic', 'Non, merci. Au revoir.', 'No, thank you. Goodbye.'],
    ['t4', 'train_station', 'Je voudrais un billet pour Lyon.', 'I’d like a ticket to Lyon.', 'billet'],
    ['v3', 'train_station', 'Pardon. Je voudrais aller à Lyon.', 'Sorry. I’d like to go to Lyon.'],
    ['f10', 'bakery', "Je voudrais une baguette, s'il vous plaît.", 'I’d like a baguette, please.'],
    ['b8', 'bakery', 'Pardon. Je voudrais une baguette.', 'Sorry. I’d like a baguette.'],
    ['f9', 'bakery', 'Oui, deux croissants aussi.', 'Yes, two croissants as well.', 'croissants'],
    ['b7', 'directions', 'Excusez-moi, où est le musée ?', 'Excuse me, where is the museum?'],
    ['p9', 'directions', 'Excusez-moi, où est le musée ?', 'Excuse me, where is the museum?'],
    [
        'b4',
        'restaurant_dinner',
        "Bonsoir ! Une table pour deux, s'il vous plaît.",
        'Good evening! A table for two, please.'
    ],
    [
        'b5',
        'making_plans',
        "Oui, c'est parfait ! À samedi alors.",
        'Yes, that’s perfect! See you on Saturday, then.'
    ],
    [
        'body1',
        'pharmacy',
        "Bonjour. J'ai mal à la tête depuis ce matin.",
        'Hello. I’ve had a headache since this morning.'
    ],
    [
        'e4',
        'pharmacy',
        "Pardon. J'ai mal à la tête et je suis fatigué.",
        'Sorry. I have a headache and I’m tired.'
    ],
    ['b3', 'apartment_viewing', 'Merci, je vais y réfléchir.', 'Thank you, I’ll think it over.']
];

export function reviewLines() {
    return reviewExamples.map(([, , text]) => text);
}
