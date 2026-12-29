import { shuffle } from '../model.js';
import { objects, places } from './lines.js';

// Each layout contains every object exactly once. A round follows one
// object through two different tasks, then invites a change of object.
export function arrange(random=Math.random) {
    const order=shuffle(objects,random);
    return Object.fromEntries(places.map((place,index)=>[place,order[index]]));
}

export function startGarden(random=Math.random, remaining=[]) {
    const [target,...rest]=remaining.length ? remaining : shuffle(objects,random);
    return {
        phase:'point', target, remaining:rest,
        visible:arrange(random), concealed:arrange(random),
        options:shuffle(places,random),
        spot:null, selected:null, attempt:null,
        opened:[], guided:false, correction:'', pointing:false, pointed:false
    };
}

export function numberFor(phase) {
    return ['point','named'].includes(phase)?1:['ask','search','found'].includes(phase)?2:3;
}

export const positionOf=(layout,object)=>places.find(place=>layout[place]===object);

export function visit(state, event) {
    const {phase,visible,concealed,target,opened,selected,spot}=state;
    const {type,place}=event;
    const location=places.includes(place);
    switch(phase) {
        case 'point':
            if (type!=='point' || !location) break;
            return {
                ...state, phase:visible[place]===target?'named':'point',
                attempt:place
            };
        case 'named':
            if (type==='hide-again') return {...state,phase:'ask',attempt:null};
            break;
        case 'ask':
            if (type==='ask') return {...state,phase:'search',guided:event.guided===true};
            break;
        case 'search':
            if (type!=='look' || !location || opened.includes(place)) break;
            return {
                ...state,opened:[...opened,place],attempt:place,
                phase:concealed[place]===target?'found':'search'
            };
        case 'found':
            if (type==='choose' && objects.includes(event.object) && event.object!==target) {
                return {...state,phase:'hide',attempt:null,selected:event.object};
            }
            break;
        case 'hide':
            if (type==='hide' && location) return {...state,phase:'direct',spot:place};
            break;
        case 'direct':
            if (type==='move') return {
                ...state,phase:'hide',spot:null,attempt:null,correction:'',pointing:false,pointed:false
            };
            if (type==='gesture') return {...state,pointing:!state.pointing};
            if (type==='show' && !state.pointing) return state;
            if ((type==='tell'||type==='show') && location && selected) {
                return {
                    ...state,phase:place===spot?'together':'direct',attempt:place,
                    correction:type==='tell' ? event.correction??'' : '',pointing:false,pointed:type==='show'
                };
            }
            break;
    }
    return state;
}

// Coordinate changes and speech are practice, including another attempt
// after Lina misunderstands. No scores or profile updates are involved.
export function shownAt(state,place) {
    if (state.phase==='point' || state.phase==='named') return state.visible[place];
    if (state.phase==='search' || state.phase==='found') {
        return state.opened.includes(place) ? state.concealed[place] : null;
    }
    return state.spot===place ? state.selected : null;
}
