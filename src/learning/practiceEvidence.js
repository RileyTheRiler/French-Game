import { calculateNextReview, getInitialState } from '../utils/srs.js';

export const DAY = 24 * 60 * 60 * 1000;
const MINUTE = 60 * 1000;

// These are descriptions of responses in this game. Choosing a meaning,
// assembling tiles and supplying missing text put different demands on memory.
export const responseFormats = {
    choice: 'Chose an answer',
    tiles: 'Arranged words',
    written: 'Typed an answer'
};
export function responseFormat(kind) {
    if (kind === 'build') return 'tiles';
    if (['everyday', 'verbs', 'recall', 'fix'].includes(kind)) return 'written';
    if (['read', 'listen', 'talk', 'grammar', 'story', 'point'].includes(kind)) return 'choice';
    return null;
}

export function timingOf(previous, now) {
    if (!previous) return 'first';
    return Number.isFinite(previous.last) && now - previous.last >= DAY ? 'later' : 'repeat';
}

// A due date is a reminder, not a prediction of the chance of remembering.
// Help carries no grade. An optional early retry cannot skip a scheduled check.
export function reviewSchedule(previous, outcome, now) {
    const state = previous?.srs;
    const pending = state?.dueDate > now;
    if (outcome === 'guided') {
        const reminder = now + 30 * MINUTE;
        return { ...(state ?? getInitialState()), dueDate: pending ? Math.min(state.dueDate, reminder) : reminder };
    }
    if (outcome === 'missed') {
        const reset = calculateNextReview(state, 1, { now });
        return { ...reset, dueDate: now + 10 * MINUTE };
    }
    if (pending) return state;
    // A card can become due just after a learner revisits it. Keep the current
    // step until there is an opportunity to retrieve it after a full day.
    if (state?.repetition > 0 && timingOf(previous, now) !== 'later') {
        return { ...state, dueDate: now + DAY };
    }
    return calculateNextReview(state, 4, { now });
}

export function unresolved(entry) {
    if (!entry || !entry.misses) return false;
    // Preserve the status of older cards. Never invent past delayed results.
    return entry.revisit ?? entry.streak < 2;
}

export function distinctEvidence(profile, level) {
    const seen = new Set();
    return profile.recent.filter(item => {
        if (item.level !== level || item.timing === 'repeat' || seen.has(item.id)) return false;
        seen.add(item.id);
        return true;
    });
}

// Only an actual due review with a recorded 24-hour gap enters this view.
// The same words can still occur elsewhere. This is a check on a particular
// exercise, not evidence that the underlying skill has been mastered.
export function laterReviews(profile, level = profile.level) {
    const rows = new Map();
    for (const item of profile.reviewChecks ?? []) {
        if (item.level !== level || !Object.hasOwn(responseFormats, item.format)) continue;
        const row = rows.get(item.format) ?? { format: item.format, correct: 0, missed: 0, guided: 0, compare: 0 };
        row[item.outcome]++;
        rows.set(item.format, row);
    }
    return Object.keys(responseFormats).map(format => rows.get(format)).filter(Boolean);
}
