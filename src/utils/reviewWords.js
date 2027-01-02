import { termKey } from './libraryRecommendations';
import { scheduleFirstReview, wordReviewStatus } from './srs';

const nounKey = term => term.replace(/^(?:(?:le|la|les|un|une) |l')/u, '');

// Reuse an existing noun card with its article and gender. Keep accents,
// verb forms and entire expressions distinct. Never match fragments.
export function reviewIndex(vocabulary) {
    const exact = new Map();
    const nouns = new Map();
    for (const card of vocabulary) {
        const key = termKey(card.french);
        if (!exact.has(key)) exact.set(key, card);
        const noun = nounKey(key);
        if (noun && (key !== noun || card.pos === 'noun') && !nouns.has(noun)) nouns.set(noun, card);
    }
    return term => {
        const key = termKey(term);
        return exact.get(key) ?? exact.get(nounKey(key)) ?? nouns.get(nounKey(key));
    };
}

export function reviewState(card, now = Date.now(), includeSnoozed = false) {
    if (!card) return undefined;
    if (card.snoozeUntil > now) return includeSnoozed ? 'snoozed' : undefined;
    const status = wordReviewStatus(card, now);
    return status === 'due' ? 'due' : status === 'later' ? 'active' : undefined;
}

// A multiword gloss such as “il y a · there is” belongs to the whole
// expression. A learner tapping “il” must not get a card saying “il = there is”.
export function readingTerm(word, gloss) {
    const [expression, translation] = (gloss ?? '').split(' · ');
    if (translation && termKey(expression).split(' ').includes(termKey(word))) {
        return { french: expression, english: translation };
    }
    return { french: word, english: gloss };
}

// Read the tapped occurrence, even if the spelling recurs with a different
// meaning in this paragraph. Keep the whole passage for the back of the card.
export function studySentence(word) {
    const { studyContext: text, studyOffset: offset } = word;
    if (typeof text !== 'string' || !Number.isInteger(offset) || offset < 0 || offset >= text.length) return '';
    if (typeof Intl.Segmenter !== 'function') return text;
    return new Intl.Segmenter('fr', { granularity: 'sentence' })
        .segment(text).containing(offset)?.segment.trim() ?? '';
}

const meaning = text => termKey(text).replace(/^(?:the|a|an|to) /u, '');

export function addReviewWord(vocabulary, entry, now, id) {
    const french = entry.french?.trim().normalize('NFC');
    const english = entry.english?.trim();
    if (!french || !english || french.length > 100 || english.length > 150) return vocabulary;
    const existing = reviewIndex(vocabulary)(french);
    const card = existing ?? {
        id, french, english, category: 'imported', level: 1, addedAt: now,
        isCustom: true, successStreak: 0, lapses: 0, reviewHistory: [],
        lastPracticed: 0, pinned: false, snoozeUntil: null
    };
    const next = scheduleFirstReview(card, now);
    if (next === card) return vocabulary;
    // Keep an authored language example separate from the learner's answer.
    if (entry.context) next.studyContext = entry.context.slice(0, 500);
    if (entry.chapterId) next.chapterId = entry.chapterId;
    if (entry.voiceExample) next.voiceExample = true;
    if (entry.chapterId && !entry.voiceExample && next.studyContext) {
        if (Number.isInteger(entry.offset) && entry.offset >= 0 && entry.offset < next.studyContext.length) {
            next.studyOffset = entry.offset;
        }
        // A café can also be the place. Never overwrite the learner's own
        // translation, and never replace it with a model-generated one.
        if (existing && meaning(card.english) !== meaning(english)) next.storyMeaning = english;
    }
    return existing ? vocabulary.map(word => word === existing ? next : word) : [...vocabulary, next];
}
