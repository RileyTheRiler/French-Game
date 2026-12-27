import { describe, it, expect } from 'vitest';
import { towns } from './data/town';
import { levels } from './model';
import { applyReply, beginDialogue, matchReply } from './dialogue';

for(const [lang,scenes] of Object.entries(towns)){
    describe(lang+' conversations',()=>{
        it('puts twelve scenes at the right stages, with distinct people at all six stops',()=>{
            expect(new Set(scenes.map(s=>s.id)).size).toBe(12);
            expect(new Set(scenes.map(s=>s.name)).size).toBe(12);
            expect([...new Set(scenes.map(s=>s.level))]).toEqual(levels);
            for (const scene of scenes) expect(scene.level).toBe(levels[scene.place-1]);
        });
        for(const scene of scenes){
            it(scene.title+' has only reachable, complete routes and a way to achieve the goal',()=>{
                const visited=new Set();
                let successes=0;
                function visit(state) {
                    const node=scene.nodes[state.key];
                    expect(node,state.key).toBeDefined();
                    expect(state.history.some(turn=>turn.node===node),'loop at '+state.key).toBe(false);
                    expect(node.line?.trim()).toBeTruthy();
                    expect(node.meaning?.trim()).toBeTruthy();
                    visited.add(node.key);
                    if(node.done) {
                        expect(state.history.length).toBeGreaterThan(0);
                        expect(applyReply(scene,state,state.history.at(-1).choice)).toBe(state);
                        if(node.success) successes++;
                    } else {
                        expect(node.choices.length).toBeGreaterThan(0);
                        for(const option of node.choices) {
                            const reply=matchReply(lang,scene.id,node,option.text);
                            expect(reply).toBe(option);
                            const next=applyReply(scene,state,reply);
                            expect(next.history.at(-1)).toEqual({node,choice:option});
                            expect(applyReply(scene,next,reply)).toBe(next);
                            visit(next);
                        }
                    }
                }
                visit(beginDialogue());
                expect(successes).toBeGreaterThan(0);
                expect([...visited].sort()).toEqual(Object.keys(scene.nodes).sort());
            });
        }
        it('accepts conversational variants but never silently changes the quantity or intent',()=>{
            const scene=scenes.find(s=>s.id==='bakery');
            const start=scene.nodes.start;
            expect(matchReply(lang,scene.id,start,lang==='fr'?" UNE baguette, s'il vous plaît":"¡Quisiera un bolillo, por favor!"))
                .toBe(start.choices[0]);
            expect(matchReply(lang,scene.id,start,lang==='fr'?"Deux baguettes, s'il vous plaît.":"Dos bolillos, por favor.")).toBeNull();
            expect(matchReply(lang,scene.id,start,'')).toBeNull();
            expect(matchReply(lang,scene.id,start,lang==='fr'?"Je ne voudrais pas de baguette.":"No quiero un bolillo.")).toBeNull();
            const add=scene.nodes.anything_else;
            expect(add.choices[0].next).not.toBe(add.choices[1].next);
        });
    });
}
