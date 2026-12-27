import { normalize } from '../../learning/model';

// y is progress along the track, from the top edge to the bottom edge.
// A chip moves by the board height minus its own height. Allow for a
// two-line label and a little space for hints on narrow touch screens.
export function dropSpacing(height = 340, chipHeight = 76) {
    return (100 * (chipHeight + 8)) / Math.max(1, height - chipHeight);
}

export function canSpawn(words, gap, listening) {
    if (!words.length) return true;
    return !listening && words.at(-1).y >= gap;
}

export function nextDrop(pool, active, lastId, random = Math.random) {
    const candidates = pool.filter(
        (w) =>
            !active.some(
                (drop) =>
                    drop.wordId === w.id ||
                    normalize(drop.text) === normalize(w.french) ||
                    normalize(drop.translation) === normalize(w.english)
            )
    );
    const fresh = candidates.filter((w) => w.id !== lastId);
    const choices = fresh.length ? fresh : candidates;
    if (!choices.length) return null;
    return choices[Math.floor(random() * choices.length)];
}

// A word may slow down for a struggling learner. A faster word above it
// must stay behind. If the board shrinks, withhold the overflow offstage.
export function advanceDrops(words, distance, gap, deltaTime = 0) {
    const active = [];
    const missed = [];
    for (const word of words) {
        const accuracy = Math.min(1, Math.max(0, word.categoryAccuracy ?? 0.85));
        const speed = 0.8 + 0.2 * accuracy;
        const relief = word.categoryResponse > 3500 ? 0.85 : 1;
        // A card hidden by a smaller board is waiting its turn. Bring
        // it back at the top even after a long frame or a large resize.
        const waiting = word.y < 0;
        const y = waiting ? 0 : word.y + distance * speed * relief;
        const position = active.length ? Math.min(y, active.at(-1).y - gap) : y;
        if (position > 100) missed.push(word);
        else {
            const next = { ...word, y: position };
            if (waiting && deltaTime > 0) {
                next.spawnedAt += deltaTime;
                next.spawnTime += deltaTime;
            }
            active.push(next);
        }
    }
    return { active, missed };
}
