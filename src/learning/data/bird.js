import { birdFrench } from './bird-fr.js';
import { birdSpanish } from './bird-es.js';

const book = { fr:birdFrench, es:birdSpanish };
const chapters = [
    ['A note under the wing', 'Follow Lina’s invitation across town.', 'directions', 'bridge', 'square'],
    ['The missing stall', 'Find the star on the map and uncover a key.', 'market', 'flowers', 'crate'],
    ['The cancelled train', 'Find a way to rehearse with the troupe.', 'train', 'bus', 'video'],
    ['Light and shadow', 'Save the paper theatre before the paper burns.', 'project', 'lamp', 'screen'],
    ['A promise on paper', 'Keep a public commitment honest.', 'press', 'letter', 'people'],
    ['The last line', 'Help a young writer bring the story full circle.', 'mentor', 'quiet', 'voice']
];

export function birdChapters(lang) {
    return book[lang].map((content, i) => {
        const [title, goal, mission, left, right] = chapters[i];
        return { ...content, title, goal, mission, symbols:[left, right] };
    });
}

// An ordered text inventory for local narration, pronunciation QA and coverage.
// Blank completion frames are spoken only after the phrase has been restored.
export function birdLines(lang) {
    return book[lang].flatMap(({ opening, routes, build, echo, close, recap }) => [
        opening[0], build[1], echo[2], echo[0].replace('___', echo[2]), close, ...recap,
        ...routes.flatMap(({ action, reply, result, memory, next }) => [
            action, reply[0], ...reply.slice(2,5), result, memory, next
        ])
    ]);
}
