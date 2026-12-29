import { shuffle } from '../model.js';
import { objects, places } from './lines.js';
import { hearLocation, hearQuestion, landmark } from './messages.js';

export function picture(layout, thing) {
    const items = Object.fromEntries(places.map((place,i)=>[place,layout[i]]));
    return {items, thing, place:places[layout.indexOf(thing)]};
}

// Everyone sees all four stickers in the first picture. Only Lina sees
// the second one. The item she asks about and the one you need are different.
// A sticker from the old picture can never solve the new one by memory.
export function newBook(random=Math.random, previous) {
    const order=shuffle(objects,random);
    const first=order.find(thing=>thing!==previous?.first.thing);
    const second=order.find(thing=>thing!==first && thing!==previous?.second.thing);
    const start=shuffle(objects,random);
    const end=shuffle(objects,random);
    // If two items kept their positions, rotate those items. For one fixed
    // point swap with any other position. This also works with a fixed RNG.
    const fixed=places.map((_,i)=>i).filter(i=>start[i]===end[i]);
    if(fixed.length===1) fixed.push((fixed[0]+1)%places.length);
    for(let i=1;i<fixed.length;i++) {
        const a=fixed[i-1], b=fixed[i];
        [end[a],end[b]]=[end[b],end[a]];
    }
    return {first:picture(start,first), second:picture(end,second)};
}

export function openBook(book) {
    return {book,phase:'tell'};
}

// A misunderstood direction is repairable. No grades, learner updates,
// transcript retention or voice recognition are needed for this activity.
export function turn(state,lang,event) {
    const {book,phase}=state;
    const {first,second}=book;
    if (event.type==='send' && phase==='tell') {
        const context=['bench','tree'].includes(state.clarify)?state.clarify:
            state.attempt && landmark(state.attempt);
        const {place,clarify}=hearLocation(lang,event.input,first.thing,context);
        if (!place) return {...state,clarify};
        return {book,phase:place===first.place?'matched':'tell',attempt:place};
    }
    if (event.type==='next' && phase==='matched') return {book,phase:'ask'};
    if (event.type==='send' && phase==='ask') {
        const other=hearQuestion(lang,event.input,second.thing);
        if(other===second.thing) return {book,phase:'clue'};
        return {book,phase,other,clarify:'question'};
    }
    if (phase==='clue' && ['hear','read'].includes(event.type)) return {book,phase:'place'};
    if (phase==='place' && event.type==='place' && places.includes(event.place)) {
        return {book,phase:event.place===second.place?'done':'place',attempt:event.place};
    }
    return state;
}
