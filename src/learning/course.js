import { withExamples } from './lessonNotes';
import { birdChapters } from './data/bird';
import { french } from './data/fr';
import { spanish } from './data/es';
import { playroomWords } from './data/first';
import { placement } from './data/placement';
import { levels, shuffle, mixedQueue, dueItems, needsWork, skillEvidence, adapt } from './model';

// French uses a space before strong punctuation. Preserve it while
// keeping the mark with its word rather than creating an answer tile.
export function sentenceWords(text) {
    return text.match(/\S+(?:\s+[?!;:»]+)?/gu) ?? [];
}

function choice(row, targetOptions = false) {
    const [text, prompt, answer, other, another, why] = row;
    return { text, prompt, answer, options: [answer, other, another], why, targetOptions };
}

export function placementCards(lang, band) {
    return placement[lang][band].map((row, index) => ({
        ...row, targetOptions: index > 0,
        id: 'placement-' + band + '-' + index, level: levels[band], isCheck: true,
        kind: ['read', 'talk', 'grammar', 'verbs'][index],
        skill: ['reading', 'interaction', 'grammar', 'writing'][index],
        options: row.distractors ? [row.answer, ...row.distractors] : null
    }));
}

function expand(unit) {
    const cards = [];
    const add = (kind, index, skill, fields) => cards.push(withExamples({
        kind, skill, unit: unit.id, id: unit.id + '-' + kind + '-' + index, level: unit.level, ...fields
    }));
    unit.words.forEach(([answer, meaning, ...also], i) => {
        add('recall', i, 'vocabulary', { answer, meaning, also, prompt: meaning });
    });
    unit.lines.forEach(([answer, meaning, ...also], i) => {
        add('build', i, 'structure', { answer, prompt: meaning, meaning });
        add('speak', i, 'speaking', { text: answer, answer, meaning, prompt: 'Listen, then repeat aloud.' });
        add('everyday', i, 'writing', { answer, meaning, also, prompt: meaning });
    });
    const [text, infinitive, answer, why, ...also] = unit.verb;
    add('verbs', 0, 'verbs', { text, term:infinitive.split(' ')[0],
        prompt: 'Complete the sentence with ' + infinitive + '.', answer, why, also });
    add('grammar', 0, 'grammar', choice(unit.grammar, true));
    const [error, repair, explanation, ...variants] = unit.fix;
    add('fix', 0, 'grammar', { text: error, answer: repair, prompt: 'Rewrite the sentence to fix the mistake.', why: explanation, also: variants });
    add('listen', 0, 'listening', choice(unit.listen));
    add('read', 0, 'reading', choice(unit.read));
    unit.talk.forEach((turn, i) => add('talk', i, 'interaction', { ...choice(turn, true), turn: i }));
    const [opening, ...paths] = unit.story;
    add('story', 0, 'reading', { text: opening, paths, prompt: 'What will you do?' });
    return cards;
}

export function followStory(item, path) {
    const [action, scene, prompt, answer, other, why] = item.paths[path];
    return withExamples({ ...item, action, scene, prompt, answer, options: [answer, other], why, path });
}

// Only a conversation from the chosen branch enters a learner's queue.
// Keep episode prompts separate from random practice until first encountered.
function episode(content, i) {
    const level = levels[i];
    const unit = 'bird-' + level;
    const card = (kind, skill, fields, n = 0) => withExamples({
        id: `${unit}-${kind}-${n}`, level, unit, kind, skill, episode: content.title, ...fields
    });
    const reading = card('read', 'reading', choice(content.opening));
    const [prompt, answer, why] = content.build;
    const build = card('build', 'structure', { prompt, answer, why });
    const [frame, cue, phrase, hint, ...also] = content.echo;
    const echo = card('recall', 'vocabulary', { text:frame, answer:phrase, prompt:cue, why:hint, also });
    const routes = content.routes.map((route, n) => ({
        ...route, reply: card('talk', 'interaction', choice(route.reply, true), n),
        events: [content.recap[0], route.memory, content.recap[1]]
    }));
    return { ...content, unit, level, reading, routes, build, echo };
}

function compile(lang, units) {
    const bank = units.flatMap(expand);
    const first = playroomWords(lang);
    const book = birdChapters(lang).map(episode);
    const episodes = book.flatMap(ch => [ch.reading, ...ch.routes.map(route => route.reply), ch.build, ch.echo]);
    const reviewBank = [...bank, ...episodes];
    const index = Object.fromEntries([...reviewBank, ...first].map(item => [item.id, item]));
    return { lang, first, units, bank, book, episodes, reviewBank, index };
}
export const courses = { fr: compile('fr', french), es: compile('es', spanish) };

export function practicePlan(course, profile, mode, unitId) {
    const { bank } = course;
    const atLevel = bank.filter(item => item.level === profile.level);
    if (mode === 'review') return dueItems(profile, course.reviewBank).slice(0, 12);
    if (mode === 'errors') return needsWork(profile, course.reviewBank).slice(0, 10);
    if (mode === 'saved') return profile.saved.map(id => course.index[id]).filter(item => item?.kind);
    if (mode === 'mixed') return mixedQueue(profile, course.reviewBank);
    if (mode === 'mission') {
        const items = bank.filter(item => item.unit === unitId);
        if (!items.length) return [];
        const single = kind => items.find(item => item.kind === kind);
        const turn = items.filter(item => item.kind === 'talk');
        const words = items.filter(item => item.kind === 'recall').sort((a, b) =>
            Number(Boolean(profile.records[a.id]?.solved)) - Number(Boolean(profile.records[b.id]?.solved)));
        return [words[0], single('listen'), single('grammar'), single('build'), words[1],
            ...turn, single('verbs'), single('read'), single('story')];
    }
    const pool = atLevel.filter(item => item.kind === (mode === 'falling' ? 'recall' : mode));
    if (mode === 'talk') return pool;
    if (mode === 'falling') return shuffle(pool).slice(0, 10);
    return shuffle(pool).sort((a, b) => (profile.records[a.id]?.last || 0) - (profile.records[b.id]?.last || 0)).slice(0, 8);
}

export function recommendation(course, profile) {
    const due = dueItems(profile, course.reviewBank).length;
    if (due) return { mode: 'review', copy: `${due} due for review. Try retrieving them before checking.` };
    const recurring = needsWork(profile, course.reviewBank).filter(item => {
        const entry = profile.records[item.id];
        return entry.misses >= 2 && entry.latest === 'missed';
    });
    if (recurring.length) return { mode: 'errors', copy: 'Revisit the items you missed more than once.' };
    const weak = skillEvidence(profile).find(s => s.attempts >= 2 && s.accuracy < 0.7);
    if (weak) {
        const item = course.bank.find(card => card.skill === weak.skill && card.level === profile.level);
        if (item) return { mode: item.kind, copy: `You got ${weak.correct} of ${weak.attempts} recent items right in this skill.` };
    }
    const { level, stretch, support } = adapt(profile);
    return { mode: 'mixed', copy: stretch ? `Ready for a stretch? Try a mix at ${level}.` :
        support ? `Slow down with familiar material at ${level}.` :
        'Alternate short writing, reading and listening tasks.' };
}
