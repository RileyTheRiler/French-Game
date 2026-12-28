import { describe, expect, it } from 'vitest';
import { courses, recommendation } from './course';
import { DAY, initialProfile, levels, mixOverview, planMix, record, mixedQueue } from './model';

const time=1_800_000_000_000;
const start=(level='B1')=>({...initialProfile(),level,keepLevel:true});
function cards(course,kind,level='B1') {
    return course.bank.filter(item=>item.kind===kind&&item.level===level);
}
function practise(course,profile,kind,answers,at=time){
    const items=cards(course,kind,profile.level);
    return answers.reduce((p,correct,i)=>record(p,items[i],{correct},at),profile);
}

for(const course of Object.values(courses)){
    const plan=profile=>mixedQueue(profile,course.reviewBank,time+1,()=>0.42);
    const trySet=(profile,kind,answers)=>practise(course,profile,kind,answers);
    describe(course.lang+' practice choices',()=>{
        it('keeps a spelling problem local to writing when listening is going well',()=>{
            const listened=trySet(start(),'listen',[true,true,true,true]);
            const profile=trySet(listened,'everyday',Array(6).fill(false));
            const queue=plan(profile);
            expect(queue.filter(i=>i.level==='A2').map(i=>i.kind)).toEqual(['everyday']);
            expect(queue.filter(i=>i.level==='B2').map(i=>i.kind)).toEqual(['listen']);
            expect(queue.some(i=>i.level==='B1'&&i.kind!=='everyday')).toBe(true);
            expect(queue).toHaveLength(8);
        });
        it.each([['fix','grammar'],['story','read']])('recommends %s after misses even with good %s results', (weak,strong)=>{
            let p=trySet(start(),strong,[true,true,true,true]);
            p=trySet(p,weak,[false,false]);
            expect(recommendation(course,p,time+1).mode).toBe(weak);
        });
    });
}

