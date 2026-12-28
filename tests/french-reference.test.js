import { describe, expect, it } from 'vitest';
import { compareFrench, loadLexique, parseLexique } from '../scripts/check-french.mjs';
import { analyzeWord } from '../src/pronunciation/analyze.js';
import speech from '../src/learning/data/fr-speech.json';

const table=rows=>parseLexique('1_ortho\t2_phon\t3_lemme\r\n'+rows.join('\r\n'));

describe('French lexical review',()=>{
    it('checks the release and the spelling and pronunciation headers before comparing',()=>{
        expect(()=>loadLexique('invalid')).toThrow('Lexique383.txt');
        expect(()=>parseLexique('guess\tspelling\tphon')).toThrow('columns');
    });

    it('keeps homographs, discards corrupt transcription and handles nasal vowels and ligatures',()=>{
        const reference=table(['est\tE','est\tEst','cœur\tk9R','bon\tb\u00a7','bon\tb\u00a7','brun\tbR1','marin\tmars-05']);
        expect([...reference.get('est')]).toEqual(['ɛ','ɛst']);
        expect(reference.get('coeur')).toEqual(new Set(['kœʁ']));
        expect(reference.get('bon')).toEqual(new Set(['bɔ̃']));
        expect(reference.get('brun')).toEqual(new Set(['bʁœ̃']));
        expect(reference.has('marin')).toBe(false);
    });

    it('uses the visible word analysis and keeps all review categories out of the exact count',()=>{
        const report=compareFrench(['Gourmet, gourmet, cœur, cœur !','Je suis Marc.'],table([
            'gourmet\tguRmE','coeur\tk9R','je\tZ','marc\tmaR'
        ]));
        expect(report.counts).toEqual({forms:5,exact:2,vowelReview:1,otherReview:1,unlisted:1});
        expect(report.review.map(row=>row.word)).toEqual(['je','marc','suis']);
        expect(report.review[1].ipa).toBe('maʁk');
    });

    it.each([
        ['gourmet','guʁmɛ','ou','u'],['bretzel','bʁɛtsɛl','z','s'],['steward','stiwaʁd','d','d'],
        ['marketing','maʁketiŋ','e','e'],['enverrai','ɑ̃vɛʁe','e','ɛ'],['enverront','ɑ̃vɛʁɔ̃','e','ɛ'],
        ['S','ɛs','S','ɛs'],['M','ɛm','M','ɛm'],['L','ɛl','L','ɛl'],
        ['porc','pɔʁ','c',''],['froment','fʁɔmɑ̃','en','ɑ̃'],['répétions','ʁepetjɔ̃','t','t']
    ])('aligns the inspected letters of %s with a recorded model',(word,ipa,letters,sound)=>{
        const view=analyzeWord(word,'fr');
        expect(view.ipa).toBe(ipa);
        expect(view.approximate).toBe(false);
        expect(view.parts).toContainEqual(expect.objectContaining({letters,sound}));
        expect(speech.clips[word.toLowerCase()]).toBeDefined();
    });

    it('keeps clothing sizes apart from elided consonants and both c sounds in the infinitive',()=>{
        for(const [text,ipa] of [['S’il','sil'],['M’aide','mɛd'],['L’ami','lami']]) {
            const result=analyzeWord(text,'fr');
            expect(result.ipa).toBe(ipa);
            expect(result.notes.join(' ')).not.toContain('clothing');
        }
        const sounds=w=>analyzeWord(w,'fr').parts.filter(p=>p.letters==='c').map(p=>p.sound);
        expect(sounds('convainc')).toEqual(['k','']);
        expect(sounds('convaincre')).toEqual(['k','k']);
    });
});
