import { describe, expect, it } from 'vitest';
import english from '../locales/en.json';
import french from '../locales/fr.json';
import { activities, buildActivityIndex, findActivities } from './collectionActivities';

const index = buildActivityIndex(english.menu.items, french.menu.items);
const ids = query => findActivities(index, query).map(item => item.id);

describe('French collection directory', () => {
    it('keeps every activity reachable using either menu language', () => {
        expect(activities).toHaveLength(39);
        const paths = new Set(activities.map(row => row.path));
        expect(paths.size).toBe(activities.length);
        expect(ids('  ')).toEqual(activities.map(row => row.id));
        for (const labels of [english.menu.items, french.menu.items]) {
            expect(Object.keys(labels).sort()).toEqual(ids('').sort());
            for (const [id, { title, desc }] of Object.entries(labels)) {
                expect(title.trim()).toBeTruthy();
                expect(desc.trim()).toBeTruthy();
                expect(ids(title)[0], title).toBe(id);
            }
        }
    });

    it('can find a title, a skill or multiple words from different languages', () => {
        expect(ids('   la  dictee  ')[0]).toBe('dictation');
        expect(ids('DICTE\u0301E')).toEqual(['dictation']);
        expect(ids('Quebec')).toContain('dialect_tours');
        expect(ids('prononciation')[0]).toBe('pronunciation');
        expect(ids('pronunciation')[0]).toBe('pronunciation');
        expect(ids('listening orthographe')).toEqual(['dictation']);
        expect(ids('Lina photos')).toEqual(['culture_quest']);
        expect(ids('travail medical')).toEqual(['professional_suite']);
        expect(ids('les mots tombent')).toContain('falling_words');
    });

    it('leaves the original order alone when clearing an empty or a ranked result', () => {
        const original = ids('');
        for (const input of ['unlisted activity', '*.[', '東京']) expect(ids(input)).toEqual([]);
        expect(ids('phrase')[0]).toBe('sentence_builder');
        expect(ids('')).toEqual(original);
    });
});
