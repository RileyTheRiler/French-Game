import { expect, it } from 'vitest';
import { SENTENCE_BLUEPRINTS, blueprintLines } from './sentenceBlueprints';
import { phraseTokens } from '../pronunciation/tokenize';
import { analyzeWord } from '../pronunciation/analyze';
import { clips } from '../learning/data/fr-speech.json';

it('keeps the six spoken models distinct and in the catalog', () => {
    const lines = blueprintLines();
    expect(new Set(lines).size).toBe(6);
    for (const line of lines) expect(Object.hasOwn(clips,line.toLowerCase()),line).toBe(true);
});

for (const item of SENTENCE_BLUEPRINTS) {
    it(item.id+' · follows the model in reading order and maps every example, note and hint', () => {
        const groups = item.structure.children;
        expect(groups).toHaveLength(3);
        const leaves = groups.flatMap(group => group.children);
        expect(leaves.map(leaf => leaf.text).join(' ')+'.').toBe(item.sentence);
        expect(item.change.sentence).not.toBe(item.sentence);
        const phrases = [item.sentence,item.change.sentence,...item.change.hints.map(([w])=>w)];
        for (const note of [item.explanation,...leaves.map(leaf=>leaf.note).filter(Boolean)]) {
            phrases.push(...Array.from(note.matchAll(/‹([^›]+)›/gu),match=>match[1]));
        }
        for (const line of phrases) {
            for (const {word,next,phrase} of phraseTokens(line)) {
                const result = analyzeWord(word,'fr',next,phrase);
                expect(result.approximate,word).toBe(false);
                expect(result.parts.map(part=>part.letters).join(''),word).toBe(word);
                expect(Object.hasOwn(clips,word.toLowerCase()),word).toBe(true);
            }
        }
    });
}
