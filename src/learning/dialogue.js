import { normalize } from './model';

// These are complete, equivalent responses at a particular turn. Keep
// numbers and negatives intact. Unrecognised wording stays editable so the
// learner can confirm a meaning instead of receiving a false assessment.
const variants = {
    fr:{
        'bakery/start':[
            [0,'Une baguette, s’il vous plaît.','Bonjour, je voudrais une baguette.','Bonjour, une baguette, s’il vous plaît.']
        ],
        'bakery/anything_else':[[0,'Deux croissants, s’il vous plaît.','Oui, deux croissants.'],[1,'Non merci.','C’est tout, merci.']],
        'cafe_basic/start':[[0,'Je voudrais un café, s’il vous plaît.','Bonjour, un café, s’il vous plaît.']],
        'directions/start':[[0,'Où est le musée ?','Pardon, où se trouve le musée ?']],
        'market_bag/start':[[0,'Un kilo, s’il vous plaît.','Je voudrais un kilo de pommes.']],
        'restaurant_dinner/start':[[0,'Deux personnes.','Pour deux, s’il vous plaît.','Bonsoir, pour deux.']],
        'train_station/start':[[0,'Un billet pour Lyon, s’il vous plaît.','Bonjour, je voudrais un billet pour Lyon.']],
        'train_station/class':[[0,'En seconde, merci.','Seconde classe.']]
    },
    es:{
        'bakery/start':[[0,'Quisiera un bolillo, por favor.','Buenos días. Un bolillo, por favor.','Me da un bolillo, por favor.']],
        'bakery/anything_else':[[0,'Dos conchas, por favor.','Sí, dos conchas.'],[1,'No, gracias.','Es todo, gracias.']],
        'cafe_basic/start':[[0,'Quisiera un café, por favor.','Buenas tardes. Un café, por favor.']],
        'directions/start':[[0,'¿Dónde está el museo?','Busco el museo.']],
        'market_bag/start':[[0,'Un kilo, por favor.','Quisiera un kilo de manzanas.']],
        'restaurant_dinner/start':[[0,'Somos dos.','Para dos, por favor.','Una mesa para dos, por favor.']],
        'train_station/start':[[0,'Un boleto a Puebla, por favor.','Quiero un boleto a Puebla.']],
        // Retain the former spelling for replies. The displayed model is pícnic.
        'making_plans/idea':[[0,'¡Un picnic! ¿Dónde nos vemos?']],
        'train_station/seat':[[0,'Ventanilla.','Prefiero ventanilla.'],[1,'Pasillo.','Prefiero pasillo.']]
    }
};

const expression = text=>normalize(text).replaceAll('–','-').replaceAll('’',"'").replace(/\s*'\s*/gu,"'");

export function matchReply(lang, sceneId, node, input) {
    if(!input.trim()||node.done) return null;
    const attempt=expression(input);
    const direct=node.choices.find(item=>expression(item.text)===attempt);
    if(direct) return direct;
    const local=variants[lang][sceneId+'/'+node.key] || [];
    const option=local.find(([, ...phrases])=>phrases.some(t=>expression(t)===attempt));
    return option ? node.choices[option[0]] : null;
}

export function applyReply(scene, state, choice) {
    const node=scene.nodes[state.key];
    if (!node || node.done || !node.choices.includes(choice)) return state;
    return { key:choice.next, history:[...state.history,{node,choice}] };
}

export const beginDialogue = () => ({key:'start',history:[]});
