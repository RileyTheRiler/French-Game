import { describe, expect, it } from 'vitest';
import { followUp, hearPlan, readMessage } from '../src/learning/picnic/plans.js';
import { readHandoff } from '../src/learning/return/meeting.js';
import { phraseTokens } from '../src/pronunciation/tokenize.js';
import { analyzeWord } from '../src/pronunciation/analyze.js';
import { correctionLines, correctionPair } from '../src/learning/picnic/corrections.js';
import { interpret } from '../src/learning/exchange/interpret.js';

// A speaker can explicitly give both parts of a plan AND reject one
// alternative. The rejection never supplies either part of the plan.
const picnic={
    read:readMessage,
    places:['library','market'],times:['four','five'],
    fr:['à la bibliothèque','au marché','à quatre heures','à cinq heures'],
    es:['en la biblioteca','en el mercado','a las cuatro','a las cinco']
};
const errands={
    picnic,
    kite:{
        read:readHandoff,
        places:['bakery','market'],times:['four','five'],
        fr:['à la boulangerie','au marché','à quatre heures','à cinq heures'],
        es:['en la panadería','en el mercado','a las cuatro','a las cinco']
    },
    book:{
        read:interpret,
        places:['station','park'],times:['two','three'],
        fr:['à la gare','au parc','à deux heures','à trois heures'],
        es:['en la estación','en el parque','a las dos','a las tres']
    }
};

for(const [name,scene] of Object.entries(errands)) for(const lang of ['fr','es']){
    const fr=lang==='fr', reject=fr?'pas ':'no ', instead=fr?'mais':'sino';
    const [here,there,now,later]=scene[lang];
    const read=(text,repair)=>scene.read(lang,text,repair);
    describe(name+' · '+lang,()=>{
        it('takes a whole plan before, around or after an explicitly refused alternative',()=>{
            for(const i of [0,1]) for(const j of [0,1]){
                const place=scene[lang][i],time=scene[lang][j+2];
                const plan={place:scene.places[i],time:scene.times[j]};
                for(const old of [scene[lang][1-i],scene[lang][3-j]]){
                    const no=reject+old;
                    const examples=[
                        place+' '+time+', '+no+'.',
                        time+' '+place+'. '+no+'.',
                        time+', '+no+', '+place+'.',
                        place+', '+no+', '+time+'.',
                        no+', '+instead+' '+time+' '+place+'.',
                        no+' '+instead+' '+place+' '+time+'.'
                    ];
                    for(const s of examples) for(const repair of [true,false]){
                        expect(read(s,repair),s).toEqual(plan);
                    }
                }
            }
        });
        it('asks again about conflicting, unknown and unpaired details',()=>{
            const other=fr?' ou ':' o ', tomorrow=fr?' demain':' mañana';
            const laterNo=reject+later,thereNo=reject+there;
            const plan=here+' '+now;
            for(const s of [
                plan+', '+reject+here,plan+', '+reject+now,plan+', '+laterNo+'?',
                plan+', '+laterNo+tomorrow,plan+tomorrow+', '+laterNo,
                plan+', '+laterNo+', '+thereNo,plan+', '+laterNo+', '+later,
                plan+', '+laterNo+', '+here,plan+', '+thereNo+', '+now,
                plan+', '+thereNo+' '+later,here+other+there+' '+now+', '+laterNo,
                plan+other+later+', '+thereNo,here+', '+laterNo,now+', '+thereNo,
                thereNo+', '+laterNo,plan+', '+reject+'18:30',plan+', '+reject+'18:00',
                plan+', '+laterNo+' '+(fr?'au même endroit':'en el mismo lugar'),
                plan+', '+(fr?'pas à la pharmacie':'no en la farmacia'),
                (fr?'peut-être ':'quizá ')+plan+', '+thereNo,
                plan+', '+thereNo+', '+(fr?'à la même heure':'a la misma hora'),
                plan+', '+(fr?'je ne peux pas ':'no puedo ir ')+later,
                plan+' '+(fr?'après ':'después de ')+later+', '+thereNo,
                // A refusal cannot splice two incomplete phrases together.
                here.split(' ')[0]+', '+thereNo+', '+here.slice(here.indexOf(' ')+1)+' '+now,
                here+' '+now.split(' ')[0]+', '+laterNo+', '+now.slice(now.indexOf(' ')+1),
                (fr?'on se':'nos')+', '+thereNo+', '+(fr?'retrouve ':'vemos ')+plan,
                plan+', '+laterNo+' '+instead
            ]){
                expect(read(s,false),s).toBeNull();
                expect(read(s,true),s).toBeNull();
            }
            // A single contrast is still only a reply, never a first plan.
            expect(read(now+', '+laterNo,false)).toBeNull();
            expect(read(now+', '+laterNo,true)).toEqual({time:scene.times[0]});
            expect(read(here+', '+thereNo,false)).toBeNull();
            expect(read(here+', '+thereNo,true)).toEqual({place:scene.places[0]});
        });
    });
}

