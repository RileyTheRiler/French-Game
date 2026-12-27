// Object IDs also select the illustrated props in the first scene.
const first = [
    ['ball', 'ball', 'le ballon', 'la pelota'],
    ['milk', 'milk', 'le lait', 'la leche'],
    ['bear', 'teddy bear', 'le nounours', 'el osito'],
    ['book', 'book', 'le livre', 'el libro'],
    ['apple', 'apple', 'la pomme', 'la manzana'],
    ['water', 'water', 'l’eau', 'el agua'],
    ['cat', 'cat', 'le chat', 'el gato'],
    ['sun', 'sun', 'le soleil', 'el sol'],
];
export function firstWords(lang) {
    return first.map(([object, meaning, fr, es]) => ({
        id: 'first-' + object, kind: 'point', object, answer: lang === 'fr' ? fr : es,
        level: 'First words', skill: 'vocabulary', meaning
    }));
}
