import { GRAMMAR_LESSONS } from '../../data/grammarLessons.js';
import { GRAMMAR_DEEP_DIVE } from '../../data/grammarDeepDive.js';
import { spanishLessons } from '../../data/lessons-es.js';

export const lessonBooks = {
    fr: [...GRAMMAR_LESSONS, ...GRAMMAR_DEEP_DIVE],
    es: spanishLessons
};

// The URL describes the function, so switching languages opens the
// corresponding topic even where the target forms differ.
export const topicSlugs = {
    articles: 'articles', etre_avoir: 'identity', ser_estar_tener: 'identity',
    er_verbs: 'present', ar_verbs: 'present', questions: 'questions',
    relative_pronouns: 'relatives', subjunctive_mood: 'subjunctive'
};
