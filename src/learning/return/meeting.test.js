import { describe, expect, it } from 'vitest';
import { readMessage } from '../picnic/plans';
import { begin, dropoff, meeting, next, readHandoff, sites, times } from './meeting';

const earlier={place:'market',time:'four'};
const later={place:'bakery',time:'five'};
const valid={
    fr:[
        ['À la boulangerie à cinq heures.',later],['17 h, à la boulangerie !',later],
        ['Rendez-vous à la boulangerie à 17h00',later],['je t’attends a la boulangerie a cinq heures',later],
        ['Au marché, à seize heures.',earlier],['On se retrouve à 16:00 au marché couvert.',earlier],
        ['Pas au marché, à la boulangerie.',{place:'bakery'}],['À quatre heures, pas à cinq.',{time:'four'}],
        ['À la boulangerie',{place:'bakery'}],['16 h',{time:'four'}]
    ],
    es:[
        ['En la panadería a las cinco.',later],['A las 17:00 en la panaderia',later],
        ['Nos vemos a las cinco de la tarde en la panadería.',later],['A las 5 p. m., en la panadería',later],
        ['Quedamos en el mercado a las cuatro.',earlier],['Te espero a las cuatro en el mercado.',earlier],
        ['No en el mercado, sino en la panadería.',{place:'bakery'}],['A las cuatro, no a las cinco.',{time:'four'}],
        ['En la panadería',{place:'bakery'}],['16:00',{time:'four'}]
    ]
};
const unclear={
    fr:['La boulangerie ou le marché','Pas au marché','À quatre heures et demie','À la gare à quatre heures',
        'À la bibliothèque à quatre heures','Jamais à la boulangerie','Marché ?','vers 4 ou 5', '4-5 h','à -4 h','je pars de la boulangerie'],
    es:['En la panadería o el mercado','No en el mercado','A las cuatro y media','En la estación a las cuatro',
        'A las cuatro en la biblioteca','Nunca en la panadería','¿El mercado?', 'a las 4 o a las 5','4-5','a las -4','salgo de la panadería']
};

for(const lang of ['fr','es']) {
    describe(lang+' · a new message after the picnic',()=>{
        it('distinguishes a useful fragment from an uncertain instruction',()=>{
            for(const [line,result] of valid[lang]) expect(readHandoff(lang,line,true),line).toEqual(result);
            for(const line of unclear[lang]) expect(readHandoff(lang,line,true),line).toBeNull();
            expect(readMessage(lang,valid[lang][0][0])).toBeNull();
        });
        it('supports eight arrangements and a second attempt at each one',()=>{
            for(const place of sites) for(const time of times) for(const change of ['time','place']) {
                const plan={place,time};
                const route=(state,draft)=>next(state,{type:'write',lang,draft});
                let state=begin({place:'market',settled:true},change);
                expect(state.origin).toBe('market');
                expect(state.phase).toBe('invite');
                state=route(state,meeting(lang,{place}));
                expect(state.reply).toBe('time');
                expect(state.plan).toEqual({place});
                state=route(state,meeting(lang,{time}));
                expect(state.phase).toBe('confirm');
                expect(state.plan).toEqual(plan);
                state=next(state,{type:'change'});
                state=route(state,meeting(lang,plan));
                state=next(state,{type:'send'});
                expect(state.phase).toBe('news');
                const correct=dropoff(state);
                const keep=change==='time'?'place':'time';
                expect(correct[keep]).toEqual(plan[keep]);
                expect(correct[change]).not.toEqual(plan[change]);
                state=next(state,{type:'relay'});
                expect(state.answer).toEqual({});
                state=route(state,meeting(lang,{time}));
                expect(state.reply).toBe('place');
                state=route(state,meeting(lang,{place}));
                expect(state.phase).toBe('check');
                expect(state.answer).toEqual(plan);
                state=next(state,{type:'send'});
                expect(state.phase).toBe('relay');
                expect(state.conflict).toBe(change);
                state=route(state,meeting(lang,{[change]:correct[change]}));
                expect(state.phase).toBe('check');
                expect(state.answer).toEqual(correct);
                state=next(state,{type:'send'});
                expect(state.phase).toBe('done');
                expect(state.plan).toEqual(plan);
                expect(state.answer).toEqual(correct);
            }
        });
        it('does not route anyone on ambiguous, personal or stale input',()=>{
            const state=begin({place:'library',settled:false},'place');
            expect(state.origin).toBe('new');
            expect(begin({place:'library',settled:true},'place').origin).toBe('library');
            const privateLine='Mona 975321';
            const event={type:'write',lang,draft:privateLine};
            const result=next(state,event);
            expect(result.plan).toEqual({});
            expect(result.reply).toBe('clarify');
            expect(JSON.stringify(result)).not.toContain(privateLine);
            expect(next(result,{type:'send'})).toBe(result);
            expect(next(result,{type:'relay'})).toBe(result);
        });
    });
}
