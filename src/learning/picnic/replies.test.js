import { describe, expect, it } from 'vitest';
import { hearPlan, followUp, readMessage } from './plans';

// Author-written regression cases. A cross-product exercises the grammar,
// but its size says nothing about the share of real replies recognised.
const expected={library:{time:'four',place:'library'},market:{time:'five',place:'market'}};
// In each pattern @ and # are the intended place and time. The other
// booking supplies % and & for cases with contradictory information.
const data={
    fr:{
        venues:{
            library:['à la bibliothèque','a la bibliotheque','à la biblio','bibliothèque','dans la bibliothèque'],
            market:['au marché','au marché couvert','dans le marché','marche','à l’intérieur du marché couvert']
        },
        times:{
            four:[
                'à quatre heures','à quatre heures de l’après-midi','à seize heures','à 4 h','à 16 h','16h00',
                '16 h 00','16:00','4','à quatre heures pile'
            ],
            five:[
                'à cinq heures','à cinq heures de l’après-midi','à dix-sept heures','à 5 h','à 17 h','17h00',
                '17 h 00','17:00','5','à cinq heures pile'
            ]
        },
        messages:[
            '@ #','# @','On se retrouve @ #.','RDV # @.','Salut Lina ! On se voit @ #.',
            'Coucou ! Rendez-vous # @.','On se retrouve # @, d’accord.','Lina, @ #, merci !'
        ],
        no: 'Non, ',
        uncertain:[
            'pas @ #','@ ou % #','@ # ou &','@ # demain','@ # ?','@ # mais pas aujourd’hui','@ après #',
            '@ avant #','@ # sauf le dimanche','@ # je crois','@ à 16h30','@ à 4 h 15','@ à six heures',
            '@ entre # et &','@ vers #','peut-être @ #','je ne peux pas venir @ #','@ à minuit','@ à 17:05',
            '@ de # à &'
        ],
        alternatives:[
            'On se donne rendez-vous @ #.','On peut se retrouver @ #.','Viens me rejoindre @ #.',
            'Retrouve-moi # @.','Je te retrouve @ #.','Attends-moi @ #.','À tout à l’heure, @ # !',
            'À plus tard, @ # !','Ça marche pour moi, @ #.','Le rendez-vous est @ #.','Ce sera @ #.',
            'Retrouvons-nous @ #.','RDV @ #.','Je t’attends @ #.','On va @ #.','Je serai @ #.'
        ]
    },
    es:{
        venues:{
            library:['en la biblioteca','en la biblio','la biblioteca','biblioteca','biblio'],
            market:['en el mercado','en el mercado cubierto','mercado','el mercado','en el mercado techado']
        },
        times:{
            four:[
                'a las cuatro','a las cuatro de la tarde','a las dieciséis','a las 4 pm','a las 16:00','4 p. m.',
                '16:00','a las 4','4','a las cuatro en punto'
            ],
            five:[
                'a las cinco','a las cinco de la tarde','a las diecisiete','a las 5 pm','a las 17:00','5 p. m.',
                '17:00','a las 5','5','a las cinco en punto'
            ]
        },
        messages:[
            '@ #','# @','Nos vemos @ #.','Quedamos # @.','¡Hola, Lina! Nos vemos @ #.',
            'Hola, nos encontramos # @.','Nos vemos # @, por favor.','Lina, @ #, gracias.'
        ],
        no: 'No, ',
        uncertain:[
            'no @ #','@ o % #','@ # o &','@ # mañana','¿@ #?','@ # pero no hoy','@ después de #','@ antes de #',
            '@ # menos el domingo','@ # creo','@ a las 16:30','@ a las cuatro y cuarto','@ a las seis',
            '@ entre # y &','@ como #','quizás @ #','no puedo ir @ #','@ a la medianoche','@ a las 17:05',
            '@ de # a &'
        ],
        alternatives:[
            'Nos juntamos @ #.','Nos podemos ver @ #.','Encuéntrame @ #.','Mejor # @.','Te veo @ #.',
            'Espérame @ #.','Hasta luego, @ #.','Nos vemos al rato, @ #.','Me parece bien, @ #.','La cita es @ #.',
            'Será @ #.','Nos reunimos @ #.','Quedamos @ #.','Te espero @ #.','Nos vamos a ver @ #.',
            'Voy a estar @ #.'
        ]
    }
};

