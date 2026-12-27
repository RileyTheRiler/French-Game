import { freeChatLines } from '../data/conversationReplies';
import { it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import fr from './data/fr-speech.json';
import es from './data/es-speech.json';
import { courses } from './course';
import { birdLines } from './data/bird';
import { soundExamples } from './data/patterns';
import { townLines } from './data/town';
import { contrastWords } from './data/contrasts';
import { signs } from './data/signs';
import { vocabularyList } from '../data/vocabulary';
import { SHADOWING_PHRASES } from '../data/shadowingData';
import { prosodyDrills, rhythmWords } from '../data/speechDrills';
import { comparisons } from '../pronunciation/comparisons';
import { analyzeWord } from '../pronunciation/analyze';

for (const [lang,course] of Object.entries(courses)) {
    it(lang+' has intact packs and offline clips for every listening and speaking prompt',()=>{
        const { clips, files, core, bytes } = lang==='fr'?fr:es;
        const data = files.map(name=>readFileSync('public/speech/'+name));
        expect(data.reduce((n,buf)=>n+buf.length,0)).toBe(bytes);
        const offsets=files.map(()=>0);
        const errors=[];
        for (const [name,[pack,from,length]] of Object.entries(clips)) {
            if (offsets[pack]!==from || length<300 || data[pack][from]!==255 || (data[pack][from+1]&224)!==224) errors.push(name);
            offsets[pack]=from+length;
        }
        expect(errors).toEqual([]);
        expect(offsets).toEqual(data.map(d=>d.length));
        for (const card of [...course.first,...course.bank.filter(c=>['listen','speak'].includes(c.kind))]) {
            const text=(card.text || card.answer).toLowerCase();
            expect(clips[text]?.[0], text).toBeLessThan(core);
        }
        const required = [...soundExamples[lang], ...birdLines(lang),...contrastWords(lang),...signs[lang],...townLines(lang)];
        if (lang==='fr') required.push(...freeChatLines(),...[...vocabularyList,...SHADOWING_PHRASES,...rhythmWords].map(w=>w.french),
            ...prosodyDrills.map(drill=>drill.text));
        for (const word of required) expect(clips[word.toLowerCase()],word).toBeDefined();
    });
}
it('links matching sounds, placing the same spelling before other spellings',()=>{
    const { parts }=analyzeWord('bateau','fr');
    const examples=comparisons(parts.at(-1),'bateau','fr');
    expect(examples[0].letters).toBe('eau');
    expect(examples.some(ex=>ex.letters!=='eau')).toBe(true);
    for (const ex of examples) {
        expect(ex.before+ex.letters+ex.after).toBe(ex.word);
        expect(analyzeWord(ex.word,'fr').parts.some(p=>p.sound==='o')).toBe(true);
    }
});
