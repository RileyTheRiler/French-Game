// Fictional characters in the original French collection. Never directory or presence data.
export const NATIVE_SPEAKERS = [
    {
        id: "ns_marie",
        name: "Marie Dubois",
        avatar: "👩‍🎨",
        country: "🇫🇷",
        city: "Paris",
        age: 28,
        bio: "Artiste et amoureuse des langues. J'adore aider les apprenants à découvrir le vrai français !",
        bioEn: "An artist who enjoys cinema, photography and cooking.",
        interests: [
            "art",
            "cinema",
            "cooking",
            "travel"
        ],
        specialties: [
            "Conversational French",
            "Slang & Idioms",
            "Culture"
        ],
        questions: [
            "Qu'est-ce que tu fais aujourd'hui ?",
            "Tu as des plans pour le week-end ?",
            "Quel est ton plat français préféré ?"
        ]
    },
    {
        id: "ns_lucas",
        name: "Lucas Martin",
        avatar: "👨‍💻",
        country: "🇫🇷",
        city: "Lyon",
        age: 32,
        bio: "Développeur web passionné par l'échange linguistique. Je peux t'aider avec le français professionnel !",
        bioEn: "A web developer who likes sports and language exchanges.",
        interests: [
            "technology",
            "gaming",
            "sports",
            "business"
        ],
        specialties: [
            "Business French",
            "Technical Vocabulary",
            "Formal Writing"
        ],
        questions: [
            "Tu travailles dans quel domaine ?",
            "Tu as déjà visité la France ?",
            "Qu'est-ce qui t'intéresse dans la langue française ?"
        ]
    },
    {
        id: "ns_camille",
        name: "Camille Bernard",
        avatar: "👩‍🏫",
        country: "🇧🇪",
        city: "Bruxelles",
        age: 35,
        bio: "Professeure de FLE à Bruxelles. Patiente et pédagogue, je m'adapte à tous les niveaux !",
        bioEn: "A French teacher who enjoys books and music.",
        interests: [
            "education",
            "literature",
            "music",
            "travel"
        ],
        specialties: [
            "Grammar",
            "Pronunciation",
            "Literature"
        ],
        questions: [
            "Tu connais la différence entre « savoir » et « connaître » ?",
            "Comment est-ce qu’on conjugue le verbe « aller » au passé composé ?",
            "Tu peux me donner un exemple avec le mot « cependant » ?"
        ]
    },
    {
        id: "ns_antoine",
        name: "Antoine Leroy",
        avatar: "🧑‍🎤",
        country: "🇨🇦",
        city: "Montréal",
        age: 24,
        bio: "Musicien québécois ! Je parle le français du Québec avec ses expressions uniques. Icitte on jase !",
        bioEn: "A musician who plays at festivals in Québec.",
        interests: [
            "music",
            "hockey",
            "nature",
            "festivals"
        ],
        specialties: [
            "Quebec French",
            "Casual Conversation",
            "Music Vocabulary"
        ],
        questions: [
            "Tu connais la poutine ?",
            "Tu as déjà entendu du français québécois ?",
            "Quel est ton groupe préféré ?"
        ]
    },
    {
        id: "ns_sophie",
        name: "Sophie Moreau",
        avatar: "👩‍⚕️",
        country: "🇨🇭",
        city: "Genève",
        age: 40,
        bio: "Médecin à Genève. Je peux t'aider avec le vocabulaire médical et scientifique en français.",
        bioEn: "A doctor who enjoys hiking and science.",
        interests: [
            "medicine",
            "science",
            "hiking",
            "cooking"
        ],
        specialties: [
            "Medical French",
            "Scientific Vocabulary",
            "Formal Register"
        ],
        questions: [
            "Connaissez-vous les termes anatomiques en français ?",
            "Quel domaine scientifique vous intéresse ?",
            "Avez-vous besoin de vocabulaire spécialisé ?"
        ]
    }
];

export const CONVERSATION_STARTERS = {
    casual: [
        "Salut ! Tu fais quoi de beau aujourd'hui ?",
        "Hey ! Ça va ? Quoi de neuf ?",
        "Coucou ! Tu as passé une bonne journée ?"
    ],
    travel: [
        "Tu as déjà visité la France ?",
        "Quelle ville française voudrais-tu visiter ?",
        "Tu préfères la mer ou la montagne ?"
    ],
    culture: [
        "Tu regardes des films français ?",
        "Tu connais des chanteurs français ?",
        "Qu'est-ce que tu aimes dans la culture française ?"
    ],
    food: [
        "Tu as goûté des plats français ?",
        "Tu sais cuisiner français ?",
        "C'est quoi ton plat français préféré ?"
    ]
};
