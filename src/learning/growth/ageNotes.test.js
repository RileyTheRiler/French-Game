import { expect, it } from 'vitest';
import { ageNote } from './ageNotes';
import { moves } from './moves';
import first from './firstReports.json';
import later from './laterReports.json';
import preview from './previewReports.json';

for(const lang of ['fr','es']){
    it(lang+' · locates the story decision or names the sample behind each moment',()=>{
        for(const {id} of moves) {
            const {finding,limit,source}=ageNote(lang,id);
            expect(finding,id).not.toContain('undefined');
            expect(limit.length,id).toBeGreaterThan(27);
            if(source) {
                expect(source).toBe(lang==='fr'?'France French':'Mexican Spanish');
                expect(finding).toMatch(/\d+ of \d+/);
            } else {
                expect(limit).toContain('many ages');
                expect(finding).not.toMatch(/\d/);
            }
        }
        expect(()=>ageNote(lang,'unknown')).toThrow(/age note/);
    });
    it(lang+' · checks report overlap within each sample and keeps the young inventory separate',()=>{
        const {early,items}=preview[lang];
        expect(early.said).toBeLessThanOrEqual(early.understood);
        expect(early.understood).toBeLessThanOrEqual(first[lang].reports);
        expect(early.id).not.toBe(items.dad.id);
        for(const [age,total] of Object.entries(later[lang].reports)){
            for(const entry of Object.values(items)) {
                expect(entry.said[age]).toBeGreaterThanOrEqual(0);
                expect(entry.said[age]).toBeLessThanOrEqual(total);
            }
            const pair=(left,right,field)=>{
                const a=left.said[age], b=right.said[age], n=left[field][age];
                expect(n).toBeGreaterThanOrEqual(Math.max(0,a+b-total));
                expect(n).toBeLessThanOrEqual(Math.min(a,b));
            };
            pair(items.and,items.yesterday,'withYesterday');
            if(lang==='fr') pair(items.why,items.because,'withBecause');
        }
    });
}

it('separates the Spanish why entry from because and does not invent a Spanish conditional count',()=>{
    expect(ageNote('fr','why').finding).toContain('37 of 82');
    const note=ageNote('es','why');
    expect(note.finding).toContain('124 of 297');
    expect(note.limit).toContain('no separate entry');
    expect(preview.es.items.because).toBeUndefined();
    expect(ageNote('es','plans').source).toBeUndefined();
});

it('gives the denominator for each age even when two numerators are identical',()=>{
    expect(ageNote('fr','my-turn').finding).toMatch(/35 of 193.*35 of 82/);
    expect(ageNote('es','my-turn').finding).toMatch(/51 of 126.*167 of 297/);
    expect(ageNote('es','hello').limit).toContain('two forms');
});

it('keeps the two directions distinct even when their understanding counts are equal',()=>{
    for(const id of ['crawl','stand']) {
        expect(ageNote('fr',id).source).toBeUndefined();
        expect(ageNote('es',id).finding).toContain('27 of 89');
    }
    expect(ageNote('es','crawl').finding).toMatch(/“here”.*2 marked/);
    expect(ageNote('es','stand').finding).toMatch(/“up”.*1 marked/);
});
