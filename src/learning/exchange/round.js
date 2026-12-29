import { details, hours, places } from './lines.js';
import { interpret } from './interpret.js';

// All eight plans have a real change. Both hours are possible for both
// places, so the listener cannot recover a missed fact from the other.
const cards=details.flatMap(change=>Object.keys(places).flatMap(place=>
    Object.keys(hours).map(time=>{
        const original={place,time};
        const other=change==='place'?(place==='station'?'park':'station'):(time==='two'?'three':'two');
        return {change,original,target:{...original,[change]:other}};
    })));

export function matches(plan,goal) {
    return details.every(key=>plan[key]===goal[key]);
}

export function deal(previous,roll=Math.random()){
    const choices=previous?cards.filter(card=>card.change!==previous.change &&
        !matches(card.target,previous.target)):cards;
    return choices[Math.floor(roll*choices.length)];
}

export function question(plan) {
    if(!plan.place&&!plan.time)return 'both';
    return !plan.place?'place':!plan.time?'time':null;
}

export function outcome(plan,goal){
    return Object.fromEntries(details.map(key=>[key,!plan[key]?'unclear':plan[key]===goal[key]?'same':'different']));
}

const listenerAnswer=pick=>pick&&
    (pick.place===null||Object.hasOwn(places,pick.place))&&
    (pick.time===null||Object.hasOwn(hours,pick.time));

export function begin(card=deal()){
    return {card,phase:'start',help:{first:{plays:0},update:{plays:0}}};
}

// A single device is passed back and forth. Each cover unmounts the
// private side. Keep only a pending written message, never the learner's
// voice, and forget the message as soon as the listener has picked.
function send(state,event){
    const {mode,phase,first}=state;
    const again=phase==='repair';
    const spoken=mode==='pair'&&event.spoken===true;
    const message=typeof event.text==='string'?event.text.trim():'';
    if(!spoken&&(!message||message.length>180)) return state;
    const method=spoken?'aloud':'written';
    const methods=again?[...state.methods,method]:[method];
    if(mode==='pair') return {...state,methods,phase:'pass',pending:spoken?null:message};
    const heard=interpret(event.lang,message,again);
    if(again) return heard?
        {...state,methods,phase:'done',final:{...first,...heard}}:
        {...state,unread:true};
    return {...state,methods,phase:'check',first:heard??{}};
}

function mark(state,pick){
    if(!listenerAnswer(pick)) return state;
    const result={place:pick.place,time:pick.time};
    // Deliberately accept "not sure" for either detail. A forced guess
    // would hide what the listener could actually recover.
    const copy={...state};
    delete copy.pending;
    return state.first?
        {...copy,phase:'together',final:result}:
        {...copy,phase:'return',first:result};
}

function support(state,event){
    const {part,kind}=event;
    if(!['first','update','write','repair'].includes(state.phase) || !['first','update'].includes(part) ||
        (state.phase==='first' && part!=='first'))return state;
    const prev=state.help[part];
    const value={...prev};
    if(kind==='play'||kind==='slow') value.plays++;
    if(['text','meaning','slow'].includes(kind)) value[kind]=true;
    return {...state,help:{...state.help,[part]:value}};
}

export function step(state,event){
    const {phase,first}=state;
    switch(event.type) {
    case 'start':
        if(phase==='start' && ['solo','pair'].includes(event.mode))
            return {...state,phase:'first',mode:event.mode};
        break;
    case 'help': return support(state,event);
    case 'next': {
        if((phase==='first'||phase==='update') && !(state.help[phase].plays||state.help[phase].text))
            break;
        const next={first:'update',update:'write',pass:'listen',return:'check',together:'done'}[phase];
        if(next) return {...state,phase:next};
        break;
    }
    case 'say':
        if(phase==='write'||phase==='repair') return send(state,event);
        break;
    case 'mark':
        if(phase==='listen') return mark(state,event.pick);
        break;
    case 'correct':
        if(phase==='check') return {...state,phase:'repair'};
        break;
    case 'keep':
        if(phase==='check'||phase==='repair') return {...state,phase:'done',final:first};
        break;
    }
    return state;
}
