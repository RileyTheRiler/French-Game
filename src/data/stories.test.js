import { describe, expect, it } from 'vitest';
import { STORIES, storyLines } from './stories';
import { passageGlosses, passageText } from './passage';
import { phraseTokens } from '../pronunciation/tokenize';
import voice from '../learning/data/fr-speech.json';

describe('Luc’s library', () => {
    it('keeps all six earlier books, access levels and reward lengths', () => {
        expect(STORIES.map(s => [s.id,s.level,s.content.length])).toEqual([
            ['story1',1,22],['story2',2,25],['story3',3,29],
            ['story4',2,37],['story5',1,30],['story6',3,33]
        ]);
    });

    for (const story of STORIES) {
        it(story.title + ' gives a meaning per word and a reason to choose just one answer', () => {
            const { quiz, evidence, retell, content } = story;
            const text = passageText(content);
            const glosses = passageGlosses(content);
            expect(phraseTokens(text)).toHaveLength(glosses.length);
            expect(glosses.every(x => x.trim().length > 0)).toBe(true);
            expect(text).not.toMatch(/ [.,]|[.,]\p{L}/u);
            expect(quiz.options.filter(o => o === quiz.correctAnswer)).toHaveLength(1);
            expect(new Set(quiz.options).size).toBe(3);
            expect(text).toContain(evidence.text);
            expect(evidence.english).toBeTruthy();
            expect(quiz.clue).toBeTruthy();
            expect(retell.prompt).toBeTruthy();
            expect(retell.english).toBeTruthy();
            expect(text).not.toContain(retell.text);
        });

        it(story.title + ' can play the passage, question, choices, evidence and new line', () => {
            const lines=storyLines();
            for(const line of [story.title,passageText(story.content),story.quiz.question,...story.quiz.options,
                story.evidence.text,story.retell.text]) {
                expect(lines).toContain(line);
                for (const clip of [line, ...phraseTokens(line).map(t=>t.word)]) {
                    expect(voice.clips[clip.toLowerCase()],clip).toBeDefined();
                }
            }
        });
    }

    it.each([
        ['story2', 'Il y a', 'there are'],
        ['story2', 'beaucoup de', 'a lot of'],
        ['story6', 'tu me manques', 'I miss you'],
        ['story6', 'pour la vie', 'for life']
    ])('keeps the direction and scope of %s · %s in every word panel', (id,phrase,meaning) => {
        const {content} = STORIES.find(s=>s.id===id);
        const text = passageText(content);
        const start = text.indexOf(phrase);
        expect(start).toBeGreaterThanOrEqual(0);
        const glosses = passageGlosses(content);
        const count = phraseTokens(text.slice(0,start)).length;
        for(let i=0;i<phraseTokens(phrase).length;i++) {
            expect(glosses[count+i]).toBe(phrase + ' · ' + meaning);
        }
    });
});

it('keeps the final e of vois-je silent when the reader asks about Paris', async () => {
    const { analyzeWord } = await import('../pronunciation/analyze');
    const pronunciation = analyzeWord('vois-je', 'fr', 'à');
    expect(pronunciation.ipa).toBe('vwaʒ');
    expect(pronunciation.parts.at(-1)).toMatchObject({letters:'e',sound:''});
});
