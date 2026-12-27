import { soundExamples } from '../learning/data/patterns';
import { analyzeWord } from './analyze';

const examples = {};
function buildExamples(lang) {
    const bank = new Map();
    for (const word of new Set(soundExamples[lang])) {
        const { parts, approximate } = analyzeWord(word,lang);
        if (approximate) continue;
        parts.forEach(({ sound, letters },index)=>{
            const key = sound || 'silent:'+letters;
            if (!bank.has(key)) bank.set(key,[]);
            const group = bank.get(key);
            if (group.some(ex=>ex.word===word)) return;
            group.push({
                word, letters,
                before:parts.slice(0,index).map(p=>p.letters).join(''),
                after:parts.slice(index+1).map(p=>p.letters).join('')
            });
        });
    }
    return bank;
}

// Give the learner two familiar examples of this spelling, then show an
// alternative spelling when there is one for the same sound.
export function comparisons(part, word, lang) {
    if (!part || part.link || part.separator) return [];
    const bank = examples[lang] ??= buildExamples(lang);
    const letters = part.letters.toLowerCase();
    const all = (bank.get(part.sound || 'silent:'+letters) ?? []).filter(ex=>ex.word!==word.toLowerCase());
    const same = all.filter(ex=>ex.letters===letters);
    const other = all.filter(ex=>ex.letters!==letters);
    return [...same.slice(0,2),...other,...same.slice(2)].slice(0,3);
}
