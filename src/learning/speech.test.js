import { pictureLines } from './growth/picturePhrases';
import { picnicLines } from './picnic/lines';
import { moveLines } from './growth/moves';
import { wordingLines } from './growth/wordings';
import { growthLines } from './growth/content';
import { messageLines } from './messages/content';
import { reviewLines } from '../data/reviewExamples';
import { agreementLines } from '../data/patternDrillsData';
import { verbLines } from '../data/verbData';
import { replyLines } from './data/sceneReplies';
import { sceneLines } from "../data/scene";
import { escenas } from "../data/scenesEs";
import { collectionLines, tracingLines, immersionLines, sentenceLines } from '../data/collectionLines';
import { DICTATION_SENTENCES } from '../data/dictationSentences';
import { regionalLines } from '../data/regionData';
import { survivalLines } from '../data/survivalScenarios';
import { freeChatLines } from '../data/conversationReplies';
import { it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import fr from './data/fr-speech.json';
import es from './data/es-speech.json';
import { courses, placementCards } from './course';
import { levels } from './model';
import { birdLines } from './data/bird';
import { soundExamples, frenchJoinExamples } from './data/patterns';
import { townLines } from './data/town';
import { contrastWords, contrastPhrases } from './data/contrasts';
import { signs } from './data/signs';
import { vocabularyList } from '../data/vocabulary';
import { SHADOWING_PHRASES } from '../data/shadowingData';
import { prosodyDrills, rhythmWords } from '../data/speechDrills';
import { comparisons } from '../pronunciation/comparisons';
import { analyzeWord } from '../pronunciation/analyze';
import { phraseTokens } from '../pronunciation/tokenize';

for (const [lang,course] of Object.entries(courses)) {
    it(lang+' covers the standalone and linked sounds of every word in the audio catalog',()=>{
        const { clips } = lang==='fr'?fr:es;
        const missed = new Set();
        const estimates = new Set();
        for (const sentence of Object.keys(clips)) {
            for (const {word,next} of phraseTokens(sentence)) {
                const reading = analyzeWord(word, lang, next);
                if (reading.approximate) estimates.add(word);
                if (!Object.hasOwn(clips, word)) missed.add(word);
                const linked = word+' '+next;
                if ((reading.link || reading.muted || reading.beforeEt || reading.beforeSucre) && !Object.hasOwn(clips, linked)) missed.add(linked);
            }
        }
        expect([...missed]).toEqual([]);
        expect([...estimates]).toEqual([]);
    }, 20000);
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
        const required = [...soundExamples[lang], ...birdLines(lang),...contrastWords(lang),...contrastPhrases(lang),...signs[lang],...townLines(lang)];
        required.push(...replyLines(lang),...messageLines(lang),...growthLines(lang),...wordingLines(lang),...moveLines(lang),...picnicLines(lang),...pictureLines(lang));
        if (lang==="es") required.push(...sceneLines(escenas));
        if (lang==='fr') required.push(...frenchJoinExamples.map(([line])=>line), ...verbLines(), ...agreementLines(), ...sentenceLines(), ...reviewLines(), ...collectionLines(),...tracingLines(),...immersionLines(),...DICTATION_SENTENCES.map(item=>item.text),...regionalLines(),...survivalLines(),...freeChatLines(),...[...vocabularyList,...SHADOWING_PHRASES,...rhythmWords].map(w=>w.french),
            ...prosodyDrills.map(drill=>drill.text));
        // Feedback presents the complete sentence, including the answer
        // next to any fixed article, pronoun or apostrophe in the prompt.
        for (const item of [...course.bank, ...course.episodes]) {
            if (item.text?.includes('___')) required.push(item.text.replace('___', item.answer));
            if (item.kind === 'fix') required.push(item.answer);
        }
        for (const item of levels.flatMap((_,i)=>placementCards(lang,i))) {
            required.push(item.text.replace('___', item.answer));
            if (item.term) required.push(item.term);
            if (item.kind==='talk') required.push(item.answer);
        }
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
