// The original French collection uses independent browser keys. Read each key
// once, keep newer fields from older releases, and never replace an unreadable
// save with the defaults that let a learner keep playing.
export const saveWarning = 'lingolift:collection-storage';
export const isObject = value => value !== null && typeof value === 'object' && !Array.isArray(value);

export function fillMissing(defaults, value) {
    if (value === undefined) return defaults;
    if (defaults === null) return value;
    if (Array.isArray(defaults)) {
        if (Array.isArray(value)) return value;
    } else if (isObject(defaults)) {
        if (isObject(value)) {
            const merged = { ...value };
            for (const [key, fallback] of Object.entries(defaults)) {
                merged[key] = fillMissing(fallback, value[key]);
            }
            return merged;
        }
    } else if (typeof defaults === typeof value && (typeof value !== 'number' || Number.isFinite(value))) {
        return value;
    }
    throw new TypeError('Unexpected collection data');
}

// The former text chat added whole score objects to numeric running
// averages. JSON stored the resulting non-finite values as null. Restore
// only those two legacy fields, leaving the normal save guards intact.
export function restoreChatAverages(value) {
    if (!isObject(value) || !isObject(value.conversationStats)) return value;
    const stats = value.conversationStats;
    if (stats.avgAccuracy !== null && stats.avgFluency !== null) return value;
    const result = { ...stats };
    if (result.avgAccuracy === null) delete result.avgAccuracy;
    if (result.avgFluency === null) delete result.avgFluency;
    return { ...value, conversationStats: result };
}

// A former goals dialog passed an object into the weekly number control.
// JSON persisted the resulting NaN as null. Repair only that known field,
// preserving the rest of the save and the guards on other invalid values.
export function restoreProgress(value) {
    const saved = restoreChatAverages(value);
    if (!isObject(saved)) return saved;
    const result = { ...saved };
    if (isObject(saved.weeklyGoal) && saved.weeklyGoal.sessionsPerWeek === null) {
        result.weeklyGoal = { ...saved.weeklyGoal };
        delete result.weeklyGoal.sessionsPerWeek;
    }
    // The goals dialog and the menu used different keys. Prefer the
    // learner's saved dialog choice, then fall back to the older menu key.
    if (saved.userGoals === undefined || isObject(saved.userGoals)) {
        const target = saved.userGoals?.targetCEFR ?? saved.targetCefr;
        if (typeof target === 'string' && /^[ABC][12]$/.test(target) &&
            (saved.targetCefr === undefined || typeof saved.targetCefr === 'string') &&
            saved.userGoals?.targetCEFR !== null) {
            result.targetCefr = target;
            result.userGoals = { ...saved.userGoals, targetCEFR:target };
        }
    }
    return result;
}

export function legacySlot(key, defaults, { validate, migrate, hydrate, raw = false, removeNull = false } = {}) {
    let previous;
    let blocked = false;
    let initial = defaults;
    try {
        previous = localStorage.getItem(key);
        if (previous !== null) {
            const value = raw ? previous : JSON.parse(previous);
            if (validate && !validate(value)) throw new TypeError('Unreadable collection data');
            initial = fillMissing(defaults, migrate ? migrate(value) : value);
        }
        if (hydrate) initial = hydrate(initial);
    } catch {
        blocked = true;
        initial = defaults;
    }

    function save(value) {
        try {
            const next = removeNull && value === null ? null : raw ? value : JSON.stringify(value);
            if (!blocked && next === previous) return true;
            if (blocked || localStorage.getItem(key) !== previous) throw new Error('Save unavailable or changed');
            if (next === null) localStorage.removeItem(key);
            else localStorage.setItem(key, next);
            previous = next;
            return true;
        } catch {
            window.dispatchEvent(new Event(saveWarning));
            return false;
        }
    }
    return { initial, save };
}

export const validVocabulary = data => Array.isArray(data) && data.every(word =>
    isObject(word) && (typeof word.id === 'string' || Number.isFinite(word.id)) &&
    typeof word.french === 'string' && typeof word.english === 'string' &&
    (word.reviewHistory == null || Array.isArray(word.reviewHistory)) &&
    (word.srs == null || isObject(word.srs)));

export const validDecks = data => Array.isArray(data) && data.every(deck =>
    isObject(deck) && typeof deck.name === 'string' && Array.isArray(deck.wordIds));
