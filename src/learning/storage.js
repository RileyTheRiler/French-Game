import { validGrowing } from './growth/steps';
import { initialProfile, levels, languages } from './model';
import { firstLabels } from './messages/drafts';
import { responseFormats } from './practiceEvidence';

export const profileKey = lang => 'lingolift.v1.' + lang;
export const activeKey = 'lingolift.language';

export function validProfile(value) {
    const object = obj => obj !== null && typeof obj === 'object' && !Array.isArray(obj);
    const finite = n => Number.isFinite(n) && n >= 0;
    return object(value) && value.version === 1 && levels.includes(value.level) &&
        (value.keepLevel===undefined || typeof value.keepLevel==='boolean') &&
        Number.isInteger(value.highest) && value.highest >= 0 && value.highest <= 6 &&
        Number.isInteger(value.position) && value.position>=0 && value.position<=value.highest &&
        object(value.records) && Object.values(value.records).every(entry =>
            object(entry) && finite(entry.srs?.dueDate) && finite(entry.attempts) && finite(entry.misses) &&
            finite(entry.correct) && finite(entry.streak)) &&
        Array.isArray(value.recent) && value.recent.every(entry => object(entry) && levels.includes(entry.level) ||
            object(entry) && entry.level === 'First words') &&
        (value.messages === undefined || (object(value.messages) &&
            Object.values(value.messages).every(entry => object(entry) &&
                Object.hasOwn(firstLabels, entry.first) && typeof entry.finished === 'boolean'))) &&
        (value.reviewChecks === undefined || (Array.isArray(value.reviewChecks) &&
            value.reviewChecks.every(entry => object(entry) && levels.includes(entry.level) &&
                Object.hasOwn(responseFormats, entry.format) && ['correct','missed','guided','compare'].includes(entry.outcome)))) &&
        validGrowing(value.growing) &&
        (value.picnic===undefined || (object(value.picnic) &&
            ['library','market'].includes(value.picnic.place) && typeof value.picnic.settled==='boolean')) &&
        Array.isArray(value.saved) && object(value.completed) && object(value.journeys) && object(value.visits);
}

export function loadProfile(lang) {
    try {
        const raw = localStorage.getItem(profileKey(lang));
        if (raw === null) return { profile: initialProfile() };
        const profile = JSON.parse(raw);
        if (validProfile(profile)) return { profile };
        throw new Error('Invalid save');
    } catch {
        return { profile: initialProfile(), blocked: true, error: 'Your previous save could not be read. It has been preserved. New progress is temporary.' };
    }
}

export function saveActiveLanguage(lang) {
    if (!Object.hasOwn(languages, lang)) return;
    try { localStorage.setItem(activeKey, lang); } catch { /* Session only. */ }
}

export function activeLanguage() {
    try {
        const lang = localStorage.getItem(activeKey);
        if (Object.hasOwn(languages, lang)) return lang;
    } catch { /* The session remains usable without persistent storage. */ }
    return 'fr';
}
