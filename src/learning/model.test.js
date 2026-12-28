import { stageScenes, turnsPerScene } from './growth/steps';
import { recordScene } from './model';
import { it, expect, beforeEach } from 'vitest';
import { initialProfile, record, adapt, growth, mixedQueue, DAY, dueItems, needsWork, checkAnswer, spellingChanges, place, levels } from './model';
import { loadProfile, profileKey, validProfile } from './storage';

let profile;
const now = 4000000;
const item = (n, kind = 'recall', level = 'A1') => ({
    id: 'card-' + n, unit: 'u' + Math.floor(n / 4), kind, level, skill: ['vocabulary','grammar','interaction'][n % 3]
});
const attempt = (i, correct = true, assisted = false) => {
    profile = record(profile, i, { correct, assisted }, now);
};
beforeEach(() => { profile = initialProfile(); localStorage.clear(); });

it('preserves the French legacy save and isolates both new language profiles', () => {
    localStorage.setItem('frenchApp_progress', '{"xp":4030}');
    attempt(item(1));
    localStorage.setItem(profileKey('fr'), JSON.stringify(profile));
    expect(loadProfile('fr').profile).toEqual(profile);
    expect(loadProfile('es').profile).toEqual(initialProfile());
    expect(localStorage.getItem('frenchApp_progress')).toBe('{"xp":4030}');
    localStorage.setItem(profileKey('es'), 'damaged');
    expect(loadProfile('es').blocked).toBe(true);
    expect(localStorage.getItem(profileKey('es'))).toBe('damaged');
});

it('checks unique first words, then interaction and production across situations', () => {
    for (let n = 0; n < 10; n++) attempt(item(99, 'point', 'First words'));
    expect(growth(profile).count).toBe(1);
    for (let n = 20; n < 24; n++) attempt(item(n, 'point', 'First words'));
    expect(profile.highest).toBe(1);
    for (let n = 0; n < 8; n++) attempt(item(n));
    expect(growth(profile).count).toBe(0);
    for (const n of [1, 5]) attempt({ ...item(n, 'talk'), id: 'turn-' + n });
    expect(profile.highest).toBe(1);
    expect(growth(profile).count).toBe(2);
    for(const {id} of stageScenes[1]) {
        for(let i=0;i<turnsPerScene;i++) profile=recordScene(profile,id,i,true);
    }
    expect(profile.highest).toBe(2);
    expect(profile.level).toBe('A2');
    expect(validProfile(profile)).toBe(true);
});

it('places independently and never removes access on a later check', () => {
    for (const [i, level] of levels.entries()) {
        profile = place(profile, level, [], now);
        expect(profile.highest).toBe(i + 1);
        expect(profile.level).toBe(level);
    }
    expect(place(profile, 'A1', [], now).highest).toBe(6);
});
it('keeps self-assessments, hints and play time out of independent evidence', () => {
    attempt(item(0, 'speak'));
    attempt(item(1), true, true);
    profile.xp = 10000;
    profile.sessions = 800;
    expect(profile.recent).toHaveLength(0);
    expect(growth(profile).count).toBe(0);
    expect(adapt(profile)).toEqual({ level: 'A1' });
});
it('uses failed retrieval for quick review and intervals for later retention', () => {
    const card = item(2);
    attempt(card, false);
    expect(dueItems(profile, [card], now)).toEqual([]);
    expect(dueItems(profile, [card], now + 600000)).toEqual([card]);
    attempt(card);
    attempt(card);
    expect(profile.records[card.id].srs.dueDate).toBe(now + 600000);
    expect(needsWork(profile, [card])).toHaveLength(1);
    const review = now + 11 * 60000;
    profile = record(profile, card, {correct:true, review:true}, review);
    profile = record(profile, card, {correct:true}, review);
    expect(profile.records[card.id].srs.dueDate).toBe(review + DAY);
    expect(needsWork(profile, [card])).toHaveLength(1);
    profile = record(profile, card, {correct:true, review:true}, review + DAY);
    expect(profile.records[card.id].srs.dueDate).toBe(review + 7 * DAY);
    expect(needsWork(profile, [card])).toHaveLength(0);
});
it('adapts across skills while interleaving due items without duplicates', () => {
    const bank = Array.from({ length: 20 }, (_, n) => item(n, 'recall', n < 10 ? 'A1' : 'A2'));
    bank.slice(0, 10).forEach(card => attempt(card));
    expect(adapt(profile)).toEqual({ level: 'A2', stretch: true });
    const queue = mixedQueue(profile, bank, now + DAY, () => 0.5);
    expect(queue[0].level).toBe('A1');
    expect(queue.some(i => i.level === 'A2')).toBe(true);
    expect(new Set(queue.map(i => i.id)).size).toBe(8);
    profile = place(profile, 'A2', [], now);
    bank.slice(10).forEach(card => attempt(card, false));
    expect(adapt(profile)).toEqual({ level: 'A1', support: true });
});
it('preserves meaningful accents while accepting punctuation, contractions and variants', () => {
    expect(checkAnswer({ answer: 'Oui, c’est ici.' }, " oui C'EST    ici ")).toBe('correct');
    expect(checkAnswer({ answer: 'Sí' }, 'si')).toBe('accent');
    expect(checkAnswer({ answer: 'año' }, 'ano')).toBe('accent');
    expect(checkAnswer({ answer: 'Quisiera', also: ['Me gustaría'] }, 'Me gustaría.')).toBe('correct');
    expect(checkAnswer({ answer: 'pain' }, 'train')).toBe('different');
});

it('locates a changed letter in the corresponding accepted wording',()=>{
    const request = { answer:'Quisiera un café.', also:['Me gustaría un café.'] };
    expect(spellingChanges(request, 'Me gustaria un cafe!')).toEqual([
        {word:'gustaría', from:'i', to:'í'}, {word:'café', from:'e', to:'é'}
    ]);
    expect(spellingChanges({answer:'Où est le parc ?'},'ou est le parc')).toEqual([
        {word:'où',from:'u',to:'ù'}
    ]);
    expect(spellingChanges({answer:'Año'},'ANO')).toEqual([{word:'año',from:'n',to:'ñ'}]);
    expect(spellingChanges({answer:'Año'},'An\u0303o')).toEqual([]);
    expect(spellingChanges({answer:'Año'},'pan')).toEqual([]);
    expect(spellingChanges({answer:'sí',also:['si']},'si')).toEqual([]);
});
