/**
 * Spaced Repetition System (SRS) Logic
 * SM-2-style reminders with a history-based interval adjustment.
 */

export const INITIAL_EF = 2.5;
const DAY_MS = 24 * 60 * 60 * 1000;
const clampGrade = (grade) => Math.max(0, Math.min(5, grade));

// Distinguish exposure from practice. Seeing a word on screen produces
// lastSeen, but only an attempt or a previous schedule creates a review.
export function wordReviewStatus(word, now = Date.now()) {
    const due = word.nextReview ?? word.srs?.dueDate ?? 0;
    if (due > now || word.snoozeUntil > now) return 'later';
    return due > 0 || word.reviewHistory?.length || word.lastPracticed > 0 || word.srs?.repetition > 0
        ? 'due' : 'new';
}

/**
 * Heuristic adjustment of the next reminder from recent recorded practice.
 * @param {object} wordData - Full word data including history
 * @returns {number} Multiplier for interval (0.5-1.5)
 */
export const getAdaptiveLearningRate = (wordData) => {
    const history = (wordData?.reviewHistory || []).filter(entry => entry.early !== true);
    if (history.length < 3) return 1.0;

    // Look at recent performance
    const recent = history.slice(0, 5);
    const recentCorrect = recent.filter(h => h.correct).length;
    const recentRatio = recentCorrect / recent.length;

    // Check for "lapse" patterns (consecutive failures)
    const lapses = wordData?.lapses || 0;
    const lapsePenalty = Math.max(0.7, 1 - (lapses * 0.05));

    const adaptiveRate = (0.5 + recentRatio * 0.5) * lapsePenalty;
    return Math.max(0.5, Math.min(1.5, adaptiveRate));
};

/**
 * Calculates the next review schedule for a card.
 * Enhanced with adaptive interval adjustment.
 *
 * @param {object} previousState - The previous state of the card.
 * @param {number} previousState.interval - Current interval in days.
 * @param {number} previousState.repetition - Number of consecutive correct answers.
 * @param {number} previousState.ef - Ease Factor.
 * @param {number} grade - Performance grade (0-5).
 * @param {object} options - Optional settings
 * @param {number} options.adaptiveRate - Adaptive learning rate multiplier
 * @param {number} options.now - Reference timestamp in milliseconds
 * @returns {object} The new state { interval, repetition, ef, dueDate }.
 */
export const calculateNextReview = (previousState, grade, options = {}) => {
    grade = clampGrade(grade);
    let { interval, repetition, ef } = previousState || { interval: 0, repetition: 0, ef: INITIAL_EF };
    const { adaptiveRate = 1.0 } = options;

    if (grade >= 3) {
        if (repetition === 0) {
            interval = 1;
        } else if (repetition === 1) {
            interval = 6;
        } else {
            interval = Math.round(interval * ef * adaptiveRate);
        }
        repetition += 1;
    } else {
        repetition = 0;
        interval = 1;
    }

    // Update Ease Factor
    // Formula: EF' = EF + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02))
    ef = ef + (0.1 - (5 - grade) * (0.08 + (5 - grade) * 0.02));
    if (ef < 1.3) ef = 1.3;

    return {
        interval,
        repetition,
        ef,
        dueDate: (options.now ?? Date.now()) + interval * DAY_MS
    };
};

// A successful early practice attempt is useful, but cannot lengthen the
// interval. If an earlier practice fell just before the scheduled review,
// give the learner a full day to try again at the same step.
export function holdSuccessfulReview(state, lastPractice, now) {
    if (state?.dueDate > now) return state;
    if (state?.repetition > 0 && Number.isFinite(lastPractice) && now - lastPractice < DAY_MS) {
        return { ...state, dueDate: now + DAY_MS };
    }
    return null;
}

/**
 * Helper to get initial state for a new word
 */
export const getInitialState = () => ({
    interval: 0,
    repetition: 0,
    ef: INITIAL_EF,
    dueDate: 0 // Ready immediately
});

