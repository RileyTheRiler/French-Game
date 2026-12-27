// Count saved activity in the original French collection. Old cards do not
// identify how a learner answered, and self-ratings are not test results.
const DAY = 24 * 60 * 60 * 1000;

export function localDateKey(date) {
    return [date.getFullYear(), date.getMonth() + 1, date.getDate()]
        .map(n => String(n).padStart(2, '0')).join('-');
}

export function validAttempt(time, now = Date.now()) {
    return Number.isFinite(time) && time > 0 && time <= now;
}

export function reviewHistory(word, now = Date.now()) {
    if (!Array.isArray(word.reviewHistory)) return [];
    return word.reviewHistory.filter(entry => validAttempt(entry?.timestamp, now))
        .sort((a,b) => a.timestamp - b.timestamp);
}

export function practised(word, now = Date.now()) {
    return validAttempt(word.lastPracticed,now) || reviewHistory(word,now).length > 0;
}

export const attemptLabels = {
    self: 'Self-rated cards',
    choice: 'Answer choices',
    context: 'Sentence completions',
    game: 'Falling Words',
    other: 'Other or older entries'
};

export function collectionActivity(vocabulary, categories, now = Date.now()) {
    const dates = new Map();
    const groups = new Map();
    const formats = {};
    let touched = 0;
    let returned = 0;
    let attempts = 0;
    for (const word of vocabulary) {
        const entries = reviewHistory(word,now);
        const tried = validAttempt(word.lastPracticed,now) || entries.length > 0;
        const subject = Object.hasOwn(categories,word.category) ? categories[word.category].name : 'Imported';
        const group = groups.get(subject) ?? { subject, total:0, tried:0 };
        group.total++;
        if (tried) {
            group.tried++;
            touched++;
        }
        groups.set(subject,group);
        // Only consecutive dated events for this word can establish a gap.
        if (entries.some((entry,i) => i>0 && entry.timestamp-entries[i-1].timestamp >= DAY)) returned++;
        for (const entry of entries) {
            const date = localDateKey(new Date(entry.timestamp));
            dates.set(date,(dates.get(date) ?? 0)+1);
            const format = Object.hasOwn(attemptLabels,entry.format) ? entry.format : 'other';
            formats[format] = (formats[format] ?? 0) + 1;
            attempts++;
        }
    }
    const topics = [...groups.values()].map(group => ({
        ...group, percentage: Math.round(group.tried / group.total * 100)
    }));
    return { touched, returned, attempts, dates, formats, topics, total:vocabulary.length };
}

// The current week must include today. Local calendar boundaries keep
// late-night practice on the same day as the learner's device.
export function practiceCalendar(dates, now = Date.now()) {
    const today = new Date(now);
    const date = new Date(today.getFullYear(), today.getMonth(), today.getDate(), 12);
    date.setDate(date.getDate() - today.getDay() - 51*7);
    return Array.from({length:52}, (_,week) =>
        Array.from({length:week===51 ? today.getDay()+1 : 7}, () => {
            const key = localDateKey(date);
            const count = dates.get(key) ?? 0;
            date.setDate(date.getDate()+1);
            return { date:key, count, intensity: [0,5,15,30].filter(threshold=>count>threshold).length };
        }));
}
