// A deliberately small interpretation grammar. A message must be covered in
// full. Never route a guest on the strength of a keyword in an unknown reply.
export const slots = {
    library: { time: 'four', clock: '16:00', label: 'Library', seats: 4, needed: 'time' },
    market: { time: 'five', clock: '17:00', label: 'Covered market', seats: 8, needed: 'place' }
};

const locations = {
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

const supports = {
    fr: /^(?:salut|bonjour|coucou|lina|sam|merci|s il te plait|ok|oui|d accord|rdv|rendez vous|on se retrouve|on se voit|retrouvons nous|viens|ce sera|c est|plutot|finalement|donc|aujourd hui|alors)(?= |$)/,
    es: /^(?:hola|lina|sam|gracias|por favor|sale|ok|si|de acuerdo|nos vemos|nos reunimos|nos encontramos|quedamos|te espero|te veo|la cita es|sera|es|mejor|entonces|hoy)(?= |$)/
};

function clean(value) {
    return value.normalize('NFKC').toLowerCase().normalize('NFD')
        .replace(/\p{M}/gu,'').replace(/p\.\s*m\./g,'pm')
        .replace(/[’'–-]/g,' ').replace(/[¡!,;.]/g,' ')
        .replace(/\s+/g,' ').trim();
}

function readPrefix(lang, rest) {
    for(const [place,pattern] of Object.entries(locations[lang])) {
        const part=rest.match(pattern);
        if(part) return {n:part[0].length, place};
    }
    const hour=rest.match(times[lang]);
    if(hour) {
        const four=['quatre','seize','4','16','cuatro','dieciseis'].includes(hour[1]);
        return {n:hour[0].length,time:four?'four':'five'};
    }
    const part=rest.match(supports[lang]);
    return part ? {n:part[0].length} : null;
}

// Keep this pure. No draft or list of unmatched phrases enters the profile.
export function readMessage(lang,text,repair=false) {
    if(typeof text!=='string' || text.length>180 || (lang!=='fr' && lang!=='es')) return null;
    // A minus sign or range must not disappear as an ordinary hyphen.
    if (/[-–]\s*\d/u.test(text)) return null;
    let rest=clean(text);
    if(repair && /^¡?(?:no|non)\s*[,!.]/i.test(text.trimStart())) {
        rest=rest.replace(lang==='fr'?/^non /:/^no /,'');
    }
    const found={};
    while(rest) {
        const part=readPrefix(lang,rest);
        if(!part) return null;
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
