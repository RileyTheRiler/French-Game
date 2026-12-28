import { sceneTrail, visitTurn } from './growth/steps.js';
import { spellingChanges } from './spelling/forms.js';
export { normalize, checkAnswer, spellingChanges } from './spelling/forms.js';
import { distinctEvidence, responseFormat, reviewSchedule, timingOf, unresolved } from './practiceEvidence.js';
export { DAY } from './practiceEvidence.js';

export const languages = {
    fr: { name: 'French', local: 'Français', voice: 'fr-FR', city: 'Bellevue' },
    es: { name: 'Spanish', local: 'Español', voice: 'es-MX', city: 'Villa Sol' }
};

export const stages = [
    { name: 'Baby', level: 'First words', move: 'Crawl', place: 'Home', freedom: 'Crawl to toys and point to familiar things.', skill: 'Recognise first words' },
    { name: 'Toddler', level: 'A1', move: 'Walk', place: 'The bakery', freedom: 'Walk to the bakery with family and ask for things.', skill: 'Make simple requests' },
    { name: 'Child', level: 'A2', move: 'Run', place: 'The market', freedom: 'Run errands at the market and carry deliveries.', skill: 'Handle familiar routines' },
    { name: 'Teen', level: 'B1', move: 'Cycle', place: 'The station', freedom: 'Cycle across town, meet friends and change plans.', skill: 'Explain plans and solve problems' },
    { name: 'Young adult', level: 'B2', move: 'Ride the tram', place: 'The studio', freedom: 'Take the tram, work with a team and debate ideas.', skill: 'Negotiate and justify a view' },
    { name: 'Adult', level: 'C1', move: 'Drive', place: 'City hall', freedom: 'Drive across town and represent your community.', skill: 'Adapt tone and mediate' },
    { name: 'Mentor', level: 'C2', move: 'Explore freely', place: 'The theatre', freedom: 'Travel anywhere, interpret subtle meanings and mentor others.', skill: 'Interpret subtext and nuance' }
];
export const levels = stages.slice(1).map(s => s.level);
export const skills = {
    vocabulary: 'Vocabulary', listening: 'Listening', structure: 'Sentence structure',
    verbs: 'Verb forms', grammar: 'Grammar', reading: 'Reading', interaction: 'Conversation',
    writing: 'Written expression', speaking: 'Speaking'
};
export const modes = {
    mixed: ['Daily mix', 'Practise due items and weak skills together.'],
    review: ['Spaced review', 'Retrieve an answer before you check it.'],
    recall: ['Word recall', 'Type the word from memory.'],
    falling: ['Falling Words', 'Catch a word before it lands.'],
    build: ['Sentence builder', 'Put the phrase in order.'],
    verbs: ['Verb workshop', 'Conjugate in context.'],
    grammar: ['Grammar', 'Choose the form that fits.'],
    listen: ['Listen closely', 'Listen for a detail or intention.'],
    speak: ['Speak aloud', 'Listen, record and compare your voice.'],
    talk: ['Conversation', 'Reply in a two-turn exchange.'],
    story: ['Interactive stories', 'Choose a path and see what happens.'],
    read: ['Reading', 'Find evidence in a short passage.'],
    fix: ['Spot & repair', 'Rewrite the mistake.'],
    everyday: ['Everyday writing', 'Write a practical message.'],
};
export const initialProfile = () => ({
    version: 1, placement: null, level: 'A1', records: {}, recent: [], visits: {}, saved: [],
    journeys: {}, position: 0, highest: 0, completed: {}, sessions: 0
});

export function situationHandled(group = []) {
    if (group.length < 4) return false;
    const kinds = new Set(group.map(record => record.kind));
    // A second fork must not substitute for a missing production task.
    if (group[0].unit?.startsWith('bird-')) return ['read', 'talk', 'build', 'recall'].every(kind => kinds.has(kind));
    return (kinds.has('talk') || kinds.has('story')) &&
        ['build', 'verbs', 'fix', 'everyday', 'recall'].some(kind => kinds.has(kind));
}

export function growth(profile, stage = profile.highest) {
    const entries = Object.values(profile.records);
    if (!stage) {
        const count = entries.filter(r => r.kind === 'point' && r.solved).length;
        return { count, goal: 5, label: 'first words recognised', ready: count >= 5 };
    }
    const { level } = stages[stage];
    const perUnit = {};
    for (const record of entries) {
        if (record.level !== level || !record.solved || !record.unit) continue;
        (perUnit[record.unit] ??= []).push(record);
    }
    const count = Object.values(perUnit).filter(situationHandled).length;
    const goal = stage === 6 ? 4 : 2;
    const trail = sceneTrail(profile,stage);
    const ready = count >= goal && trail.actions === trail.goal;
    return { count, goal, label: 'situations handled', ready, perUnit, trail };
}

function advance(profile) {
    // Practising future bands early must not skip several years at once.
    if (profile.highest >= stages.length - 1 || !growth(profile).ready) return profile;
    const highest = profile.highest + 1;
    return { ...profile, highest, position: highest, level: profile.keepLevel?profile.level:stages[highest].level };
}

export function recordScene(profile,id,index,correct,usedHelp=false) {
    const next = visitTurn(profile,id,index,correct,usedHelp);
    return next === profile || !correct ? next : advance(next);
}

export function place(profile, level, details, now = Date.now()) {
    const stage = Math.max(0, stages.findIndex(s => s.level === level));
    return { ...profile, keepLevel:false, placement: { level: stages[stage].level, details, date: now },
        highest: Math.max(profile.highest, stage), level: stage ? level : 'A1' };
}

