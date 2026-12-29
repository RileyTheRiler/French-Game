import { notePhrases } from '../lessonNotes.js';

// Each new message changes just one detail. The listener needs to
// carry the other detail forward without hearing it a second time.
export const stalls = {
    fr: {
        setting: 'Lina is saving your seats at the Christmas market. Pick up her snack.',
        task: 'Choose her snack and check the salt.',
        object: 'snack', detail: 'salt',
        changed: 'Lina changes one thing. What should you bring now?',
        pair: [
            ['maïs','corn','The a and ï give two separate vowels, /a/ and /i/. Pronounce the final s.'],
            ['mais','but','The ai makes one vowel, /ɛ/. The s is silent.']
        ],
        transfer: ['Noël','Christmas','Try the two vowels in this word before you play it.'],
        prompt: 'Order the snack for Lina. Use the polite form with the seller.',
        note: 'Lina says ‹s’il te plaît› to a friend. You can use ‹s’il vous plaît› with the seller.',
        replacements: [
            ['Plutôt du maïs.', 'Corn instead.'],
            ['Plutôt des frites.', 'Fries instead.']
        ],
        updates: [
            ['Finalement, sans sel.','No salt after all.'],
            ['Finalement, avec du sel.','With salt after all.']
        ],
        items: [
            {id:'corn', labels:['Corn without salt','Corn with salt'],
                messages:['Du maïs, mais sans sel, s’il te plaît.', 'Du maïs avec du sel, s’il te plaît.'],
                requests:['Du maïs sans sel, s’il vous plaît.', 'Du maïs avec du sel, s’il vous plaît.']},
            {id:'fries',labels:['Fries without salt','Fries with salt'],
                messages:['Des frites, mais sans sel, s’il te plaît.', 'Des frites avec du sel, s’il te plaît.'],
                requests:['Des frites sans sel, s’il vous plaît.', 'Des frites avec du sel, s’il vous plaît.']}
        ]
    },
    es: {
        setting: 'Lina is running a stall at the school fair. Bring her a toy from the next stand.',
        task: 'Choose the toy and its colour.',
        object: 'toy', detail: 'colour',
        changed: 'Lina changes one thing. Which toy do you need now?',
        pair: [
            ['pingüino','penguin','The dots make the ü audible. Listen for /w/ between the g and the i.'],
            ['guitarra','guitar','In gui, the u is silent. Go straight from /g/ to /i/.']
        ],
        transfer: ['bilingüe','bilingual','Try the sound between g and e before you play it.'],
        prompt: 'Ask the seller for the toy. Remember the colour.',
        note: 'Use ‹rojo› with ‹el pingüino› and ‹roja› with ‹la guitarra›. The word ‹azul› fits both.',
        replacements: [
            ['Mejor el pingüino.', 'The penguin would be better.'],
            ['Mejor la guitarra.', 'The guitar would be better.']
        ],
        updates: [
            ['Mejor en rojo.','Red would be better.'],
            ['Mejor en azul.','Blue would be better.']
        ],
        items: [
            {id:'penguin',labels:['Red penguin','Blue penguin'],
                messages:['¿Me traes el pingüino rojo?', '¿Me traes el pingüino azul?'],
                requests:['El pingüino rojo, por favor.', 'El pingüino azul, por favor.']},
            {id:'guitar',labels:['Red guitar','Blue guitar'],
                messages:['¿Me traes la guitarra roja?', '¿Me traes la guitarra azul?'],
                requests:['La guitarra roja, por favor.', 'La guitarra azul, por favor.']}
        ]
    }
};

// Begin with the dotted word. Across four orders each object is described
// with both details, so the illustration alone cannot settle the answer.
export function orderAt(lang,number,changeItem=false) {
    const stall=stalls[lang];
    const object=number%2;
    const item=stall.items[object];
    const first=[0,1,1,0][number%4];
    const selected=changeItem?1-object:object;
    const last=changeItem?first:1-first;
    const final=stall.items[selected];
    return {
        object, first, selected, last, item:final, opening:item.messages[first], firstLabel:item.labels[first],
        update:changeItem?stall.replacements[selected]:stall.updates[last],
        request:final.requests[last], label:final.labels[last]
    };
}

export function orderLines(lang) {
    const stall=stalls[lang];
    return [
        ...stall.pair.map(([word])=>word),stall.transfer[0],
        ...stall.items.flatMap(item=>[...item.messages,...item.requests]),
        ...stall.replacements.map(([line])=>line),
        ...stall.updates.map(([line])=>line),
        ...notePhrases(stall.note)
    ];
}
