import { describe, it, expect } from 'vitest';
import { courses } from '../course';
import { normalize, initialProfile, levels } from '../model';
import { messagesFor } from './content';
import { chapters, festival } from './festival';
import { inspectDraft, messageStats, rememberDraft, sameAsSource } from './drafts';
import { validProfile } from '../storage';

for (const [lang,course] of Object.entries(courses)) {
    const messages = messagesFor(course);
    describe(lang+' festival messages',()=>{
        it('offers one changed situation for every mission in six linked chapters',()=>{
            expect(messages.map(task=>task.id)).toEqual(Object.keys(festival));
            expect(Object.keys(chapters)).toEqual(levels);
            for (const level of levels) expect(messages.filter(t=>t.level===level)).toHaveLength(4);
            for (const task of messages) {
                for (const key of ['setting','line','opening','goal','earlier','meaning','reply','reaction','note','cue','title']) {
                    expect(task[key]?.trim().length,task.id+' '+key).toBeGreaterThan(4);
                }
                expect(task.person.name).toBeTruthy();
                expect(task.note.length).toBeGreaterThan(50);
                expect(task.cue.length).toBeGreaterThan(36);
                expect(task.cue).not.toContain(task.answer);
            }
        });
        it('requires a new reply, accepts authored alternatives and allows other translations',()=>{
            const taught = new Set(course.reviewBank.flatMap(item=>[item.answer,...(item.also||[])]).filter(Boolean).map(normalize));
            for (const task of messages) {
                expect(taught.has(normalize(task.answer)),task.id).toBe(false);
                expect(sameAsSource(task,task.earlier.toUpperCase())).toBe(true);
                expect(inspectDraft(task,task.earlier),task.id).toBe('compare');
                const forms = [task.answer,...task.also];
                expect(forms.length).toBeGreaterThanOrEqual(3);
                expect(new Set(forms.map(normalize)).size).toBe(forms.length);
                for (const text of forms) {
                    const variant = ' ' + text.toUpperCase().replaceAll('’',"'").normalize('NFD') + ' ';
                    expect(inspectDraft(task,variant),task.id).toBe('matched');
                }
                expect(inspectDraft(task,'Another wording')).toBe('compare');
            }
        });
        it('does not replace a first draft, keep its text or infer a course level from message practice',()=>{
            let profile = initialProfile();
            const initial = initialProfile();
            for (const [i,task] of messages.entries()) {
                const first = i%4===0 ? 'guided' : i%4===1 ? 'matched' : i%4===2 ? 'spelling' : 'compare';
                profile = rememberDraft(profile,task.id,first);
                expect(profile.messages[task.id]).toEqual({ first,finished:false });
                profile = rememberDraft(profile,task.id,'matched',true);
                expect(rememberDraft(profile,task.id,'guided',true)).toBe(profile);
                expect(profile.messages[task.id]).toEqual({first,finished:true});
            }
            expect(messageStats(profile,messages)).toEqual({finished:24,guided:6,matched:6,spelling:6,compare:6});
            expect(messageStats(profile,messages.slice(4,8)).finished).toBe(4);
            expect(validProfile(profile)).toBe(true);
            expect({...profile,messages:undefined}).toEqual(initial);
            expect(validProfile({...initial,messages:{bakery:{first:'unknown',finished:true}}})).toBe(false);
        });
    });
}

it('flags a possible accent repair without silently changing the meaning',()=>{
    expect(inspectDraft(messagesFor(courses.es).find(t=>t.id==='pharmacy'),'Si, me duelen los pies.')).toBe('spelling');
    expect(inspectDraft(messagesFor(courses.fr).find(t=>t.id==='directions'),'Ou est la scène ?')).toBe('spelling');
});
