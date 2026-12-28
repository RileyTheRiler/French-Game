import { withExamples } from '../lessonNotes.js';

// Compile authored examples once. Explanations stay readable as plain text,
// with explicit boundaries where a word can be inspected.
const note = why => withExamples({ why });

export function section(title, text, examples, detail) {
    return { title, rule: note(text), examples, tip: detail && note(detail) };
}
export function gap(goal, text, answer, others, why) {
    return { goal: note(goal), text, answer, options: [answer, ...others], explanation: note(why), model: text.replace('___',answer) };
}
export function task(place, goal, model, translation, why) {
    return { place, goal: note(goal), model, translation, explanation: note(why) };
}

// Build-time voice inventory. Only examples and answers can be played
// aloud. Gapped sentences and quoted terms need word clips, not narration.
export function speechMaterials(lessons) {
    const lines = [], terms = [];
    function extract(...notes) {
        for (const n of notes) if (n?.noteParts) terms.push(...n.noteParts.filter((_, i) => i % 2));
    }
    for (const { sections, quiz, transfer } of lessons) {
        for (const { examples, rule, tip } of sections) {
            lines.push(...examples.map(([phrase]) => phrase));
            extract(rule, tip);
        }
        for (const { text, model, options, goal, explanation } of quiz) {
            lines.push(model);
            terms.push(...options, ...text.split('___'));
            extract(goal, explanation);
        }
        lines.push(transfer.model);
        extract(transfer.goal, transfer.explanation);
    }
    return { lines, terms };
}
