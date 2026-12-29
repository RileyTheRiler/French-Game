import { it, expect, describe } from 'vitest';
import { allSheets, sheets, places } from '../scripts/partner/pages.mjs';
import { nouns, objects } from '../src/learning/stickers/lines';

it('produces distinct sheets for each language, setting, role and version',()=>{
    const forms=allSheets();
    expect(forms).toHaveLength(32);
    expect(new Set(forms.map(f=>f.lang+f.scene+f.id)).size).toBe(forms.length);
});

for(const lang of ['fr','es']) {
    for(const scene of ['station','market']) {
        describe(lang+' '+scene,()=>{
            const sun=sheets(lang,scene,'Sun');
            const moon=sheets(lang,scene,'Moon');
            it('lets any two opposite roles play in the same order',()=>{
                for(const a of sun) for(const b of moon) {
                    expect(new Set(a.turns.map(t=>t.item))).toEqual(new Set(objects));
                    for(const [i,turn] of a.turns.entries()) {
                        const opposite=b.turns[i];
                        expect(opposite.item).toBe(turn.item);
                        expect(opposite.label).toBe(nouns[lang][turn.item]);
                        expect(turn.label).toBe(opposite.label);
                        expect(opposite.action).not.toBe(turn.action);
                        const hear=turn.action==='ask'?turn:opposite;
                        expect(hear).not.toHaveProperty('place');
                        expect(hear).not.toHaveProperty('pause');
                    }
                }
            });
            it('uses each location equally on each turn and withholds the answer from the listener',()=>{
                for(const i of [0,1,2,3]) {
                    const speakers=i%2?moon:sun;
                    const listeners=i%2?sun:moon;
                    expect(new Set(speakers.map(f=>f.turns[i].place))).toEqual(new Set(Object.keys(places)));
                    for(const f of listeners) expect(f.turns[i]).toEqual(listeners[0].turns[i]);
                }
            });
            it('varies the prescribed clarification across landmarks and timing only on Moon turns',()=>{
                for(const f of sun) expect(f.turns.filter(t=>t.pause)).toHaveLength(0);
                for(const f of moon) expect(f.turns.filter(t=>t.pause)).toHaveLength(1);
                const prompts=moon.flatMap(f=>f.turns.filter(t=>t.pause));
                expect(new Set(prompts.map(t=>t.place))).toEqual(new Set(Object.keys(places)));
                expect(prompts.filter(t=>t.number===2)).toHaveLength(2);
            });
        });
    }
    it(lang+' switches which items the speaker describes on a new visit',()=>{
        for(const role of ['Sun','Moon']) {
            const give=scene=>sheets(lang,scene,role)[0].turns.filter(t=>t.action==='tell').map(t=>t.item);
            expect(new Set([...give('market'),...give('station')])).toEqual(new Set(objects));
        }
    });
}

it('changes which suitcase position goes with a given table position in the other picture',()=>{
    for(const role of ['Sun','Moon']) {
        const ordered=scene=>sheets('fr',scene,role).map(f=>f.turns.filter(t=>t.action==='tell').map(t=>t.place).join());
        expect(new Set([...ordered('station'),...ordered('market')]).size).toBe(8);
    }
});
