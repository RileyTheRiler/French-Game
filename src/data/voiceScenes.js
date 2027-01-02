// The browser and the server build scenes from the same editorial data.
// Only the scene ID crosses the network. The server never uses supplied prompts.
export const counterItems = [
    { term: 'une baguette', meaning: 'a baguette', art: 'baguette' },
    { term: 'un croissant', meaning: 'a croissant', art: 'croissant' },
    { term: 'un pain de campagne', meaning: 'a country loaf', art: 'loaf' }
];

export function conversationScene(person) {
    return {
        id: person.id,
        title: person.title,
        goal: person.goal,
        role: person.name + ', ' + person.role.toLowerCase() +
            (person.id === 'bakery' ? ' at a bakery in Paris' : ' in France'),
        items: person.id === 'bakery' ? counterItems : []
    };
}

export function discussionScene(chapter) {
    return {
        id: 'chapter-' + chapter.id, chapterId: chapter.id,
        title: chapter.title,
        goal: 'Answer a question about the story and share a personal reaction in French.',
        role: 'Camille, a friendly bookseller at La Librairie who has just read the same chapter',
        summary: chapter.summary,
        opening: chapter.discussion.question,
        items: chapter.vocabulary.map(([term, meaning]) => ({ term, meaning }))
    };
}

export function marketScene(region) {
    const items = region.cuisineVocabulary.flatMap(({ dish, description, vocabulary }) => [
        { term: dish, meaning: description, related: vocabulary.map(entry => entry.word) },
        ...vocabulary.map(({ word, meaning }) => ({ term: word, meaning, dish }))
    ]);
    return {
        id: 'market-' + region.id,
        title: region.name,
        goal: 'Ask about an ingredient and choose a local dish in French.',
        role: 'Lou, a stallholder at the regional food market in ' + region.name,
        items
    };
}
