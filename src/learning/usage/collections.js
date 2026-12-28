import { DIALECT_DATA, REGIONS, duration } from '../../data/dialectData.js';
import { SLANG_CATEGORIES, SLANG_DATA } from '../../data/slangData.js';
import { shuffle } from '../model.js';

export const sets = {
    dialects:{
        title:'Dialect tours', groupLabel:'Place', all:'All places',
        lead:'Meet a cashier in Belgium, count guests in Lausanne and order lunch in Dakar. Words can travel across borders.',
        groups:REGIONS,
        items:DIALECT_DATA.map(item=>({...item, category:item.regionId})),
        extra:duration
    },
    slang:{
        title:'Slang & verlan', groupLabel:'Setting', all:'All settings',
        lead:'Read a message from a friend. How would you say the same thing to someone you’ve just met?',
        groups:SLANG_CATEGORIES, items:SLANG_DATA
    }
};

function fold(text) {
    return text.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replaceAll('’',"'").trim();
}

export function searchItems(set, group, query) {
    const term = fold(query);
    return set.items.filter(item => (!group || item.category === group) &&
        [item.term,item.standard,item.example,item.meaning,item.answer].some(text=>fold(text).includes(term)));
}

// Generate once per round. React renders and audio callbacks must never
// change either the current message or the position of a response.
export function deal(items, random = Math.random) {
    return shuffle(items,random).map(item=>({
        ...item, options:shuffle([item.answer,...item.alternatives],random)
    }));
}

export function usageSpeech() {
    const {term,standard,example} = duration;
    const lines = [term,standard,example];
    const fragments = [];
    for (const item of [...DIALECT_DATA,...SLANG_DATA]) {
        lines.push(item.standard,item.answer,...item.alternatives);
        if (item.spoken) {
            // The chat code has no sound button. Its expansion does.
            lines.push(item.spoken);
            fragments.push(...item.example.split(item.term));
        } else lines.push(item.term,item.example);
    }
    return {lines,fragments};
}
