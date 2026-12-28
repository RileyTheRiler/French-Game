import { followUp, hearPlan, slots } from './plans.js';

export function begin(picnic) {
    if(!picnic) return {phase:'ask',asked:[],plan:{}};
    const {place,settled}=picnic;
    return {
        phase:settled?'done':'meet', asked:[],
        plan:{place,time:slots[place].time}
    };
}

export function nextRound(state,event) {
    const {phase,asked,plan}=state;
    if(event.type==='again') return begin();
    switch(phase) {
    case 'ask':
        if(event.type==='ask' && ['bus','guests'].includes(event.key) && !asked.includes(event.key)) {
            return {...state,asked:[...asked,event.key]};
        }
        if(event.type==='write' && asked.length) return {...state,phase:'write'};
        break;
    case 'write':
        if(event.type==='reset') return {phase,asked,plan:{}};
        if(event.type==='send') {
            const {plan:heard,next}=hearPlan(event.lang,event.draft,plan);
            return {phase:next==='confirm'?'confirm':'write', plan:heard, asked,reply:next};
        }
        break;
    case 'confirm':
        if(event.type==='change') return {phase:'write',asked,plan:{}};
        if(event.type==='yes') return {...state,phase:'meet',reply:undefined};
        break;
    case 'meet':
        if(event.type==='open') return {...state,phase:'repair'};
        break;
    case 'repair':
        if(event.type==='send') {
            const result=followUp(event.lang,event.draft,plan.place);
            return result==='settled'?{...state,phase:'done',reply:undefined}:{...state,reply:result};
        }
        break;
    }
    return state;
}
