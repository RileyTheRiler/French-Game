import { describe, expect, it } from 'vitest';
import { readMessage as picnic } from '../src/learning/picnic/plans.js';
import { interpret as book } from '../src/learning/exchange/interpret.js';
import { readHandoff as kite } from '../src/learning/return/meeting.js';
import { meetings } from './meeting-cases.js';

for(const [task,read] of Object.entries({picnic,kite,book})){
    for(const lang of ['fr','es']){
        const {direct,revise,ask}=meetings[task][lang];
        describe(task+' · '+lang,()=>{
            it('reads full arrangements and preserves partial messages',()=>{
                for(const [line,place,time] of direct){
                    const goal={...(place?{place}:{}),...(time?{time}:{})};
                    expect(read(lang,line),line).toEqual(goal);
                    expect(read(lang,line,true),line).toEqual(goal);
                }
            });
            it('accepts a complete correction without filling in the unchanged detail',()=>{
                for(const [line,place,time] of revise){
                    const goal={...(place?{place}:{}),...(time?{time}:{})};
                    expect(read(lang,line,true),line).toEqual(goal);
                }
            });
            it('asks for clarification on the first and second attempt',()=>{
                for(const line of ask){
                    expect(read(lang,line),line).toBeNull();
                    expect(read(lang,line,true),line).toBeNull();
                }
            });
        });
    }
}

const conflicts={
    fr:{
        time:'à trois heures, à la même heure',
        place:'au même endroit, à la gare',
        wrong:'Sam t’attend au parc à deux heures.',
        other:'Alex t’attend au marché à cinq heures.',
        doubled:'à deux heures, au même endroit, au même endroit',
        neither:'À la même heure, au même endroit.',
        fresh:'Finalement, à la gare, à la même heure.',
        nearby:'Alex t’attend devant la gare à quinze heures.',
        uncertain:'Je ne sais pas si Alex sera à la gare à deux heures.'
    },
    es:{
        time:'a las tres, a la misma hora',
        place:'en el mismo lugar, en la estación',
        wrong:'Sam te espera en el parque a las dos.',
        other:'Alex te espera en el mercado a las cinco.',
        doubled:'a las dos, en el mismo lugar, en el mismo lugar',
        neither:'A la misma hora en el mismo lugar.',
        fresh:'Mejor en la estación, a la misma hora.',
        nearby:'Alex te espera frente a la estación a las tres.',
        uncertain:'No sé si Alex estará en la estación a las dos.'
    }
};
for(const [lang,items] of Object.entries(conflicts)){
    it(lang+' · an unchanged detail has to refer back to something',()=>{
        for(const text of Object.values(items)){
            expect(book(lang,text),text).toBeNull();
            if(text!==items.fresh)expect(book(lang,text,true),text).toBeNull();
        }
        expect(book(lang,items.fresh,true)).toEqual({place:'station'});
        for(const read of [picnic,kite]) expect(read(lang,items.other,true)).toBeNull();
    });
}
