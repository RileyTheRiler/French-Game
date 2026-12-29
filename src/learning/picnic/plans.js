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
    fr: /^(?:a |pour )?(quatre|cinq|seize|dix sept|[45]|1[67])(?: ?(?:h(?: ?00)?|heures?|:00))?(?: de l apres midi| pile)?(?= |$)/,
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
        'salut','bonjour','coucou','Lina','Sam','merci','s’il te plaît','s’il vous plaît',
        'OK','oui','d’accord','plutôt','finalement','donc','aujourd’hui','alors','cet après-midi',
        'à tout à l’heure','à plus tard','à tout de suite','à tout','ça marche','ça marche pour moi',
        'c’est bon pour moi','c’est bon','ça me va','RDV','rendez-vous','le rendez-vous est',
        'on se donne rendez-vous','on se donne RDV','on se retrouve','on peut se retrouver',
        'on se voit','on peut se voir','on se rejoint','retrouvons-nous','retrouve-moi',
        'rejoins-moi','attends-moi','viens','viens me rejoindre','je t’attends','je te retrouve',
        'je te rejoins','je serai','j’y serai','on sera','on va','ce sera','c’est'
    ],
    es:[
        'hola','Lina','Sam','gracias','por favor','sale','OK','sí','de acuerdo','mejor',
        'entonces','hoy','esta tarde','hasta luego','hasta al rato','al rato','me parece bien',
        'nos vemos','nos reunimos','nos juntamos','nos encontramos','nos podemos ver',
        'podemos vernos','nos podemos juntar','podemos juntarnos','vamos a vernos',
        'nos vamos a ver','quedamos','quedamos de vernos','te espero','te veo','te encuentro',
        'espérame','encuéntrame','reúnete conmigo','voy a estar','estaré','la cita es','será','es'
    ]
};
const supports=Object.fromEntries(Object.entries(framingPhrases).map(([lang,phrases])=>[
    lang,phrases.map(clean).sort((a,b)=>b.length-a.length)
]));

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

// During a repair, allow a positive and a negative version of one detail.
// Each side must parse on its own. "Not at five" alone supplies no time.
const contrasts={
    fr:{
        split:/\s*(?:[,;]\s*(?:mais\b)?|\bmais\b|\bet\s+(?=non\b))\s*/iu,
        negative:/^(?:(?:ce n est |non )?pas |non )/,
        positive:/^(?:c est |ce sera |plutot )/
    },
    es:{
        split:/\s*(?:[,;]\s*(?:sino\b)?|\bsino\b|\by\s+(?=no\b))\s*/iu,
        negative:/^no (?:es |sera )?/,
        positive:/^(?:es |sera |mejor )/
    }
};

function contrast(lang,text,venues,readHour) {
    const {split,negative,positive}=contrasts[lang];
    const sides=text.split(split).map(clean);
    if(sides.length!==2 || negative.test(sides[0])===negative.test(sides[1])) return null;
    const rejected=negative.test(sides[0]) ? 0 : 1;
    const details=sides.map((side,i)=>{
        const value=side.replace(i===rejected ? negative : positive,'');
        const detail=readDetail(lang,value,venues,readHour);
        return detail?.n===value.length ? detail : null;
    });
    const wanted=details[1-rejected];
    const other=details[rejected];
    if(!wanted || !other) return null;
    const key=wanted.place?'place':'time';
    return other[key] && other[key]!==wanted[key] ? {[key]:wanted[key]} : null;
}

// Keep this pure. No draft or list of unmatched phrases enters the profile.
export function readMessage(lang,text,repair=false,venues=locations[lang],readHour=picnicHour) {
    if(typeof text!=='string' || text.length>180 || (lang!=='fr' && lang!=='es')) return null;
    // A minus sign or range must not disappear as an ordinary hyphen.
    if (/[-‐‑‒–—−]\s*\d/u.test(text)) return null;
    let message=text.trimStart();
    if(repair) {
        const interjection=lang==='fr'?/^non[,!.]+\s*/i:/^¡?no[,!.]+\s*/i;
        message=message.replace(interjection,'');
        const correction=contrast(lang,message,venues,readHour);
        if(correction) return correction;
    }
    let rest=clean(message);
    const found={};
    while(rest) {
        const part=readDetail(lang,rest,venues,readHour);
        if(!part) {
            const phrase=supports[lang].find(s=>rest===s || rest.startsWith(s+' '));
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
    return Object.keys(found).length ? found : null;
}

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
