import { arrangementReader } from '../picnic/plans.js';

const venues={
    fr:{
        station:/^(?:(?:a |dans )?(?:la )?gare(?: sncf)?)(?= |$)/,
        park:/^(?:(?:au |dans le |le |a )?parc)(?= |$)/
    },
    es:{
        station:/^(?:en |a )?(?:la )?estacion(?: de tren(?:es)?| del tren| ferroviaria)?(?= |$)/,
        park:/^(?:en |a )?(?:el |al )?parque(?= |$)/
    }
};

const clocks={
    fr:/^(?:a |pour )?(deux|trois|quatorze|quinze|[23]|1[45])(?: ?(?:h(?: ?00)?|heures?|:00))?(?: de l apres midi| pile| precises?)?(?= |$)/,
    es:/^(?:a |para )?(?:las )?(dos|tres|catorce|quince|[23]|1[45])(?: ?(?:h(?: ?00)?|horas?|:00))?(?: de la tarde| ?p ?m| en punto)?(?= |$)/
};

function swapHour(lang,rest) {
    const part=rest.match(clocks[lang]);
    if(!part) return null;
    const two=['2','14','deux','dos','quatorze','catorce'].includes(part[1]);
    return {n:part[0].length,time:two?'two':'three'};
}

// Only the solo character uses this grammar. A real partner needs no parser.
// One unknown detail never supplies the other by elimination.
export const interpret=arrangementReader(venues,{
    fr:['Noa','Alex t’attend','Alex t’attendra','Alex sera','retrouve Alex','rejoins Alex'],
    es:['Noa','Alex te espera','Alex te va a esperar','Alex estará','Alex va a estar','busca a Alex','reúnete con Alex']
},swapHour);
