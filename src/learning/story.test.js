import { stageScenes, turnsPerScene } from './growth/steps';
import { recordScene } from './model';
import { describe, it, expect } from 'vitest';
import { courses, practicePlan } from './course';
import { levels, initialProfile, place, record, normalize, growth, checkAnswer } from './model';

for (const [lang, course] of Object.entries(courses)) {
    describe('The Paper Bird · ' + lang, () => {
        it('connects six chapters to their locations, recall cues and real missions', () => {
            expect(course.book.map(c => c.level)).toEqual(levels);
            expect(course.episodes.length).toBe(30);
            expect(course.reviewBank.length).toBe(510);
            for (const chapter of course.book) {
                expect(course.units.find(unit => unit.id === chapter.mission)?.level).toBe(chapter.level);
                expect(normalize(chapter.reading.text)).toContain(normalize(chapter.echo.answer));
                expect(chapter.echo.text.match(/___/g)).toHaveLength(1);
                expect(chapter.routes).toHaveLength(2);
                expect(chapter.routes[0].reply.text).not.toBe(chapter.routes[1].reply.text);
                expect(chapter.routes[0].result).not.toBe(chapter.routes[1].result);
                expect(chapter.routes[0].next).not.toBe(chapter.routes[1].next);
                for (const path of chapter.routes) {
                    expect(new Set(path.events).size).toBe(3);
                    expect(path.events[1]).toBe(path.memory);
                }
            }
            for (const item of course.episodes) {
                expect(course.index[item.id]).toEqual(item);
                expect(checkAnswer(item, item.answer)).toBe('correct');
                expect(item.why).toBeTruthy();
                if (item.options) {
                    expect(new Set(item.options.map(normalize)).size).toBe(3);
                    expect(item.options.filter(text => checkAnswer(item, text) === 'correct')).toHaveLength(1);
                }
            }
        });
        it('keeps unseen branches out of the mixed queue and brings back missed clues', () => {
            let profile = initialProfile();
            const chapter = course.book[0];
            expect(practicePlan(course,profile,'mixed').every(item => !item.episode)).toBe(true);
            profile = record(profile, chapter.echo, { correct:false }, 10);
            for (const mode of ['review', 'mixed', 'errors']) {
                const queue = practicePlan(course, profile, mode);
                expect(queue).toContain(chapter.echo);
                expect(queue).not.toContain(chapter.routes[1].reply);
            }
        });
        it('counts each chapter only once, requiring an unaided reply, build and retrieval', () => {
            for (const [index, chapter] of course.book.entries()) {
                let profile = place(initialProfile(), chapter.level, []);
                const attempt = (item, assisted=false) => {
                    profile = record(profile, item, { correct:true, assisted });
                };
                attempt(chapter.reading);
                for (const route of chapter.routes) attempt(route.reply);
                attempt(chapter.build);
                attempt(chapter.echo, true);
                expect(growth(profile).count).toBe(0);
                attempt(chapter.echo);
                expect(growth(profile).count).toBe(1);
                expect(profile.highest).toBe(index+1);
                for (const item of practicePlan(course,profile,'mission',chapter.mission)) attempt(item);
                expect(growth(profile).count).toBe(2);
                expect(profile.highest).toBe(index+1);
                for(const {id} of stageScenes[index+1]) {
                    for(let i=0;i<turnsPerScene;i++) profile=recordScene(profile,id,i,true);
                }
                if (index < 5) {
                    expect(profile.highest).toBe(index+2);
                    expect(profile.position).toBe(index+2);
                }
            }
        });
    });
}
