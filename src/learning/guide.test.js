import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { courses } from './course';
import { initialProfile, levels, modes } from './model';
import { festival } from './messages/festival';
import { exampleMission, practiceGuide } from './practiceGuide';

it('covers every practice activity, names a limitation and links each source to the evidence review',()=>{
    const review = readFileSync('docs/LEARNING_EVIDENCE.md','utf8');
    expect(practiceGuide.flatMap(topic=>topic.modes).sort()).toEqual(Object.keys(modes).sort());
    expect(new Set(practiceGuide.map(topic=>topic.id)).size).toBe(practiceGuide.length);
    for(const topic of practiceGuide) {
        expect(topic.finding.length).toBeGreaterThan(50);
        expect(topic.limit.length).toBeGreaterThan(40);
        expect(topic.sources.length).toBeGreaterThan(0);
        for (const [label,address] of topic.sources) {
            expect(['doi.org','aclanthology.org','www.coe.int']).toContain(new URL(address).host);
            expect(review,label).toContain(']('+address+')');
        }
    }
});

it('pairs an actual mission with a new purpose at each band and prioritises prior missions',()=>{
    for (const course of Object.values(courses)) for (const level of levels) {
        const profile={...initialProfile(),level};
        const choices=course.units.filter(unit=>unit.level===level);
        const first=exampleMission(course,profile);
        expect(first.id).toBe(choices[0].id);
        expect(first.level).toBe(level);
        expect(festival[first.id].goal).not.toBe(first.goal);
        profile.completed[choices[2].id]=42;
        expect(exampleMission(course,profile)).toBe(choices[2]);
        profile.messages={[choices[2].id]:{finished:true,first:'compare'}};
        expect(exampleMission(course,profile)).toBe(choices[0]);
        for(const unit of choices) profile.messages[unit.id]={finished:true,first:'matched'};
        expect(exampleMission(course,profile)).toBe(choices[0]);
    }
});
