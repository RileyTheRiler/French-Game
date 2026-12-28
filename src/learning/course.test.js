import { stageScenes, turnsPerScene } from './growth/steps';
import { recordScene } from './model';
import { describe, expect, it, vi } from 'vitest';
import { courses, followStory, placementCards, practicePlan, recommendation, sentenceWords } from './course';
import { initialProfile, checkAnswer, normalize, levels, record, growth, modes, place, DAY } from './model';

function playable(item) {
    expect(item.prompt?.trim(),item.id).toBeTruthy();
    expect(item.answer?.trim(),item.id).toBeTruthy();
    expect(checkAnswer(item,item.answer)).toBe('correct');
    for (const variant of item.also || []) {
        expect(variant.trim()).toBeTruthy();
        expect(checkAnswer(item,variant)).toBe('correct');
    }
    if (item.options) {
        expect(item.options).toContain(item.answer);
        expect(item.options.every(o=>o.trim())).toBe(true);
        expect(new Set(item.options.map(normalize)).size, item.id).toBe(item.options.length);
    }
    if (['grammar','verbs'].includes(item.kind)) expect(item.text.match(/___/g)).toHaveLength(1);
    if (item.kind==='fix') expect(checkAnswer(item,item.text)).toBe('different');
}

it('keeps the same situation IDs but different cards across languages',()=>{
    expect(courses.fr.units.map(u=>u.id)).toEqual(courses.es.units.map(u=>u.id));
    expect(courses.fr.bank.map(c=>c.id)).toEqual(courses.es.bank.map(c=>c.id));
    expect(courses.fr.units.every((u,i)=>u.lines[0][0]!==courses.es.units[i].lines[0][0])).toBe(true);
});

it('elides French je before a verb starting with a vowel in completed exercises', () => {
    const models = [
        ...courses.fr.bank,
        ...courses.fr.episodes,
        ...levels.flatMap((_, band) => placementCards('fr', band))
    ].filter(card => card.text?.includes('___')).map(card => card.text.replace('___', card.answer));
    expect(models).toContain('J’aimerais savoir si ce plat contient du lait.');
    expect(models.filter(line => /(?:^|\s)je\s+[aeiouàâéèêëîïôœùû]/iu.test(line))).toEqual([]);
});

for (const [lang,course] of Object.entries(courses)) {
    describe(lang+' course',()=>{
        it('has unique IDs, valid model answers and two distinct paths through every story',()=>{
            expect(Object.keys(course.index).length).toBe(course.bank.length+course.episodes.length+course.first.length);
            expect(course.bank).toHaveLength(course.units.length*20);
            for (const card of course.bank) {
                expect(levels).toContain(card.level);
                if (card.kind==='story') {
                    const [a,b] = [0,1].map(i=>followStory(card,i));
                    expect(a.scene).not.toBe(b.scene);
                    expect(a.action).not.toBe(b.action);
                    playable(a);
                    playable(b);
                } else playable(card);
            }
        });
        it('joins punctuation to its word across every mission and chapter',()=>{
            const items=[...course.bank, ...course.episodes].filter(card=>card.kind==='build');
            expect(items).toHaveLength(54);
            for (const {answer} of items) {
                const parts=sentenceWords(answer);
                expect(parts.every(token=>/\p{L}/u.test(token)),answer).toBe(true);
                expect(parts.join(' ')).toBe(answer);
            }
            expect(sentenceWords('Où est le parc ?')).toEqual(['Où','est','le','parc ?']);
        });
        it('has independent starting checks through C2',()=>{
            for (let index=0;index<levels.length;index++) {
                const set = placementCards(lang,index);
                expect(set).toHaveLength(4);
                expect(set.at(-1).options).toBeNull();
                for (const item of set) {
                    playable(item);
                    expect(item.why?.length).toBeGreaterThan(20);
                    if (item.term) expect(item.prompt).toContain(item.term);
                }
            }
        });
        for (const level of new Set(course.units.map(u=>u.level))) {
            it(level+' offers each activity and missions can finish a stage after its scenes',()=>{
                let p = place(initialProfile(),level,[]);
                const start = p.highest;
                for(const {id} of stageScenes[start]) {
                    for(let i=0;i<turnsPerScene;i++) p=recordScene(p,id,i,true);
                }
                expect(p.highest).toBe(start);
                for (const mode of Object.keys(modes)) {
                    if (mode==='review') continue;
                    const set = practicePlan(course,p,mode);
                    expect(set.length,mode).toBeGreaterThan(0);
                    expect(new Set(set.map(x=>x.id)).size,mode).toBe(set.length);
                    expect(set.every(x=>x.level===level)).toBe(true);
                }
                const local = course.units.filter(u=>u.level===level);
                expect(local.length).toBeGreaterThanOrEqual(4);
                for (const unit of local) {
                    const mission = practicePlan(course,p,'mission',unit.id);
                    expect(mission).toHaveLength(10);
                    expect(mission.filter(card=>card.kind==='talk').map(x=>x.turn)).toEqual([0,1]);
                    for (const card of mission) p=record(p,card,{correct:true});
                }
                expect(growth(p,start).ready).toBe(true);
                expect(p.highest).toBe(Math.min(start+1,6));
            });
        }
        it('recommends recurring errors before normal practice and due cards after a delay',()=>{
            const card = course.bank[0];
            let p = initialProfile();
            vi.useFakeTimers();
            try {
                for(let n=0;n<2;n++) p = record(p,card,{correct:false});
                expect(recommendation(course,p).mode).toBe('errors');
                expect(practicePlan(course,p,'errors')).toEqual([card]);
                p=record(p,card,{correct:true});
                expect(recommendation(course,p).mode).not.toBe('errors');
                vi.setSystemTime(Date.now()+DAY);
                expect(recommendation(course,p).mode).toBe('review');
                expect(practicePlan(course,p,'review')).toEqual([card]);
                p=record(p,card,{correct:true,review:true});
                expect(practicePlan(course,p,'errors')).toEqual([]);
            } finally {
                vi.useRealTimers();
            }
        });
    });
}
