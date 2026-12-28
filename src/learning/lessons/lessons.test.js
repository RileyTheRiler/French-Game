import { describe, expect, it } from 'vitest';
import { courses } from '../course';
import { lessonBooks, topicSlugs } from './library';
import { speechMaterials } from './content';
import { checkAnswer, normalize } from '../model';
import { phraseTokens } from '../../pronunciation/tokenize';
import { analyzeWord } from '../../pronunciation/analyze';
import fr from '../data/fr-speech.json';
import es from '../data/es-speech.json';

const slugs = lang => lessonBooks[lang].map(lesson => topicSlugs[lesson.id]);

it('keeps the equivalent topic available across language switches', () => {
    expect(slugs('fr')).toEqual(slugs('es'));
    expect(new Set(slugs('fr')).size).toBe(6);
    expect(slugs('es')).not.toContain(undefined);
});

for (const [lang, lessons] of Object.entries(lessonBooks)) {
    const { clips } = lang === 'fr' ? fr : es;
    describe(lang + ' grammar lessons', () => {
        for (const lesson of lessons) {
            it(lesson.title + ' has complete examples, one keyed form per gap and a separate communication task', () => {
                const { sections, quiz, transfer } = lesson;
                expect(sections).toHaveLength(3);
                expect(quiz.length).toBeGreaterThanOrEqual(3);
                expect(courses[lang].units.map(unit => unit.id)).toContain(transfer.place);
                const notes = [transfer.goal, transfer.explanation];
                for (const { examples, rule, tip } of sections) {
                    expect(examples.length).toBeGreaterThanOrEqual(2);
                    for (const [phrase, meaning] of examples) {
                        expect(phrase.trim()).toEqual(phrase);
                        expect(meaning.length).toBeGreaterThan(1);
                    }
                    notes.push(rule, tip);
                }
                for (const item of quiz) {
                    expect(item.text.split('___')).toHaveLength(2);
                    expect(new Set(item.options.map(normalize)).size).toBe(3);
                    expect(item.options.filter(option => checkAnswer(item,option) === 'correct')).toEqual([item.answer]);
                    expect(item.model).toBe(item.text.replace('___',item.answer));
                    expect(item.model).not.toContain('_');
                    expect(normalize(transfer.model)).not.toBe(normalize(item.model));
                    notes.push(item.goal, item.explanation);
                }
                for (const note of notes.filter(Boolean)) {
                    expect(note.why).not.toMatch(/[‹›*|]/u);
                    if (note.noteParts) {
                        expect(note.noteParts.join('')).toBe(note.why);
                        expect(note.noteParts.length % 2).toBe(1);
                    }
                }
            });
        }

        it('has a recording for every model, with the correct word and linked clips in prompts and explanations', () => {
            const { lines, terms } = speechMaterials(lessons);
            for (const line of lines) expect(clips[line.toLowerCase()],line).toBeDefined();
            for (const example of [...lines, ...terms]) {
                for (const { word, next } of phraseTokens(example)) {
                    const reading = analyzeWord(word,lang,next);
                    expect(reading.approximate,word).toBe(false);
                    expect(reading.parts.map(part => part.letters).join('')).toBe(word);
                    expect(clips[word.toLowerCase()],word).toBeDefined();
                    if (reading.link || reading.muted) {
                        const pair = (word + ' ' + next).toLowerCase();
                        expect(clips[pair],pair).toBeDefined();
                    }
                }
            }
        });
    });
}

it('teaches the difference in mood without rejecting a prediction in an ambiguous question', () => {
    const topic = lessonBooks.fr.find(lesson => lesson.id === 'subjunctive_mood');
    expect(topic.sections[0].tip.why).toContain('Penses-tu qu’il viendra ?');
    expect(topic.sections[0].tip.why).toContain('Penses-tu qu’il vienne ?');
    expect(topic.quiz.map(item => item.model)).toContain('Je veux qu’il vienne à la fête.');
    expect(topic.quiz.every(item => !item.text.includes('Penses-tu'))).toBe(true);
});

it('links the final s after elision but keeps it silent before a consonant', () => {
    expect(analyzeWord('qu’ils','fr','aient').ipa).toBe('kilz');
    expect(analyzeWord("qu'elles",'fr','arrivent').ipa).toBe('kɛlz');
    expect(analyzeWord('qu’ils','fr','parlent').ipa).toBe('kil');
    expect(analyzeWord('ayons','fr').ipa).toBe('ɛjɔ̃');
    expect(analyzeWord('ayez','fr').ipa).toBe('ɛje');
    expect(analyzeWord('hier','fr').ipa).toBe('jɛʁ');
});