for(const course of Object.values(courses)){
    const overview=profile=>mixOverview(profile,course.reviewBank);
    const mix=(profile,options)=>planMix(profile,course.reviewBank,{now:time+1,random:()=>0.3,...options});
    const set=(p,kind,answers,at)=>practise(course,p,kind,answers,at);
    const strong=[true,true,true,true];
    const weak=[false,true,false];
    describe(course.lang+' rounds based on the activity',()=>{
        it('separates recognising a form, repairing a sentence and choosing a reply',()=>{
            let p=set(start(),'grammar',strong);
            p=set(p,'fix',weak);
            const view=overview(p);
            expect(view.focus).toMatchObject({kind:'fix',correct:1,attempts:3});
            expect(view.changes).toEqual([
                expect.objectContaining({reason:'support',kind:'fix',level:'A2'}),
                expect.objectContaining({reason:'stretch',kind:'grammar',level:'B2'})
            ]);
            expect(mix(p).steps.slice(0,2).map(s=>s.sample)).toEqual(view.changes);
            const assigned=mix(p).steps.map(s=>s.item);
            expect(assigned.filter(item=>item.level!=='B1').map(c=>c.kind)).toEqual(['fix','grammar']);
        });

        it('never raises a different activity when the entire sample comes from one mission',()=>{
            const p=set(start(),'recall',Array(5).fill(true));
            expect(overview(p).changes).toEqual([]);
            expect(mix(p).steps.every(s=>s.item.level==='B1')).toBe(true);
        });
        it('keeps a suggestion tied to the activities that earned it when several skills go well',()=>{
            let p=set(start(),'listen',strong);
            p=set(p,'grammar',strong);
            p=set(p,'verbs',strong);
            expect(overview(p).changes).toHaveLength(2);
            const {steps}=mix(p);
            expect(steps.filter(s=>s.reason==='stretch')).toHaveLength(2);
            for (const s of steps.filter(s=>s.item.level==='B2')){
                expect(['listen','grammar','verbs']).toContain(s.item.kind);
                expect(s.sample.correct).toBe(4);
            }
            expect(steps.filter(s=>s.item.level==='B1')).toHaveLength(6);
            expect(recommendation(course,p,time+1)).toMatchObject({mode:'mixed',copy:expect.stringContaining('B2')});
        });
        it('does not turn a hint, a transcript, unrecognised writing or a quick retry into placement evidence',()=>{
            let p=start();
            for (const c of cards(course,'listen')) {
                p=record(p,c,{assisted:true,reason:'transcript',correct:true},time);
                p=record(p,c,{correct:true},time+1);
            }
            for (const c of cards(course,'everyday')) {
                p=record(p,c,{assisted:true,reason:'compare',correct:false},time);
            }
            expect(overview(p)).toEqual({base:'B1',changes:[],focus:undefined});
            p=set(p,'listen',strong,time+DAY+1);
            expect(overview(p).changes[0]).toMatchObject({kind:'listen',level:'B2',attempts:4});
            // Repeats can neither remove nor multiply an earlier observation.
            for(let i=0;i<10;i++)p=set(p,'listen',[false],time+DAY+2);
            expect(overview(p).changes[0]).toMatchObject({kind:'listen',level:'B2',attempts:4});
            p=set(p,'listen',[false],time+2*DAY+2);
            expect(overview(p).changes).toEqual([]);
        });
        it('brings back a missed stretch without stacking another one, then reopens after a later independent answer',()=>{
            const higher=cards(course,'listen','B2')[0];
            let p=set(start(),'listen',strong);
            expect(overview(p).changes[0].level).toBe('B2');
            p=record(p,higher,{correct:false},time);
            expect(overview(p).changes).toEqual([]);
            expect(mix(p).steps[0]).toMatchObject({reason:'retry',item:higher});
            p=record(p,higher,{correct:true},time+1);
            expect(overview(p).changes).toEqual([]);
            p=record(p,higher,{correct:true},time+DAY+1);
            expect(overview(p).changes[0].level).toBe('B2');
        });
        it('distinguishes a repeated written correction from the last qualifying results',()=>{
            let p=set(start(),'fix',weak);
            p=set(p,'fix',[true],time+1);
            expect(overview(p).focus).toMatchObject({kind:'fix',attempts:3,correct:1});
            p=set(p,'fix',[true],time+DAY+1);
            expect(overview(p).changes).toEqual([]);
            expect(overview(p).focus).toMatchObject({kind:'fix',attempts:3,correct:2});
            expect(mix(p).steps.some(s=>s.item.kind==='fix')).toBe(true);
        });
        it('keeps an older saved profile useful while ignoring missing card IDs and wrong bands',()=>{
            const p=set(start(),'read',strong);
            p.recent=p.recent.map(({id,skill,level,correct})=>({id,skill,level,correct}));
            p.recent.unshift({id:'removed',level:'B1',skill:'reading',correct:false},
                {id:cards(course,'read','A1')[0].id,level:'B1',skill:'reading',correct:false});
            expect(overview(p).changes[0]).toMatchObject({kind:'read',attempts:4,correct:4});
        });
        it('offers up to twelve independent cards per activity',()=>{
            const p=set(start(),'recall',[...Array(4).fill(false),...Array(12).fill(true)]);
            expect(overview(p).changes[0]).toMatchObject({kind:'recall',correct:12,attempts:12});
        });
        it('limits an adjustment to one step and keeps the selected level and both boundaries intact',()=>{
            for (const [i,level] of levels.entries()){
                const p=set(set(start(level),'listen',strong),'fix',weak);
                const saved=JSON.stringify(p);
                const {steps}=mix(p);
                expect(steps).toHaveLength(8);
                expect(new Set(steps.map(s=>s.item.id)).size).toBe(8);
                expect(steps.every(s=>Math.abs(levels.indexOf(s.item.level)-i)<=1)).toBe(true);
                expect(steps.filter(s=>s.reason==='stretch')).toHaveLength(level==='C2'?0:1);
                expect(steps.filter(s=>s.reason==='support')).toHaveLength(level==='A1'?0:1);
                expect(steps.some(s=>s.item.level===level)).toBe(true);
                expect(JSON.stringify(p)).toBe(saved);
            }
        });
        it('reserves space at the chosen level even under review pressure and keeps a fixed round strictly in range',()=>{
            let p=start();
            for(const card of cards(course,'verbs','C2'))p=record(p,card,{correct:true},time-2*DAY);
            p=set(set(p,'listen',strong),'fix',weak);
            const {steps}=mix(p);
            expect(steps[0]).toMatchObject({reason:'due',item:cards(course,'verbs','C2')[0]});
            expect(steps.filter(s=>s.reason==='due')).toHaveLength(3);
            expect(steps.filter(s=>s.item.level==='B1').length).toBeGreaterThanOrEqual(2);
            expect(steps.some(s=>s.reason==='support')).toBe(true);
            expect(steps.some(s=>s.reason==='stretch')).toBe(true);
            expect(recommendation(course,p,time+1)).toMatchObject({mode:'review'});
            const fixed=mix(p,{fixed:true});
            expect(fixed.fixed).toBe(true);
            expect(fixed.steps).toHaveLength(8);
            expect(fixed.steps.every(s=>s.item.level==='B1')).toBe(true);
            expect(mix(p).steps).toEqual(steps);
        });
        it('keeps a scheduled card first when it already practises the proposed activity',()=>{
            let p=set(start(),'listen',strong);
            const higher=cards(course,'listen','B2')[0];
            p=record(p,higher,{correct:true},time-2*DAY);
            const steps=mix(p).steps;
            expect(steps[0]).toMatchObject({item:higher,reason:'due'});
            expect(steps.filter(s=>s.item.level==='B2')).toHaveLength(1);
        });
        it('keeps variety and avoids asking twice for the same line in a new round',()=>{
            for(const level of levels){
                const p=start(level);
                let seed=23;
                for(let n=0;n<40;n++){
                    const {steps}=mix(p,{random:()=>((seed=seed*16807%2147483647)/2147483647)});
                    expect(new Set(steps.map(s=>s.item.skill)).size).toBe(8);
                    expect(new Set(steps.map(s=>s.item.unit)).size).toBe(4);
                    expect(steps.every(s=>s.reason==='new'&&s.item.level===level&&!s.item.episode)).toBe(true);
                    const sentences=steps.filter(s=>['build','everyday'].includes(s.item.kind)).map(s=>s.item.answer);
                    expect(new Set(sentences).size).toBe(sentences.length);
                }
            }
        });
    });
}
