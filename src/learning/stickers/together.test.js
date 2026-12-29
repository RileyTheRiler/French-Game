import { describe, expect, it } from 'vitest';
import { objects, places } from './lines.js';
import { partnerGame, playerPage, takeTurn } from './together.js';

function play(state, ...events) {
    return events.reduce((s,type)=>takeTurn(s,typeof type==='string'?{type}:type),state);
}
const choose=place=>({type:'choose',place});
const start=()=>partnerGame(()=>0);

describe('one device, two players',()=>{
    it('gives both players a turn with every hidden location possible, even the last one',()=>{
        let seed=43;
        const rand=()=>((seed=(1664525*seed+1013904223)>>>0)/2**32);
        const covered=objects.map(()=>new Set());
        for(const rng of [()=>0,()=>.99999,...Array(140).fill(rand)]) {
            const {pages}=partnerGame(rng);
            expect(new Set(pages.map(p=>p.thing))).toEqual(new Set(objects));
            expect(new Set(pages.map(p=>Object.values(p.items).join())).size).toBe(4);
            for(const [i,p] of pages.entries()) {
                expect(new Set(Object.values(p.items))).toEqual(new Set(objects));
                expect(p.items[p.place]).toBe(p.thing);
                covered[i].add(p.thing+'/'+p.place);
            }
        }
        for(const set of covered) expect(set.size).toBe(objects.length*places.length);
    });
    it('withholds the picture until the right person asks for it, then hides it on handoff',()=>{
        const startRound=play(start(),'start');
        const turn=playerPage(startRound);
        expect(turn).toMatchObject({asking:'Sun',giving:'Moon',picture:null});
        const pass=play(startRound,'pass');
        expect(playerPage(pass).picture).toBeNull();
        const reveal=play(pass,'open');
        expect(playerPage(reveal).picture).toEqual(startRound.pages[0]);
        const ready=play(reveal,'hide');
        expect(playerPage(ready)).toEqual({...turn,phase:'listen'});
        expect(play(ready,'open')).toBe(ready);
    });
    it('allows checking, changing and requesting another clue before the first submission',()=>{
        const state=play(start(),'start','pass','open','hide');
        const correct=state.pages[0].place;
        const draft=play(state,choose(places.find(p=>p!==correct)));
        expect(playerPage(draft).picture).toBeNull();
        const other=play(draft,'change',choose(correct));
        expect(other.missed).toBeFalsy();
        const again=play(other,'again');
        expect(again.phase).toBe('pass');
        expect(playerPage(again).picture).toBeNull();
        expect(playerPage(play(again,'open')).picture.place).toBe(correct);
        const found=play(again,'open','hide',choose(correct),'check');
        expect(found.phase).toBe('match');
        expect(found.history).toEqual([{thing:state.pages[0].thing,askedAgain:true,missed:false,matched:true}]);
    });
    it('lets the listener check a misunderstanding with a partner or compare the drawings',()=>{
        const state=play(start(),'start','pass','open','hide');
        const first=state.pages[0];
        const wrong=places.find(p=>p!==first.place);
        const miss=play(state,choose(wrong),'check');
        expect(playerPage(miss)).toMatchObject({phase:'miss',attempt:wrong,picture:null});
        expect(play(miss,choose(first.place),'next')).toBe(miss);
        const replay=play(miss,'again','open');
        expect(playerPage(replay).picture).toEqual(first);
        const success=play(replay,'hide',choose(first.place),'check');
        expect(success.history[0]).toMatchObject({askedAgain:true,missed:true,matched:true});
        const compare=play(miss,'compare');
        expect(playerPage(compare).picture).toEqual(first);
        expect(compare.history[0]).toMatchObject({askedAgain:false,missed:true,matched:false});
        expect(play(compare,'check','compare')).toBe(compare);
    });
    it('never requires a guess when a player wants to see a model',()=>{
        const state=play(start(),'start','pass','open','hide');
        const reveal=play(state,'compare');
        expect(reveal.history[0]).toMatchObject({missed:false,matched:false});
        expect(reveal.phase).toBe('compare');
        expect(play(reveal,'next').phase).toBe('ask');
    });
    it('rotates the speaker and removes the previous guess, even after several repairs',()=>{
        let state=play(start(),'start');
        for(let i=0;i<4;i++) {
            expect(playerPage(state)).toMatchObject({
                phase:'ask',picture:null,attempt:null,askedAgain:false,missed:false,
                asking:i%2?'Moon':'Sun',giving:i%2?'Sun':'Moon'
            });
            const good=state.pages[i].place;
            state=play(state,'pass','open','hide','again','open','hide',choose(good),'check','next');
            expect(state.history).toHaveLength(i+1);
        }
        expect(state.phase).toBe('done');
        expect(playerPage(state).picture).toBeNull();
        expect(play(state,'start','pass','next','open',choose('on'))).toBe(state);
        expect(partnerGame().history).toEqual([]);
    });
    it('ignores invalid places and events that arrive after the page changed',()=>{
        const first=start();
        expect(play(first,'open',choose('on'),'hide','again','next')).toBe(first);
        const listening=play(first,'start','pass','open','hide');
        expect(play(listening,choose('toString'),choose(undefined),choose(null),'next','hide')).toBe(listening);
        const draft=play(listening,choose('front'));
        expect(play(draft,choose('on'),'next','hide','open')).toBe(draft);
    });
});
