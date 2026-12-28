import { describe, expect, it } from 'vitest';
import { initialProfile } from '../model';
import { validProfile } from '../storage';
import { lines } from './lines';
import { readMessage, hearPlan, followUp, rememberPlan, slots } from './plans';

const library={place:'library',time:'four'};
const market={place:'market',time:'five'};

describe.each(['fr','es'])('picnic messages in %s',lang=>{
    const book=lines[lang];
    const word=id=>book[id][0];
    const hear=(s,plan)=>hearPlan(lang,s,plan);

    it('lets the same facts arrive together, in either order, or across two messages',()=>{
        for (const plan of [market,library]) {
            const place=word(plan.place),time=word(plan.time);
            const full={plan,next:'confirm'};
            expect(hear(word(plan.place+'Plan'))).toEqual(full);
            expect(hear(place+' '+time)).toEqual(full);
            expect(hear(time+' '+place)).toEqual(full);
            expect(hear(place)).toEqual({plan:{place:plan.place},next:'askTime'});
            expect(hear(time)).toEqual({plan:{time:plan.time},next:'askPlace'});
            expect(hear(time,hear(place).plan)).toEqual(full);
            expect(hear(place,hear(time).plan)).toEqual(full);
        }
    });

    it('handles a booking conflict and keeps the remaining detail on repair',()=>{
        const {plan,next}=hear(word('library')+' '+word('five'));
        expect(next).toBe('mismatch');
        expect(hear(word('four'),plan)).toEqual({plan:library,next:'confirm'});
        expect(hear(word('market'),plan)).toEqual({plan:market,next:'confirm'});
        expect(hear('...',plan)).toEqual({plan,next:'clarify'});
        expect(hear(word('marketPlan'),{time:'four'})).toEqual({plan:market,next:'confirm'});
    });

    it('asks the second person for precisely the missed detail',()=>{
        for (const {place,time} of [library,market]) {
            const needsTime=slots[place].needed==='time';
            const check=input=>followUp(lang,input,place);
            expect(check('!!!')).toBe('clarify');
            expect(check(word(needsTime?'five':'library'))).toBe('check');
            expect(check(word(needsTime?place:time))).toBe(needsTime?'askTime':'askPlace');
            expect(check(word(needsTime?time:place))).toBe('settled');
            expect(check(word(place+'Plan'))).toBe('settled');
            expect(check(word('library')+' '+word('five'))).toBe('check');
        }
    });

    it('cannot schedule on a stray keyword, conflicting time, unknown, question or negation',()=>{
        const no=lang==='fr'?'Non':'No';
        for(const text of ['', ' ', word('yes'),word('change'), word('market')+' '+word('library'),
            no+' '+word('market'), word('library')+' ?',word('four')+' '+word('five'),
            word('library')+' 18:00', '10:00','14:00','15','16:01','4:30','4.30','-3','-5','4–5',
            word('market')+' 5:15',word('four')+' or '+word('five'),'merci'.repeat(100),
            '500','50','4 h 40','5 a.m.', word('market')+' 5 5','library four','not 5',
            '4h30','<script>4</script>',null,undefined,19]) {
            expect(hear(text),String(text)).toEqual({plan:{},next:'clarify'});
        }
    });
});

it('takes everyday forms, accent omissions, shortened words and exact 24-hour times',()=>{
    for(const text of ['Au marché à 17 h','A cinq heures on se voit au marche','RDV 17h00 au marché couvert',
        'On se retrouve au marché à cinq heures.','17:00, au marché','Marché, à dix-sept heures !',
        'Coucou Lina ! À 5 heures de l’après-midi au marché.']) {
        expect(readMessage('fr',text),text).toEqual(market);
    }
    for (const text of ['On se retrouve à la biblio à 16h.','bibliotheque a quatre heures','16:00 bibliothèque',
        'Bonjour, rendez-vous à la bibliothèque à seize heures !']) {
        expect(readMessage('fr',text),text).toEqual(library);
    }
    for (const text of ['En el mercado a las cinco','Nos vemos a las cinco en el mercado',
        'A las 5 p.m. en el mercado techado','Hola, Lina. A las cinco de la tarde en el mercado.',
        '5pm, mercado','Nos vemos en el mercado a las 17:00.','17h mercado']) {
        expect(readMessage('es',text),text).toEqual(market);
    }
    for (const text of ['A las cuatro en la biblio','Nos vemos a las 4 pm en la biblioteca.',
        'A las dieciséis en la biblioteca.','biblioteca 16:00']) {
        expect(readMessage('es',text),text).toEqual(library);
    }
    expect(followUp('fr','Non, à quatre heures !','library')).toBe('settled');
    expect(followUp('es','¡No, en el mercado!','market')).toBe('settled');
    expect(readMessage('es','no en el mercado',true)).toBeNull();
    expect(readMessage('fr','Non, au marché')).toBeNull();
    expect(readMessage('es','À la bibliothèque.')).toBeNull();
    expect(readMessage('fr','En la biblioteca.')).toBeNull();
});

it('remembers only the confirmed plan and completion, leaving age, scores and review dates alone',()=>{
    const empty=initialProfile();
    const planned=rememberPlan(empty,'library');
    expect(validProfile(empty)).toBe(true);
    expect(validProfile(planned)).toBe(true);
    expect(planned).toEqual({...empty,picnic:{place:'library',settled:false}});
    expect(rememberPlan(planned,'market',true)).toBe(planned);
    expect(rememberPlan(planned,'other')).toBe(planned);
    expect(rememberPlan(planned,'library',true)).toEqual({...empty,picnic:{place:'library',settled:true}});
    for(const bad of [{place:'other',settled:true},{place:'library'},[],null,9]){
        expect(validProfile({...empty,picnic:bad})).toBe(false);
    }
});
