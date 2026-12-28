import { describe, expect, it } from 'vitest';
import { appearance } from './appearance';
import { stageScenes, turnsPerScene } from './steps';

describe('the illustrated body',()=>{
    it('reaches and crawls before using support to stand',()=>{
        expect([0,1,2,3,4].map(words=>appearance(0,words/5).pose))
            .toEqual(['reach','reach','crawl','crawl','stand']);
    });
    it('grows throughout childhood, including the turns between milestones',()=>{
        let earlier=0;
        for(let stage=1;stage<=3;stage++) {
            const turns=stageScenes[stage].length*turnsPerScene;
            for(let step=0;step<turns;step++) {
                const {height}=appearance(stage,step/turns);
                expect(height).toBeGreaterThan(earlier);
                earlier=height;
            }
        }
        expect(appearance(4).height).toBeGreaterThan(earlier);
    });
    it('preserves size at changes of outfit and stops adding height in adulthood',()=>{
        for (let stage=1;stage<6;stage++) {
            const {height,bodyLength,legLength}=appearance(stage,1);
            expect(appearance(stage+1)).toMatchObject({height,bodyLength,legLength});
        }
        expect(appearance(6,1).height).toBe(appearance(5,0).height);
    });
});
