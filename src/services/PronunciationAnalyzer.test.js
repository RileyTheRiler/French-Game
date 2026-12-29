import { expect, it } from 'vitest';
import { analyzePronunciation, analyzeRhythm, generatePracticeRecommendations, getPhonemeHints } from './PronunciationAnalyzer';
import { analyzeWord, soundTip } from '../pronunciation/analyze';
import french from '../learning/data/fr-speech.json';

it.each(['Ça va ?', 'ca va', 'Je ne sais pas', '', undefined])('never grades voice from text (%s)',text=>{
    const result=analyzePronunciation({french:'Ça va ?',ipa:'sa va'},text);
    expect(result).toMatchObject({score:null, phonemeScore:null, rhythmScore:null, audioAssessed:false,
        problemAreas:[], phonemeBreakdown:[], isExactMatch:text==='Ça va ?'});
    expect(result.feedback.summary).not.toMatch(/pronunciation|rhythm|perfect|excellent/i);
    if(!text)expect(result.compared).toBe(false);
});

it.each([[400,400,1],[800,400,2],[0,400,null],[800,-10,null],[Infinity,250,null],[1000,undefined,null]])('compares measurable durations %s and %s without a rhythm grade',(length,model,ratio)=>{
    expect(analyzeRhythm({french:'Café'},length,model)).toMatchObject({
        durationRatio:ratio, audioAssessed:false, rhythmScore:null
    });
});

it('separates topic practice from observations of individual sounds',()=>{
    expect(generatePracticeRecommendations({weakWords:{porte:{strength:20}},categoryStats:{
        food:{correct:5,attempts:6},clothes:{correct:2,attempts:8},animals:{correct:2,attempts:2},
        old:null,empty:{attempts:0,correct:0},unknown:{correct:20,attempts:1}
    }})).toEqual({suggestedCategories:['clothes','food'],focusPhonemes:[],dailyGoals:[],insights:[]});
});

it('uses the same tips and recorded examples as the letter guide',()=>{
    for(const sound of ['ʁ','y','ø','œ','ɑ̃','ɛ̃','œ̃','ɔ̃','ʒ','ʃ']){
        const hint=getPhonemeHints(sound);
        expect(hint.tip).toBe(soundTip(sound));
        expect(hint.examples.length).toBeGreaterThanOrEqual(2);
        for(const word of hint.examples) {
            expect(french.clips[word.toLowerCase()],word).toBeDefined();
            expect(analyzeWord(word,'fr').ipa).toContain(sound);
        }
    }
    expect(typeof getPhonemeHints('constructor').tip).toBe('string');
});
