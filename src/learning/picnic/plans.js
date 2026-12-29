// A deliberately small interpretation grammar. A message must be covered in
// full. Never route a guest on the strength of a keyword in an unknown reply.
export const slots = {
    library: { time: 'four', clock: '16:00', label: 'Library', seats: 4, needed: 'time' },
    market: { time: 'five', clock: '17:00', label: 'Covered market', seats: 8, needed: 'place' }
};

export const locations = {
    fr: {
        library: /^(?:(?:a |dans )?(?:la )?biblio(?:theque)?)(?= |$)/,
        market: /^(?:(?:au |le |dans le |a |a l interieur du )?marche(?: couvert)?)(?= |$)/
    },
    es: {
        library: /^(?:en |a )?(?:la )?biblio(?:teca)?(?= |$)/,
        market: /^(?:en |a )?(?:el |al )?mercado(?: (?:cubierto|techado))?(?= |$)/
    }
};
const times = {
    fr: /^(?:a |pour )?(quatre|cinq|seize|dix sept|[45]|1[67])(?: ?(?:h(?: ?00)?|heures?|:00))?(?: de l apres midi| pile| precises?)?(?= |$)/,
    es: /^(?:a |para )?(?:las )?(cuatro|cinco|dieciseis|diecisiete|[45]|1[67])(?: ?(?:h|horas?|:00))?(?: de la tarde| ?p ?m| en punto)?(?= |$)/
};

