import { normalize } from './forms';
import { responseFormat, unresolved } from '../practiceEvidence';

const questionWords = new Set(('qué quién quiénes cómo cuándo dónde adónde cuánto cuánta cuántos cuántas cuál cuáles').split(' '));
export const names = {
    fr: {
        acute:'Acute accent · é', grave:'Grave accent · à è ù',
        circumflex:'Circumflex · â ê î ô û', cedilla:'Cedilla · ç', plain:'Plain letters'
    },
    es: {
        acute:'Written accents · á é í ó ú', question:'Accents in questions',
        enye:'The letter ñ', plain:'Plain letters'
    }
};
function focusOf(lang,{word,to}) {
    if(lang==='es') {
        if(to==='ñ') return 'enye';
        if('áéíóú'.includes(to)) return questionWords.has(word) ? 'question' : 'acute';
    } else {
        if(to==='é') return 'acute';
        if('àèù'.includes(to)) return 'grave';
        if('âêîôû'.includes(to)) return 'circumflex';
        if(to==='ç') return 'cedilla';
    }
    if(/^[a-z]$/.test(to)) return 'plain';
}

// Two different words on different cards. A double letter or repeated
// answer cannot make a recurring pattern. Only use current course forms.
export function spellingPatterns(course,profile) {
    const groups = new Map();
    for(const card of course.bank) {
        const entry=profile.records[card.id];
        if(responseFormat(card.kind)!=='written'||!unresolved(entry)||!Array.isArray(entry.markTargets)) continue;
        const words=new Set([card.answer,...card.also??[]].flatMap(form=>normalize(form).split(' ')));
        for(const target of entry.markTargets) {
            if(!words.has(target?.word)||typeof target?.to!=='string'||target.to.length!==1||
                !target.word.includes(target.to)) continue;
            const key=focusOf(course.lang,target);
            if(!key) continue;
            if(!groups.has(key)) groups.set(key,{cards:new Set(),words:new Set()});
            const group=groups.get(key);
            group.cards.add(card.id);
            group.words.add(target.word);
        }
    }
    return [...groups].flatMap(([key,{words,cards}])=>words.size>=2&&cards.size>=2?
        [{key,name:names[course.lang][key],words:[...words],cards:cards.size}]:[])
        .sort((a,b)=>b.cards-a.cards || b.words.length-a.words.length);
}
