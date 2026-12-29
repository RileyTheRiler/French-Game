import { expect, it } from 'vitest';
import { phraseTokens } from '../../pronunciation/tokenize';
import { firstWords } from '../data/first';
import { pictureLines, picturePhrase } from './picturePhrases';
import samples from './firstReports.json';

for(const lang of ['fr','es']) {
    it(lang+' · each picture gets a different invitation and a spoken example containing that noun',()=>{
        const words=firstWords(lang);
        expect(new Set(pictureLines(lang)).size).toBe(words.length);
        for (const {object} of words) {
            const {line,prompt,meaning,note}=picturePhrase(lang,object);
            const noun=samples[lang].items[object].word;
            const tokens=phraseTokens(line.toLowerCase()).map(t=>t.word.replace(/^l[’']/u,''));
            expect(tokens,line).toContain(noun);
            expect(prompt.length).toBeGreaterThan(20);
            expect(meaning.length).toBeGreaterThan(5);
            expect(note.length).toBeGreaterThan(20);
            expect(prompt).not.toContain(line);
        }
    });
}
