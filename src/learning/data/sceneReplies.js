// One possible response to the transfer task after each film. Keep it
// hidden until the learner asks to compare. Other responses can be valid.
export const sceneReplies = {
    fr: {
        cafe_order: [
            'Je voudrais un thé et un croissant. Ça fait combien, s’il vous plaît ?',
            'I’d like a tea and a croissant. How much is that, please?'
        ],
        directions: [
            'Va tout droit jusqu’au feu. Tourne à droite, passe devant la fontaine et traverse le pont.',
            'Go straight to the light. Turn right, go past the fountain and cross the bridge.'
        ],
        intro: [
            'Salut, je m’appelle Camille. Je travaille avec Paul et je viens de Lille.',
            'Hi, my name’s Camille. I work with Paul and I’m from Lille.'
        ],
        weather_report: [
            'À Paris, le ciel est gris. Il fait beau dans le sud, mais attention aux orages en montagne !',
            'In Paris, the sky is grey. It’s nice in the south, but watch out for thunderstorms in the mountains!'
        ],
        cafe_scene: [
            'Deux cafés au lait et deux croissants, s’il vous plaît. On peut avoir l’addition ? Gardez la monnaie.',
            'Two coffees with milk and two croissants, please. Can we have the bill? Keep the change.'
        ],
        interview_chef: [
            'Mon père m’a appris à préparer ce plat. Il faut laisser la viande cuire à feu doux pendant trois heures.',
            'My father taught me how to make this dish. You have to let the meat cook over low heat for three hours.'
        ],
        news_headline: [
            'Les négociations ont pris fin sans accord. En sport, la France a gagné trois buts à un.',
            'The talks ended without an agreement. In sports, France won by three goals to one.'
        ],
        movie_trailer: [
            'Le visiteur lui dit que les deux oiseaux forment une carte. Ensemble, ils découvrent un passage sous le musée.',
            'The visitor tells her the two birds form a map. Together they discover a passage under the museum.'
        ],
        street_interview: [
            'J’aime mon quartier parce que je peux aller au marché à pied.',
            'I like my neighbourhood because I can walk to the market.'
        ]
    },
    es: {
        cafe_order: [
            '¿Me da un té y una concha, por favor? ¿Cuánto es en total?',
            'Can I have a tea and a concha, please? How much is it altogether?'
        ],
        directions: [
            'Sigue derecho hasta el semáforo. Da vuelta a la derecha, pasa por la fuente y cruza el puente.',
            'Go straight to the light. Turn right, go past the fountain and cross the bridge.'
        ],
        intro: [
            'Hola, soy Daniela. Trabajo con Pablo y soy de Mérida.',
            'Hi, I’m Daniela. I work with Pablo and I’m from Mérida.'
        ],
        weather_report: [
            'En la capital hace frío. En la costa hace calor, pero ten cuidado con las tormentas.',
            'It’s cold in the capital. It’s hot on the coast, but watch out for storms.'
        ],
        cafe_scene: [
            'Dos cafés con leche y dos conchas, por favor. ¿Me trae la cuenta? Quédese con el cambio.',
            'Two coffees with milk and two conchas, please. Can you bring the bill? Keep the change.'
        ],
        interview_chef: [
            'Mi abuela me enseñó a preparar el mole. Ahora uso menos chile, pero sigo tostando las semillas como ella.',
            'My grandmother taught me how to make mole. I use less chile now, but I still toast the seeds the way she did.'
        ],
        news_headline: [
            'Tras tres horas de negociaciones, no hubo acuerdo. En los deportes, México ganó tres a uno.',
            'After three hours of negotiations, there was no agreement. In sports, Mexico won three to one.'
        ],
        movie_trailer: [
            'El visitante sabe que los pájaros forman un mapa. Al juntarlos, Nora descubre un pasadizo debajo del museo.',
            'The visitor knows that the birds form a map. When she puts them together, Nora discovers a passage beneath the museum.'
        ],
        street_interview: [
            'Me gusta mi barrio porque puedo ir al mercado a pie.',
            'I like my neighbourhood because I can walk to the market.'
        ]
    }
};
export const replyLines = (lang) => Object.values(sceneReplies[lang]).map(([text]) => text);

// Reuse the situation with a new speaker or task that has its own outcome.
export const sceneSteps = {
    cafe_order: ['/meet/cafe_basic', 'A1', 'Order a coffee from Nora'],
    directions: ['/mission/directions', 'A1', 'Find your way to the park'],
    intro: ['/mission/meet', 'A1', 'Introduce yourself to a neighbour'],
    weather_report: ['/meet/making_plans', 'B1', 'Pick a picnic or a film to suit the forecast'],
    cafe_scene: ['/meet/restaurant_dinner', 'A2', 'Get a table and order dinner'],
    interview_chef: ['/mission/restaurant', 'B1', 'Check the ingredients before you order'],
    news_headline: ['/mission/press', 'C1', 'Correct a public statement'],
    movie_trailer: ['/story/A1', 'A1', 'Follow another paper bird across town'],
    street_interview: ['/meet/directions', 'A1', 'Ask someone how to get to the museum']
};
