import { shuffle } from '../learning/model.js';

export const CULTURE_QUESTIONS = [
    {
        id: 'c1',
        category: 'Gastronomy',
        question: "Which French pastry takes its name from a crescent moon?",
        options: ["Baguette", "Croissant", "Éclair", "Macaron"],
        answer: "Croissant",
        fact: "The French name also describes the curved shape of a young moon. Some bakeries sell straight versions too."
    },
    {
        id: 'c2',
        category: 'Geography',
        question: "Which river has the longest course in France?",
        options: ["Seine", "Rhône", "Loire", "Garonne"],
        answer: "Loire",
        fact: "The Loire runs past castles and vineyards on its way to the Atlantic."
    },
    {
        id: 'c3',
        category: 'History',
        question: "Who was known as the 'Sun King'?",
        options: ["Louis XIV", "Napoleon", "Charlemagne", "Louis XVI"],
        answer: "Louis XIV",
        fact: "Louis XIV expanded the palace at Versailles and moved his court there in 1682."
    },
    {
        id: 'c4',
        category: 'Art',
        question: "Which museum is home to the Mona Lisa?",
        options: ["Musée d'Orsay", "The Louvre", "Centre Pompidou", "Rodin Museum"],
        answer: "The Louvre",
        fact: "The Louvre was once a royal palace. Leonardo da Vinci painted the Mona Lisa."
    },
    {
        id: 'c5',
        category: 'Culture',
        question: "On which date is Bastille Day celebrated?",
        options: ["July 4", "July 14", "June 6", "August 15"],
        answer: "July 14",
        fact: "France’s national holiday recalls the storming of the Bastille in 1789 and a festival of unity one year later. Both took place on 14 July."
    }
];

export const CULTURE_ARTICLES = [
    {
        id: 'art_of_the_baguette',
        title: "The Art of the Baguette",
        category: 'Gastronomy',
        image: '🥖',
        content: "At the **boulangerie**, greet the **boulanger** with **Bonjour** before ordering a **baguette**. For a long loaf made to the French tradition standard, ask for a **tradition**. On the walk home, someone might tear off the crusty end. You may hear it called a **croûton** or a **quignon**, depending on the region and the family.",
        task: "Order one traditional baguette politely.",
        model: { french: "Une tradition, s’il vous plaît.", english: "One traditional baguette, please." },
        highlights: [
            { french: 'baguette', english: 'long French bread stick' },
            { french: 'boulangerie', english: 'bakery' },
            { french: 'tradition', english: 'traditional recipe baguette' },
            { french: 'Bonjour', english: 'Hello/Good morning' },
            { french: 'boulanger', english: 'baker' },
            { french: 'croûton', english: 'the crusty end of the bread' },
            { french: "quignon", english: "the end of a loaf" }
        ],
        xpReward: 30
    },
    {
        id: 'paris_cinema',
        title: "A Night at the Movies in Paris",
        category: 'Cinema',
        image: '🎬',
        content: "In December 1895 the Lumière brothers held a famous paid screening of their **films** at the Grand Café in Paris. Today the city has many **cinémas**. In the Latin Quarter, small **salles de cinéma** show everything from black-and-white classics to recent **succès**. A friend who loves the **septième art** is a fan of cinema.",
        task: "You and a friend are at the box office. Ask for two seats.",
        model: { french: "Deux places, s’il vous plaît.", english: "Two tickets, please." },
        highlights: [
            { french: 'films', english: 'movies' },
            { french: 'cinémas', english: 'movie theaters' },
            { french: 'septième art', english: 'the seventh art (cinema)' },
            { french: 'salles de cinéma', english: 'movie theaters or screening rooms' },
            { french: 'succès', english: 'hits/successes' }
        ],
        xpReward: 30
    },
    {
        id: 'festivals_ete',
        title: "Summer Festivals in France",
        category: 'Culture',
        image: '🎪',
        content: "It’s 21 June. During the **Fête de la Musique**, musicians play free concerts in the **rues** across France. In July you might see the **Tour de France**, a cycling race that crosses a variety of **paysages**. Around 14 July many towns celebrate the **fête nationale** with **feux d’artifice**.",
        task: "You see a concert in the square. Ask if it is free.",
        model: { french: "C’est gratuit ?", english: "Is it free?" },
        highlights: [
            { french: 'rues', english: 'streets' },
            { french: 'paysages', english: 'landscapes' },
            { french: 'fête nationale', english: 'national holiday' },
            { french: 'feux d’artifice', english: 'fireworks' },
            { french: "Fête de la Musique", english: "Music Day" },
            { french: "Tour de France", english: "Tour of France cycling race" }
        ],
        xpReward: 30
    },
    {
        id: 'cafe_culture',
        title: "French Café Culture",
        category: 'Lifestyle',
        image: '☕',
        content: "At a café you can often stand at the **zinc** or sit at a table. Ask for **un café** and you’ll usually get an espresso. For milk, try **un café au lait** or **un crème**. When you’re ready to leave, catch the server’s eye and ask for **l’addition**.",
        task: "You're ready to pay. Ask the server for the bill.",
        model: { french: "L’addition, s’il vous plaît.", english: "The bill, please." },
        highlights: [
            { french: 'zinc', english: 'a café counter' },
            { french: 'un café', english: 'an espresso' },
            { french: 'un café au lait', english: 'coffee with milk' },
            { french: 'un crème', english: 'coffee with hot milk' },
            { french: 'l’addition', english: 'the bill/check' }
        ],
        xpReward: 30
    },
    {
        id: 'le_metro',
        title: "The Paris Métro",
        category: 'Travel',
        image: '🚇',
        content: "The first Paris **métro** line opened in 1900. Look for the **Art nouveau** entrances designed by Hector Guimard. Each **ligne** has a number and a colour. Check the terminal station to pick the right **direction**. Keep your **ticket** or pass available for inspection throughout your **trajets**.",
        task: "Check that you are walking the right way.",
        model: { french: "C’est la bonne direction ?", english: "Is this the right way?" },
        highlights: [
            { french: 'métro', english: 'subway/underground' },
            { french: 'ligne', english: 'line' },
            { french: 'direction', english: 'destination/direction' },
            { french: 'ticket', english: 'ticket' },
            { french: 'trajets', english: 'journeys/commutes' },
            { french: "Art nouveau", english: "decorative style known for flowing lines" }
        ],
        xpReward: 30
    }
];

export function getCultureSession(count = 5, random = Math.random) {
    return shuffle(CULTURE_QUESTIONS, random).slice(0, count)
        .map(item => ({ ...item, options: shuffle(item.options, random) }));
}
