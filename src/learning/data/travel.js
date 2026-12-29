// Both messages in each pair mention the same two things. Each request
// occurs once before and once after the other detail in the four notes.
export const travelDesk={
    fr:{
        guests:['Nora','Hugo','Emma','Alex'],
        task:'What does this guest need you to book?',
        hint:'The guest already has that. Listen for the question.',
        words:['TGV','VTT'],
        compare:'The high-speed train ends in V. The mountain bike starts with V. Select V in either word to hear the other.',
        plans:[
            {
                icon:'bike', action:'Rent a bike', label:'Bike',
                detail:'J’ai déjà mon billet de TGV.', ask:'Tu peux me louer un VTT ?',
                reason:'They have a train ticket and need a mountain bike.',
                reply:'Oui, je te loue un vélo.', meaning:'Yes, I’ll rent you a bike.'
            },
            {
                icon:'train', action:'Book a ticket', label:'Train',
                detail:'J’ai déjà mon VTT.', ask:'Tu peux me réserver un billet de TGV ?',
                reason:'They have a mountain bike and need a train ticket.',
                reply:'Oui, je te réserve un billet.', meaning:'Yes, I’ll book you a ticket.'
            }
        ]
    },
    es:{
        guests:['Nora','Hugo','Ana','Álex'],
        task:'Where does this guest want a ride to?',
        hint:'That’s where the guest is leaving from. Listen for the question.',
        words:['camping','marketing'],
        compare:'Stress the first syllable of each word. Select ng to hear the same ending in the other word. Some speakers use a final n sound.',
        plans:[
            {
                icon:'tent', action:'To the campsite', label:'Campsite',
                detail:'Salgo de la reunión de marketing.', ask:'¿Me llevas al camping?',
                reason:'They’re leaving a marketing meeting and want a lift to the campsite.',
                reply:'Claro, te llevo al camping.', meaning:'Of course, I’ll take you to the campsite.'
            },
            {
                icon:'meeting', action:'To the meeting', label:'Meeting',
                detail:'Salgo del camping.', ask:'¿Me llevas a la reunión de marketing?',
                reason:'They’re leaving the campsite and want a lift to a marketing meeting.',
                reply:'Claro, te llevo a la reunión.', meaning:'Of course, I’ll take you to the meeting.'
            }
        ]
    }
};

export function travelNotes(lang) {
    return travelDesk[lang].plans.flatMap(plan=>[
        {...plan, text:plan.detail+' '+plan.ask},
        {...plan, text:plan.ask+' '+plan.detail}
    ]);
}

export function travelLines(lang) {
    return [...travelNotes(lang).map(note=>note.text),...travelDesk[lang].plans.map(plan=>plan.reply)];
}

export function dealTrips(lang,random=Math.random) {
    const notes=travelNotes(lang);
    for(let i=notes.length-1;i>0;i--) {
        const j=Math.floor(random()*(i+1));
        [notes[i],notes[j]]=[notes[j],notes[i]];
    }
    return notes.map((note,i)=>({...note,guest:travelDesk[lang].guests[i]}));
}
