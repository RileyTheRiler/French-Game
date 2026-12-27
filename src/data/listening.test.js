import { describe, expect, it } from 'vitest';
import { cueFor } from './cardCues';
import { CATEGORIES, vocabularyList, getVocabularyByCategory } from './vocabulary';
import { categoryClips } from '../services/downloadManager';
import { generatePodcastPlaylist, SESSION_TYPES } from './podcastData';
import { CULTURE_ARTICLES } from './cultureData';

describe('French listening materials', () => {
    it('has cues for every visual card and distinguishes all numbers and colours', () => {
        expect(vocabularyList.filter((w) => !cueFor(w.id))).toEqual([]);
        const colors = getVocabularyByCategory('colors').map((w) => cueFor(w.id).color);
        expect(new Set(colors).size).toBe(10);
        for (const w of getVocabularyByCategory('numbers')) expect(cueFor(w.id).text).toBe(w.id.slice(1));
        expect(cueFor('a1').text).toBe('🐈');
        expect(cueFor('a2').text).toBe('🐕');
    });
    it('every highlighted term has a meaning and each article has a recorded model', () => {
        for (const article of CULTURE_ARTICLES) {
            const words = article.content.split('**').filter((_, i) => i % 2 === 1);
            expect(words.sort()).toEqual(article.highlights.map((h) => h.french).sort());
            expect(article.model.french).toBeTruthy();
            expect(article.model.english).toBeTruthy();
            expect(article.task).toBeTruthy();
            for (const h of article.highlights) expect(h.english).toBeTruthy();
        }
    });
    for (const category of Object.keys(CATEGORIES)) {
        it(category + ' supports distinct playlists and covers word, example and inspector audio', async () => {
            const vocabulary = getVocabularyByCategory(category);
            const items = (type) => generatePodcastPlaylist({ category, sessionType: type });
            const words = items(SESSION_TYPES.VOCABULARY_REVIEW);
            const sentences = items(SESSION_TYPES.SENTENCE_PRACTICE);
            const mixed = items(SESSION_TYPES.MIXED);
            expect(words.length).toBeGreaterThan(0);
            expect(words.every((item) => item.type === 'word')).toBe(true);
            expect(sentences.every((item) => item.type === 'example')).toBe(true);
            expect(sentences.length).toBe(Math.min(vocabulary.length, 15));
            expect(new Set(mixed.map((item) => item.id)).size).toBe(mixed.length);
            expect(mixed.length).toBe(Math.min(vocabulary.length, 25) * 2);
            for (let i = 0; i < mixed.length; i += 2) {
                const entry = vocabulary.find((v) => v.french === mixed[i].french);
                expect(mixed[i + 1].french).toBe(entry.example.french);
            }
            const clips = await categoryClips(category);
            expect(clips.length).toBeGreaterThan(vocabulary.length * 2);
            expect(new Set(clips.map((clip) => clip.path)).size).toBe(clips.length);
        });
    }
    it('never invents clips for an empty selection', async () => {
        expect(generatePodcastPlaylist({ category: 'missing' })).toEqual([]);
        expect(await categoryClips('missing')).toEqual([]);
    });
});
