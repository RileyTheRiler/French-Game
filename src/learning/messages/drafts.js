import { checkAnswer, normalize } from '../model.js';

// Track only the first interaction and whether the comparison opened. Do not
// save a learner's words or feed these results to placement or world growth.
export const firstLabels = {
    matched:'First draft matched an example',
    spelling:'First draft differed in spelling',
    compare:'First draft left for comparison',
    guided:'Opened help first'
};

export function rememberDraft(profile, id, first, finished = false) {
    const previous = profile.messages?.[id];
    if (previous && (previous.finished || !finished)) return profile;
    const value = { first: previous?.first ?? first, finished };
    return { ...profile, messages:{...profile.messages,[id]:value} };
}

export function inspectDraft(task, text) {
    const match = checkAnswer(task,text);
    if (match==='correct') return 'matched';
    if (match==='accent') return 'spelling';
    return 'compare';
}

export function sameAsSource(task, text) {
    return normalize(task.earlier)===normalize(text);
}

export function messageStats(profile, units) {
    const rows = units.map(unit=>profile.messages?.[unit.id]).filter(Boolean);
    return {
        finished:rows.filter(row=>row.finished).length,
        guided:rows.filter(row=>row.first==='guided').length,
        matched:rows.filter(row=>row.first==='matched').length,
        spelling:rows.filter(row=>row.first==='spelling').length,
        compare:rows.filter(row=>row.first==='compare').length
    };
}
