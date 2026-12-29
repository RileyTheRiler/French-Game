// A familiar person gives the child a choice. These are lines we wrote
// for the game. A caregiver ticking two words never attests to a sentence.
const requests = {
    ball: ['Lina has a ball and a skipping rope. Tell her you want the ball.',
        'the ball', 'Je veux le ballon.', 'Quiero la pelota.'],
    milk: ['Dad offers a drink with your snack. Tell him you want milk.',
        'milk', 'Je veux du lait.', 'Quiero leche.'],
    bear: ['Mum asks which toy should come along for the ride. Choose the teddy bear.',
        'the teddy bear', 'Je veux le nounours.', 'Quiero el osito.'],
    book: ['Lina holds up a book and a puzzle. Tell her you want the book.',
        'the book', 'Je veux le livre.', 'Quiero el libro.'],
    apple: ['There’s an apple and a pear on the table. Tell Dad you want the apple.',
        'the apple', 'Je veux la pomme.', 'Quiero la manzana.'],
    water: ['You come in from the park. Tell Mum you want water.',
        'water', 'Je veux de l’eau.', 'Quiero agua.'],
    cat: ['Lina has two stickers, a cat and a dog. Choose the cat.',
        'the cat', 'Je veux le chat.', 'Quiero el gato.'],
    sun: ['Lina can draw a moon or a sun on your kite. Choose the sun.',
        'the sun', 'Je veux le soleil.', 'Quiero el sol.']
};

export const wantVerb = {fr:'vouloir',es:'querer'};

export function familyRequest(lang,object) {
    const [prompt,thing,fr,es]=requests[object];
    return {prompt,thing,line:lang==='fr'?fr:es,meaning:'I want '+thing+'.'};
}

export function requestLines(lang) {
    return [wantVerb[lang],...Object.keys(requests).map(object=>familyRequest(lang,object).line)];
}
