import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { compareSpanish, inspectForm, loadReference } from '../scripts/check-spanish.mjs';
import speech from '../src/learning/data/es-speech.json';

describe('Spanish editorial checks',()=>{
    it('refuses other data before attempting to interpret it',()=>{
        expect(()=>loadReference('throw new Error()')).toThrow('ipa-dict@1.0.3');
    });

    it('keeps coverage, pronunciation and stress independent of each other',()=>{
        const result = compareSpanish(['Hola, hola, casa.', '¿Otra casa?'],{
            hola:['/ˈola/'], casa:['/kaza/']
        });
        expect(result.counts).toEqual({words:3,covered:2,missing:1,soundDifferences:1,comparableStress:1,stressDifferences:0});
        expect(result.review.map(item=>item.word)).toEqual(['casa','otra']);
    });

    it('checks stress position even when both syllables use the same vowel',()=>{
        expect(inspectForm('pícnic',['/pikˈnik/']).issues).toEqual(['stress']);
        expect(inspectForm('pícnic',['/pikˈnik/','/ˈpiknik/']).issues).toEqual([]);
        expect(inspectForm('pícnic',['/piknik/']).comparable).toBe(false);
        expect(inspectForm('prácticamente',['/ˈpɾaktikamente/']).ipa).toBe('ˌpɾaktikaˈmente');
    });

    it('keeps broad phonemes in the panel when the reference uses positional variants',()=>{
        const drink = inspectForm('bebida',['/beˈβiða/']);
        expect(drink.ipa).toBe('beˈbida');
        expect(drink.issues).toEqual([]);
        expect(inspectForm('excelente',['/ekselente/']).comparable).toBe(false);
    });

    it('uses the same audio take for both accepted spellings of the festival name',()=>{
        function clip(key) {
            const [file,start,length] = speech.clips[key];
            return readFileSync('public/speech/'+speech.files[file]).subarray(start,start+length);
        }
        for(const word of ['alex','me llamo alex y vivo aquí.']) {
            expect(clip(word).equals(clip(word.replace('alex','álex')))).toBe(true);
        }
        expect(Object.keys(speech.clips).filter(line=>line.includes('picnic'))).toEqual([]);
        expect(speech.clips['pícnic']).toBeDefined();
    });
});
