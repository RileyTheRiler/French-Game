// A place is a whole phrase so the article and preposition stay together.
// Start with the unchanged detail, then choose which side of the correction
// comes first. Only authored facts from the scene enter the model.
const parts={
    fr:{
        library:'à la bibliothèque',market:'au marché',bakery:'à la boulangerie',
        station:'à la gare',park:'au parc',
        two:'à deux heures',three:'à trois heures',four:'à quatre heures',five:'à cinq heures'
    },
    es:{
        library:'en la biblioteca',market:'en el mercado',bakery:'en la panadería',
        station:'en la estación',park:'en el parque',
        two:'a las dos',three:'a las tres',four:'a las cuatro',five:'a las cinco'
    }
};

export function correctionPair(lang,target,change,old) {
    const words=parts[lang];
    const keep=words[target[change==='place'?'time':'place']];
    const start=keep[0].toUpperCase()+keep.slice(1);
    const correct=words[target[change]];
    const earlier=words[old];
    const [refusal,link]=lang==='fr'?['pas',' mais']:['no',', sino'];
    // The first time phrase supplies "heures" in French.
    const short=phrase=>phrase.replace(/ heures$/u,'');
    return [
        `${start}, ${correct}, ${refusal} ${short(earlier)}.`,
        `${start}, ${refusal} ${earlier}${link} ${short(correct)}.`
    ];
}

export function correctionLines(lang){
    const lines=[];
    const pair=(target,change,old)=>lines.push(...correctionPair(lang,target,change,old));
    // Sam mistook the hour for the library and the destination for the market.
    pair({place:'library',time:'four'},'time','five');
    pair({place:'market',time:'five'},'place','library');
    function collect(places,times){
        for(const place of places)for(const time of times) {
            pair({place,time},'place',places.find(p=>p!==place));
            pair({place,time},'time',times.find(t=>t!==time));
        }
    }
    collect(['bakery','market'],['four','five']);
    collect(['station','park'],['two','three']);
    return lines;
}
