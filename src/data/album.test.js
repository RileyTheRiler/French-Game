import { describe, expect, it } from 'vitest';
import { album, albumLines, makeAlbum } from './album';
import { CULTURE_QUESTIONS, getCultureSession } from './cultureData';
import { passageGlosses } from './passage';
import voice from '../learning/data/fr-speech.json';
import { analyzeWord } from '../pronunciation/analyze';
import { phraseTokens } from '../pronunciation/tokenize';

describe('Lina’s album', () => {
    it('pairs each original stop with a new request and changes all five on replay', () => {
        const first = makeAlbum([], () => 0.1);
        const second = makeAlbum(first, () => 0.1);
        const third = makeAlbum(second, () => 0.9);
        expect(first.map(t=>t.id)).toEqual(CULTURE_QUESTIONS.map(t=>t.id));
        expect(albumLines()).toHaveLength(30);
        first.forEach((turn, i) => {
            expect(turn.message.text).not.toEqual(second[i].message.text);
            expect(turn.change.label).toBe(second[i].quiz.correctAnswer);
            expect(second[i].change.label).toBe(turn.quiz.correctAnswer);
            expect(turn.change.text).toBe(second[i].message.reply.text);
            expect(third[i].message.text).toBe(turn.message.text);
            expect(turn.quiz.options).toEqual([...third[i].quiz.options].reverse());
        });
    });

    it.each([
        ['Envoie-moi celle du croissant.', 'Le croissant', 'Envoie-moi la photo de la baguette.', 'send'],
        ['d’aujourd’hui.', 'La Loire', 'd’hier.', 'day'],
        ['château est trop sombre.', 'Le portrait du roi', 'Le portrait du roi est trop sombre.', 'dark'],
        ['voulais dire celle du Louvre.', 'Le Louvre', 'voulais dire celle du musée d’Orsay.', 'pause'],
        ['photo du matin.', 'Le défilé', 'photo du soir.', 'time']
    ])('distinguishes the message containing %s', (cue, label, otherCue, clue) => {
        const stop = album.find(s => s.labels[0] === label);
        expect(stop.notes[0].text).toContain(cue);
        expect(stop.notes[0].text).not.toContain(otherCue);
        expect(stop.notes[1].text).toContain(otherCue);
        expect(stop.notes[1].text).not.toContain(cue);
        expect(stop.hint).toContain(clue);
        for(const {content, text, reply} of stop.notes) {
            const glosses = passageGlosses(content);
            expect(glosses.length).toEqual(phraseTokens(text).length);
            expect(glosses.every(g => g.trim())).toBe(true);
            expect(reply.english).toMatch(/[.?]$/);
        }
    });

    it('preserves the original questions and options without sorting the source', () => {
        const snapshot = structuredClone(CULTURE_QUESTIONS);
        const round = getCultureSession(5, () => 0);
        expect(round.map(q=>q.id)).toEqual(['c2','c3','c4','c5','c1']);
        expect(CULTURE_QUESTIONS).toEqual(snapshot);
        expect(snapshot.map(q=>q.answer)).toEqual(['Croissant','Loire','Louis XIV','The Louvre','July 14']);
        for(const q of round) {
            const original = snapshot.find(s => s.id === q.id);
            expect(q.options).not.toEqual(original.options);
            expect(q.options.filter(answer=>answer===q.answer)).toHaveLength(1);
            expect(q.fact).toBeTruthy();
        }
    });

    it('includes recordings and exact spelling groups for each label, note, word and reply', () => {
        const key = text => text.toLowerCase().replaceAll("'", '’');
        for(const line of albumLines()) {
            expect(voice.clips[key(line)],line).toBeDefined();
            for (const {word, next, phrase} of phraseTokens(line)) {
                expect(voice.clips[key(word)],word).toBeDefined();
                const reading = analyzeWord(word,'fr',next,phrase);
                expect(reading.approximate, word).toBe(false);
                expect(reading.parts.map(p=>p.letters).join('')).toBe(word);
            }
        }
    });

    it.each([
        ['Seine', 'sɛn', 'ei', 'ɛ'], ['d’Orsay', 'dɔʁsɛ', 'ay', 'ɛ'],
        ['d’aujourd’hui', 'doʒuʁdɥi', 'u', 'ɥ'], ['photo','foto','ph','f'],
        ['longe','lɔ̃ʒ','on','ɔ̃'], ['portrait','pɔʁtʁɛ','ai','ɛ']
    ])('connects the letters in %s to the checked reading', (word, ipa, letters, sound) => {
        const reading = analyzeWord(word,'fr');
        expect(reading.ipa).toBe(ipa);
        expect(reading.parts).toContainEqual(expect.objectContaining({letters,sound}));
    });
});
