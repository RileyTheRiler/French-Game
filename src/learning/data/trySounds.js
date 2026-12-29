import { walks } from './soundWalks.js';

// Keep several words for each reading. A nearby example in the inspector
// might already have given the answer for one of them. Each key names
// the spelling to highlight. Sound values come from the shared reader.
const extra={
    fr:{
        c:[['sac','bag'],['cinq','five']],
        e:[['demain','tomorrow'],['sel','salt'],['table','table']],
        g:[['regarde','look'],['voyagera','will travel']],
        ll:[['elle','she'],['billet','ticket']],
        ou:[['pour','for'],['louer','to rent']],
        s:[['sur','on'],['réserve','reserve'],['dans','in'],['mais','but']],
        t:[['tram','tram'],['voit','sees']],
        x:[['explorer','to explore'],['exactement','exactly'],['soixante','sixty'],['veux','want']]
    },
    es:{
        c:[['mercado','market'],['centro','centre']],
        g:[['guardé','I kept'],['recoger','to collect']],
        r:[['roja','red'],['para','for']],
        x:[['mexicana','Mexican'],['explorar','to explore']],
        y:[['ya','already'],['voy','I go']]
    }
};

export function predictionWords(lang) {
    const signs=walks[lang].flatMap(route=>route.steps.map(([letters,word,meaning])=>({letters,word,meaning})));
    const more=Object.entries(extra[lang]).flatMap(([letters,entries])=>
        entries.map(([word,meaning])=>({letters,word,meaning})));
    return [...signs,...more];
}
