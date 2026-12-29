import { expect, it } from 'vitest';
import { gardenWords, objects } from './lines';
import { sceneTrail, visitTurn } from '../growth/steps';
import { gardenRole, storyRequest } from './storyRole';
import { startGarden, visit } from './game';

it('uses the character’s next scene, independently of assessment band or practice volume',()=>{
    let profile={highest:0,level:'C2',records:{},growing:{}};
    expect(gardenRole(profile)).toBe('gesture');
    profile={...profile,highest:1};
    for (const role of ['bare','pair','want','question','question','question']){
        const scene=sceneTrail(profile).current;
        for(let turn=0;turn<4;turn++){
            expect(gardenRole(profile)).toBe(role);
            profile=visitTurn(profile,scene.id,turn,true,turn===0);
        }
    }
    expect(gardenRole(profile)).toBe('question');
    for(let highest=2;highest<=6;highest++) expect(gardenRole({highest,level:'A1'})).toBe('question');
});

for(const lang of ['fr','es']) {
    it(lang+' · age-specific actions connect gestures, naming, a question and a family request',()=>{
        const words=gardenWords(lang);
        for(const id of objects){
            const request=role=>storyRequest(words,role,id);
            expect(request('gesture').line).toBeUndefined();
            expect(request('bare').line).toBe(words.noun(id).split(' ')[1]);
            const bare=request('bare').line;
            expect(request('pair').line).toBe(lang==='fr'?'Où, maman ?':'¿Dónde, mamá?');
            expect(words.mine(id)).toBe(lang==='fr'?'Mon '+bare+' !':'¡Mi '+bare+'!');
            expect(request('want').line).toBe((lang==='fr'?'Je veux ':'Quiero ')+words.noun(id)+'.');
            expect(request('question').line).toBe(words.question(id));
        }
    });
}

it('a gesture is deliberate, can be corrected or cancelled, and does not change the hiding place',()=>{
    const atTree={...startGarden(),phase:'direct',selected:'book',spot:'tree'};
    const act=(state,type,place)=>visit(state,{type,place});
    expect(act(atTree,'show','tree')).toBe(atTree);
    const pointing=act(atTree,'gesture');
    expect(act(pointing,'gesture')).toEqual(atTree);
    expect(act(pointing,'show','outside')).toBe(pointing);
    const missed=act(pointing,'show','seat');
    expect(missed).toMatchObject({phase:'direct',spot:'tree',attempt:'seat',pointing:false,pointed:true});
    expect(act(missed,'move')).toMatchObject({phase:'hide',pointing:false,pointed:false});
    expect(act(missed,'tell','tree')).toMatchObject({phase:'together',pointing:false,pointed:false});
    expect(act(act(missed,'gesture'),'show','tree')).toMatchObject({
        phase:'together',spot:'tree',attempt:'tree',pointing:false,pointed:true
    });
});