// Saving a word requests the first retrieval. No grade or success is implied.
// Repeated saves cannot bring a later card forward or cancel a snooze.
export function scheduleFirstReview(word, now = Date.now()) {
    if (wordReviewStatus(word, now) !== 'new') return word;
    const due = Math.max(1, now);
    return {
        ...word,
        srs: { ...getInitialState(), ...word.srs, dueDate: due },
        nextReview: due,
        lastSeen: word.lastSeen || due,
        updatedAt: due
    };
}

/**
 * Normalize a user-facing response (boolean/string/number) into a SM-2 grade.
 * Allows callers to pass semantic labels instead of raw integers.
 */
export const normalizeGrade = (grade) => {
    if (typeof grade === 'number') return clampGrade(grade);
    if (typeof grade === 'boolean') return grade ? 4 : 1;
    if (typeof grade === 'string') {
        switch (grade.toLowerCase()) {
            case 'easy':
                return 5;
            case 'good':
                return 4;
            case 'hard':
                return 3;
            case 'again':
            case 'fail':
            case 'forgot':
                return 1;
            default:
                return 0;
        }
    }
    return 0;
};

export const isPassingGrade = (grade) => normalizeGrade(grade) >= 3;

// Oldest due reviews first. Preserve a caller's existing order (including
// recurring mistakes) among equally due or as-yet untried words.
export function sortByReviewPriority(words, now = Date.now()) {
    const rank = { due:0, new:1, later:2 };
    return [...words].sort((a,b)=>{
        const status = wordReviewStatus(a,now);
        const difference = rank[status] - rank[wordReviewStatus(b,now)];
        if (difference || status !== 'due') return difference;
        return (a.nextReview ?? a.srs?.dueDate ?? 0) - (b.nextReview ?? b.srs?.dueDate ?? 0);
    });
}

// =============================================================================
// CONCEPT SRS - Schedule grammar concepts for practice
// =============================================================================

/**
 * Concept types that can be tracked
 */
export const CONCEPT_TYPES = {
    // Gender & Articles
    GENDER_AGREEMENT: 'gender_agreement',
    ARTICLE_USAGE: 'article_usage',

    // Verb Conjugation
    VERB_PRESENT: 'verb_conjugation_present',
    VERB_PAST: 'verb_conjugation_past',
    VERB_FUTURE: 'verb_conjugation_future',
    VERB_CONDITIONAL: 'verb_conjugation_conditional',
    VERB_SUBJUNCTIVE: 'verb_conjugation_subjunctive',

    // Sentence Structure
    NEGATION: 'negation',
    QUESTION_FORMATION: 'question_formation',
    WORD_ORDER: 'word_order',

    // Adjectives & Agreement
    ADJECTIVE_AGREEMENT: 'adjective_agreement',
    ADJECTIVE_PLACEMENT: 'adjective_placement',

    // Expressions
    AVOIR_EXPRESSIONS: 'avoir_expressions',
    ETRE_EXPRESSIONS: 'etre_expressions',
    POLITENESS: 'politeness',

    // Advanced
    PRONOUNS: 'pronouns',
    PREPOSITIONS: 'prepositions',
    PARTITIVE: 'partitive_articles'
};

/**
 * Human-readable labels for concepts
 */
export const CONCEPT_LABELS = {
    [CONCEPT_TYPES.GENDER_AGREEMENT]: 'Gender Agreement (le/la)',
    [CONCEPT_TYPES.ARTICLE_USAGE]: 'Article Usage',
    [CONCEPT_TYPES.VERB_PRESENT]: 'Present Tense Verbs',
    [CONCEPT_TYPES.VERB_PAST]: 'Past Tense (Passé Composé)',
    [CONCEPT_TYPES.VERB_FUTURE]: 'Future Tense',
    [CONCEPT_TYPES.VERB_CONDITIONAL]: 'Conditional Tense',
    [CONCEPT_TYPES.VERB_SUBJUNCTIVE]: 'Subjunctive Mood',
    [CONCEPT_TYPES.NEGATION]: 'Negation (ne...pas)',
    [CONCEPT_TYPES.QUESTION_FORMATION]: 'Question Formation',
    [CONCEPT_TYPES.WORD_ORDER]: 'Word Order',
    [CONCEPT_TYPES.ADJECTIVE_AGREEMENT]: 'Adjective Agreement',
    [CONCEPT_TYPES.ADJECTIVE_PLACEMENT]: 'Adjective Placement (BANGS)',
    [CONCEPT_TYPES.AVOIR_EXPRESSIONS]: 'Avoir Expressions',
    [CONCEPT_TYPES.ETRE_EXPRESSIONS]: 'Être Expressions',
    [CONCEPT_TYPES.POLITENESS]: 'Polite Forms',
    [CONCEPT_TYPES.PRONOUNS]: 'Pronouns',
    [CONCEPT_TYPES.PREPOSITIONS]: 'Prepositions',
    [CONCEPT_TYPES.PARTITIVE]: 'Partitive Articles (du/de la)'
};

