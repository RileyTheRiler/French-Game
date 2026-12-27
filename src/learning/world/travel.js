// Coordinates are in the same view as the illustrated roads. The path
// geometry is shared with the travelling character.
export const sites = [
    [116, 440],
    [396, 456],
    [673, 426],
    [588, 249],
    [231, 272],
    [155, 101],
    [543, 88]
];
export const roads = [
    'M116 496 C182 460 270 536 396 512',
    'M396 512 C530 487 598 536 673 482',
    'M673 482 C770 410 745 304 588 305',
    'M588 305 C468 306 357 367 231 328',
    'M231 328 C98 287 39 192 155 157',
    'M155 157 C313 114 412 196 543 144'
];

export function visitPlace(profile, index) {
    if (!Number.isInteger(index) || index < 0 || index > profile.highest) return profile;
    return {
        ...profile,
        position: index,
        visits: { ...profile.visits, [index]: (profile.visits[index] || 0) + 1 }
    };
}

export function makeTrip(roads, from, to) {
    if (
        ![from, to].every((index) => Number.isInteger(index) && index >= 0 && index <= roads.length) ||
        from === to
    ) {
        throw new RangeError('Choose two different places on the map');
    }
    const step = from < to ? 1 : -1;
    const pieces = [];
    let total = 0;
    for (let i = from; i !== to; i += step) {
        const path = roads[Math.min(i, i + step)];
        const length = path.getTotalLength();
        pieces.push({ path, length, offset: total });
        total += length;
    }
    return (fraction) => {
        const distance = total * Math.max(0, Math.min(fraction, 1));
        const part = pieces.find((p) => p.offset + p.length >= distance) ?? pieces.at(-1);
        const at = distance - part.offset;
        return part.path.getPointAtLength(step === 1 ? at : part.length - at);
    };
}

export const onMap = (x, y) => ({ left: x / 8 + '%', top: y / 5.8 + '%' });
