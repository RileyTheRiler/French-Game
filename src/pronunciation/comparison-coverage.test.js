// @vitest-environment node
import { expect, it } from 'vitest';
import { soundExamples } from '../learning/data/patterns';
import french from '../learning/data/fr-speech.json';
import spanish from '../learning/data/es-speech.json';
import { analyzeWord } from './analyze';
import { comparisons } from './comparisons';

const fold = text=>text.normalize('NFC').toLowerCase();

for (const [lang,{clips}] of [['fr',french],['es',spanish]]) {
    it(lang+' · checks the highlighted letters in every suggestion for recorded single words',()=>{
        const words=new Set([...soundExamples[lang],...Object.keys(clips).filter(word=>/^\p{L}+$/u.test(word))]);
        const readings=new Map(soundExamples[lang].map(word=>[word,analyzeWord(word,lang)]));
        const failures=[];
        let groups=0, total=0, noExample=0;
        for (const word of words) {
            const reading=analyzeWord(word,lang);
            if (!reading) continue;
            for (const part of reading.parts) {
                if (part.separator) continue;
                groups++;
                const examples=comparisons(part,word,lang);
                total+=examples.length;
                if (part.sound && !examples.length) noExample++;
                for (const example of examples) {
                    const {before,letters,after}=example;
                    const other=readings.get(example.word);
                    // Check the actual letter position. Matching the sound elsewhere
                    // in the word would let a highlight on the wrong vowel pass.
                    let offset=0;
                    const marked=other?.parts.find(piece=>{
                        const start=offset;
                        offset+=piece.letters.length;
                        return start===before.length;
                    });
                    if (fold(word)===fold(example.word) || !marked || other.approximate ||
                        before+letters+after!==example.word || letters!==marked.letters ||
                        marked.sound!==part.sound || marked.variant!==part.variant || (!part.sound && fold(letters)!==fold(part.letters))) {
                        failures.push({word,part,example});
                    }
                }
            }
        }
        console.info(lang,{forms:words.size,groups,suggestions:total,spokenGroupsWithoutExample:noExample});
        expect(failures).toEqual([]);
        expect(noExample,'spoken groups without a second example').toBe(0);
        expect(total).toBeGreaterThan(50000);
    },15000);
}
