// A place is a whole phrase so the article and preposition stay together.
// Start with the unchanged detail, then choose which side of the correction
// comes first. Only authored facts from the scene enter the model.
const parts={
    fr:{
        library:'à la bibliothèque',market:'au marché',bakery:'à la boulangerie',
        station:'à la gare',park:'au parc',
        two:'à deux heures',three:'à trois heures',four:'à quatre heures',five:'à cinq heures',
        six:'à six heures',seven:'à sept heures',cafe:'au café',cinema:'au cinéma'
    },
    es:{
        library:'en la biblioteca',market:'en el mercado',bakery:'en la panadería',
        station:'en la estación',park:'en el parque',
        two:'a las dos',three:'a las tres',four:'a las cuatro',five:'a las cinco',
        six:'a las seis',seven:'a las siete',cafe:'en el café',cinema:'en el cine'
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

// The recording builder and the separate listener forms share the same
// facts. Preserve this order to keep previously downloaded audio valid.
export function correctionCases(lang){
    const cases=[];
    function pair(scene,target,change,old) {
        cases.push({scene,target,change,old,lines:correctionPair(lang,target,change,old)});
    }
    // Sam mistook the hour for the library and the destination for the market.
    pair('picnic',{place:'library',time:'four'},'time','five');
    pair('picnic',{place:'market',time:'five'},'place','library');
    function collect(scene,places,times){
        for(const place of places)for(const time of times) {
            pair(scene,{place,time},'place',places.find(p=>p!==place));
            pair(scene,{place,time},'time',times.find(t=>t!==time));
        }
    }
    collect('kite',['bakery','market'],['four','five']);
    collect('book',['station','park'],['two','three']);
    return cases;
}

export function correctionLines(lang){
    return correctionCases(lang).flatMap(item=>item.lines);
}
