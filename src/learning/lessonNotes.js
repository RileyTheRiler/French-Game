// In authored explanations only, ‹…› marks complete examples in the
// language being studied. This keeps English homographs out of the reader.
// Preserve the original plain-text field for transcripts and accessibility.
export function withExamples(item, field = 'why') {
    const text = item[field];
    if (!text?.includes('‹')) return item;
    const noteParts = text.split(/[‹›]/u);
    return { ...item, [field]:noteParts.join(''), noteParts };
}

// Only for the offline audio build and the course content audit.
export function notePhrases(values) {
    if (typeof values==='string') return [...values.matchAll(/‹([^‹›]+)›/gu)].map(match=>match[1]);
    return values && typeof values==='object' ? Object.values(values).flatMap(notePhrases) : [];
}
