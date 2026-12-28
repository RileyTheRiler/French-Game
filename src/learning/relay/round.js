import { shuffle } from '../model.js';

// Every action combines one choice for each of two details. Randomise the
// order of both the questions and the four actions independently of the
// request. Even once the first clue is understood, two actions still fit.
const actions = [[0,0],[0,1],[1,0],[1,1]];
export function deal(mode, previous, random = Math.random) {
    const choices=actions.filter(pair=>!previous || pair.some((value,i)=>value!==previous.target[i]));
    return {
        mode, screen:mode==='solo'?'listen':'speaker',
        target:choices[Math.floor(random()*choices.length)], first:Math.floor(random()*2),
        actions:shuffle(actions,random), questions:shuffle([0,1],random),
        asked:null, received:[false,false], shown:[false,false], mismatch:[]
    };
}

export function detailFor(scene, round, i) {
    return scene.details[i].options[round.target[i]];
}

// Don't change a learner profile here. Neither a collaborative choice
// nor hearing the second instruction tells us who could say it unaided.
export function step(round, event) {
    const {screen, mode, first, asked}=round;
    const {type,index}=event;
    const go=screen=>({...round,screen});
    switch (type) {
        case 'cover':
            if (screen==='speaker') return go('toListener');
            if (mode==='pair' && (screen==='ask'||screen==='reply')) return go('toSpeaker');
            break;
        case 'uncover':
            if (screen==='toSpeaker') return go('speaker');
            if (screen==='toListener') return go(asked===null?'ask':'reply');
            break;
        case 'hide':
            if (screen==='listen' && round.shown[index]) {
                return {...round,shown:round.shown.map((visible,i)=>i===index?false:visible)};
            }
            break;
        case 'heard':
        case 'read': {
            if (screen!=='listen' || (index!==first && index!==asked) || ![0,1].includes(index)) break;
            const reveal=type==='read';
            if (round.received[index] && (!reveal || round.shown[index])) break;
            return {
                ...round, received:round.received.map((seen,i)=>seen||i===index),
                shown:round.shown.map((shown,i)=>shown||(reveal && i===index))
            };
        }
        case 'ask':
            if (screen==='ask' && (index==='own'||[0,1].includes(index))) return {...go('reply'),asked:index};
            if (screen==='listen' && round.received[first] && [0,1].includes(index)) {
                return {...round,asked:index};
            }
            break;
        case 'choices':
            if (screen==='reply'||(screen==='listen' && round.received.every(Boolean))) {
                return {...go('choices'),mismatch:[]};
            }
            break;
        case 'check':
            if (screen==='choices' || screen==='reply') {
                return {...go(mode==='solo'?'listen':'ask'),asked:mode==='pair'?null:asked,mismatch:[]};
            }
            break;
        case 'choose': {
            const action=round.actions[index];
            if (screen!=='choices' || !action) break;
            const mismatch=[0,1].filter(i=>action[i]!==round.target[i]);
            return mismatch.length?{...round,mismatch}:{...go('finish'),mismatch};
        }
    }
    return round;
}
