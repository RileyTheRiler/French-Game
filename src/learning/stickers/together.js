import { shuffle } from '../model.js';
import { picture } from './book.js';
import { objects, places } from './lines.js';

const fresh={attempt:null,askedAgain:false,missed:false};

// Draw a new location independently on every page. To avoid a repeated
// drawing, reorder only the other three stickers. One of the four layouts
// below is always available, even if the random source is constant.
export function partnerGame(random=Math.random) {
    const seen=new Set();
    const pages=shuffle(objects,random).map(thing=>{
        const position=Math.floor(random()*places.length);
        const [a,b,c]=shuffle(objects.filter(other=>other!==thing),random);
        const variants=[[a,b,c],[b,c,a],[c,a,b],[a,c,b]];
        for(const layout of variants) {
            layout.splice(position,0,thing);
            const key=layout.join('.');
            if(seen.has(key)) continue;
            seen.add(key);
            return picture(layout,thing);
        }
    });
    return {pages,phase:'intro',index:0,history:[],...fresh};
}

// Give the view only the current role’s information. Hiding the private
// drawing removes it from the accessibility tree as well as the screen.
export function playerPage({pages,index,phase,attempt,askedAgain,missed}) {
    const page=pages[index];
    const moon=index%2;
    return {
        phase,thing:page.thing,asking:moon?'Moon':'Sun',giving:moon?'Sun':'Moon',
        picture:['show','match','compare'].includes(phase)?page:null,
        attempt,askedAgain,missed
    };
}

function finish(state,matched) {
    const {pages,index,history,askedAgain,missed}=state;
    const record={thing:pages[index].thing,askedAgain,missed,matched};
    return {...state,phase:matched?'match':'compare',history:[...history,record]};
}

// Players communicate in person. No transcript, microphone or profile write.
export function takeTurn(state,{type,place}) {
    const {phase,pages,index}=state;
    if(type==='start'&&phase==='intro') return {...state,phase:'ask'};
    if(type==='pass'&&phase==='ask') return {...state,phase:'pass'};
    if(type==='open'&&phase==='pass') return {...state,phase:'show'};
    if(type==='hide'&&phase==='show') return {...state,phase:'listen',attempt:null};
    if(type==='choose'&&phase==='listen'&&places.includes(place)) {
        return {...state,phase:'confirm',attempt:place};
    }
    if(type==='change'&&phase==='confirm') return {...state,phase:'listen',attempt:null};
    if(type==='check'&&phase==='confirm') {
        if(state.attempt===pages[index].place) return finish(state,true);
        return {...state,phase:'miss',missed:true};
    }
    if(type==='again'&&['listen','confirm','miss'].includes(phase)) {
        return {...state,phase:'pass',askedAgain:true};
    }
    if(type==='compare'&&['listen','miss'].includes(phase)) return finish(state,false);
    if(type==='next'&&['match','compare'].includes(phase)) {
        if(index===pages.length-1) return {...state,phase:'done'};
        return {...state,index:index+1,phase:'ask',...fresh};
    }
    return state;
}