function clean(value) {
    return value.normalize('NFKC').toLowerCase().normalize('NFD')
        .replace(/\p{M}/gu,'').replace(/p\.\s*m\./g,'pm')
        .replace(/[’'‐‑‒–—-]/g,' ').replace(/[¡!,;.]/g,' ')
        .replace(/\s+/g,' ').trim();
}

// Keep rendezvous phrases intact. "Je t’attends" can frame a plan, but
// accepting the words separately would allow unintended messages too.
const framingPhrases={
    fr:[
        'salut','bonjour','coucou','merci','s’il te plaît','s’il vous plaît',
        'OK','oui','d’accord','plutôt','finalement','donc','aujourd’hui','alors','cet après-midi',
        'à tout à l’heure','à plus tard','à tout de suite','à tout','ça marche','ça marche pour moi',
        'c’est bon pour moi','c’est bon','ça me va','RDV','rendez-vous','le rendez-vous est',
        'on se donne rendez-vous','on se donne RDV','on se retrouve','on peut se retrouver',
        'on se voit','on peut se voir','on se rejoint','retrouvons-nous','retrouve-moi',
        'rejoins-moi','attends-moi','viens','viens me rejoindre','je t’attends','je te retrouve',
        'je te rejoins','je serai','j’y serai','on sera','on va','ce sera','c’est',
        'parfait','super','confirmé','c’est confirmé','je confirme','changement de programme',
        'changement de plan','va','vas-y','tu peux aller','il faut aller','tu dois aller'
    ],
    es:[
        'hola','gracias','por favor','sale','OK','sí','de acuerdo','mejor',
        'entonces','hoy','esta tarde','hasta luego','hasta al rato','al rato','me parece bien',
        'nos vemos','nos reunimos','nos juntamos','nos encontramos','nos podemos ver',
        'podemos vernos','nos podemos juntar','podemos juntarnos','vamos a vernos',
        'nos vamos a ver','quedamos','quedamos de vernos','te espero','te veo','te encuentro',
        'espérame','encuéntrame','reúnete conmigo','voy a estar','estaré','la cita es','será','es',
        'perfecto','muy bien','confirmado','confirmada','te confirmo','cambio de planes',
        've','puedes ir','hay que ir','tienes que ir'
    ]
};
// "At the same time" tells a listener to reuse an earlier time. It cannot
// introduce a time, resolve a conflict or stand in for a missing place.
const unchanged={
    fr:{
        time:/^(?:toujours )?a la meme heure(?= |$)/,
        place:/^(?:toujours )?au meme endroit(?= |$)/
    },
    es:{
        time:/^a la misma hora(?= |$)/,
        place:/^en el mismo (?:lugar|sitio)(?= |$)/
    }
};

function readDetail(lang, rest, venues, readHour) {
    for(const [place,pattern] of Object.entries(venues)) {
        const part=rest.match(pattern);
        if(part) return {n:part[0].length, place};
    }
    return readHour(lang,rest);
}

// A different errand can have its own time window. Both the original
// message and a contrastive repair must use the same set of hours.
function picnicHour(lang,rest) {
    const hour=rest.match(times[lang]);
    if(hour) {
        const four=['quatre','seize','4','16','cuatro','dieciseis'].includes(hour[1]);
        return {n:hour[0].length,time:four?'four':'five'};
    }
    return null;
}

// A message can explicitly rule out one place or time.
// Each side must parse on its own. "Not at five" alone supplies no time.
const contrasts={
    fr:{
        split:/\s*(?:[,;]\s*(?:mais\b)?|\.\s+|\bmais\b|\bet\s+(?=non\b))\s*/iu,
        negative:/^(?:(?:ce n est |non )?pas |non )/,
        positive:/^(?:c est |ce sera |plutot )/
    },
    es:{
        split:/\s*(?:[,;]\s*(?:sino\b)?|\.\s+|\bsino\b|\by\s+(?=no\b))\s*/iu,
        negative:/^no (?:es |sera )?/,
        positive:/^(?:es |sera |mejor )/
    }
};

function affirmative(lang,segments,repair,venues,readHour,phrases) {
    const found={};
    let same;
    // Consume a phrase or a detail wholly on one side of an interruption.
    // A refusal must never turn two fragments into a recognised phrase.
    for(let rest of segments) {
        while(rest) {
            const part=readDetail(lang,rest,venues,readHour);
            if(!part) {
                const reuse=repair && Object.entries(unchanged[lang]).find(([,pattern])=>pattern.test(rest));
                if(reuse) {
                    if(same) return null;
                    same=reuse[0];
                    rest=rest.replace(reuse[1],'').trimStart();
                    continue;
                }
                const phrase=phrases.find(s=>rest===s || rest.startsWith(s+' '));
                if(!phrase) return null;
                rest=rest.slice(phrase.length).trimStart();
                continue;
            }
            for(const key of ['place','time']) if(part[key]) {
                if(found[key]) return null;
                found[key]=part[key];
            }
            rest=rest.slice(part.n).trimStart();
        }
    }
    if(same && found[same]) return null;
    return Object.keys(found).length ? found : null;
}

function contrast(lang,text,repair,venues,readHour,phrases) {
    const {split,negative,positive}=contrasts[lang];
    const sides=text.replace(/p\.\s*m\./giu,'pm.').split(split).map(clean);
    const refused=sides.filter(side=>negative.test(side));
    if(sides.length<2 || refused.length!==1 || sides.some(side=>!side)) return null;
    const value=refused[0].replace(negative,'');
    const other=readDetail(lang,value,venues,readHour);
    if(!other || other.n!==value.length) return null;
    const key=other.place?'place':'time';

    // "At the station, not the park, at two." The affirmative words
    // must supply both details independently, including a different value
    // for the one just rejected. Never borrow a fact from the answer key.
    const rest=sides.filter(side=>side!==refused[0]);
    const plan=affirmative(lang,rest,false,venues,readHour,phrases);
    if(!plan?.[key] || plan[key]===other[key]) return null;
    if(plan.place && plan.time) return plan;

    // A short contrast ("at two, not three") still needs a prior turn.
    if(!repair || sides.length!==2) return null;
    const wanted=rest[0].replace(positive,'');
    const one=readDetail(lang,wanted,venues,readHour);
    return one?.n===wanted.length ? plan : null;
}

// Keep this pure. No draft or list of unmatched phrases enters the profile.
function decode(lang,text,repair,venues,readHour,phrases) {
    if(typeof text!=='string' || text.length>180 || (lang!=='fr' && lang!=='es')) return null;
    // A minus sign or range must not disappear as an ordinary hyphen.
    if (/[-‐‑‒–—−]\s*\d/u.test(text)) return null;
    let message=text.trim();
    if(repair) {
        const interjection=lang==='fr'?/^non[,!.]+\s*/i:/^¡?no[,!.]+\s*/i;
        message=message.replace(interjection,'');
    }
    return affirmative(lang,[clean(message)],repair,venues,readHour,phrases)
        ?? contrast(lang,message,repair,venues,readHour,phrases);
}

// Assemble a reader for one conversation. Shared greetings are useful
// everywhere. People, activities and the available venues depend on the scene.
export function arrangementReader(places,context,readHour=picnicHour) {
    const phrases=Object.fromEntries(Object.entries(framingPhrases).map(([lang,items])=>[
        lang,[...items,...context[lang]].map(clean).sort((a,b)=>b.length-a.length)
    ]));
    return (lang,text,repair=false)=>decode(lang,text,repair,places[lang],readHour,phrases[lang]);
}

export const readMessage=arrangementReader(locations,{
    fr:['Lina','Sam','pique-nique','le pique-nique','le pique-nique est','le pique-nique sera','le pique-nique aura lieu'],
    es:['Lina','Sam','picnic','el picnic','el picnic es','el picnic será','el picnic va a ser']
});

export function hearPlan(lang,input,previous={}) {
    const interpretation=readMessage(lang,input,Boolean(previous.place||previous.time));
    if(!interpretation) return {plan:previous,next:'clarify'};
    const plan={...previous,...interpretation};
    const next=!plan.place ? 'askPlace' : !plan.time ? 'askTime' :
        slots[plan.place].time===plan.time ? 'confirm' : 'mismatch';
    return {plan,next};
}

export function followUp(lang,input,place) {
    const heard=readMessage(lang,input,true);
    if(!heard) return 'clarify';
    const {needed,time}=slots[place];
    if((heard.place && heard.place!==place) || (heard.time && heard.time!==time)) return 'check';
    if(!heard[needed]) return needed==='time'?'askTime':'askPlace';
    return 'settled';
}

export function rememberPlan(profile,place,settled=false) {
    if(!Object.hasOwn(slots,place)) return profile;
    // A reply to an old question must not replace a newer booking.
    if(settled && profile.picnic?.place!==place) return profile;
    return {...profile,picnic:{place,settled}};
}
