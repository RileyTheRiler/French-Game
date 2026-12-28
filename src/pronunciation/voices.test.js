import { describe, expect, it } from 'vitest';
import { contrasts } from '../learning/data/contrasts';
import { comparisonOnly, makePairs, pairPrompts, pairResults } from './pairs';

describe('Listening turns',()=>{
    for (const [lang, groups] of Object.entries(contrasts)) {
        it(lang+' holds back the closest recordings regardless of the right button or target',()=>{
            for(const group of groups) {
                for (const number of [0.01,0.22,0.56,0.97]) {
                    const fixed=()=>number;
                    const items=makePairs(group,fixed).map(question=>({group,question}));
                    const prompts=pairPrompts(items,fixed);
                    expect(prompts).toHaveLength(items.length);
                    const byVoice={A:[],B:[]};
                    for(const turn of prompts) {
                        const {question:{target,choices},voice}=turn;
                        const close=group.id==='e_eh'||choices.some(c=>c.word==='blond');
                        expect(comparisonOnly(turn)).toBe(close);
                        if(close) expect(voice).toBe('A');
                        byVoice[voice].push(group.pairs.some(row=>row[0]===target.word) ? 0 : 1);
                    }
                    if(group.id==='e_eh') expect(byVoice.B).toHaveLength(0);
                    else expect(prompts[0].voice).toBe('B');
                    if(items.length>=4&&items.every(turn=>!comparisonOnly(turn))) {
                        for(const sides of Object.values(byVoice)) expect(new Set(sides).size).toBe(2);
                    }
                }
            }
        });
    }

    it('counts attempts by the voice heard and leaves a free comparison out of both denominators',()=>{
        expect(pairResults([{correct:null,voice:'B'},{correct:true,voice:'A'},{correct:false,voice:'B'},
            {correct:true,voice:'device'},{correct:true,voice:'B'},{correct:null}])).toEqual({
            matched:3,answered:4,compared:2,byVoice:[
                {voice:'A',matched:1,answered:1},{voice:'B',matched:1,answered:2},{voice:'device',matched:1,answered:1}
            ]
        });
        expect(pairResults([{correct:null}])).toEqual({matched:0,answered:0,compared:1,byVoice:[]});
    });
});
