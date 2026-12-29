import { expect, it } from 'vitest';
import { readMessage } from '../picnic/plans.js';
import { readHandoff } from '../return/meeting.js';
import { appointment, askAgain, details, hours, places, swapLines, updateLine } from './lines.js';
import { begin, deal, matches, outcome, question, step } from './round.js';
import { interpret } from './interpret.js';
import { phraseTokens } from '../../pronunciation/tokenize.js';
import { analyzeWord } from '../../pronunciation/analyze.js';

const cards=Array.from({length:8},(_,i)=>deal(null,(i+.5)/8));
const all=Object.keys(places).flatMap(place=>Object.keys(hours).map(time=>({place,time})));
const pick=[null,...Object.keys(places)].flatMap(place=>[null,...Object.keys(hours)].map(time=>({place,time})));
const advance={type:'next'};
const run=(start,...events)=>events.reduce(step,start);
const pass=(card,mode)=>run(begin(card),{type:'start',mode},
    {type:'help',part:'first',kind:'text'},advance,{type:'help',part:'update',kind:'play'},advance);

it('changes one detail and balances both hours, places and kinds of update',()=>{
    expect(new Set(cards.map(card=>JSON.stringify(card))).size).toBe(8);
    for(const goal of all) for(const key of details)
        expect(cards.filter(c=>matches(c.target,goal)&&c.change===key)).toHaveLength(1);
    for(const card of cards) {
        expect(details.filter(field=>card.target[field]!==card.original[field])).toEqual([card.change]);
        const options=[0,.34,.67,.9999].map(roll=>deal(card,roll));
        expect(new Set(options).size).toBe(3);
        for(const next of options){
            expect(next.change).not.toBe(card.change);
            expect(next.target).not.toEqual(card.target);
        }
    }
});

it('gives every initial and final listener decision its own interpretation',()=>{
    for(const card of cards) for(const first of pick){
        const sent=step(pass(card,'pair'),{type:'say',spoken:true});
        expect(sent.phase).toBe('pass');
        expect(sent.pending).toBeNull();
        const start=run(sent,advance,{type:'mark',pick:first},advance);
        expect(start.first).toEqual(first);
        expect(start.phase).toBe('check');
        expect(start).not.toHaveProperty('pending');
        const kept=step(start,{type:'keep'});
        expect(kept.first).toEqual(kept.final);
        for(const end of pick){
            const repair=run(start,{type:'correct'},{type:'say',text:'A private correction'});
            expect(repair.pending).toBe('A private correction');
            const closed=run(repair,advance,{type:'mark',pick:end});
            expect(closed.phase).toBe('together');
            expect(JSON.stringify(closed)).not.toContain('private');
            const result=step(closed,advance);
            expect(result).toMatchObject({phase:'done',first,final:end,methods:['aloud','written']});
            expect(matches(result.final,card.target)).toBe(end.place===card.target.place&&end.time===card.target.time);
            for(const key of details){
                const value=outcome(result.first,card.target)[key];
                expect(value).toBe(first[key]===null?'unclear':first[key]===card.target[key]?'same':'different');
            }
        }
    }
});

it('does not allow an accidental shortcut to reveal a private plan, message or result',()=>{
    const state=step(begin(cards[2]),{type:'start',mode:'pair'});
    expect(step(state,advance)).toBe(state);
    expect(step(state,{type:'help',part:'update',kind:'play'})).toBe(state);
    const s=pass(cards[2],'pair');
    for(const text of ['  ','X'.repeat(181)]) expect(step(s,{type:'say',text})).toBe(s);
    const pending=step(s,{type:'say',text:'  Hola  '});
    expect(pending.pending).toBe('Hola');
    expect(step(pending,{type:'mark',pick:all[0]})).toBe(pending);
    const listener=step(pending,advance);
    for(const invalid of [undefined,{},true,{place:'library',time:'three'},{time:'two'},{place:'park',time:'four'}]){
        expect(step(listener,{type:'mark',pick:invalid})).toBe(listener);
    }
    expect(step(listener,{type:'keep'})).toBe(listener);
    expect(step(listener,{type:'correct'})).toBe(listener);
    expect(step(listener,{type:'help',part:'first',kind:'play'})).toBe(listener);
    expect(step(listener,advance)).toBe(listener);
});

it('distinguishes access to text, meaning, pace and repetitions for each of the two messages',()=>{
    const state=pass(cards[4],'solo');
    const next=run(state,{type:'help',part:'first',kind:'meaning'},{type:'help',part:'update',kind:'slow'});
    expect(next.help).toEqual({first:{text:true,meaning:true,plays:0},update:{plays:2,slow:true}});
    expect(step(next,{type:'say',spoken:true})).toBe(next);
    expect(question({})).toBe('both');
    expect(question({place:'station'})).toBe('time');
    expect(question({time:'two'})).toBe('place');
    expect(question(next.card.target)).toBeNull();
});

