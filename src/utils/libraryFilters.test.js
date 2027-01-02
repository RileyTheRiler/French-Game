import { expect, describe, it } from 'vitest';
import { analyzeWord } from '../pronunciation/analyze';
import voice from '../learning/data/fr-speech.json';
import { phraseTokens } from '../pronunciation/tokenize';
import { getUnlockedRegions, REGIONS } from '../data/regionData';
import { genres, readingLevels } from '../data/libraryPreferences';
import { counterItems } from '../data/voiceScenes';
import { readingTerm } from './reviewWords';
import { nextQuestion } from '../data/library/followUps';
import { catalog, filterBooks, openChapter, shelfFor } from './libraryFilters';

describe('La Librairie', () => {
    it('has a starting chapter for every choice and honours multiple themes', () => {
        for (const { id: readingLevel } of readingLevels) {
            for (const { id } of genres) {
                const shelf = shelfFor({ readingLevel, preferredGenres: [id] });
                const books = filterBooks(shelf, [id], getUnlockedRegions(1));
                expect(books.length).toBeGreaterThan(0);
                expect(books.every(book => book.level === readingLevel && book.genre === id)).toBe(true);
            }
            const preferredGenres = ['mystery', 'fantasy'];
            const shelf = shelfFor({ readingLevel, preferredGenres });
            const books = filterBooks(shelf, preferredGenres, getUnlockedRegions(1));
            expect(books.map(b => b.genre).sort()).toEqual([...preferredGenres].sort());
        }
    });

    it('uses the same region gate for every direct and filtered link', () => {
        expect(new Set(catalog.map(book => book.id)).size).toBe(catalog.length);
        const all = { genre: 'all', level: 'all', region: 'all' };
        for (const region of REGIONS) {
            const filter = { ...all, region: region.id };
            const locked = region.unlockLevel - 1;
            expect(filterBooks(filter, [], getUnlockedRegions(locked))).toHaveLength(0);
            const available = filterBooks(filter, [], getUnlockedRegions(region.unlockLevel));
            expect(available.length).toBeGreaterThan(0);
            for (const book of available) {
                expect(openChapter(book.id, locked)).toBeNull();
                expect(openChapter(book.id, region.unlockLevel)).toBe(book);
            }
        }
        expect(openChapter('toString', 40)).toBeNull();
        expect(filterBooks(all, [], getUnlockedRegions(100))).toEqual(catalog);
    });

    it.each(catalog)('$title · every word has a gloss, the quiz and two prompts have complete models', chapter => {
        const { title, titleGlosses, quiz, discussion, vocabulary, paragraphs, summary } = chapter;
        let words = 0;
        for (const line of [...paragraphs, { text: title, glosses: titleGlosses }]) {
            const tokens = phraseTokens(line.text);
            if (line.text !== title) words += tokens.length;
            expect(line.glosses).toHaveLength(tokens.length);
            expect(line.glosses.every(g => g.trim().length > 0 && g.length <= 150)).toBe(true);
            // Every word in a phrase must save that same card. Match the
            // surrounding words, allowing a verb inside ne … pas and friends.
            line.glosses.forEach((meaning, i) => {
                if (!meaning.includes(' · ')) return;
                const [french, english] = meaning.split(' · ');
                expect(readingTerm(tokens[i].word, meaning)).toEqual({ french, english });
                expect(voice.clips[french.toLowerCase()], french).toBeDefined();
                const words = french.split(' ');
                const index = words.indexOf(tokens[i].word.toLowerCase());
                expect(index).toBeGreaterThanOrEqual(0);
                const start = i - index;
                const row = tokens.slice(start, start + words.length);
                expect(row).toHaveLength(words.length);
                words.forEach((word, offset) => {
                    if (word === '…') return;
                    expect(row[offset].word.toLowerCase()).toBe(word);
                    expect(line.glosses[start + offset]).toBe(meaning);
                });
            });
        }
        expect(words).toBeGreaterThanOrEqual(150);
        expect(words).toBeLessThanOrEqual(300);
        expect(new Set(quiz.options).size).toBe(3);
        expect(quiz.options[quiz.answer]).toBeTruthy();
        expect(quiz.reason).toBeTruthy();
        expect(vocabulary).toHaveLength(3);
        const turns = [discussion, nextQuestion(chapter)];
        for (const turn of turns) expect(Object.values(turn).every(Boolean)).toBe(true);
        const lines = [title, ...paragraphs.map(p => p.text), summary,
            ...turns.flatMap(t => [t.question, t.example]), ...vocabulary.map(([term]) => term)];
        for (const line of lines) {
            expect(voice.clips[line.toLowerCase()], line).toBeDefined();
            for (const { word, next, phrase } of phraseTokens(line)) {
                const reading = analyzeWord(word, 'fr', next, phrase);
                expect(reading.approximate, word).toBe(false);
                expect(voice.clips[word.toLowerCase()], word).toBeDefined();
                const combined = phrase || ((reading.link || reading.muted || reading.beforeEt || reading.beforeSucre)
                    ? word + ' ' + next : null);
                if (combined) expect(voice.clips[combined.toLowerCase()], combined).toBeDefined();
                expect(reading.parts.map(p => p.letters).join('')).toBe(word);
            }
        }
    });

    it('includes the full bakery terms for review without a device voice', () => {
        for (const { term } of counterItems) expect(voice.clips[term], term).toBeDefined();
    });

    it('uses the silent ending of tous in tous les matins and the linking t in an inversion', () => {
        expect(analyzeWord('tous', 'fr').ipa).toBe('tus');
        expect(analyzeWord('Tous', 'fr', 'les').ipa).toBe('tu');
        expect(analyzeWord('venait-elle', 'fr').ipa).toBe('vənɛtɛl');
        expect(analyzeWord('bleue', 'fr').ipa).toBe('blø');
        expect(analyzeWord('révèlent', 'fr').ipa).toBe('ʁevɛl');
    });
});
