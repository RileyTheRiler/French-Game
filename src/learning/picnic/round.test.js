import {describe,expect,it} from 'vitest';
import {begin,nextRound} from './round';
import {lines} from './lines';
import {slots} from './plans';

describe.each(['fr','es'])('%s · a change in the weather',lang=>{
    for(const place of ['library','market']) {
        const {time,needed}=slots[place];
        const text=id=>lines[lang][id][0];
        it('responds to a change of plans and a misunderstanding at the '+place,()=>{
            let round=begin();
            const doIt=(type,key,draft)=>{round=nextRound(round,{type,key,draft,lang});return round;};
            const send=draft=>doIt('send',null,draft);
            expect(doIt('write').phase).toBe('ask');
            expect(doIt('ask','bus').asked).toEqual(['bus']);
            expect(doIt('ask','bus').asked).toEqual(['bus']);
            expect(doIt('ask','guests').asked).toEqual(['bus','guests']);
            expect(doIt('write').phase).toBe('write');
            expect(send('This is a private draft').reply).toBe('clarify');
            expect(JSON.stringify(round)).not.toContain('private');
            expect(doIt('yes').phase).toBe('write');
            expect(send(text('marketPlan')).phase).toBe('confirm');
            expect(doIt('change').plan).toEqual({});
            expect(send(text(place)).reply).toBe('askTime');
            expect(send(text(time)).phase).toBe('confirm');
            expect(doIt('yes').phase).toBe('meet');
            expect(round.plan).toEqual({place,time});
            round=begin({place,settled:false});
            expect(doIt('open').phase).toBe('repair');
            expect(send('?').reply).toBe('clarify');
            expect(send(text(needed==='time'?'five':'library')).reply).toBe('check');
            expect(send(text(needed==='time'?time:place)).phase).toBe('done');
            expect(begin({place,settled:true}).phase).toBe('done');
            expect(doIt('again')).toEqual(begin());
        });
    }
});
