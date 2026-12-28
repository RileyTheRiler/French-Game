import { findScene, sceneCount, stageScenes, turnsPerScene } from './steps.js';
import { growthScene } from './content.js';
import { firstWords } from '../data/first.js';

// References to material actually encountered. A starting recommendation
// can unlock a district without creating a childhood the player never saw.
function object(lang,id,prompt) {
    const item=firstWords(lang).find(word=>word.object===id);
    return {
        key:item.id, age:'8–12 months', stage:0, fraction:0, kind:'Picture match',
        prompt, text:item.answer, meaning:item.meaning
    };
}

function moment(lang,id,index,prompt) {
    const scene=findScene(id);
    const turn=growthScene(lang,id).turns[index];
    const fraction=(scene.index*turnsPerScene+index+1)/(stageScenes[scene.stage].length*turnsPerScene);
    return {
        key:id+'-'+index, id, index, stage:scene.stage, age:scene.age, fraction,
        kind:['Heard or read','Chose a reply','Built a line','Used it again'][index],
        prompt, text:turn.text??turn.answer, meaning:turn.meaning
    };
}

export function wordHistory(lang,profile) {
    const ball={
        id:'ball', name:'The ball', note:lang==='fr'?
            'Notice how the question puts “where” after the verb. The speaker also changes “the ball” to “my ball”.':
            'The question starts with “where”. The speaker changes “the ball” to “my ball”.',
        examples:[
            object(lang,'ball','Which toy did you find?'),
            moment(lang,'my-turn',2,'Tell Lina you want the ball.'),
            moment(lang,'where',1,'Ask where your ball is.')
        ]
    };
    const early=lang==='fr'?{
        id:'mum',name:'Calling Mum',note:'An added word turns a call for attention into a way to point something out.',
        examples:[
            moment(lang,'hello',2,'Call for Mum.'),
            moment(lang,'more',2,'Show Mum where the teddy is.')
        ]
    }:{
        id:'water',name:'Water',note:'First the child names the drink. Then a second word asks for more. In the full request the verb ending tells us who wants the drink.',
        examples:[
            object(lang,'water','Which drink did you find?'),
            moment(lang,'hello',3,'Ask for water in one word.'),
            moment(lang,'more',2,'Ask for more water.'),
            moment(lang,'my-turn',3,'Tell someone you want water.')
        ]
    };
    const kite={
        id:'kite',name:'The kite',note:lang==='fr'?
            'Compare Lina’s future tense with the conditional her friend uses to tell someone about the promise later.':
            'Compare how Lina speaks about a plan with the conditional her friend uses to report that plan later.',
        examples:[
            moment(lang,'why',0,'Ask why the kite is rising.'),
            moment(lang,'promise',0,'Speak as Lina. Promise to fix the kite before lending it.'),
            moment(lang,'promise',2,'Tell someone what Lina promised.')
        ]
    };
    return [early,ball,kite].map(group=>{
        const examples=group.examples.filter(e=>e.id?sceneCount(profile,e.id)>e.index:profile.records[e.key]?.solved);
        const complete=examples.length===group.examples.length;
        return {...group,examples,note:complete?group.note:null};
    }).filter(group=>group.examples.length>=2);
}
