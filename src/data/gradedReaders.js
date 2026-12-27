/**
 * Graded Readers Data
 * A library of texts from children's stories to news and literature,
 * each with difficulty levels and comprehension questions.
 */

export const READER_CATEGORIES = [
    { id: 'children', name: "Enfants", icon: '🧸' },
    { id: 'news', name: "Actualités", icon: '📰' },
    { id: 'literature', name: "Littérature", icon: '📚' },
    { id: 'culture', name: "Culture", icon: '🇫🇷' }
];

export const GRADED_READERS = [
    {
        id: 'petit_lapin',
        title: "Le petit lapin blanc",
        author: "LingoLift",
        category: 'children',
        level: 'A1',
        coverColor: 'from-blue-200 to-indigo-300',
        content: [
            { word: "Il", translation: "There" }, { word: "était", translation: "was" }, { word: "une", translation: "a" }, { word: "fois", translation: "time" }, { word: "un", translation: "a" }, { word: "petit", translation: "small" }, { word: "lapin", translation: "rabbit" }, { word: "blanc", translation: "white" }, { word: ".", translation: "" },
            { word: "Il", translation: "He" }, { word: "aimait", translation: "liked" }, { word: "les", translation: "the" }, { word: "carottes", translation: "carrots" }, { word: "et", translation: "and" }, { word: "le", translation: "the" }, { word: "soleil", translation: "sun" }, { word: ".", translation: "" },
            { word: "Un", translation: "One" }, { word: "jour", translation: "day" }, { word: ",", translation: "" }, { word: "il", translation: "he" }, { word: "trouve", translation: "finds" }, { word: "un", translation: "a" }, { word: "grand", translation: "large" }, { word: "jardin", translation: "garden" }, { word: ".", translation: "" },
            { word: "Il", translation: "He" }, { word: "est", translation: "is" }, { word: "très", translation: "very" }, { word: "heureux", translation: "happy" }, { word: "!", translation: "" }
        ],
        comprehension: [
            {
                question: "De quelle couleur est le lapin ?",
                options: ["Gris", "Noir", "Blanc"],
                correctAnswer: "Blanc",
                clue: "The adjective after lapin describes the rabbit as white."
            },
            {
                question: "Qu'est-ce qu'il aime manger ?",
                options: ["Des pommes", "Des carottes", "Du pain"],
                correctAnswer: "Des carottes",
                clue: "The rabbit likes carrots. Look for the food after aimait."
            }
        ],
        xpReward: 40
    },
    {
        id: 'paris_jo_2024',
        title: "Paris et les Jeux olympiques",
        author: "Paris, été 2024",
        category: 'news',
        level: 'A2',
        coverColor: 'from-amber-400 to-yellow-600',
        content: [
            { word: "Paris", translation: "Paris" }, { word: "se prépare", translation: "is preparing" }, { word: "pour", translation: "for" }, { word: "les", translation: "the" }, { word: "Jeux", translation: "Games" }, { word: "olympiques", translation: "Olympic" }, { word: ".", translation: "" },
            { word: "La", translation: "The" }, { word: "ville", translation: "city" }, { word: "est", translation: "is" }, { word: "en", translation: "in" }, { word: "fête", translation: "celebration" }, { word: ".", translation: "" },
            { word: "Les", translation: "The" }, { word: "athlètes", translation: "athletes" }, { word: "du", translation: "from" }, { word: "monde", translation: "world" }, { word: "entier", translation: "entire" }, { word: "arrivent", translation: "arrive" }, { word: ".", translation: "" },
            { word: "Le", translation: "The" }, { word: "sport", translation: "sport" }, { word: "unit", translation: "unites" }, { word: "les", translation: "the" }, { word: "peuples", translation: "peoples" }, { word: ".", translation: "" }
        ],
        comprehension: [
            {
                question: "Quelle ville accueille les Jeux ?",
                options: ["Lyon", "Paris", "Marseille"],
                correctAnswer: "Paris",
                clue: "Look at the city named at the beginning of the report."
            },
            {
                question: "Comment est la ville ?",
                options: ["Triste", "Calme", "En fête"],
                correctAnswer: "En fête",
                clue: "Athletes are arriving and the city is celebrating."
            }
        ],
        xpReward: 60
    },
    {
        id: 'miserables_extrait',
        title: "Les Misérables",
        author: "Adapted scene after Victor Hugo",
        category: 'literature',
        level: 'B2',
        coverColor: 'from-slate-700 to-slate-900',
        content: [
            { word: "Cosette", translation: "Cosette" }, { word: "était", translation: "was" }, { word: "dans", translation: "in" }, { word: "son", translation: "her" }, { word: "coin", translation: "corner" }, { word: "habituel", translation: "usual" }, { word: ".", translation: "" },
            { word: "Elle", translation: "She" }, { word: "avait", translation: "had" }, { word: "peur", translation: "fear" }, { word: "de", translation: "of" }, { word: "tout", translation: "everything" }, { word: ".", translation: "" },
            { word: "L'ombre", translation: "The shadow" }, { word: "l'enveloppait", translation: "wrapped her" }, { word: ".", translation: "" },
            { word: "Soudain", translation: "Suddenly" }, { word: ",", translation: "" }, { word: "une", translation: "a" }, { word: "main", translation: "hand" }, { word: "se posa", translation: "rested" }, { word: "sur", translation: "on" }, { word: "son", translation: "her" }, { word: "épaule", translation: "shoulder" }, { word: ".", translation: "" }
        ],
        comprehension: [
            {
                question: "Qui est dans le coin ?",
                options: ["Jean Valjean", "Cosette", "Marius"],
                correctAnswer: "Cosette",
                clue: "The first sentence names the girl sitting in her usual corner."
            },
            {
                question: "Qu'est-ce qui l'enveloppait ?",
                options: ["Une couverture", "Le silence", "L'ombre"],
                correctAnswer: "L'ombre",
                clue: "Darkness surrounds the girl before the hand touches her shoulder."
            }
        ],
        xpReward: 100
    },
    {
        id: 'vin_france',
        title: "Le vin en France",
        author: "LingoLift",
        category: 'culture',
        level: 'B1',
        coverColor: 'from-red-800 to-rose-950',
        content: [
            { word: "Le", translation: "The" }, { word: "vin", translation: "wine" }, { word: "fait", translation: "is" }, { word: "partie", translation: "part" }, { word: "du", translation: "of the" }, { word: "patrimoine", translation: "heritage" }, { word: "français", translation: "French" }, { word: ".", translation: "" },
            { word: "Bordeaux", translation: "Bordeaux" }, { word: "et", translation: "and" }, { word: "la", translation: "the" }, { word: "Bourgogne", translation: "Burgundy" }, { word: "sont", translation: "are" }, { word: "mondialement", translation: "world-wide" }, { word: "connus", translation: "known" }, { word: ".", translation: "" },
            { word: "Chaque", translation: "Each" }, { word: "région", translation: "region" }, { word: "a", translation: "has" }, { word: "son", translation: "its" }, { word: "propre", translation: "own" }, { word: "terroir", translation: "terroir" }, { word: ".", translation: "" }
        ],
        comprehension: [
            {
                question: "Quels noms sont cités dans le texte ?",
                options: ["Paris et Lyon", "Bordeaux et la Bourgogne", "Alsace et Bretagne"],
                correctAnswer: "Bordeaux et la Bourgogne",
                clue: "Look for the two regions known worldwide for their wines."
            }
        ],
        xpReward: 80
    },
    {
        id: 'gastronomie_unesco',
        title: "La gastronomie à l’UNESCO",
        author: "LingoLift",
        category: 'culture',
        level: 'B2',
        coverColor: 'from-orange-400 to-orange-600',
        content: [
            { word: "Le", translation: "The" }, { word: "repas", translation: "meal" }, { word: "gastronomique", translation: "gastronomic" }, { word: "des", translation: "of the" }, { word: "Français", translation: "French" }, { word: "est", translation: "is" }, { word: "inscrit", translation: "listed" }, { word: "au", translation: "as part of the" }, { word: "patrimoine", translation: "heritage" }, { word: "culturel", translation: "cultural" }, { word: "immatériel", translation: "intangible" }, { word: "de", translation: "of" }, { word: "l'UNESCO", translation: "UNESCO" }, { word: ".", translation: "" },
            { word: "C'est", translation: "It is" }, { word: "une", translation: "a" }, { word: "pratique", translation: "practice" }, { word: "sociale", translation: "social" }, { word: "coutumière", translation: "customary" }, { word: ".", translation: "" }
        ],
        comprehension: [
            {
                question: "Quelle pratique est inscrite au patrimoine culturel immatériel ?",
                options: ["La tour Eiffel", "Le repas gastronomique", "La langue française"],
                correctAnswer: "Le repas gastronomique",
                clue: "Look for the meal described as a social custom."
            }
        ],
        xpReward: 90
    }
];

export const getReadersByLevel = (level) =>
    GRADED_READERS.filter(r => {
        const levels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
        const userLevelIdx = levels.indexOf(level) === -1 ? 0 : levels.indexOf(level);
        const readerLevelIdx = levels.indexOf(r.level);
        return readerLevelIdx <= userLevelIdx + 1; // Show up to one level above user
    });

export const getReadersByCategory = (category) =>
    GRADED_READERS.filter(r => r.category === category);
