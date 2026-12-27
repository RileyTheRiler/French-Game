import { describe, it, expect } from 'vitest';
import { initialProfile, stages } from '../model';
import { validProfile } from '../storage';
import { signs } from '../data/signs';
import { makeTrip, onMap, roads, sites, visitPlace } from './travel';

describe('Town map', () => {
    it('joins every home or destination to its own sign, stage and road', () => {
        expect(sites).toHaveLength(stages.length);
        expect(roads).toHaveLength(stages.length - 1);
        for (const language of Object.values(signs)) expect(language).toHaveLength(sites.length);
        const anchor = ([x, y]) => x + ' ' + (y + 56);
        roads.forEach((path, i) => {
            expect(path.startsWith('M' + anchor(sites[i]) + ' ')).toBe(true);
            expect(path.endsWith(' ' + anchor(sites[i + 1]))).toBe(true);
        });
        expect(onMap(400, 290)).toEqual({ left: '50%', top: '50%' });
    });

    it('never opens a locked place or accepts an invalid position', () => {
        const teen = { ...initialProfile(), highest: 3, position: 1, level: 'B1' };
        for (const position of [4, 9, 1.5, -1, '1', null, undefined]) {
            expect(visitPlace(teen, position)).toBe(teen);
            expect(validProfile({ ...teen, position })).toBe(false);
        }
        const home = visitPlace(teen, 0);
        expect(validProfile(home)).toBe(true);
        expect(home).toEqual({ ...teen, position: 0, visits: { 0: 1 } });
        expect(visitPlace(visitPlace(home, 3), 0).visits).toEqual({ 0: 2, 3: 1 });
        expect(teen.visits).toEqual({});
    });

    it('uses path lengths to move continuously through turns and in reverse', () => {
        const paths = [20, 30, 60].map((length, road) => ({
            getTotalLength: () => length,
            getPointAtLength: (offset) => [road, Math.round(offset)]
        }));
        expect(() => makeTrip(paths, 2, 2)).toThrow(RangeError);
        expect(() => makeTrip(paths, 2, 1.5)).toThrow(RangeError);
        const forward = makeTrip(paths, 1, 3);
        const backward = makeTrip(paths, 3, 1);
        expect(forward(-0.5)).toEqual([1, 0]);
        expect(forward(0.5)).toEqual([2, 15]);
        expect(forward(1.5)).toEqual([2, 60]);
        expect(backward(0)).toEqual([2, 60]);
        expect(backward(0.5)).toEqual(forward(0.5));
        expect(backward(1)).toEqual([1, 0]);
    });
});
