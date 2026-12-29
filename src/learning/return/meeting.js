import { locations, arrangementReader } from '../picnic/plans.js';

export const sites=['bakery','market'];
export const times=['four','five'];
const venues={
    fr:{market:locations.fr.market,bakery:/^(?:(?:a |dans )?(?:la )?boulangerie)(?= |$)/},
    es:{market:locations.es.market,bakery:/^(?:en |a )?(?:la )?panaderia(?= |$)/}
};

const phrases={
    fr:{bakery:'à la boulangerie',market:'au marché',four:'à quatre heures',five:'à cinq heures'},
    es:{bakery:'en la panadería',market:'en el mercado',four:'a las cuatro',five:'a las cinco'}
};

// A different list of venues keeps the previous picnic's library out of this
// exchange without changing how a learner can mention the time or repair it.
export const readHandoff=arrangementReader(venues,{
    fr:['Sam','Lina','Sam t’attend','Sam t’attendra','Sam sera','retrouve Sam','rejoins Sam'],
    es:['Sam','Lina','Sam te espera','Sam te va a esperar','Sam estará','Sam va a estar','busca a Sam','reúnete con Sam']
});

export function meeting(lang,{place,time}) {
    const phrase=phrases[lang];
    const first=place?phrase[place]:phrase[time];
    return first[0].toUpperCase()+first.slice(1)+(place && time?' '+phrase[time]:'')+'.';
}

export function begin(picnic,change=Math.random()<.5?'place':'time') {
    const origin=picnic?.settled && ['library','market'].includes(picnic.place)?picnic.place:'new';
    return {phase:'invite',origin,change,plan:{},answer:{}};
}

export function dropoff({plan,change}) {
    const {place,time}=plan;
    if(!place||!time) return null;
    return change==='place'
        ?{place:place==='market'?'bakery':'market',time}
        :{place,time:time==='four'?'five':'four'};
}

// The player chooses both initial details. Lina hasn't seen the plan and
// needs both, even though Sam only mentions what changed. Keep drafts local
// to the input, and preserve an already understood detail on a repair.
export function next(state,event) {
    const {phase,answer}=state;
    switch(event.type) {
    case 'write': {
        if(phase!=='invite'&&phase!=='relay') break;
        const target=phase==='invite'?'plan':'answer';
        const previous=state[target];
        const filled=previous.place||previous.time;
        const message=readHandoff(event.lang,event.draft,Boolean(filled));
        if(!message) return {...state,reply:'clarify'};
        const heard={...previous,...message};
        const reply=!heard.place?'place':!heard.time?'time':null;
        return {...state,[target]:heard,reply,
            phase:reply?phase:phase==='invite'?'confirm':'check'};
    }
    case 'send': {
        if(phase==='confirm') return {...state,phase:'news'};
        if(phase==='check') {
            const actual=dropoff(state);
            const conflict=answer.place!==actual.place?'place':answer.time!==actual.time?'time':null;
            return {...state,conflict,phase:conflict?'relay':'done'};
        }
        break;
    }
    case 'change':
        if(phase==='confirm') return {...state,phase:'invite'};
        if(phase==='check') return {...state,phase:'relay'};
        break;
    case 'relay':
        if(phase==='news') return {...state,phase:'relay'};
        break;
    }
    return state;
}
