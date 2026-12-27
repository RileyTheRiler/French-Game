import { expect, it } from 'vitest';
import { vocabularyList } from './vocabulary';
import { STORIES } from './stories';
import { SCENARIOS } from './conversationScenarios';
import { passageText } from './passage';
import { reviewExamples } from './reviewExamples';
import {
    getSentencesForWord,
    generateContextCloze,
    generateContextClozeSession,
    getContextClozeStats
} from './contextClozeData';

it('reconstructs every example, including accents, contractions, inflections and long expressions', () => {
    const stats = getContextClozeStats();
    expect(stats.indexedWords).toBe(vocabularyList.length);
    let pairs = 0;
    for (const word of vocabularyList) {
        const entries = getSentencesForWord(word.id);
        expect(entries[0].french).toBe(word.example.french);
        for (const [i, s] of entries.entries()) {
            const card = generateContextCloze(word, 2, () => (i + 0.5) / entries.length);
            expect(card.sentence).toBe(s.french);
            expect(card.question.match(/_____/g)).toHaveLength(1);
            expect(card.question.replace('_____', card.answer)).toBe(s.french);
            expect(card.translation).toBe(s.english);
            expect(card.translation.length).toBeGreaterThan(5);
            expect(new Set(card.options.map((t) => t.toLowerCase().replaceAll('’', "'"))).size).toBe(4);
            expect(card.options).toContain(card.answer);
            pairs++;
        }
    }
    expect(pairs).toBe(vocabularyList.length + reviewExamples.length);
    expect(getSentencesForWord('c3')[0].answer).toBe('verte');
    expect(getSentencesForWord('v3')[0].answer).toBe('allons');
    expect(getSentencesForWord('f4')[0].question).toContain("l'_____");
    expect(getSentencesForWord('p3')[0].question).toContain('au _____');
    expect(getSentencesForWord('n1')).toHaveLength(1);
});
it('draws its extra lines from the original stories or valid turns of the matching scenario', () => {
    for (const [word, sourceId, text] of reviewExamples) {
        const story = STORIES.find((s) => s.id === sourceId);
        const entry = getSentencesForWord(word).find((s) => s.sourceId === sourceId && s.french === text);
        expect(entry).toBeTruthy();
        if (story) {
            expect(passageText(story.content)).toContain(entry.french);
            expect(entry.level).toBe(story.level);
        } else {
            const scene = SCENARIOS.find((s) => s.id === sourceId);
            const valid = Object.values(scene.nodes).flatMap((node) =>
                (node.options ?? []).filter((option) => option.isCorrect).map((option) => option.text)
            );
            expect([scene.initialMessage, ...valid]).toContain(text);
            expect(entry.level).toBe({ Beginner: 1, Intermediate: 2, Advanced: 3 }[scene.difficulty]);
        }
    }
});
it('does not substitute an unrelated model for a custom word or schedule the same card twice', () => {
    const word = vocabularyList[0];
    const other = { ...word, french: 'au revoir' };
    expect(generateContextCloze(other)).toBeNull();
    expect(generateContextCloze({ id: 'custom' })).toBeNull();
    expect(generateContextClozeSession([other, word, word])).toHaveLength(1);
});
