// Podcast Mode data and utilities
// Generates playlists for audio-only learning sessions

import { vocabularyList } from './vocabulary';

export const PLAYBACK_SPEEDS = [
    { value: 0.75, label: '0.75x' },
    { value: 1.0, label: '1x' },
    { value: 1.25, label: '1.25x' },
    { value: 1.5, label: '1.5x' }
];

export const SESSION_TYPES = {
    VOCABULARY_REVIEW: 'vocabulary_review',
    SENTENCE_PRACTICE: 'sentence_practice',
    MIXED: 'mixed'
};

export const SESSION_TEMPLATES = {
    [SESSION_TYPES.VOCABULARY_REVIEW]: {
        name: 'Vocabulary Review',
        description: 'Listen to vocabulary words with translations',
        icon: '📚',
        itemsPerSession: 20,
        includeExamples: false
    },
    [SESSION_TYPES.SENTENCE_PRACTICE]: {
        name: 'Sentence Practice',
        description: 'Listen to example sentences in context',
        icon: '💬',
        itemsPerSession: 15,
        includeExamples: true
    },
    [SESSION_TYPES.MIXED]: {
        name: 'Mixed Review',
        description: 'Words and sentences for complete immersion',
        icon: '🎧',
        itemsPerSession: 25,
        includeExamples: true
    }
};

/**
 * Generate a podcast playlist based on options
 * @param {Object} options - Playlist generation options
 * @param {string} options.sessionType - Type of session (vocabulary_review, sentence_practice, mixed)
 * @param {string} options.category - Filter by vocabulary category (optional)
 * @param {string} options.cefr - Filter by CEFR level (optional)
 * @returns {Array} French prompts and English translations
 */
export function generatePodcastPlaylist(options = {}) {
    const { sessionType = SESSION_TYPES.MIXED, category = null, cefr = null } = options;

    const template = SESSION_TEMPLATES[sessionType];

    // Filter vocabulary
    let filteredVocab = [...vocabularyList];

    if (category) {
        filteredVocab = filteredVocab.filter((v) => v.category === category);
    }

    if (cefr) {
        filteredVocab = filteredVocab.filter((v) => v.cefr === cefr);
    }

    // The sentence queue contains only phrases, while mixed practice
    // introduces each phrase with its headword.
    const shuffled =
        sessionType === SESSION_TYPES.SENTENCE_PRACTICE
            ? filteredVocab.filter((v) => v.example?.french)
            : filteredVocab;
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    const selected = shuffled.slice(0, template.itemsPerSession);

    // Build playlist
    const playlist = [];

    selected.forEach((vocab) => {
        if (sessionType !== SESSION_TYPES.SENTENCE_PRACTICE)
            playlist.push({
                id: `${vocab.id}-word`,
                type: 'word',
                french: vocab.french,
                english: vocab.english,
                displayText: vocab.french,
                translation: vocab.english,
                ipa: vocab.ipa,
                index: playlist.length
            });

        // Add example if included
        if (template.includeExamples && vocab.example) {
            playlist.push({
                id: `${vocab.id}-example`,
                type: 'example',
                french: vocab.example.french,
                english: vocab.example.english,
                displayText: vocab.example.french,
                translation: vocab.example.english,
                index: playlist.length
            });
        }
    });

    return playlist;
}

export default {
    PLAYBACK_SPEEDS,
    SESSION_TYPES,
    SESSION_TEMPLATES,
    generatePodcastPlaylist
};
