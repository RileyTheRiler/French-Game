import { nouns, objects, places } from './lines.js';

// This is a small listener for a shared picture. Match whole utterances so a
// familiar noun in a refusal, a guess or a list never moves a sticker alone.
function fold(input) {
    return input.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'')
        .replace(/['’‘‒–—\-¿¡.?!…,;:«»"]/gu,' ').replace(/\s+/g,' ').trim();
}

const names = {
    fr:{
        ball:['ballon','balle'], book:['livre'], apple:['pomme'],
        bear:['nounours','ours','ours en peluche','peluche','doudou']
    },
    es:{
        ball:['pelota','balon','bola'], book:['libro'], apple:['manzana'],
        bear:['osito','oso','peluche','oso de peluche','osito de peluche']
    }
};

const relations = {
    fr:{
        on:['sur le banc','sur ce banc','sur un banc'],
        under:['sous le banc','en dessous du banc','sous ce banc','sous un banc'],
        behind:['derriere l arbre','derriere cet arbre','derriere un arbre'],
        front:['devant l arbre','devant cet arbre','devant un arbre']
    },
    es:{
        on:['encima de','arriba de','sobre','en'],
        under:['debajo de','abajo de','bajo','por debajo de'],
        behind:['detras','atras','por detras'],
        front:['delante','enfrente','al frente','frente','por delante']
    }
};

const short = {
    fr:{on:['sur','dessus'], under:['sous','dessous','en dessous'],behind:['derriere'],front:['devant']},
    es:{on:['encima','arriba'],under:['debajo','abajo'],behind:['detras','atras'],front:['delante','enfrente','al frente']}
};

export const landmark = place=>['on','under'].includes(place)?'bench':'tree';

function makeLocations(lang) {
    const map = new Map();
    for (const place of places) {
        for(const relation of relations[lang][place]) {
            if (lang==='fr') map.set(relation,place);
            else {
                const options=landmark(place)==='bench' ? ['la banca','el banco','una banca','un banco'] :
                    relation==='frente'?['al arbol','a ese arbol']:['del arbol','de ese arbol','de un arbol'];
                for (const noun of options) {
                    const phrase=relation+' '+noun;
                    map.set(phrase,place);
                    map.set(phrase.replace('de el ','del '),place);
                }
            }
        }
    }
    return map;
}
const locations={fr:makeLocations('fr'),es:makeLocations('es')};

function namesFor(lang,thing) {
    const list=new Set([nouns[lang][thing]]);
    for(const term of names[lang][thing]) {
        for(const first of lang==='fr'?['le','la','l','mon','ma','ton','ta','ce','cet','cette','']:['el','la','mi','tu','ese','esa','']) {
            list.add((first+' '+term).trim());
        }
    }
    return list;
}

// Use the pronoun only when both people can see which sticker is in hand.
export function hearQuestion(lang,input,target) {
    const text=fold(input);
    const line=lang==='fr'
        ? text.replace(/^(?:dis moi |(?:lina |s il te plait )?tu sais |peux tu me dire |tu peux me dire |lina )/,'').replace(/ (?:s il te plait|stp|lina)$/,'')
        : text.replace(/^(?:dime |me dices |puedes decirme |me puedes decir |sabes |lina )/,'').replace(/ (?:por favor|lina)$/,'');
    if (lang==='es' && ['donde esta','donde esta eso','donde va','donde lo pongo','donde la pongo'].includes(line)) return target;
    if (lang==='fr' && ['ou est il','ou est elle','il est ou','elle est ou','c est ou','je le mets ou','je la mets ou','ou je le mets','ou je la mets'].includes(line)) return target;
    for(const thing of objects) {
        for(const name of namesFor(lang,thing)) {
            const forms=lang==='fr'
                ? ['ou est ','ou se trouve ','il est ou ','elle est ou ','ou il est ','ou elle est ','et ','ou mettre ','ou va ']
                : ['donde esta ','donde se encuentra ','en donde esta ','donde quedo ','donde va ','donde pongo ','y '];
            if (forms.some(start=>line===start+name)) return thing;
            const endings=lang==='fr'?[' est ou',' il est ou',' elle est ou',' se trouve ou',' c est ou']:[' donde esta',' en donde esta',' donde quedo',' donde va'];
            if (endings.some(end=>line===name+end)) return thing;
        }
    }
}

function detectLandmark(text) {
    const bench=/\b(?:banc|banca|banco)\b/u.test(text);
    const tree=/\b(?:arbol|arbre)\b/u.test(text);
    if (bench!==tree) return bench?'bench':'tree';
}

function location(lang,line,shared) {
    const full=locations[lang].get(line);
    if(full) return full;
    if(shared) return places.find(place=>landmark(place)===shared&&short[lang][place].includes(line));
}

function stripSubject(lang,line,thing) {
    const subjects=lang==='fr'?['il est ','elle est ','c est ','il se trouve ','elle se trouve ','je le vois ','je la vois ','regarde ','mets le ','mets la ']:
        ['esta ','se encuentra ','lo veo ','la veo ','mira ','ponlo ','ponla ','va '];
    const start=subjects.find(subject=>line.startsWith(subject));
    if(start) return line.slice(start.length);
    for(const name of namesFor(lang,thing)) {
        for(const verb of lang==='fr'?[' est ',' il est ',' elle est ',' se trouve ']:[' esta ',' se encuentra ',' va ']) {
            if(line.startsWith(name+verb)) return line.slice(name.length+verb.length);
        }
    }
    return line;
}

export function hearLocation(lang,input,thing,shared) {
    const text=fold(input);
    if (/[?¿]/u.test(input)) return {clarify:detectLandmark(text)??'place'};
    const clean=lang==='fr' ? text.replace(/^(?:si |oui |lina )/,'').replace(/ (?:s il te plait|lina)$/,'') :
        text.replace(/^(?:si |lina )/,'').replace(/ (?:por favor|lina)$/,'');
    // In Spanish "No, está ..." and "No está ..." have opposite meanings.
    // Punctuation is significant before the first word is normalised away.
    const correction=lang==='es'?/^\s*[¡¿]?\s*no\s*[,!.]/iu:/^\s*non\s*[,!.]/iu;
    const line=correction.test(input)?clean.replace(/^(?:no|non) /,''):clean;
    const getPlace=(chunk,context)=>location(lang,stripSubject(lang,chunk,thing),context);
    const place=getPlace(line,shared);
    if(place) return {place};

    // Accept an explicit repair in either order. Both the negated and the
    // positive phrase must be understood and point to different places.
    const negative=lang==='fr'?/^(?:(?:il|elle|c) (?:n )?est )?pas /:/^no (?:esta )?/;
    const positive=lang==='fr'?/^(?:mais |plutot )/:/^(?:sino |mejor )/;
    const words=line.split(' ');
    if (words.length>18) return {clarify:'place'};
    for(let i=1;i<words.length;i++) {
        const a=words.slice(0,i).join(' '), b=words.slice(i).join(' ');
        if(negative.test(a)===negative.test(b)) continue;
        const [left,right]=negative.test(a)?[a,b]:[b,a];
        const avoid=getPlace(left.replace(negative,''),shared);
        if(!avoid) continue;
        const use=getPlace(right.replace(positive,''),landmark(avoid));
        if(use && use!==avoid) return {place:use};
    }
    return {clarify:detectLandmark(text)??'place'};
}