for(const lang of ['fr','es']){
    const french=lang==='fr';
    const where=french?['à la gare','au parc']:['en la estación de tren','en el parque'];
    const when=french?['à deux heures','à trois heures']:['a las dos','a las tres'];
    const message=plan=>appointment(lang,plan)[0];
    const send=(text)=>({type:'say',text,lang});
    it(lang+' · accepts every model, both orders and an update made in two messages',()=>{
        for(const card of cards){
            const goal=card.target;
            const place=where[goal.place==='station'?0:1];
            const time=when[goal.time==='two'?0:1];
            const ready=pass(card,'solo');
            for(const wording of [message(goal),place+' '+time,time+', '+place]){
                const result=run(ready,send(wording),{type:'keep'});
                expect(result.phase).toBe('done');
                expect(result.first).toEqual(goal);
                expect(result.final).toEqual(goal);
                expect(JSON.stringify(result)).not.toContain(wording);
            }
            for(const [a,b] of [[place,time],[time,place],[message(card.original),card.change==='place'?place:time]]){
                const fixed=run(ready,send(a),{type:'correct'},send(b));
                expect(fixed.first).not.toEqual(goal);
                expect(fixed.final).toEqual(goal);
                expect(fixed.phase).toBe('done');
            }
            expect(readHandoff(lang,message(card.target))).toBeNull();
            expect(readMessage(lang,message(card.target))).toBeNull();
        }
    });
    it(lang+' · can tell Noa both parts and then repeat the exact update without guessing',()=>{
        for(const card of cards) {
            const empty=pass(card,'solo');
            const first=step(empty,send(message(card.original)));
            const update=updateLine(lang,card)[0];
            const revised=run(first,{type:'correct'},send(update));
            expect(first.first).toEqual(card.original);
            expect(revised.final).toEqual(card.target);
            expect(interpret(lang,update)).toBeNull();
            const key=card.change;
            expect(interpret(lang,update,true)).toEqual({[key]:card.target[key]});
            // An unknown detail stays unknown even if the speaker says "same".
            const partial=step(empty,send('???'));
            const result=run(partial,{type:'correct'},send(update));
            expect(result.final).toEqual({[key]:card.target[key]});
            expect(matches(result.final,card.target)).toBe(false);
        }
    });
    it(lang+' · gives the listener a chance to say when the message is unclear',()=>{
        const card=cards[0];
        const s=pass(card,'solo');
        const t=step(s,send('wording this script cannot read'));
        expect(t.first).toEqual({});
        const r=run(t,{type:'correct'},send('???'));
        expect(r.phase).toBe('repair');
        expect(r.unread).toBe(true);
        const result=step(r,send(message(card.target)));
        expect(result.first).toEqual({});
        expect(result.final).toEqual(card.target);
        expect(JSON.stringify(result)).not.toContain('wording');
    });
    it(lang+' · spells out every offered word and preserves silent letters and separators',()=>{
        const lines=swapLines(lang);
        expect(new Set(lines).size).toBe(11);
        for(const card of cards) {
            expect(lines).toContain(updateLine(lang,card)[0]);
            expect(lines).toContain(appointment(lang,card.original)[0]);
        }
        for(const q of ['place','time','both'])expect(lines).toContain(askAgain(lang,q)[0]);
        for(const line of lines)for(const {word,next,phrase} of phraseTokens(line)){
            const reading=analyzeWord(word,lang,next,phrase);
            expect(reading.approximate,word).toBeFalsy();
            expect(reading.parts.map(p=>p.letters).join('').toLowerCase(),word).toBe(word.toLowerCase());
        }
    });
}

it('handles familiar informal, written and digital times, accents, and a correction in either order',()=>{
    const pairs=[
        ['fr','Salut, on se retrouve à la gare à 14 h 00 !'],
        ['es','En la estacion a las 2 p. m.'],
        ['fr','À quatorze heures à la gare.'],
        ['es','Nos vemos a las catorce horas en la estación de trenes.'],
        ['fr','À 2 heures de l’après-midi à la gare.'],
        ['es','A las dos de la tarde en la estación del tren.']
    ];
    for(const [lang,value] of pairs) expect(interpret(lang,value),value).toEqual({place:'station',time:'two'});
    for(const [lang,value] of [['fr','Non, à trois heures, pas à deux heures.'],['es','No a las dos sino a las tres.']]){
        expect(interpret(lang,value,true),value).toEqual({time:'three'});
        expect(interpret(lang,value)).toBeNull();
    }
    for(const [lang,value] of [['fr','Au parc, pas à la gare.'],['es','No en la estación, en el parque.']])
        expect(interpret(lang,value,true),value).toEqual({place:'park'});
});

it('will not route a book using just a keyword, negation, conflicting detail or another activity’s venue',()=>{
    const unclear={
        fr:['À la gare à 16 h','au parc demain','pas à trois heures','à la gare au parc','à 14:30','deux ou trois heures','à la bibliothèque','à 3–4 heures','à 2 heures du matin'],
        es:['en el parque a las cinco','no en la estación','en la estación de autobuses','en el parque en la estación','a las 14:05','a las dos o las tres','en el mercado','2-3','a las dos de la mañana']
    };
    for(const lang of ['fr','es']) for (const text of unclear[lang])
        expect(interpret(lang,text,true),text).toBeNull();
});
