// A transfer task after the picnic and kite. The place/time combinations
// are deliberately independent. An hour alone cannot identify a landmark.
export const places={station:'Train station',park:'Park'};
export const hours={two:'14:00',three:'15:00'};
export const details=['place','time'];

const change={
    fr:{
        station:['Finalement, à la gare, à la même heure.','The station after all, at the same time.'],
        park:['Finalement, au parc, à la même heure.','The park after all, at the same time.'],
        two:['Plutôt à deux heures, au même endroit.','Two o’clock instead, at the same place.'],
        three:['Plutôt à trois heures, au même endroit.','Three o’clock instead, at the same place.']
    },
    es:{
        station:['Mejor en la estación de tren, a la misma hora.','Better at the train station, at the same time.'],
        park:['Mejor en el parque, a la misma hora.','Better at the park, at the same time.'],
        two:['Mejor a las dos, en el mismo lugar.','Better at two, at the same place.'],
        three:['Mejor a las tres, en el mismo lugar.','Better at three, at the same place.']
    }
};
const prompts={
    fr:{
        place:['Où exactement ?','Where exactly?'],
        time:['À quelle heure ?','What time?'],
        both:['Où et à quelle heure ?','Where and at what time?']
    },
    es:{
        place:['¿Dónde exactamente?','Where exactly?'],
        time:['¿A qué hora?','What time?'],
        both:['¿Dónde y a qué hora?','Where and at what time?']
    }
};

export function appointment(lang,{place,time}){
    const where=place==='station';
    const hour=time==='two';
    const line=lang==='fr'?
        `On se retrouve ${where?'à la gare':'au parc'} à ${hour?'deux':'trois'} heures.`:
        `Nos vemos en ${where?'la estación de tren':'el parque'} a las ${hour?'dos':'tres'}.`;
    return [line,`Let’s meet at the ${places[place].toLowerCase()} at ${hour?'two':'three'}.`];
}

export function updateLine(lang,card) {
    return change[lang][card.target[card.change]];
}

export function askAgain(lang,question){
    return prompts[lang][question];
}

export function swapLines(lang){
    const meetings=Object.keys(places).flatMap(place=>
        Object.keys(hours).map(time=>appointment(lang,{place,time})));
    return [...meetings,...Object.values(change[lang]),...Object.values(prompts[lang])].map(([text])=>text);
}
