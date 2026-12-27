import { STORIES } from './stories.js';
import { SCENARIOS } from './conversationScenarios.js';
import { vocabularyList } from './vocabulary.js';
import { reviewExamples } from './reviewExamples.js';
import { shuffle } from '../learning/model.js';

// The sentence may use a different determiner, agreement or verb ending.
// Only remove a known surface form. Do not infer a cloze from a shared stem.
const variants = { c3: 'verte', c6: 'blanche', e5: 'excités', v3: 'allons', v5: 'Écoutez', v6: 'regardons' };
const normal = (text) => text.normalize('NFC').toLowerCase().replaceAll('’', "'");
const stripArticle = (text) => text.replace(/^(?:le |la |les |l[’'])/iu, '');
const index = new Map();
const byId = new Map(vocabularyList.map((word) => [word.id, word]));

function addSentence(word, french, english, source, sourceId, level, form) {
    const line = normal(french);
    const needle = normal(form || word.french);
    const at = line.indexOf(needle);
    if (at < 0 || at !== line.lastIndexOf(needle)) return;
    const end = at + needle.length;
    if (/[\p{L}\p{M}‐‑-]/u.test((line[at - 1] || '') + (line[end] || ''))) return;
    const answer = french.slice(at, end);
    const question = french.slice(0, at) + '_____' + french.slice(end);
    const entries = index.get(word.id) ?? [];
    if (entries.some((s) => s.french === french)) return;
    entries.push({ french, english, source, sourceId, level, question, answer });
    index.set(word.id, entries);
}

for (const word of vocabularyList) {
    const { french, english } = word.example;
    addSentence(word, french, english, 'example', word.id, 1, variants[word.id]);
    if (!index.has(word.id)) addSentence(word, french, english, 'example', word.id, 1, stripArticle(word.french));
}

for (const [id, sourceId, text, english, form] of reviewExamples) {
    const story = STORIES.find((item) => item.id === sourceId);
    const scene = SCENARIOS.find((item) => item.id === sourceId);
    const level = story?.level ?? { Beginner: 1, Intermediate: 2, Advanced: 3 }[scene?.difficulty];
    addSentence(byId.get(id), text, english, story ? 'story' : 'conversation', sourceId, level, form);
}

export const getSentencesForWord = (wordId, maxLevel = 3) =>
    (index.get(wordId) ?? []).filter((sentence) => sentence.level <= maxLevel);

export function generateContextCloze(word, difficulty = 1, random = Math.random) {
    const original = byId.get(word?.id);
    if (!original || typeof word?.french !== 'string' || normal(original.french) !== normal(word.french))
        return null;
    const entries = getSentencesForWord(word.id, difficulty + 1);
    if (!entries.length) return null;
    const sentence = entries[Math.floor(random() * entries.length)];
    const { answer } = sentence;
    const bare = stripArticle(original.french) !== original.french && stripArticle(answer) === answer;
    const capital = answer[0] === answer[0].toUpperCase();
    const choices = new Map([[normal(answer), answer]]);
    const alternatives = shuffle(
        vocabularyList.filter((w) => w.category === original.category && w.id !== word.id),
        random
    );
    for (const other of alternatives) {
        const term = bare ? stripArticle(other.french) : other.french;
        const key = normal(term);
        if (choices.has(key) || normal(other.english) === normal(original.english)) continue;
        choices.set(key, capital ? term[0].toUpperCase() + term.slice(1) : term);
        if (choices.size === 4) break;
    }
    return {
        type: 'context_cloze',
        question: sentence.question,
        answer,
        translation: sentence.english,
        sentence: sentence.french,
        options: shuffle([...choices.values()], random),
        wordId: word.id,
        source: sentence.source,
        sourceId: sentence.sourceId,
        difficulty,
        focus: 'vocabulary'
    };
}

export function generateContextClozeSession(dueWords, count = 5) {
    const exercises = [];
    const seen = new Set();
    for (const word of shuffle(dueWords)) {
        if (exercises.length >= count) break;
        if (seen.has(word.id)) continue;
        const exercise = generateContextCloze(word, 2);
        if (!exercise) continue;
        exercises.push(exercise);
        seen.add(word.id);
    }
    return exercises;
}

export function getContextClozeStats() {
    const entries = [...index.values()].flat();
    const count = (source) =>
        new Set(entries.filter((s) => !source || s.source === source).map((s) => s.french)).size;
    return {
        totalSentences: count(),
        indexedWords: index.size,
        storySentences: count('story'),
        conversationSentences: count('conversation')
    };
}
