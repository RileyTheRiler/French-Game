import { GRAMMAR_DRILLS } from './grammar';
import { meaningChoices } from './meaningChoices';
import { shuffle } from '../learning/model';

export const focusModes=[
    { id:'grammarHour', name:'Grammar practice', length:'10 prompts',
        intro:'Choose a French form, hear the full sentence and read why it fits.' },
    { id:'listeningLab', name:'Listening Lab', length:'Up to 12 words',
        intro:'Listen and choose a meaning. Show the spelling for guided practice.' },
    { id:'vocabSprint', name:'Vocab Sprint', length:'2 minutes or untimed',
        intro:'Match words to meanings. Pause to check a sound and hear missed words at the end.' }
];

export function focusTurns(mode, vocabulary, priority, count, random=Math.random, now=Date.now()) {
    if(mode==='grammarHour') {
        return shuffle(GRAMMAR_DRILLS,random).slice(0,10).map(drill=>({
            type:'grammar',drill,answer:drill.answer,options:shuffle(drill.options,random)
        }));
    }
    if(mode!=='listeningLab') return [];
    const turns=[];
    for (const word of priority) {
        if(word.snoozeUntil>now) continue;
        const options=meaningChoices(word,vocabulary,count,random);
        if(options.length>1) turns.push({type:'listen',word,answer:word.english,options});
        if(turns.length===12) break;
    }
    return shuffle(turns,random);
}

// Each focus activity keeps its original end bonus. The vocabulary
// provider separately credits listening matches as word reviews.
export function focusSummary(responses) {
    const checked=responses.filter(row=>!row.guided);
    const matches=checked.filter(row=>row.correct).length;
    return {
        matches, checked:checked.length, guided:responses.length-checked.length,
        revisit:responses.filter(row=>row.guided||!row.correct).map(row=>row.turn),
        bonus:matches*10
    };
}

export function sprintResult(answers, untimed=false) {
    const matches=answers.filter(row=>row.correct).length;
    return {
        matches, checked:answers.length, untimed, bonus:matches*5,
        revisit:[...new Map(answers.filter(row=>!row.correct)
            .map(({word})=>[word.id,{word}])).values()]
    };
}