// Only independently checked answers update the evidence window. A hint,
// transcript or self-assessment keeps the item in practice without grading it.
export function record(profile, item, result, now = Date.now()) {
    const { id, unit, level, kind, skill } = item;
    const prior = profile.records[id];
    const previous = prior || {
        unit, level, kind, skill, attempts: 0, correct: 0, misses: 0, assisted: 0, streak: 0, lapses: 0
    };
    const independent = !result.assisted && typeof result.correct === 'boolean' && kind !== 'speak';
    const success = independent && result.correct;
    const error = independent && !result.correct;
    const timing = timingOf(prior, now);
    const latest = success ? 'correct' : error ? 'missed' : 'guided';
    const srs = reviewSchedule(prior, latest, now);
    const dueReview = result.review === true && prior?.srs?.dueDate <= now;
    const entry = {
        ...previous, last: now, srs,
        attempts: previous.attempts + Number(independent),
        correct: previous.correct + Number(success),
        assisted: previous.assisted + Number(!independent),
        misses: previous.misses + Number(error),
        streak: success ? previous.streak + 1 : 0,
        lapses: previous.lapses + Number(error && Boolean(previous.streak)),
        solved: Boolean(previous.solved || success),
        revisit: error || (unresolved(prior) && !(success && timing === 'later')),
        latest
    };
    // Keep references to accepted word forms, never a learner's input.
    // These are optional clues for the same unresolved cards as the review list.
    if (!entry.revisit) delete entry.markTargets;
    else if (error && result.match==='accent' && responseFormat(kind)==='written' &&
        typeof result.input==='string' && !item.options) {
        const targets=spellingChanges(item,result.input).map(({word,to})=>({word,to}));
        if (targets.length) entry.markTargets=targets;
    }
    // A quick retry still counts as practice. It cannot replace the first attempt
    // or push other observations out of the window used to choose difficulty.
    const observation = { id, skill, level, correct: success, date: now, timing };
    const recent = independent && timing !== 'repeat'
        ? [observation, ...profile.recent].slice(0, 100) : profile.recent;
    const updated = { ...profile, records: { ...profile.records, [id]: entry }, recent };
    const format = responseFormat(kind);
    if (dueReview && timing === 'later' && format) {
        // Count help and unrecognised writing separately so they do not
        // disappear from the report or get treated as incorrect answers.
        const outcome = result.reason === 'compare' ? 'compare' : latest;
        updated.reviewChecks = [{ level, format, outcome }, ...(profile.reviewChecks ?? [])].slice(0, 100);
    }
    return success ? advance(updated) : updated;
}

export function skillEvidence(profile, level = profile.level) {
    const stats = {};
    for (const item of distinctEvidence(profile, level)) {
        if (!skills[item.skill]) continue;
        const stat = stats[item.skill] ??= { skill: item.skill, attempts: 0, correct: 0 };
        if (stat.attempts >= 12) continue;
        stat.attempts++;
        stat.correct += Number(item.correct);
    }
    return Object.values(stats).map(stat => ({
        ...stat, accuracy: stat.correct / stat.attempts
    })).sort((a, b) => a.accuracy - b.accuracy || b.attempts - a.attempts);
}

export function dueItems(profile, bank, now = Date.now()) {
    return bank.filter(item => profile.records[item.id]?.srs.dueDate <= now)
        .sort((a, b) => profile.records[a.id].srs.dueDate - profile.records[b.id].srs.dueDate);
}

export function needsWork(profile, bank) {
    return bank.filter(item => unresolved(profile.records[item.id])).sort((a, b) => profile.records[b.id].misses - profile.records[a.id].misses);
}

// Increase challenge only after broad, independent retrieval. This changes
// the next mixed session, not the learner's selected course or placement.
export function adapt(profile) {
    const level = profile.level;
    const last = distinctEvidence(profile, level).filter(item => item.skill !== 'speaking').slice(0, 12);
    const accuracy = last.filter(item => item.correct).length / (last.length || 1);
    const current = levels.indexOf(level);
    if (last.length >= 5 && accuracy < 0.5) return { level: levels[Math.max(0, current - 1)], support: true };
    if (last.length >= 9 && accuracy >= 0.85 && new Set(last.map(item => item.skill)).size >= 3) {
        return { level: levels[Math.min(levels.length - 1, current + 1)], stretch: true };
    }
    return { level };
}

export function shuffle(values, random = Math.random) {
    const copy = [...values];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

export function mixedQueue(profile, bank, now = Date.now(), random = Math.random) {
    const { level } = adapt(profile);
    const due = dueItems(profile, bank, now);
    const weak = skillEvidence(profile).find(row => row.accuracy < 0.8)?.skill;
    const candidates = shuffle(bank.filter(item => item.level === level && item.kind !== 'speak' && !item.episode), random);
    const fresh = candidates.filter(item => !profile.records[item.id]);
    const missed = needsWork(profile, bank).filter(item => profile.records[item.id].latest === 'missed');
    const sorted = [...due.slice(0, 3), ...missed.slice(0, 2),
        ...fresh.filter(item => item.skill === weak).slice(0, 2), ...fresh, ...candidates];
    const queue = [];
    const seen = new Set();
    for (let pass = 0; pass < 2; pass++) {
        for (const item of sorted) {
            if (seen.has(item.id)) continue;
            if (!pass && queue.some(previous => previous.skill === item.skill)) continue;
            queue.push(item);
            seen.add(item.id);
            if (queue.length === 8) return queue;
        }
    }
    return queue;
}