it('keeps names, whole frames, clock notation and the two time windows separate',()=>{
    const goal={place:'station',time:'two'};
    for(const [lang,message] of [
        ['fr','Alex t’attend à la gare à deux heures, pas à trois.'],
        ['fr','Noa, Alex t’attend à la gare, pas au parc, à 14 h.'],
        ['fr','À 14 h 00 à la gare et non à 15 h.'],
        ['fr','Ce n’est pas au parc mais à la gare à deux heures.'],
        ['es','Alex te espera en la estación a las dos, no a las tres.'],
        ['es','Noa, Alex te espera en la estación, no en el parque, a las dos.'],
        ['es','No a las 3 p. m., sino a las 2 p. m. en la estación de tren.'],
        ['es','En la estación a las 14:00 y no a las 15:00.']
    ]){
        expect(interpret(lang,message),message).toEqual(goal);
        expect(readHandoff(lang,message,true),message).toBeNull();
        expect(readMessage(lang,message,true),message).toBeNull();
    }
    for(const [lang,message] of [
        ['fr','Sam t’attend à la gare à deux heures, pas à trois.'],
        ['es','Sam te espera en la estación a las dos, no a las tres.'],
        ['fr','Alex t’attend à la gare à deux heures, pas à quatre.'],
        ['es','Alex te espera en la estación a las dos, no a las cuatro.']
    ])expect(interpret(lang,message,true),message).toBeNull();
});

it('checks both facts against a booking before accepting a correction for Sam',()=>{
    const goal={place:'market',time:'five'};
    for(const [lang,good,clash] of [
        ['fr','Au marché à cinq heures, pas à la bibliothèque.','Au marché à quatre heures, pas à la bibliothèque.'],
        ['es','En el mercado a las cinco, no en la biblioteca.','En el mercado a las cuatro, no en la biblioteca.']
    ]){
        expect(hearPlan(lang,good)).toEqual({plan:goal,next:'confirm'});
        expect(hearPlan(lang,clash).next).toBe('mismatch');
        expect(followUp(lang,good,'market')).toBe('settled');
        expect(followUp(lang,clash,'market')).toBe('check');
    }
});

for(const lang of ['fr','es']) it(lang+' · all 18 model pairs preserve the final place and time in both orders',()=>{
    const models=[];
    for(const [name,{places,times,read}] of Object.entries(errands)){
        for(const [p,place] of places.entries()) for(const [t,time] of times.entries()){
            if(name==='picnic'&&p!==t)continue;
            const plan={place,time};
            for(const change of name==='picnic'?[p?'place':'time']:['place','time']){
                const other=change==='place'?places[1-p]:times[1-t];
                const pair=correctionPair(lang,plan,change,other);
                expect(pair).toHaveLength(2);
                if(lang==='es')expect(pair[1]).toContain(', sino ');
                for(const text of pair){
                    expect(read(lang,text),text).toEqual(plan);
                    expect(read(lang,text,true),text).toEqual(plan);
                    expect(text).not.toContain('undefined');
                    for(const {word,next,phrase} of phraseTokens(text)){
                        const sound=analyzeWord(word,lang,next,phrase);
                        expect(sound.approximate,word).toBeFalsy();
                        if(lang==='fr' && (word==='pas' || word==='mais')){
                            expect(sound.link).toEqual({sound:'z',next});
                            expect(sound.parts.at(-1)).toMatchObject({letters:'s',link:true,sound:'z'});
                        }
                        expect(sound.parts.map(b=>b.letters).join('').toLowerCase()).toBe(word.toLowerCase());
                    }
                }
                models.push(...pair);
            }
        }
    }
    expect(new Set(models).size).toBe(36);
    expect(correctionLines(lang)).toEqual(models);
});
