import { firstWords } from './first.js';

// Mum is the speaker. Both the player and Mum are adults. The baby in the
// picture book is never made to produce (or assessed on) these sentences.
export const family = {
    fr: {
        ask: 'Pour qui ?',
        mum: {
            answer: 'Pour moi.', yes: 'Oui, pour moi.', no: 'Non, pour moi.',
            reply: 'Pour toi.', check: 'Pour toi ?'
        },
        baby: {
            answer: 'Pour le bébé.', yes: 'Oui, pour le bébé.', no: 'Non, pour le bébé.',
            reply: 'Pour le bébé.', check: 'Pour le bébé ?'
        },
        me: { reply: 'Pour moi.', check: 'Pour moi ?' },
        question: noun => `C’est pour qui, ${noun} ?`
    },
    es: {
        ask: '¿Para quién?',
        mum: {
            answer: 'Para mí.', yes: 'Sí, para mí.', no: 'No, para mí.',
            reply: 'Para ti.', check: '¿Para ti?'
        },
        baby: {
            answer: 'Para el bebé.', yes: 'Sí, para el bebé.', no: 'No, para el bebé.',
            reply: 'Para el bebé.', check: '¿Para el bebé?'
        },
        me: { reply: 'Para mí.', check: '¿Para mí?' },
        question: noun => `¿Para quién es ${noun}?`
    }
};

export function familyLines(lang) {
    const { ask, mum, baby, me, question } = family[lang];
    return [...new Set([ask, ...Object.values(mum), ...Object.values(baby), ...Object.values(me),
        ...firstWords(lang).map(item => question(item.answer))])];
}

// Recognize a few ways of asking for clarification, including short yes/no
// questions that change Mum’s reply. Unfamiliar wording gets no judgement.
export function understandQuestion(lang, input) {
    const text = input.normalize('NFC').trim().toLocaleLowerCase(lang)
        .replace(/^¿\s*|\s*[?.!]+$/gu, '').replace(/\s+/gu, ' ').replace(/’/gu, "'");
    const core = lang === 'fr'
        ? text.replace(/^(?:c'est|est-ce que c'est|et c'est) /u, '').replace(/,? (s'il te plaît|s'il te plait|maman)$/u, '')
        : text.replace(/^es /u, '').replace(/,? (por favor|mamá)$/u, '').replace(/ es$/u, '');
    const question = core.normalize('NFD').replace(/\u0301/gu,'');
    const known = lang === 'fr'
        ? { 'pour qui':'ask', 'pour toi':'mum', 'pour le bebe':'baby', 'pour moi':'me' }
        : { 'para quien':'ask', 'para ti':'mum', 'para el bebe':'baby', 'para mi':'me' };
    if (!Object.hasOwn(known, question)) return null;
    const intent = known[question];
    const script = family[lang];
    const model = intent === 'ask' ? script.ask : script[intent].check;
    const example = model.toLowerCase().replace(/^¿|\s*\?$/gu,'');
    const accented = example !== core;
    return { intent, model, accented };
}

export function answerQuestion(lang, recipient, intent) {
    const form = intent === 'ask' ? 'answer' : recipient === intent ? 'yes' : 'no';
    return family[lang][recipient][form];
}
