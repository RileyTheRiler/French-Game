import { lines as picnic } from '../picnic/lines.js';
import { meeting, sites, times } from './meeting.js';

// Lina hears a second message from the player. Her meeting is always one
// detail away from the first. Render the same lines in captions and audio.
const french={
    market:['J’ai ramené Léo. Ton cerf-volant rouge était dans ma voiture !','I drove Léo home. Your red kite was in my car!'],
    library:['En passant prendre les deux parts, j’ai retrouvé ton cerf-volant rouge !','I found your red kite when I went to pick up the two portions!'],
    new:['J’ai retrouvé ton cerf-volant rouge !','I found your red kite!'],
    offer:['Je te le rapporte. On se retrouve où et à quelle heure ?','I’ll bring it back. Where and when shall we meet?'],
    where:['Tu passes où ?','Where are you going to stop?'],
    stops:['À la boulangerie ou au marché.','At the bakery or the market.'],
    hours:['À quatre heures ou à cinq heures.','At four or five.'],
    toMarket:['Il pleut ! Rendez-vous au marché, à la même heure.','It’s raining! Let’s meet at the market at the same time.'],
    toBakery:['Le marché ferme. Rendez-vous à la boulangerie, à la même heure.','The market is closing. Let’s meet at the bakery at the same time.'],
    toFive:['Mon train arrive plus tard. À cinq heures, au même endroit.','My train is arriving later. Five at the same place.'],
    toFour:['Mon train arrive plus tôt. À quatre heures, au même endroit.','My train is arriving earlier. Four at the same place.'],
    collect:['Je vais le chercher. Où et quand ?','I’ll go and get it. Where and when?'],
    checkPlace:['On a deux adresses différentes. Je vais où ?','We have two different addresses. Where should I go?'],
    checkTime:['On a deux horaires différents. À quelle heure je viens ?','We have two different times. When should I come?'],
    garden:['J’ai le cerf-volant ! On va le faire voler dans le jardin.','I’ve got the kite! We’re going to fly it in the garden.'],
    display:['J’ai le cerf-volant ! On va le montrer au marché.','I’ve got the kite! We’re going to show it at the market.']
};
const spanish={
    market:['Llevé a Leo a su casa. ¡Tu papalote rojo estaba en mi coche!','I drove Leo home. Your red kite was in my car!'],
    library:['¡Encontré tu papalote rojo cuando fui por las dos porciones!','I found your red kite when I went to pick up the two portions!'],
    new:['¡Encontré tu papalote rojo!','I found your red kite!'],
    offer:['Te lo llevo. ¿Dónde y a qué hora nos vemos?','I’ll bring it to you. Where and when shall we meet?'],
    where:['¿Por dónde pasas?','Where are you going to stop?'],
    stops:['Por la panadería o por el mercado.','By the bakery or the market.'],
    hours:['A las cuatro o a las cinco.','At four or five.'],
    toMarket:['¡Está lloviendo! Nos vemos en el mercado a la misma hora.','It’s raining! Let’s meet at the market at the same time.'],
    toBakery:['El mercado cierra. Nos vemos en la panadería a la misma hora.','The market is closing. Let’s meet at the bakery at the same time.'],
    toFive:['Mi tren llega más tarde. A las cinco, en el mismo lugar.','My train is arriving later. Five at the same place.'],
    toFour:['Mi tren llega más temprano. A las cuatro, en el mismo lugar.','My train is arriving earlier. Four at the same place.'],
    collect:['Voy por el papalote. ¿Dónde y cuándo?','I’ll go and get the kite. Where and when?'],
    checkPlace:['Tenemos dos direcciones distintas. ¿Adónde voy?','We have two different addresses. Where should I go?'],
    checkTime:['Tenemos dos horarios distintos. ¿A qué hora voy?','We have two different times. When should I come?'],
    garden:['¡Ya tengo el papalote! Vamos a volarlo en el jardín.','I’ve got the kite! We’re going to fly it in the garden.'],
    display:['¡Ya tengo el papalote! Vamos a mostrarlo en el mercado.','I’ve got the kite! We’re going to show it at the market.']
};

export const clocks={four:'16:00',five:'17:00'};
export const names={market:'Market',bakery:'Bakery'};

export function planLine(lang,plan) {
    const {place,time}=plan;
    const meaning=[place&&names[place],time&&clocks[time]].filter(Boolean).join(' · ');
    return [meeting(lang,plan),meaning];
}

export function dialogue(lang) {
    const {askPlace,askTime,clarify}=picnic[lang];
    return {...lang==='fr'?french:spanish,place:askPlace,time:askTime,clarify};
}

export function changeKey({change,plan}) {
    if(change==='place') return plan.place==='market'?'toBakery':'toMarket';
    return plan.time==='five'?'toFour':'toFive';
}

export function handoffLines(lang) {
    const notes=Object.values(dialogue(lang)).map(([text])=>text);
    for (const place of sites) {
        notes.push(meeting(lang,{place}));
        for (const time of times) notes.push(meeting(lang,{place,time}));
    }
    return [...new Set([...notes,...times.map(time=>meeting(lang,{time}))])];
}
