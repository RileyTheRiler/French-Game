import { genres, readingProfile } from '../data/libraryPreferences';
import { librarySeeds } from '../data/librarySeeds';
import { wordReviewStatus } from './srs';

export const termKey = text => text.normalize('NFC').trim().toLocaleLowerCase('fr')
    .replace(/[’‘]/gu, "'").replace(/\s+/gu, ' ');

// Sample across the chosen genres. A due card can resurface here without
// moving a reminder, inserting an unseen word or disturbing the main queue.
export function libraryRecommendations(preferences, vocabulary = [], now = Date.now()) {
    if (!preferences.onboardingComplete) return [];
    const shelf = librarySeeds[readingProfile(preferences).id];
    const themes = preferences.preferredGenres.length ? preferences.preferredGenres : genres.map(g => g.id);
    const known = new Map(vocabulary.map(entry => [termKey(entry.french), entry]));
    const columns = themes.map(genre => shelf[genre].map(([french, english]) => {
        const card = known.get(termKey(french));
        return { french, english, genre, status: card ? wordReviewStatus(card, now) : 'new' };
    }).filter(card => card.status !== 'later').sort((a, b) => Number(b.status === 'due') - Number(a.status === 'due')));
    const result = [];
    for (let i = 0; i < 3; i++) {
        for (const column of columns) {
            if (column[i]) result.push(column[i]);
        }
    }
    return result.slice(0, Math.max(3, themes.length));
}
