import { describe, expect, it } from 'vitest';
import { courses, placementCards } from './course';
import { initialProfile, skillEvidence, record, levels, DAY } from './model';
import { reread } from './data/reread';
import { readingFocus, readingLabels, readingBreakdown } from './reading';

for (const [lang,course] of Object.entries(courses)) {
    describe(lang+' reading',()=>{
        it('offers another purpose, a new question and a verbatim clue for every mission passage',()=>{
            const tasks = course.bank.filter(item=>item.kind==='read');
            expect(tasks).toHaveLength(24);
            expect(tasks.map(item=>item.unit)).toEqual(Object.keys(reread));
            for (const item of tasks) {
                const task = reread[item.unit];
                expect(readingFocus(item)).toBe(task.primary);
                expect(task.primary).not.toBe(task.follow);
                expect(readingLabels[task.primary]).toBeTruthy();
                expect(readingLabels[task.follow]).toBeTruthy();
                expect(task.question).not.toEqual(item.prompt);
                expect(task.answer).not.toEqual(item.answer);
                expect(new Set([task.answer,...task.other]).size).toBe(3);
                expect(task[lang].length).toBeGreaterThan(7);
                expect(item.text, item.id).toContain(task[lang]);
                expect(task.why.length).toBeGreaterThan(30);
            }
        });
        it('counts each scored reading once and leaves starting checks outside it',()=>{
            for (const [n,level] of levels.entries()) {
                expect(readingFocus(placementCards(lang,n)[0])).toBeUndefined();
                const readings = course.reviewBank.filter(item=>item.level===level && item.skill==='reading');
                let profile = {...initialProfile(),level};
                for (const [i,item] of readings.entries()) {
                    profile = record(profile,item,{correct:i%2===0,assisted:i===1},10);
                }
                profile = record(profile,readings[0],{correct:false},100);
                profile = record(profile,readings[0],{correct:false},DAY+100);
                const reading = skillEvidence(profile).find(row=>row.skill==='reading');
                const breakdown = readingBreakdown(profile,course);
                expect(breakdown.find(r=>r.focus==='story')).toBeTruthy();
                expect(breakdown.find(r=>r.focus==='other')).toBeUndefined();
                expect(breakdown.reduce((n,r)=>n+r.attempts,0)).toBe(reading.attempts);
                expect(reading.attempts).toBe(readings.length-1);
                expect(breakdown.reduce((n,r)=>n+r.correct,0)).toBe(reading.correct);
            }
        });
    });
}

it('keeps older reading results in the total without inventing their question type',()=>{
    const recent = Array.from({length:15},(_,i)=>({id:'removed'+i, skill:'reading',level:'A1',correct:i<4}));
    const profile={...initialProfile(),recent};
    expect(readingBreakdown(profile,courses.fr)).toEqual([{focus:'other',attempts:12,correct:4}]);
});
