import { expect, it } from 'vitest';
import { advanceDrops, canSpawn, dropSpacing, nextDrop } from './dropPhysics';

const item = (id, y, categoryAccuracy = 1, categoryResponse = 4000) => ({
    id,
    y,
    categoryAccuracy,
    categoryResponse
});

it.each([160, 260, 480, 830])('keeps all visible cards separated in %i px of falling space', (height) => {
    const gap = dropSpacing(height);
    let active = [];
    const missed = [];
    let next = 1;
    for (let frame = 0; frame < 300; frame++) {
        if (frame % 2 === 0 && canSpawn(active, gap, false))
            active.push(item(next++, 0, next % 2, (1000 * next) % 5000));
        const result = advanceDrops(active, 1.5, gap);
        active = result.active;
        missed.push(...result.missed);
        for (let i = 1; i < active.length; i++) {
            const distance = ((active[i - 1].y - active[i].y) * (height - 76)) / 100;
            expect(distance).toBeGreaterThan(83.9);
        }
    }
    expect(missed.length).toBeGreaterThan(0);
    expect(new Set(missed.concat(active).map((x) => x.id)).size).toBe(next - 1);
});

it('isolates a spoken prompt and avoids duplicate meanings, forms and rapid repetition', () => {
    const active = [{ wordId: 'abc', text: "l'eau", translation: 'water', y: 99 }];
    expect(canSpawn(active, 30, true)).toBe(false);
    expect(canSpawn(active, 30, false)).toBe(true);
    const pool = [
        { id: 'same', french: 'L’eau', english: 'the water' },
        { id: 'homophone', french: 'eau', english: 'Water' },
        { id: 'xyz', french: 'pain', english: 'bread' },
        { id: 'fresh', french: 'pomme', english: 'apple' }
    ];
    expect(nextDrop(pool.slice(0, 2), active)).toBeNull();
    expect(nextDrop(pool, active, 'xyz', () => 0)).toEqual(pool[3]);
    expect(nextDrop(pool.slice(0, 3), active, 'xyz')).toEqual(pool[2]);
});

it('moves a trailing word offstage during a resize instead of covering the other word', () => {
    const { active, missed } = advanceDrops([item(1, 55), item(2, 35)], 1, dropSpacing(150));
    expect(active[1].y).toBeLessThan(0);
    expect(missed).toHaveLength(0);
    expect(advanceDrops(active, 60, dropSpacing(150)).missed.map((w) => w.id)).toEqual([1]);
});

it('gives weaker categories more time than fluent ones at the same game pace', () => {
    const moved = (accuracy, response) => advanceDrops([item(1, 0, accuracy, response)], 50, 30).active[0].y;
    expect(moved(0.1, 900)).toBeLessThan(moved(1, 900));
    expect(moved(0.1, 6000)).toBeLessThan(moved(0.1, 900));
});

it('brings a waiting card back immediately and excludes its time behind the keyboard', () => {
    const hidden = { ...item(2, -210), spawnedAt: 5400, spawnTime: 5400 };
    const { active, missed } = advanceDrops([item(1, 92), hidden], 400, dropSpacing(126), 54000);
    expect(missed.map((w) => w.id)).toEqual([1]);
    expect(active).toEqual([{ ...hidden, y: 0, spawnedAt: 59400, spawnTime: 59400 }]);
});
