import { practised } from '../utils/analytics.js';
import { CATEGORIES } from '../data/vocabulary.js';

export const topicName = id => Object.hasOwn(CATEGORIES,id) ? CATEGORIES[id].name : id;

// Original French collection. These are counts of recorded responses across
// Falling Words and self-rated flashcards. They cannot establish a CEFR level.
// Thresholds only pick topics to suggest in the collection.
const MIN_ATTEMPTS = 5;

export function computeSkillProfile({ categoryStats = {} }, vocabulary, now = Date.now()) {
    const topics = Object.entries(categoryStats)
        .filter(([,row])=>Number.isSafeInteger(row?.attempts) && row.attempts>0 &&
            Number.isSafeInteger(row.correct) && row.correct>=0 && row.correct<=row.attempts)
        .map(([category,{attempts,correct}])=>({category,attempts,correct,rate:correct/attempts}))
        .sort((a,b)=>a.rate-b.rate || b.attempts-a.attempts);
    const sampled = topics.filter(row=>row.attempts>=MIN_ATTEMPTS);
    return {
        topics,
        weakAreas:sampled.filter(row=>row.rate<0.6).map(row=>row.category),
        strongAreas:sampled.filter(row=>row.rate>=0.8).map(row=>row.category),
        totalWordsStudied:vocabulary.filter(word=>practised(word,now)).length,
        totalWords:vocabulary.length,
        attempts:topics.reduce((total,row)=>total+row.attempts,0),
        correct:topics.reduce((total,row)=>total+row.correct,0)
    };
}

// Always honour snoozes. Use due dates and prior difficulty to decide which
// words to revisit. XP, speed, time played and inferred styles play no role.
export function getPersonalizedQueue(profile, words, limit = 20, now = Date.now()) {
    function priority(word) {
        const tried = practised(word, now);
        const due = word.nextReview ?? word.srs?.dueDate ?? 0;
        if (tried && due<=now) return 0;
        if (!tried) return 1;
        return 2;
    }
    const weak = new Set(profile.weakAreas);
    return words.filter(word=>!(word.snoozeUntil>now)).map(word=>({
        word,
        priority: priority(word),
        focus: weak.has(word.category || 'General'),
        misses: word.lapses || 0
    })).sort((a,b)=>a.priority-b.priority || b.focus-a.focus || b.misses-a.misses ||
        (a.word.lastPracticed||0)-(b.word.lastPracticed||0))
        .slice(0,limit).map(entry=>entry.word);
}

export function generateInsights(profile) {
    const suggestions = [];
    if (!profile.totalWordsStudied) {
        suggestions.push({ title:'Try a word', message:'Think of the meaning before turning over a flashcard. Mark it for another try if you needed the answer.' });
    }
    if (profile.weakAreas.length) {
        suggestions.push({ title:'Try a smaller set', message:'Choose a topic below to review just those words. Say each one in a short sentence before you check.' });
    }
    if (profile.strongAreas.length) {
        suggestions.push({ title:'Change the task', message:'Try writing a request using a familiar word, then change who you are asking or what you need.' });
    }
    if (profile.totalWordsStudied>0) {
        suggestions.push({ title:'Check again later', message:'When a word comes due, try it without revealing the translation. A second try right away can be easier.' });
    }
    return suggestions;
}
