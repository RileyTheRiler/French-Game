// Reading comfort is a preference. It must never affect placement or collection XP.
export const readingLevels = [
    { id: 'A1', label: 'New to reading French', note: 'Familiar words and lots of clues', pace: 'patient', rate: 0.85 },
    { id: 'A2', label: 'Simple stories', note: 'Short sentences about daily life', pace: 'patient', rate: 0.95 },
    { id: 'B1', label: 'Comfortable reader', note: 'Longer scenes with a few new words', pace: 'conversational', rate: 1 },
    { id: 'B2+', label: 'Advanced reader', note: 'Rich details, idioms and subtle clues', pace: 'native', rate: 1.05 }
];

export const genres = [
    { id: 'cafe', label: 'Cozy Café Slice-of-Life', note: 'Regulars, recipes and small surprises' },
    { id: 'mystery', label: 'French Mystery', note: 'Old streets and unexpected clues' },
    { id: 'travel', label: 'Travel & Food', note: 'Local dishes and faraway places' },
    { id: 'fantasy', label: 'Sci-Fi & Fantasy', note: 'Other worlds and impossible journeys' }
];

export const thinkTimes = [
    { id: 'patient', label: 'Patient', silenceMs: 1800 },
    { id: 'conversational', label: 'Conversational', silenceMs: 950 },
    { id: 'native', label: 'Native Pace', silenceMs: 550 }
];

export const libraryKey = 'frenchApp_library_v1';
export const defaultLibrary = {
    readingLevel: null, preferredGenres: [], onboardingComplete: false,
    dismissed: false, thinkTimeOverride: null, updatedAt: 0
};

export function readingProfile(preferences) {
    return readingLevels.find(item => item.id === preferences.readingLevel) ?? readingLevels[0];
}

export function validLibrary(data) {
    if (!data || typeof data !== 'object' || Array.isArray(data)) return false;
    const { readingLevel, preferredGenres, onboardingComplete, dismissed, thinkTimeOverride, updatedAt } = data;
    return (readingLevel === null || readingLevels.some(level => level.id === readingLevel)) &&
        typeof onboardingComplete === 'boolean' && (!onboardingComplete || readingLevel !== null) &&
        (dismissed === undefined || typeof dismissed === 'boolean') &&
        Array.isArray(preferredGenres) && preferredGenres.length <= genres.length &&
        new Set(preferredGenres).size === preferredGenres.length &&
        preferredGenres.every(id => genres.some(g => g.id === id)) &&
        (thinkTimeOverride == null || thinkTimes.some(option => option.id === thinkTimeOverride)) &&
        Number.isSafeInteger(updatedAt) && updatedAt >= 0;
}
