import { nouns, objectLabel } from '../../src/learning/stickers/lines.js';

export const places={
    on:'On the table',under:'Under the table',
    behind:'Behind the suitcase',front:'In front of the suitcase'
};
const scenes={
    station:{name:'At the station',items:['book','apple','bear','ball']},
    market:{name:'At the market',items:['apple','bear','ball','book']}
};
// The destinations paired on one visit do not predict the combinations
// on the other. Give Sun and Moon independent versions of their cards.
const sets={
    station:[['on','front'],['under','behind'],['front','on'],['behind','under']],
    market:[['on','behind'],['under','front'],['behind','on'],['front','under']]
};
const assignments={
    station:{Sun:[2,0,3,1],Moon:[0,1,2,3]},
    market:{Sun:[1,3,0,2],Moon:[3,2,1,0]}
};
const labels={
    fr:{language:'French',table:'la table',case:'la valise'},
    es:{language:'Spanish',table:'la mesa',case:'la maleta'}
};

export function sheets(lang,scene,role) {
    const other=role==='Sun'?'Moon':'Sun';
    const offset=role==='Sun'?0:1;
    return assignments[scene][role].map((version,i)=>{
        const id=role+' '+(role==='Sun'?'ABCD':'WXYZ')[i];
        const turns=scenes[scene].items.map((item,j)=>{
            const turn={number:j+1,item,label:nouns[lang][item],english:objectLabel[item]};
            // A listener receives no answer and no notice of a planned pause.
            if(j%2!==offset) return {...turn,action:'ask'};
            const half=Math.floor(j/2);
            const place=sets[scene][version][half];
            const pause=role==='Moon' && half===(version%2);
            return {...turn,action:'tell',place,pause};
        });
        return {id,lang,role,other,scene,title:scenes[scene].name,...labels[lang],turns};
    });
}

export function allSheets() {
    return Object.keys(labels).flatMap(lang=>Object.keys(scenes).flatMap(scene=>
        ['Sun','Moon'].flatMap(role=>sheets(lang,scene,role))));
}