/**
 * Get initial state for a new concept
 */
export const getConceptInitialState = () => ({
    interval: 0,
    repetition: 0,
    ef: INITIAL_EF,
    dueDate: 0,
    attempts: 0,
    correct: 0,
    lastPracticed: null
});

/**
 * Calculate next review for a concept (uses same algo as words but with tweaks)
 * @param {object} previousState - The previous concept state
 * @param {number} grade - Performance grade (0-5)
 * @param {object} options - Optional settings
 * @returns {object} The new state
 */
export function calculateConceptNextReview(previousState, grade, options = {}) {
    const previous = { ...getConceptInitialState(), ...previousState };
    const now = options.now ?? Date.now();
    const correct = isPassingGrade(grade);
    const held = correct && holdSuccessfulReview(previous,previous.lastPracticed,now);
    const state = {
        ...previous,
        attempts:previous.attempts+1,
        correct:previous.correct+Number(correct),
        lastPracticed:now
    };
    if (held) return { ...state, dueDate:held.dueDate };
    const scheduled = calculateNextReview(previous, grade, { now });
    // Preserve the shorter reminders used for the French concept queue.
    const interval = correct ? ([1,3,7][previous.repetition] ??
        Math.max(1,Math.round(previous.interval * previous.ef * 0.9))) : 1;
    return { ...state, ...scheduled, interval, dueDate:now+interval*DAY_MS };
}

// This is a practice selection rule. Only use dated reminders and actual
// attempts. Preserve older fields during saves without interpreting the
// former masteryLevel bonus as a measurement.
export function getWeakConcepts(concepts = {}, now = Date.now()) {
    const rows = [];
    for (const [conceptId,state] of Object.entries(concepts)) {
        if (!state || !(state.attempts >= 3) || !Number.isFinite(state.correct)) continue;
        const isOverdue = state.dueDate > 0 && state.dueDate <= now;
        const misses = state.attempts-state.correct;
        if (isOverdue || misses>=2) {
            rows.push({conceptId,label:CONCEPT_LABELS[conceptId] || conceptId, state, misses, isOverdue});
        }
    }
    return rows.sort((a,b)=>Number(b.isOverdue)-Number(a.isOverdue) || b.misses-a.misses ||
        a.state.dueDate-b.state.dueDate);
}

/**
 * Map a grammar rule ID to a concept type
 * @param {string} ruleId - The grammar rule ID from grammarTips.js
 * @returns {string} The corresponding CONCEPT_TYPE
 */
export const ruleToConceptType = (ruleId) => {
    const mapping = {
        'gender_article_mismatch': CONCEPT_TYPES.GENDER_AGREEMENT,
        'age_avoir_not_etre': CONCEPT_TYPES.AVOIR_EXPRESSIONS,
        'politeness_vouloir': CONCEPT_TYPES.POLITENESS,
        'negation_structure': CONCEPT_TYPES.NEGATION,
        'adjective_agreement': CONCEPT_TYPES.ADJECTIVE_AGREEMENT,
        'adjective_placement': CONCEPT_TYPES.ADJECTIVE_PLACEMENT,
        'question_inversion': CONCEPT_TYPES.QUESTION_FORMATION
    };

    return mapping[ruleId] || ruleId;
};

