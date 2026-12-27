import { distinctEvidence } from './practiceEvidence.js';
import { reread } from './data/reread.js';

export const readingLabels = {
    detail:'Find a detail',
    combine:'Connect details',
    apply:'Apply the information',
    infer:'Read between the lines',
    story:'Follow a story',
    other:'Earlier reading tasks'
};

export function readingFocus(item) {
    if (item?.skill!=='reading' || item.isCheck) return undefined;
    if (item.kind==='story' || item.episode) return 'story';
    return reread[item.unit]?.primary;
}

export function readingBreakdown(profile, course) {
    // Match the exact set of cards used in the Reading row of skillEvidence.
    const rows = new Map();
    const readings = distinctEvidence(profile, profile.level)
        .filter(item => item.skill === 'reading').slice(0, 12);
    for (const item of readings) {
        const focus = readingFocus(course.index[item.id]) ?? 'other';
        const row = rows.get(focus) ?? { focus, attempts:0, correct:0 };
        row.attempts++;
        row.correct += Number(item.correct);
        rows.set(focus,row);
    }
    return Object.keys(readingLabels).map(key=>rows.get(key)).filter(Boolean);
}
