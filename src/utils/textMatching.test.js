import { expect, it } from 'vitest';
import { findBestMatch, isFuzzyMatch, normalizeText } from './textMatching';

it('preserves accents and ligatures and unifies typographic variants for lookup',()=>{
    expect(normalizeText("  « L’ŒUVRE » au porte‑cle\u0301s ! ")).toEqual("l'œuvre au porte-clés");
    for (const [a,b] of [['a','à'],['ou','où'],['sœur','sur'],['ano','año']]) {
        expect(normalizeText(a)).not.toEqual(normalizeText(b));
        expect(isFuzzyMatch(a,b)).toBe(false);
    }
});

it('requires real words and respects the requested threshold',()=>{
    expect(isFuzzyMatch('Je viens','je viens demain',0.8)).toBe(false);
    expect(isFuzzyMatch('Je viens','je viens demain',0.6)).toBe(true);
    expect(isFuzzyMatch('Merci','Merci merci')).toBe(false);
    expect(isFuzzyMatch('annoncer','non')).toBe(false);
    expect(isFuzzyMatch('prochainement','chaine')).toBe(false);
    for (const invalid of [NaN,-1,Infinity,1.1])expect(isFuzzyMatch('oui','oui',invalid)).toBe(false);
    for (const blank of ['','  ','!?']) {
        expect(isFuzzyMatch(blank,blank)).toBe(false);
        expect(findBestMatch(blank,[{text:blank}])).toBeNull();
    }
});

it('counts each word once and gives the exact wording priority over reordering',()=>{
    const options=[{text:'viens tu'},{text:'Tu viens ?'},{text:'tu tu tu'}];
    expect(findBestMatch('TU VIENS',options)).toEqual({option:options[1],score:1});
    expect(findBestMatch('tu',[options[2]])).toBeNull();
    expect(findBestMatch('tu viens demain',options)).toMatchObject({score:2/3});
    expect(findBestMatch('bonjour',options)).toBeNull();
});
