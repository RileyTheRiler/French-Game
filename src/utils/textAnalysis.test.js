import { expect, it } from 'vitest';
import { analyzeText, tokenize } from './textAnalysis';

it('preserves the whole passage and uses the sound cards’ word boundaries',()=>{
    const input = '  « Ma sœur ! »\nOù est l’e\u0301cole ? À 5 porte‑clés… ';
    const parts = tokenize(input);
    expect(parts.map(t=>t.text).join('')).toBe(input.normalize('NFC'));
    expect(parts.filter(t=>t.isWord).map(t=>t.text)).toEqual(['Ma','sœur','Où','est','l’école','À','porte‑clés']);
});

it('keeps homographs, marks and punctuation separate in the French collection',()=>{
    const entries = [{id:'a',french:'ou'}, {id:'b',french:"l'eau"}, {id:'c',french:'Ou'}];
    const parts = analyzeText('Où, OU ? L’eau…',entries);
    expect(parts[0]).toMatchObject({status:'new'});
    expect(parts[1]).toMatchObject({status:'neutral'});
    expect(parts[2].matches.map(w=>w.id)).toEqual(['a','c']);
    expect(parts[4]).toMatchObject({wordId:'b'});
    expect(analyzeText('',entries)).toEqual([]);
});
