import { describe, expect, it } from 'vitest';
import { initialProfile, place, record, recordScene } from '../model';
import { accessibleMoves, lineFor, moves, moveLines } from './moves';
import { scenes, stageScenes, turnsPerScene } from './steps';
import { ballAt, poseAt, vehicleFor } from './motion';

describe('the park',()=>{
    it('unlocks three caregiver actions, a first word and then one move per scene',()=>{
        let p=initialProfile();
        const latest=()=>accessibleMoves(p).at(-1).id;
        expect(latest()).toBe('reach');
        for (const [i,id] of ['book','cat','milk','water','ball'].entries()) {
            p=record(p,{id,kind:'point',level:'First words',skill:'vocabulary'},{correct:true});
            expect(latest()).toBe(['reach','crawl','crawl','stand','hello'][i]);
        }
        for(const [stage,level] of ['','A1','A2','B1','B2','C1','C2'].entries()) {
            if(!stage) continue;
            p=place(p,level,[]);
            for(const scene of stageScenes[stage]) {
                expect(latest()).toBe(scene.id);
                for(let index=0;index<turnsPerScene;index++) p=recordScene(p,scene.id,index,true);
            }
        }
        expect(accessibleMoves(p)).toEqual(moves);
        expect(moves).toHaveLength(3+scenes.length);
    });
    it('keeps narration distinct and usable in a meaning choice',()=>{
        for(const lang of ['fr','es']) {
            const lines=moveLines(lang);
            expect(new Set(lines).size).toBe(moves.length);
            const meanings=moves.map(m=>lineFor(m.id,lang)[1]);
            expect(new Set(meanings).size).toBe(moves.length);
        }
        expect(vehicleFor('plans')).toBe(3);
        expect(vehicleFor('pitch')).toBe(4);
        expect(vehicleFor('agreement')).toBe(5);
        expect(vehicleFor('list')).toBeUndefined();
    });
    it('starts on the path, clears the puddle and ends safely on the platform',()=>{
        for(const {id} of moves) for(let step=0;step<=40;step++) {
            const {x,lift}=poseAt(id,step/40);
            expect(x).toBeGreaterThan(50);
            expect(x).toBeLessThan(450);
            expect(lift).toBeGreaterThanOrEqual(0);
            if(id==='why' && x>240 && x<300) expect(lift).toBeGreaterThan(40);
        }
        expect(poseAt('where',0).lift).toBe(0);
        expect(poseAt('where',1).lift).toBeCloseTo(36);
        expect(poseAt('stand',0).pull).toBe(0);
        expect(poseAt('stand',1).pull).toBe(1);
    });
    it('starts with the ball at rest, loses height on each bounce and reaches the goal',()=>{
        const flight=u=>ballAt(.22+.78*u);
        expect(ballAt(.2)).toEqual({x:171,height:0,spin:0});
        expect(flight(.24).height).toBeCloseTo(81);
        expect(flight(.48).height).toBeCloseTo(0);
        expect(flight(.605).height).toBeCloseTo(22);
        expect(flight(.795).height).toBeCloseTo(6);
        expect(ballAt(1).height).toBe(0);
        expect(ballAt(1).x).toBeGreaterThan(408);
        expect(ballAt(1).x).toBeLessThan(467);
    });
});
