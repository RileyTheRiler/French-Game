import { describe, expect, it } from 'vitest';
import { playroomWords } from '../data/first';
import samples from './firstReports.json';

describe.each(['fr','es'])('%s · Wordbank snapshots',lang=>{
    const {items,reports}=samples[lang];
    const pictures=playroomWords(lang);
    it('matches each picture to one noun and keeps the two flags on the same scale',()=>{
        expect(reports).toBe(lang==='fr'?99:89);
        expect(Object.keys(items).sort()).toEqual(pictures.map(p=>p.object).sort());
        expect(new Set(Object.values(items).map(i=>i.id)).size).toBe(8);
        for (const {object,answer} of pictures) {
            const {word,understood,said}=items[object];
            expect(answer.replace(/^(?:le |la |el |l’)/,''),object).toBe(word);
            expect([understood,said].every(Number.isInteger)).toBe(true);
            expect(understood).toBeLessThanOrEqual(reports);
            expect(said).toBeGreaterThanOrEqual(0);
            expect(said).toBeLessThanOrEqual(understood);
        }
    });
    it('starts the playroom with the five nouns more often marked as understood in this sample',()=>{
        const byFrequency=Object.keys(items).sort((a,b)=>items[b].understood-items[a].understood);
        expect(pictures.slice(0,5).map(w=>w.object).sort()).toEqual(byFrequency.slice(0,5).sort());
    });
});
