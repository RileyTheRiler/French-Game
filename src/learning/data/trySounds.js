import { walks } from './soundWalks.js';

// Keep several words for each reading. A nearby example in the inspector
// might already have given the answer for one of them. Each key names
// the spelling to highlight. Sound values come from the shared reader.
const extra={
    fr:{
        c:[['sac','bag'],['cinq','five']],
        e:[['demain','tomorrow'],['dehors','outside'],['sel','salt'],['sept','seven'],['table','table'],['une','one']],
        g:[['regarde','look'],['magasin','shop'],['voyagera','will travel'],['allergie','allergy']],
        ll:[['elle','she'],['quelle','which'],['billet','ticket'],['vanille','vanilla']],
        ou:[['pour','for'],['louer','to rent'],['souhaitez','you wish']],
        s:[['sur','on'],['réserve','reserve'],['livraison','delivery'],['dans','in'],['mais','but']],
        t:[['tram','tram'],['toi','you'],['voit','sees'],['peut','can']],
        x:[['explorer','to explore'],['texte','text'],['exactement','exactly'],['exemplaire','copy'],['soixante','sixty'],['veux','want'],['peux','can']]
    },
    es:{
        c:[['mercado','market'],['centro','centre']],
        g:[['guardé','I kept'],['recoger','to collect'],['elegir','to choose']],
        r:[['roja','red'],['razón','reason'],['para','for'],['abre','opens']],
        x:[['mexicana','Mexican'],['explorar','to explore'],['exactamente','exactly']],
        y:[['ya','already'],['voy','I go'],['soy','I am']]
    }
};

export function predictionWords(lang) {
    const signs=walks[lang].flatMap(route=>route.steps.map(([letters,word,meaning])=>({letters,word,meaning})));
    const more=Object.entries(extra[lang]).flatMap(([letters,entries])=>
        entries.map(([word,meaning])=>({letters,word,meaning})));
    return [...signs,...more];
}
