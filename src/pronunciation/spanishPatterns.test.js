import { describe, expect, it } from 'vitest';
import { analyzeWord } from './analyze';
import { riverStops } from '../learning/data/spanishVowels';
import speech from '../learning/data/es-speech.json';

describe('adjacent Spanish vowels in the word guide',()=>{
    it.each([
        ['vía','ví·a','ía','accent'], ['viaje','via·je','ia','glide'],
        ['día','dí·a','ía','accent'], ['río','rí·o','ío','accent'],
        ['barrio','ba·rrio','io','glide'], ['familia','fa·mi·lia','ia','glide'],
        ['puerta','puer·ta','ue','glide'],['quiero','quie·ro','ie','glide'],
        ['quién','quién','ié','glide'], ['también','tam·bién','ié','glide'],
        ['diez','diez','ie','glide'], ['ciudad','ciu·dad','iu','glide'],
        ['pingüino','pin·güi·no','üi','glide'],['vergüenza','ver·güen·za','üe','glide'],
        ['aire','ai·re','ai','tail'],['seis','seis','ei','tail'],
        ['hoy','hoy','oy','finalY'],['estoy','es·toy','oy','finalY'],
        ['país','pa·ís','aí','accent'],['oír','o·ír','oí','accent'],['baúl','ba·úl','aú','accent'],
        ['desafío','de·sa·fí·o','ío','accent'],['aún','a·ún','aú','accent'],
        ['escenario','es·ce·na·rio','io','glide'],['excepcional','ex·cep·cio·nal','io','glide'],
        ['conscientes','cons·cien·tes','ie','glide'],['teatro','te·a·tro','ea','open'],['maestra','ma·es·tra','ae','open']
    ])('%s illustrates %s using the same tiles as the phoneme view',(word,syllables,letters,kind)=>{
        const {vowels,parts}=analyzeWord(word,'es');
        expect(vowels?.syllables.join('·')).toBe(syllables);
        expect(vowels.pairs).toHaveLength(1);
        const [pair]=vowels.pairs;
        expect(pair.kind).toBe(kind);
        expect(parts.slice(pair.start,pair.start+2).map(part=>part.letters).join('')).toBe(letters);
    });
    it('splits written sc across syllables even though this speaker uses one /s/ sound',()=>{
        const {vowels,parts}=analyzeWord('seiscientos','es');
        expect(vowels.syllables.join('·')).toBe('seis·cien·tos');
        expect(parts.find(p=>p.letters==='sc').sound).toBe('s');
    });
    it('gives both explanations in the right order and keeps the capital letters',()=>{
        const {vowels}=analyzeWord('MEDIODI\u0301A','es');
        expect(vowels.syllables.join('·')).toBe('ME·DIO·DÍ·A');
        expect(vowels.pairs).toEqual([{start:3,kind:'glide'},{start:6,kind:'accent'}]);
    });
    it('agrees with the three illustrated scenes on the river',()=>{
        for (const {pair} of riverStops) {
            for (const {word,syllables} of pair) {
                expect(analyzeWord(word,'es').vowels.syllables.join('·')).toBe(syllables);
            }
        }
    });
    it('stays out of silent u, consonant y and variable or unsupported sequences',()=>{
        for(const word of ['queso','guitarra','yo','maya','leyó','cliente','enviar','construir','Oaxaca','leer',
            'guion','Uruguay','leía','prohibir','ahí','rápidamente','Hugo','anti-UE','wifi','whisky']) {
            expect(analyzeWord(word,'es').vowels,word).toBeFalsy();
        }
        expect(analyzeWord('air','fr').vowels).toBeFalsy();
    });
    it('keeps spellings and stress intact throughout the recorded course',()=>{
        let covered=0;
        for (const word of Object.keys(speech.clips).filter(key=>/^\p{L}+$/u.test(key))) {
            const {vowels,parts}=analyzeWord(word,'es');
            if (!vowels) continue;
            covered++;
            expect(vowels.syllables.join(''),word).toBe(word);
            const boundaries=new Set(vowels.syllables.map((_,i)=>vowels.syllables.slice(0,i).join('').length));
            for (const {start,kind} of vowels.pairs) {
                const offset=parts.slice(0,start+1).map(p=>p.letters).join('').length;
                expect(boundaries.has(offset),word).toBe(['accent','open'].includes(kind));
                if (kind==='accent') expect(parts.slice(start,start+2).some(p=>p.stress && /[íú]/.test(p.letters))).toBe(true);
                if (kind==='glide') expect(['j','w']).toContain(parts[start].sound);
            }
        }
        expect(covered).toBeGreaterThan(500);
    });
});
