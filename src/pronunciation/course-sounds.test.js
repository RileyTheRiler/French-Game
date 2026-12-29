import { reviewLines } from '../data/reviewExamples';
import { agreementLines } from '../data/patternDrillsData';
import { verbLines } from '../data/verbData';
import { replyLines } from '../learning/data/sceneReplies';
import { sceneLines } from "../data/scene";
import { escenas } from "../data/scenesEs";
import { collectionLines, tracingLines, immersionLines, sentenceLines } from '../data/collectionLines';
import { DICTATION_SENTENCES } from '../data/dictationSentences';
import { regionalLines } from '../data/regionData';
import { survivalLines } from '../data/survivalScenarios';
import { picnicLines } from '../learning/picnic/lines';
import { moveLines } from '../learning/growth/moves';
import { growthLines } from '../learning/growth/content';
import { phraseTokens } from './tokenize';
import { freeChatLines } from '../data/conversationReplies';
import { describe, expect, it } from 'vitest';
import { courses, placementCards } from '../learning/course';
import { birdLines } from '../learning/data/bird';
import { townLines } from '../learning/data/town';
import { signs } from '../learning/data/signs';
import { errands } from '../learning/data/errands';
import { analyzeWord, wordPattern, soundTip } from './analyze';

describe('in-course sound coverage', () => {
    for (const [lang, course] of Object.entries(courses)) {
        it(lang + ' retains every spelling and maps every course word',()=>{
            const checks = Array.from({length:6},(_,i)=>placementCards(lang,i)).flat();
            const text = [...course.first,...course.bank,...checks].flatMap(card=>[
                card.text, card.term, ...((card.targetOptions ? card.options : []) ?? []),
                ...(!card.options || card.targetOptions ? [card.answer,...(card.also??[])] : []),
                ...(card.paths?.flatMap(path=>path.slice(0,2)) ?? [])
            ]);
            if(lang==='fr') text.push(...verbLines(), ...agreementLines(), ...sentenceLines(), ...reviewLines(), ...collectionLines(),...tracingLines(),...immersionLines(),...DICTATION_SENTENCES.map(item=>item.text),...regionalLines(),...survivalLines(),...freeChatLines());
            text.push(...replyLines(lang),...growthLines(lang),...moveLines(lang),...picnicLines(lang));
            if (lang==="es") text.push(...sceneLines(escenas));
            text.push(...birdLines(lang),...signs[lang],...townLines(lang), ...errands.flatMap(task=>task[lang]));
            const words = new Set(text.filter(Boolean).flatMap(line=>line.normalize('NFC').match(wordPattern) ?? []));
            const issues = [];
            for (const word of words) {
                const { ipa, parts, approximate } = analyzeWord(word,lang);
                if (approximate || !ipa || parts.map(p=>p.letters).join('')!==word ||
                    parts.some(p=>p.sounds?.some(s=>soundTip(s).startsWith('Listen to the word')))) issues.push(word);
            }
            expect(words.size).toBeGreaterThan(1700);
            expect(issues).toEqual([]);
        });
    }
    it.each([
        ['fr','club','klœb'], ['fr','conclu','kɔ̃kly'], ['fr','pèse','pɛz'],
        ['fr','cerf-volant','sɛʁvɔlɑ̃'], ['es','papalote','papaˈlote'], ['es','ahorita','aoˈɾita'],
        ['fr','s’est-il','sɛtil'], ['fr','est-ce','ɛs'], ['fr','faut-il','fotil'],
        ['fr','dix-neuf','diznœf'], ['fr','peut-être','pøtɛtʁ'], ['fr','faisons','fəzɔ̃'],
        ['fr',"aujourd'hui",'oʒuʁdɥi'], ['fr','dix-huit','dizɥit'], ['fr','vingt-deux','vɛ̃tdø'],
        ['fr','quatre-vingt-un','katʁvɛ̃œ̃'], ['fr','quatre-vingt-dix','katʁvɛ̃dis'],
        ['fr','chef-d’œuvre','ʃɛdœvʁ'], ['fr','euros','øʁo'], ['fr','Marc','maʁk'],
        ['fr','Champs-Élysées','ʃɑ̃zelize'], ['fr','Saint-Émilion','sɛ̃temiljɔ̃'],
        ['fr','j’aimerai','ʒɛməʁe'], ['fr','j’avais','ʒavɛ'], ['fr','finirai','finiʁe'],
        ['fr','jolie','ʒɔli'], ['fr','bel','bɛl'], ['fr','vieil','vjɛj'], ['fr','ferez','fəʁe'],
        ['fr','fassent','fas'], ['fr','souviennent','suvjɛn'], ['fr','Lyon','ljɔ̃'],
        ['es','ascensor','asenˈsoɾ'], ['es','escena','eˈsena'], ['es','escuela','esˈkwela'],
        ['es','conexión','konekˈsjon'], ['es','excepcional','eksepsjoˈnal'],
        ['es','Oaxaca','oaˈxaka'], ['es','México','ˈmexiko'], ['es','marketing','ˈmaɾketiŋ'],
        ['es','estoy','esˈtoi'], ['es','voy','boi'], ['es','hoy','oi'], ['es','hay','ai'],
        ['es','prácticamente','ˌpɾaktikaˈmente']
    ])('%s · %s → /%s/',(lang,word,ipa)=>{
        expect(analyzeWord(word,lang).ipa).toBe(ipa);
    });
    it.each([
        ['six','heures','siz','z'], ['vingt','ans','vɛ̃t','t'], ['C’est','une','sɛt','t'], ['dix','heures','diz','z'],
        ['les','yeux','lez','z'],['neuf','heures','nœv','v'],['neuf','ans','nœv','v'],
        ['comment','allez-vous','kɔmɑ̃t','t'],['quand','il','kɑ̃t','t'],
        ['les','amis','lez','z'],['elles','ont','ɛlz','z'],['vous','aimez','vuz','z'],
        ['deux','heures','døz','z'],['un','ami','œ̃n','n'],['son','école','sɔ̃n','n']
    ])('marks common obligatory liaison in %s %s',(word,next,ipa,sound)=>{
        const result=analyzeWord(word,'fr',next);
        expect(result.ipa).toBe(ipa);
        expect(result.link.sound).toBe(sound);
        expect(result.parts.map(p=>p.letters).join('')).toBe(word);
        expect(analyzeWord(word,'fr').link).toBeFalsy();
    });
    it.each([
        ['dix','minutes','di','dis'],['six','pommes','si','sis'],['huit','jours','ɥi','ɥit']
    ])('marks the silent ending in %s %s',(word,next,ipa,alone)=>{
        const result=analyzeWord(word,'fr',next);
        expect(result.ipa).toBe(ipa);
        expect(result.parts.at(-1).sounds).toEqual([]);
        expect(result.muted).toBe(true);
        expect(analyzeWord(word,'fr').ipa).toBe(alone);
    });
    it('distinguishes verb inversion from elision before an infinitive',()=>{
        expect(analyzeWord('prend-il','fr').ipa).toBe('pʁɑ̃til');
        expect(analyzeWord('d’être','fr').ipa).toBe('dɛtʁ');
    });
    it('keeps the next word intact and never joins across punctuation or a word fragment',()=>{
        const words=phraseTokens('Vous intéresse-t-elle ? Les, amis. On y va.');
        expect(words[0]).toMatchObject({word:'Vous', next:'intéresse-t-elle'});
        expect(words[2]).toMatchObject({word:'Les', next:undefined});
        expect(words[4]).toMatchObject({word:'On', next:'y'});
        expect(phraseTokens('Parlez-vous anglais ?')[0].word).toBe('Parlez-vous');
        expect(analyzeWord('Parlez-vous','fr','anglais').link).toBeFalsy();
    });
    it('shows the optional z of the recorded corrections only before the two model prepositions',()=>{
        for(const word of ['pas','mais']){
            for(const next of ['à','au']) {
                const sound=analyzeWord(word,'fr',next);
                expect(sound.ipa).toBe(word==='pas'?'paz':'mɛz');
                expect(sound.link).toEqual({sound:'z',next});
            }
            for(const next of [undefined,'heureux','onze','une','avec','arrivé']){
                const sound=analyzeWord(word,'fr',next);
                expect(sound.link).toBeFalsy();
                expect(sound.parts.at(-1).sound).toBe('');
            }
        }
    });
    it('leaves aspirated h, protected vowels and optional liaisons alone',()=>{
        for (const [word,next] of [['vous','et'],['vous','avec'],['les','héros'],['les','onze'],['et','elle'],['enfants','adorables']]) {
            expect(analyzeWord(word,'fr',next).link).toBeFalsy();
        }
    });
});
