import { expect, it } from 'vitest';
import { writingRules, writingHints, wordCount } from './writingFeedback';
import { WRITING_PROMPTS, SAMPLE_SUBMISSIONS } from './communityWritings';
import { NATIVE_SPEAKERS } from './nativeSpeakers';
import { scenes } from './penPals';
import { writingSpeech } from './writingSpeech';
import { analyzeWord } from '../pronunciation/analyze';
import { phraseTokens } from '../pronunciation/tokenize';
import speech from '../learning/data/fr-speech.json';

const examples=[
    ['Je suis 1 ans','J’ai 1 an'],['Je suis 22 an','J’ai 22 ans'],['Je suis 22 ans','J’ai 22 ans'],['je suis faim','j’ai faim'],['je suis besoin','j’ai besoin'],
    ["j'ai allé",'je suis allé'],['J’ai restée','Je suis restée'],['je reveille','je réveille'],
    ['je prend','je prends'],['je regard','je regarde'],['Je m’apple','Je m’appelle'],
    ['Je habite','J’habite'],['tous le monde','tout le monde'],['au jeux vidéos','aux jeux vidéo'],
    ['je connais comment faire','je sais comment faire']
];

it('a matched span can be revised without changing the rest of the draft',()=>{
    const seen=new Set();
    for(const [text,expected] of examples) {
        const draft='« '+text+' ! »';
        const hints=writingHints(draft);
        expect(hints,text).toHaveLength(1);
        const [{original,suggestion,start,end,id}]=hints;
        expect(original).toBe(draft.slice(start,end));
        expect(draft.slice(0,start)+suggestion+draft.slice(end)).toBe('« '+expected+' ! »');
        expect(writingHints(expected)).toEqual([]);
        seen.add(id);
    }
    expect(seen).toEqual(new Set(writingRules.map(rule=>rule.id)));
});

it('matches in reading order, preserves the number and handles repeated phrases and apostrophe variants',()=>{
    const text='🎈 À Paris, je prend le métro. Je suis 36 ans. J’ai allée à Lyon. Je prend le bus.';
    const hints=writingHints(text);
    expect(hints.map(hint=>hint.suggestion)).toEqual(['je prends','J’ai 36 ans','Je suis allée','Je prends']);
    for(const hint of hints) expect(text.slice(hint.start,hint.end)).toBe(hint.original);
    expect(writingHints("J'ai resté. J’ai allé. Je apprends.").map(row=>row.suggestion))
        .toEqual(['Je suis resté','Je suis allé','J’apprends']);
});

it('does not impose a preference on otherwise valid or ambiguous forms',()=>{
    for(const text of [
        'Je pense que oui.', 'C’est bon ?', "C'est bon?", 'Je suis froid avec mes collègues.',
        'Je suis froide.', 'Beaucoup des gens que je connais aiment le sport.',
        'Je travaille comme un médecin expérimenté.', 'Je réveille ma sœur.',
        'Je prendrai le train.', 'Je prenais le bus.', 'Je regardais le ciel.',
        'Je suis 20 ans plus jeune.', 'Je suis 20 anses.', 'J’ai allégé le sac.',
        'Je connais commentateur et présentateur.', 'Une page contient « je » et « suis ».',
        'J’ai besoin de temps.', 'Je me réveille à sept heures.', 'Je suis resté à la maison.'
    ]) expect(writingHints(text),text).toEqual([]);
});

it('does not count punctuation as a word or split a French elision or hyphenated word',()=>{
    expect(wordCount('!       …    ?')).toBe(0);
    expect(wordCount("J’aime mon week-end. J'ai 18 ans !")).toBe(6);
    for(const prompt of WRITING_PROMPTS) {
        expect(wordCount(prompt.model),prompt.id).toBeGreaterThanOrEqual(prompt.minWords);
        expect(wordCount(prompt.model),prompt.id).toBeLessThanOrEqual(prompt.maxWords);
        expect(prompt.reader && prompt.check).toBeTruthy();
    }
});

it('keeps three editable samples and separate examples, including a sample where style is the main issue',()=>{
    expect(SAMPLE_SUBMISSIONS.map(sample=>writingHints(sample.text).map(hint=>hint.id)))
        .toEqual([['everyone','age','games','elision'],['stayed'],[]]);
    for(const sample of SAMPLE_SUBMISSIONS) {
        expect(sample.text).not.toBe(sample.model);
        expect(sample.checks).toHaveLength(2);
    }
});

it('keeps the existing five character IDs with distinct tasks and complete turns',()=>{
    expect(Object.keys(scenes)).toEqual(NATIVE_SPEAKERS.map(row=>row.id));
    const questions=new Set();
    for(const scene of Object.values(scenes)) {
        expect(scene.goal && scene.check).toBeTruthy();
        expect(scene.turns).toHaveLength(3);
        for(const turn of scene.turns) {
            questions.add(turn.line);
            expect(turn.cue.length).toBeGreaterThan(15);
            expect(new Set(turn.examples).size).toBe(2);
        }
    }
    expect(questions.size).toBe(15);
});

it('supplies clips and spelling maps for authored content, excluding whole uncorrected drafts',()=>{
    const {lines,fragments}=writingSpeech();
    for(const sample of SAMPLE_SUBMISSIONS) expect(lines).not.toContain(sample.text);
    for(const line of lines) {
        expect(speech.clips[line.toLowerCase()],line).toBeDefined();
        expect(writingHints(line),line).toEqual([]);
    }
    for(const line of [...lines,...fragments]) {
        for(const {word,next,phrase} of phraseTokens(line)) {
            const reading=analyzeWord(word,'fr',next,phrase);
            expect(reading.parts.map(part=>part.letters).join('')).toBe(word);
            expect(reading.approximate,word).toBe(false);
            expect(speech.clips[word.toLowerCase()],word).toBeDefined();
            if(reading.link || reading.muted || phrase) {
                const text=phrase ?? word+' '+next;
                expect(speech.clips[text.toLowerCase()],text).toBeDefined();
            }
        }
    }
});
it('maps the name, loanwords and contextual links used in the model responses',()=>{
    for (const [word,next,ipa] of [['Hans',null,'ans'],['football',null,'futbol'],['poutine',null,'putin'],
        ['suis','allée','sɥiz'],['suis','resté','sɥi'],['est','arrivé','ɛt'],['c’était','agréable','setɛt']]) {
        expect(analyzeWord(word,'fr',next).ipa).toBe(ipa);
    }
});
