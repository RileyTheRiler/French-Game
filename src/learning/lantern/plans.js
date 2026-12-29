import { correctionPair } from '../picnic/corrections.js';

// Both hours work at both venues. A listener needs the actual words to
// recover each fact. The identifiers also match the optional paper cards.
export const deliveries=[
    ['A','cafe','seven','place'],
    ['B','cinema','six','time'],
    ['C','cinema','seven','place'],
    ['D','cafe','six','time'],
    ['E','cinema','seven','time'],
    ['F','cafe','six','place'],
    ['G','cafe','seven','time'],
    ['H','cinema','six','place']
].map(([id,place,time,change])=>{
    const old=change==='place' ? (place==='cafe'?'cinema':'cafe') : (time==='six'?'seven':'six');
    return {id,change,original:{place,time,[change]:old},target:{place,time}};
});

export const labels={cafe:'Café',cinema:'Cinema',six:'18:00',seven:'19:00'};
export const question={fr:'Où et à quelle heure ?',es:'¿Dónde y a qué hora?'};

export function examples({target,original,change},lang) {
    return correctionPair(lang,target,change,original[change]);
}

export function lanternLines(lang){
    return [question[lang],...deliveries.flatMap(card=>examples(card,lang))];
}

// Do not repeat the last final plan or type of change on an automatic
// deal. Manually choosing a letter can repeat any card for more practice.
export function deal(code,previous,roll=Math.random()){
    const requested=deliveries.find(card=>card.id===code);
    if(requested)return requested;
    const choices=previous?deliveries.filter(({target,change})=>
        change!==previous.change &&
        (target.place!==previous.target.place || target.time!==previous.target.time)
    ):deliveries;
    return choices[Math.floor(roll*choices.length)];
}
