import { describe, expect, it } from 'vitest';
import { GRADED_READERS } from './gradedReaders';
import { BRANCHING_STORIES, countTotalEndings } from './branchingStories';
import { passageGlosses, passageText } from './passage';
import { phraseTokens } from '../pronunciation/tokenize';

function checkText(content) {
    const text = passageText(content);
    const words = phraseTokens(text);
    const glosses = passageGlosses(content);
    expect(words.length).toBeGreaterThan(0);
    expect(glosses).toHaveLength(words.length);
    expect(glosses.every((gloss) => Boolean(gloss?.trim()))).toBe(true);
    expect(text).not.toMatch(/ [.,]|[.,][A-Za-z]|"|\s{2}/u);
    expect(text.match(/«/g)?.length).toBe(text.match(/»/g)?.length);
}

function checkOptions(quiz) {
    expect(quiz.options.length).toBeGreaterThan(1);
    expect(new Set(quiz.options).size).toBe(quiz.options.length);
    expect(quiz.options).toContain(quiz.correctAnswer);
}

describe('French collection reading materials', () => {
    for (const reader of GRADED_READERS) {
        it(reader.title + ' pairs meaning with each token and offers one answer per question', () => {
            checkText(reader.content);
            expect(reader.comprehension.length).toBeGreaterThan(0);
            for (const quiz of reader.comprehension) {
                checkOptions(quiz);
                expect(quiz.clue).toBeTruthy();
            }
        });
    }
    for (const story of BRANCHING_STORIES) {
        it(story.title + ' has reachable choices, quizzes and endings', () => {
            const reached = new Set();
            const endings = new Set();
            function visit(id, history = []) {
                const { nodes } = story;
                const node = nodes[id];
                expect(node?.id).toBe(id);
                expect(history).not.toContain(id);
                if (reached.has(id)) return;
                reached.add(id);
                const route = [...history, id];
                if (node.type === 'quiz') {
                    checkOptions(node);
                    expect(node.feedback.correct).toBeTruthy();
                    expect(node.feedback.incorrect).toBeTruthy();
                    visit(node.onCorrect, route);
                    return;
                }
                checkText(node.content);
                if (node.type === 'ending') {
                    endings.add(id);
                    expect(node.xpReward).toBeGreaterThan(0);
                    return;
                }
                expect(node.choices.length).toBeGreaterThan(0);
                expect(new Set(node.choices.map((c) => c.nextNode)).size).toBe(node.choices.length);
                for (const choice of node.choices) {
                    expect(choice.textEn).toBeTruthy();
                    visit(choice.nextNode, route);
                }
            }
            visit(story.startNode);
            expect(reached.size).toBe(Object.keys(story.nodes).length);
            expect(endings.size).toBe(story.totalEndings);
        });
    }
    it('includes all eight endings and shares a phrase meaning without shifting adjacent glosses', () => {
        expect(countTotalEndings()).toBe(8);
        const content = [
            { word: 'Une', translation: 'A' },
            { word: 'pomme de terre', translation: 'potato' },
            { word: ',', translation: '' },
            { word: 'merci', translation: 'thank you' },
            { word: '.', translation: '' }
        ];
        expect(passageText(content)).toBe('Une pomme de terre, merci.');
        expect(passageGlosses(content)).toEqual(['A', ...Array(3).fill('pomme de terre · potato'), 'thank you']);
    });
});
