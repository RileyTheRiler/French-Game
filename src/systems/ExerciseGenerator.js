import { SENTENCE_TEMPLATES } from '../data/sentenceTemplates.js';
import { corrections, phraseSlots } from '../data/frenchPhrases.js';
import { vocabularyList } from '../data/vocabulary.js';

const pick = items => items[Math.floor(Math.random() * items.length)];
function shuffled(items) {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

// Expand once and sample from valid sentences. Do not recurse on an empty pool.
export const sentences = SENTENCE_TEMPLATES.flatMap(template => {
    const { id, category, level } = template;
    if (template.isStatic) return [{ ...template, words: {} }];
    return phraseSlots[id].map(row => {
        const words = {};
        let offset = 0;
        const french = template.french.replace(/\{\{(\w+)(?::(\w+))?\}\}/g, (_, type, gender) => {
            const value = row[offset++];
            words[type] = { french: value, english: row[offset++], gender, category, pos: type };
            return value;
        });
        const english = template.english.replace(/\{\{(\w+):english\}\}/g, (_, type) => words[type].english);
        return { id, french, english, category, level, words };
    });
});

function completeBlank(sentence) {
    if (!sentence) return null;
    const focus = pick(Object.keys(sentence.words));
    const answer = sentence.words[focus].french;
    const options = sentences.filter(s => s.id === sentence.id).map(s => s.words[focus].french);
    return {
        type: 'cloze', id: sentence.id, sentence: sentence.french,
        meaning: sentence.words[focus].english, question: sentence.french.replace(answer, '_____'), answer,
        translation: sentence.english, options: shuffled([...new Set(options)]), focus, category: sentence.category
    };
}

export function errorPuzzle([sentence, translation, target, correction, explanation]) {
    return {
        type: 'error_spotting', sentence, correctSentence: sentence.replace(/[^\s.,!?]+/g, token => token === target ? correction : token),
        translation, error: { target, correction, explanation }, category: 'grammar'
    };
}

export function buildTiles(sentence) {
    if (!sentence) return null;
    const tokens = sentence.french.match(/\S+(?:\s+[?!;:»]+)?/gu).map((text, index) => {
        const cleanText = text.replace(/[.,!?]/g, '').trim();
        const word = vocabularyList.find(w =>
            w.french.toLowerCase().replace(/^(le |la |un |une )/, '') === cleanText.toLowerCase());
        return {
            id: `${sentence.id}-${index}`, text, cleanText,
            metadata: { type: word?.pos ?? 'particle', gender: word?.gender, category: word?.category }
        };
    });
    const scrambled = shuffled(tokens);
    if (scrambled.every((token, i) => token === tokens[i])) scrambled.reverse();
    return { id: sentence.id, targetEnglish: sentence.english, targetFrench: sentence.french, tokens, scrambled, category: sentence.category };
}

export function generateCloze(level = 1) {
    return completeBlank(pick(sentences.filter(s => s.level <= level && !s.isStatic)));
}

export function generateErrorSpotting(level = 1) {
    if (level < 1) return null;
    return errorPuzzle(pick(corrections));
}

export function generateSentenceBuilder(level = 1) {
    return buildTiles(pick(sentences.filter(s => s.level <= level)));
}

export function generateExerciseByCategory(category, level = 1) {
    const sentence = pick(sentences.filter(s => s.level <= level && s.category === category));
    return sentence ? { ...sentence, type: 'contextual' } : null;
}

// Sample frames first so a short round never repeats a question with
// another filling. The speed round can ask for another batch later.
export function sentenceRound(mode, level=1, count=5) {
    if (mode==='error_spotting') return shuffled(corrections).slice(0,count).map(errorPuzzle);
    const cloze=mode==='cloze';
    const eligible=sentences.filter(item=>item.level<=level && !(cloze && item.isStatic));
    const frames=shuffled([...new Set(eligible.map(item=>item.id))]);
    return frames.slice(0,count).map(id=>{
        const item=pick(eligible.filter(entry=>entry.id===id));
        return cloze?completeBlank(item):buildTiles(item);
    });
}
