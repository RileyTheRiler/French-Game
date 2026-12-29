import { describe, expect, it } from 'vitest';
import early from './firstReports.json';
import later from './laterReports.json';

const ages=['18','24','30'];
describe.each(['fr','es'])('%s · What families reported after the first birthday',lang=>{
    const {reports,items}=later[lang];

    it('uses a separate sample size at each age and the second inventory for every picture',()=>{
        expect(Object.keys(reports)).toEqual(ages);
        expect(Object.values(reports)).toEqual(lang==='fr'?[64,193,82]:[75,126,297]);
        expect(Object.keys(items).sort()).toEqual(Object.keys(early[lang].items).sort());
        expect(new Set(Object.values(items).map(entry=>entry.id)).size).toBe(8);
        expect(items.water.id).toBe(lang==='fr'?305:70);
        for(const [key,entry] of Object.entries(items)) {
            expect(Object.keys(entry.said),key).toEqual(ages);
            for(const age of ages) {
                expect(Number.isInteger(entry.said[age]),key).toBe(true);
                expect(entry.said[age],key).toBeGreaterThanOrEqual(0);
                expect(entry.said[age],key).toBeLessThanOrEqual(reports[age]);
            }
        }
    });
    it('separates entries on a checklist from direct reports of combining words',()=>{
        expect(later[lang]).not.toHaveProperty('grammar');
        if(lang==='fr'){
            expect(later.fr).not.toHaveProperty('combinations');
            expect(items.ball.withJeAt24).toBe(12);
            for(const item of Object.values(items)){
                expect(item.withJeAt24).toBeLessThanOrEqual(Math.min(29,item.withVerb[24]));
                expect(item.withJeAt24).toBeGreaterThanOrEqual(0);
            }
        } else {
            expect(later.es.combinations).toEqual({month:24,reported:79,reports:89});
            expect(later.es.combinations.reports).not.toBe(reports[24]);
        }
    });
});

it('preserves the change in sample behind a smaller share for pelota at 30 months',()=>{
    const {reports,items:{ball:{said}}}=later.es;
    expect(said).toEqual({18:43,24:100,30:224});
    expect(said[30]/reports[30]).toBeLessThan(said[24]/reports[24]);
});
