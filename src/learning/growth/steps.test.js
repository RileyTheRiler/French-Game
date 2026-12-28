import { describe, expect, it } from 'vitest';
import { growth, initialProfile, place, record, recordScene } from '../model';
import { validProfile } from '../storage';
import { canVisitScene, characterAt, findScene, sceneCount, sceneTrail, scenes, stageScenes, turnsPerScene } from './steps';

function finish(profile, scene) {
    for(let i=0;i<turnsPerScene;i++) profile=recordScene(profile,scene.id,i,true);
    return profile;
}

function twoOutings(profile,level='A1') {
    for(const unit of ['picnic','bread']) {
        for (const kind of ['read','listen','build','talk']) {
            profile=record(profile,{unit,kind,level,id:unit+level+kind,skill:'interaction'},{correct:true});
        }
    }
    return profile;
}

describe('character development',()=>{
    it('needs several different objects, then six childhood scenes with four actions each',()=>{
        let p=initialProfile();
        const actions=[];
        for(const id of ['milk','ball','water','book','sun']) {
            actions.push(characterAt(p).action);
            p=record(p,{id,kind:'point',level:'First words',skill:'vocabulary'},{correct:true});
        }
        expect(new Set(actions).size).toBe(3);
        expect(characterAt(p)).toMatchObject({name:'Toddler',fraction:0});
        p=twoOutings(p);
        expect(growth(p)).toMatchObject({ready:false,count:2});
        expect(sceneTrail(p)).toMatchObject({goal:24,actions:0});
        const names=[];
        for(const scene of stageScenes[1]){
            names.push(characterAt(p).name);
            for(let i=0;i<turnsPerScene;i++) {
                expect(p.highest).toBe(1);
                expect(characterAt(p).age).toBe(scene.age);
                expect(characterAt(p).fraction).toBe((scene.index*4+i)/24);
                p=recordScene(p,scene.id,i,true);
                expect(validProfile(p)).toBe(true);
            }
        }
        expect(names).toEqual(['Toddler','Toddler','Toddler','Preschooler','Preschooler','Preschooler']);
        expect(p.highest).toBe(2);
        expect(characterAt(p).age).toBe('6–8 years');
        expect(p.recent).toHaveLength(13);
    });

    it('prevents skipping, repeating a turn, promoting on mistakes or promoting from an old stage',()=>{
        const start=place(initialProfile(),'A1',[]);
        const first=findScene('hello');
        expect(canVisitScene(start,first)).toBe(true);
        for(const id of ['more','closing','unknown','__proto__']) expect(recordScene(start,id,0,true)).toBe(start);
        for(const index of [1,-1,4,0.5,NaN]) expect(recordScene(start,'hello',index,true)).toBe(start);
        const missed=recordScene(start,'hello',0,false);
        expect(missed.growing.hello).toEqual({done:0,help:[0]});
        expect(recordScene(missed,'hello',0,false)).toBe(missed);
        const repaired=recordScene(missed,'hello',0,true);
        expect(repaired.growing.hello).toEqual({done:1,help:[0]});
        expect(recordScene(repaired,'hello',0,true)).toBe(repaired);
        const done=finish(repaired,first);
        expect(recordScene(done,'hello',4,true)).toBe(done);
        expect(canVisitScene(done,findScene('more'))).toBe(true);
        expect(done.records).toEqual({});
        expect(done.recent).toEqual([]);
    });

    it('keeps childhood and town requirements distinct even when advanced material is already complete',()=>{
        let p=place(initialProfile(),'A1',[]);
        for(const scene of stageScenes[1]) p=finish(p,scene);
        expect(growth(p)).toMatchObject({ready:false,count:0,trail:{finished:6}});
        p=twoOutings(p,'A2');
        expect(p.highest).toBe(1);
        p=twoOutings(p);
        expect(p.highest).toBe(2);
        expect(growth(p)).toMatchObject({ready:false,count:2});
        expect(sceneTrail(p).current.id).toBe('list');
    });

    it('preserves older characters, never invents their past answers and allows a visit to earlier scenes',()=>{
        const old={...initialProfile(),highest:3,position:1,level:'B1'};
        expect(validProfile(old)).toBe(true);
        expect(characterAt(old).name).toBe('Teen');
        const then=place(old,'A1',[]);
        expect(then.highest).toBe(3);
        expect(then.growing).toBeUndefined();
        expect(canVisitScene(then,findScene('yesterday'))).toBe(true);
        const after=finish(then,findScene('yesterday'));
        expect(after.position).toBe(1);
        expect(after.highest).toBe(3);
        expect(sceneCount(after,'yesterday')).toBe(4);
        expect(sceneCount(after,'hello')).toBe(0);
        expect(sceneTrail(after).actions).toBe(0);
        expect(scenes).toHaveLength(18);
    });

    it('rejects broken growth records while keeping old versions readable',()=>{
        const p=initialProfile();
        for(const growing of [[],null,{hello:{done:5,help:[]}}, {more:{done:0,help:[4]}},
            {hello:{done:2,help:[1,1]}},{bad:{done:1,help:[]}}, {hello:null}]) {
            expect(validProfile({...p,growing})).toBe(false);
        }
    });
});
