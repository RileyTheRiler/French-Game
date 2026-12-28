import { vocabularyList } from './vocabulary.js';
import { meaningChoices } from './meaningChoices.js';
import { shuffle } from '../learning/model.js';

// Keep the original three groups of starter rewards. The groups spread
// practice across topics and have never been calibrated by difficulty.
const groups = [
    { reward:80, topics:['basics','colors','numbers','food'] },
    { reward:120, topics:['family','places','animals','objects','time'] },
    { reward:160, topics:['verbs','travel','weather','body','emotions'] }
];

export function recognitionItems(random=Math.random) {
    const questions=groups.flatMap(({reward,topics})=>
        shuffle(topics,random).slice(0,3).map(topic=>{
            const pool=vocabularyList.filter(word=>word.category===topic);
            const word=pool[Math.floor(random()*pool.length)];
            const options=meaningChoices(word,pool,4,random);
            return {word,options,reward};
        })
    );
    return shuffle(questions,random);
}

export function recognitionResult(items,responses) {
    const answers=items.map(({word,reward},i)=>({
        word,reward,selected:responses[i],
        state:responses[i]===word.english?'matched':responses[i]==null?'unsure':'other'
    }));
    const count=state=>answers.filter(row=>row.state===state).length;
    const matched=count('matched');
    const summary={
        matched, unsure:count('unsure'), totalQuestions:items.length,
        accuracy:Math.round(100*matched/items.length),
        xpAward:answers.reduce((xp,row)=>xp+(row.state==='matched'?row.reward:row.reward/4),0)
    };
    const priority=['unsure','other','matched'].flatMap(state=>
        answers.filter(row=>row.state===state).map(row=>row.word)
    );
    return {answers,summary,priority};
}
