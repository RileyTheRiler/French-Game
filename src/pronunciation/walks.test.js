import { describe, expect, it } from 'vitest';
import { walks, walkLines } from '../learning/data/soundWalks';
import { analyzeWord } from './analyze';
import { phraseTokens } from './tokenize';
import { markedReading, patternSets, spellingPattern } from './spellingPatterns';

// Independent answer key. Check the highlighted spelling in isolation
// and in the player's utterance, including a silent ending and two sounds.
const expected={
    ball:['ville','café','lait','maison','gare','petit','dix','oui'],
    boat:['fille','merci','tapis','deux','merci','genou','salut','rouge'],
    river:['México','casa','rosa','gente','hoy'],
    train:['conexión','pero','gato','yo','cine']
};
for (const [lang,routes] of Object.entries(walks)) {
    describe(lang+' sound walks',()=>{
        it('gives every spelling two different uses',()=>{
            const words=new Set();
            for (const {steps} of routes) {
                expect(steps.map(step=>step[0]).sort()).toEqual(Object.keys(patternSets[lang]).sort());
                for (const [,word] of steps) {
                    expect(words.has(word)).toBe(false);
                    words.add(word);
                }
            }
        });
        for (const {id,steps,message} of routes) {
            it(id+' has one match per sign and keeps the same sounds in the phrase',()=>{
                expect(steps).toHaveLength(expected[id].length);
                for (const [i,[letters,word,gloss,prompt,line,meaning]] of steps.entries()) {
                    const match=markedReading(word,lang,letters);
                    const {models}=spellingPattern(lang,match);
                    expect(models.map(m=>m.word)).not.toContain(word);
                    expect(models.filter(m=>m.sound===match.sound).map(m=>m.word)).toEqual([expected[id][i]]);
                    const tokens=phraseTokens(line).filter(t=>t.word.toLowerCase()===word.toLowerCase());
                    expect(tokens).toHaveLength(1);
                    const [token]=tokens;
                    const reading=analyzeWord(token.word,lang,token.next,token.phrase);
                    expect(reading.approximate).toBeFalsy();
                    const hits=reading.parts.filter(p=>p.letters.toLowerCase()===letters);
                    expect(hits.map(p=>p.sound)).toEqual([match.sound]);
                    expect(gloss && prompt && meaning).toBeTruthy();
                    expect(walkLines(lang)).toContain(line);
                }
            });
            it(id+' links the final reply to a remembered detail',()=>{
                const [,word,,,line]=steps[message.turn];
                expect(line).toContain(word);
                expect(message.reply).toContain(word);
                expect(message.other).not.toContain(word);
                for (const text of [message.question,message.reply,message.other]) {
                    expect(walkLines(lang)).toContain(text);
                }
            });
        }
    });
}