for(const [lang,d] of Object.entries(data)) {
    const samples=Object.values(expected);
    function eachBooking(check) {
        for(const [index,plan] of samples.entries()) {
            const other=samples[1-index];
            for(const place of d.venues[plan.place]) for(const time of d.times[plan.time]) {
                const fill=t=>t.replace('@',place).replace('#',time)
                    .replace('%',d.venues[other.place][0]).replace('&',d.times[other.time][0]);
                check({plan,place,time,fill});
            }
        }
    }
    describe('Picnic messages · '+lang,()=>{
        it('hears the plan from same-day promises, invitations and arrangements',()=>{
            for(const plan of samples) for(const pattern of d.alternatives) {
                const message=pattern.replace('@',d.venues[plan.place][0]).replace('#',d.times[plan.time][0]);
                expect(hearPlan(lang,message),message).toEqual({plan,next:'confirm'});
            }
        });
        it('covers both detail orders, greetings, short venue names and clock formats',()=>{
            eachBooking(({plan,fill})=>{
                for(const msg of d.messages) for(const text of [fill(msg),fill(msg).toUpperCase()]) {
                    expect(hearPlan(lang,text),text).toEqual({plan,next:'confirm'});
                }
            });
        });
        it('asks for the missing detail or repairs an unavailable booking',()=>{
            eachBooking(({plan,place,time,fill})=>{
                for(const [a,b,ask] of [[place,time,'askTime'],[time,place,'askPlace']]) {
                    const state=hearPlan(lang,a);
                    expect(state.next,a).toBe(ask);
                    expect(hearPlan(lang,b,state.plan),a+' / '+b).toEqual({plan,next:'confirm'});
                }
                const clash=hearPlan(lang,fill('@ &'));
                expect(clash.next).toBe('mismatch');
                expect(hearPlan(lang,time,clash.plan)).toEqual({plan,next:'confirm'});
                const reply=plan.place==='library'?time:place;
                for(const prefix of ['',d.no]) expect(followUp(lang,prefix+reply,plan.place)).toBe('settled');
                expect(followUp(lang,fill('% &'),plan.place)).toBe('check');
            });
        });
        it('keeps ambiguity, negation, conditions, other dates and unsupported times unresolved',()=>{
            eachBooking(({plan,fill})=>{
                for(const message of d.uncertain) {
                    const text=fill(message);
                    expect(hearPlan(lang,text),text).toEqual({plan:{},next:'clarify'});
                    expect(followUp(lang,text,plan.place),text).toBe('clarify');
                }
            });
        });
    });
}

const repairs={
    fr:{
        time:['À quatre heures, pas à cinq.','Non, pas à cinq heures, à quatre heures !',
            'Ce n’est pas à cinq, c’est à quatre.','Pas à 17 h mais à 16 h.','À 4 h et non à 5 h.'],
        place:['Au marché, pas à la bibliothèque.', 'Non ! Pas à la bibliothèque, au marché.',
            'Ce n’est pas à la bibliothèque mais au marché.','Au marché et non à la biblio.'],
        reverse:['À cinq heures, pas à quatre.','À la bibliothèque, pas au marché.'],
        unclear:['Pas à la bibliothèque.','Pas à cinq, pas à quatre.','À quatre, pas à quatre.',
            'Pas à quatre mais au marché.','À quatre, pas à la bibliothèque.','Pas à cinq, à quatre ou à six.',
            'Pas à cinq, à quatre demain.','Je ne peux pas à quatre.','Pas à cinq, je ne sais pas.','Pas à cinq, à quatre ?']
    },
    es:{
        time:['A las cuatro, no a las cinco.','No a las cinco, a las cuatro.','No es a las cinco, es a las cuatro.',
            'No a las 17:00 sino a las 16:00.','A las 4 y no a las 5.'],
        place:['En el mercado, no en la biblioteca.','¡No, no en la biblioteca, en el mercado!',
            'No es en la biblioteca sino en el mercado.','En el mercado y no en la biblio.'],
        reverse:['A las cinco, no a las cuatro.','En la biblioteca, no en el mercado.'],
        unclear:['No en la biblioteca.','No a las cinco, no a las cuatro.','A las cuatro, no a las cuatro.',
            'No a las cuatro sino en el mercado.','A las cuatro, no en la biblioteca.','No a las cinco, a las cuatro o a las seis.',
            'No a las cinco, a las cuatro mañana.','No puedo a las cuatro.','No a las cinco, no sé.','¿No a las cinco, a las cuatro?']
    }
};
for(const [lang,cases] of Object.entries(repairs)) {
    it(lang+' · accepts a contrast between two different values of the same detail while repairing',()=>{
        for(const text of cases.time) {
            expect(readMessage(lang,text,true),text).toEqual({time:'four'});
            expect(followUp(lang,text,'library')).toBe('settled');
            expect(followUp(lang,text,'market')).toBe('check');
            expect(hearPlan(lang,text,{place:'library'})).toEqual({plan:expected.library,next:'confirm'});
        }
        for(const text of cases.place) {
            expect(readMessage(lang,text,true),text).toEqual({place:'market'});
            expect(followUp(lang,text,'market')).toBe('settled');
            expect(followUp(lang,text,'library')).toBe('check');
            expect(hearPlan(lang,text,{time:'five'})).toEqual({plan:expected.market,next:'confirm'});
        }
        expect(followUp(lang,cases.reverse[0],'library')).toBe('check');
        expect(followUp(lang,cases.reverse[1],'market')).toBe('check');
    });
    it(lang+' · refuses to infer a first plan from a negation or act on a partial contrast',()=>{
        for(const text of [...cases.time,...cases.place,...cases.reverse,...cases.unclear]) {
            expect(hearPlan(lang,text),text).toEqual({plan:{},next:'clarify'});
        }
        for(const text of cases.unclear) expect(readMessage(lang,text,true),text).toBeNull();
    });
}
