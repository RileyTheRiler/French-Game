// @vitest-environment node
import {it,expect} from 'vitest';
import {analyzeWord} from './analyze.js';
import {lookupModels} from '../learning/data/patterns.js';
import {readFileSync} from 'node:fs';

it.each([
    ['août','ut','a oû t','- u t'],
    ['aout','ut','a ou t','- u t'],
    ['aoûtien','ausjɛ̃','a oû ti en','a u sj ɛ̃'],
    ['aoûtienne','ausjɛn','a oû ti e nn e','a u sj ɛ n -'],
    ['crayon','kʁɛjɔ̃','c r ay on','k ʁ ɛj ɔ̃'],
    ['paysage','peizaʒ','p ay s a ge','p ei z a ʒ'],
    ['album','albɔm','a l b um','a l b ɔm'],
    ['œuf','œf','œu f','œ f'],
    ['œufs','ø','œu f s','ø - -'],
    ['oeufs','ø','oeu f s','ø - -'],
    ['boeuf','bœf','b oeu f','b œ f'],
    ['bœufs','bø','b œu f s','b ø - -'],
    ['GPS','ʒepeɛs','G P S','ʒe pe ɛs'],
    ['SMS','ɛsɛmɛs','S M S','ɛs ɛm ɛs'],
    ['ferment','fɛʁm','f e r m ent','f ɛ ʁ m -'],
    ['couvent','kuvɑ̃','c ou v en t','k u v ɑ̃ -'],
    ['dansent','dɑ̃s','d an s ent','d ɑ̃ s -'],
    ['dansaient','dɑ̃sɛ','d an s aient','d ɑ̃ s ɛ'],
    ['souvent','suvɑ̃','s ou v en t','s u v ɑ̃ -'],
    ['poêle','pwal','p oê l e','p wa l -']
])('%s · explains the spelling of the whole word',(word,ipa,letters,expected)=>{
    const reading=analyzeWord(word,'fr');
    expect(reading).toMatchObject({ipa,approximate:false});
    expect(reading.parts.map(t=>t.letters).join(' ')).toEqual(letters);
    expect(reading.parts.map(t=>t.sound||'-').join(' ')).toEqual(expected);
});

it('keeps the meaning when explaining a second reading',()=>{
    for (const [word,note] of [['août','/u/'],['œufs','plural'],['ferment','/fɛʁmɑ̃/'],['couvent','/kuv/']]){
        expect(analyzeWord(word,'fr').notes.join(' ')).toContain(note);
    }
});

it('shows a reviewed reading with a model for every new spelling example',()=>{
    const {clips}=JSON.parse(readFileSync(new URL('../learning/data/fr-speech.json',import.meta.url)));
    for(const word of lookupModels.fr){
        expect(analyzeWord(word,'fr').approximate,word).toBe(false);
        expect(Object.hasOwn(clips,word),word).toBe(true);
    }
});
