import { getUnlockedRegions } from '../data/regionData.js';
import { librarySeeds } from '../data/librarySeeds.js';
import chapters from '../data/library/chapters.json' with { type: 'json' };

// Keep the book text, glossary, and conversation seed in one lazy-loaded
// catalog. Resolve only editorial IDs from links, including direct refreshes.
export const catalog = chapters.map(chapter => ({
    ...chapter,
    wordCount: chapter.paragraphs.reduce((n, p) => n + p.glosses.length, 0),
    vocabulary: chapter.vocabulary ?? librarySeeds[chapter.level][chapter.genre]
}));

export function openChapter(id, level) {
    const chapter = catalog.find(book => book.id === id);
    if (!chapter || !getUnlockedRegions(level).some(region => region.id === chapter.region)) return null;
    return chapter;
}

export function shelfFor({ readingLevel, preferredGenres }) {
    return {
        level: readingLevel ?? 'A1',
        genre: preferredGenres.length > 1 ? 'mine' : preferredGenres[0] ?? 'all',
        region: 'all'
    };
}

export function filterBooks(filters, preferredGenres, unlocked) {
    return catalog.filter(book =>
        unlocked.some(region => region.id === book.region) &&
        (filters.region === 'all' || book.region === filters.region) &&
        (filters.level === 'all' || book.level === filters.level) &&
        (filters.genre === 'all' || (filters.genre === 'mine'
            ? preferredGenres.includes(book.genre) : filters.genre === book.genre))
    );
}
