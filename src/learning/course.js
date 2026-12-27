import { french } from './data/fr';
import { spanish } from './data/es';
import { firstWords } from './data/first';
import { placement } from './data/placement';
import { levels, shuffle, mixedQueue, dueItems, needsWork, skillEvidence, adapt } from './model';

function choice(row, targetOptions = false) {
    const [text, prompt, answer, other, another, why] = row;
    return { text, prompt, answer, options: [answer, other, another], why, targetOptions };
}

export function placementCards(lang, band) {
    return placement[lang][band].map((row, index) => ({
        ...choice(row, index > 0),
        id: 'placement-' + band + '-' + index, level: levels[band], isCheck: true,
        kind: ['read', 'talk', 'grammar', 'verbs'][index],
        skill: ['reading', 'interaction', 'grammar', 'writing'][index],
        options: index < 3 ? row.slice(2, 5) : null, also: index === 3 ? row.slice(3) : []
    }));
}

function expand(unit) {
    const cards = [];
    const add = (kind, index, skill, fields) => cards.push({
        kind, skill, unit: unit.id, id: unit.id + '-' + kind + '-' + index, level: unit.level, ...fields
    });
    unit.words.forEach(([answer, meaning, ...also], i) => {
        add('recall', i, 'vocabulary', { answer, meaning, also, prompt: meaning });
    });
    unit.lines.forEach(([answer, meaning, ...also], i) => {
        add('build', i, 'structure', { answer, prompt: meaning, meaning });
        add('speak', i, 'speaking', { text: answer, answer, meaning, prompt: 'Listen, then repeat aloud.' });
        add('everyday', i, 'writing', { answer, meaning, also, prompt: meaning });
    });
    const [text, infinitive, answer, why, ...also] = unit.verb;
    add('verbs', 0, 'verbs', { text, prompt: 'Complete the sentence with ' + infinitive + '.', answer, why, also });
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
    return { ...item, action, scene, prompt, answer, options: [answer, other], why, path };
}

function compile(lang, units) {
    const bank = units.flatMap(expand);
    const first = firstWords(lang);
    return { lang, first, units, bank, index: Object.fromEntries([...bank, ...first].map(item => [item.id, item])) };
}
export const courses = { fr: compile('fr', french), es: compile('es', spanish) };

export function practicePlan(course, profile, mode, unitId) {
    const { bank } = course;
    const atLevel = bank.filter(item => item.level === profile.level);
    if (mode === 'review') return dueItems(profile, bank).slice(0, 12);
    if (mode === 'errors') return needsWork(profile, bank).slice(0, 10);
    if (mode === 'saved') return profile.saved.map(id => course.index[id]).filter(Boolean).slice(0, 15);
    if (mode === 'mixed') return mixedQueue(profile, bank);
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
    const due = dueItems(profile, course.bank).length;
    if (due) return { mode: 'review', copy: `${due} due for review. Try retrieving them before checking.` };
    const recurring = needsWork(profile, course.bank).filter(item => profile.records[item.id].misses >= 2);
    if (recurring.length) return { mode: 'errors', copy: 'Revisit the items you missed more than once.' };
    const weak = skillEvidence(profile).find(s => s.attempts >= 2 && s.accuracy < 0.7);
    if (weak) {
        const item = course.bank.find(card => card.skill === weak.skill && card.level === profile.level);
        if (item) return { mode: item.kind, copy: `You recalled ${weak.correct} of ${weak.attempts} recent answers in this skill.` };
    }
    const { level, stretch, support } = adapt(profile);
    return { mode: 'mixed', copy: stretch ? `Ready for a stretch? Try a mix at ${level}.` :
        support ? `Slow down with familiar material at ${level}.` :
        'Alternate short writing, reading and listening tasks.' };
}
