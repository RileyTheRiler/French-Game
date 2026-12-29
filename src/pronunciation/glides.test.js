import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { analyzeWord } from './analyze';
import { comparisons } from './comparisons';
import readings from './fr.json';

describe('French glides after a vowel',()=>{
    it.each([
        ['soleil','solɛj','s o l e il'], ['Soleil','solɛj','S o l e il'],
        ['soleils','solɛj','s o l e il s'],
        ['conseils','kɔ̃sɛj','c on s e il s'], ['bouteille','butɛj','b ou t e ill e'],
        ['réveil','ʁevɛj','r é v e il'], ['réveille','ʁevɛj','r é v e ill e'],
        ['abeilles','abɛj','a b e ill es'], ['oreille','ɔʁɛj','o r e ill e'],
        ['appareil','apaʁɛj','a pp a r e il'],['travail','tʁavaj','t r a v a il'],
        ['travaille','tʁavaj','t r a v a ill e'],['travaillent','tʁavaj','t r a v a ill ent'],
        ['paille','paj','p a ill e'], ['ail','aj','a il'],
        ['feuille','fœj','f eu ill e'],['feuilles','fœj','f eu ill es'],
        ['œil','œj','œ il'], ['oeil','œj','oe il'], ['l’œil','lœj','l ’ œ il'],
        ['accueil','akœj','a cc ue il'], ['accueillir','akœjiʁ','a cc ue ill i r'],
        ['écureuil','ekyʁœj','é c u r eu il'], ['orgueil','ɔʁgœj','o r g ue il'],
        ['fauteuil','fotœj','f au t eu il'], ['grenouille','gʁənuj','g r e n ou ill e'],
        ['rouille','ʁuj','r ou ill e'], ['brouillon','bʁujɔ̃','b r ou ill on']
    ])('%s groups il or ill with the glide', (word,ipa,letters)=>{
        const result=analyzeWord(word,'fr');
        expect(result.ipa).toBe(ipa);
        expect(result.approximate).toBe(false);
        expect(result.parts.map(p=>p.letters).join(' ')).toBe(letters);
        expect(result.parts.some(p=>/^ill?$/iu.test(p.letters)&&p.sound==='j')).toBe(true);
        expect(result.notes.join(' ')).toContain('/j/');
    });
    it.each([
        ['fille','fij','f i ll e'],['filles','fij','f i ll es'],['billet','bijɛ','b i ll et'],
        ['ville','vil','v i ll e'],['mille','mil','m i ll e'],['tranquille','tʁɑ̃kil','t r an qu i ll e'],
        ['fil','fil','f i l'],['il','il','i l'],['outil','uti','ou t i l'],
        ['aile','ɛl','ai l e'],['poil','pwal','p oi l'],['cocktail','kɔktɛl','c o ck t ai l'],
        ['aiguille','egɥij','ai g u i ll e'],['juillet','ʒɥijɛ','j u i ll et']
    ])('%s still distinguishes i, ll, silent l and ordinary l', (word,ipa,letters)=>{
        const result=analyzeWord(word,'fr');
        expect(result.ipa).toBe(ipa);
        expect(result.approximate).toBe(false);
        expect(result.parts.map(p=>p.letters).join(' ')).toBe(letters);
    });
    it('keeps the usual reading of email even with a hyphen or a plural',()=>{
        for (const word of ['e-mail','e-mails','email','emails','e‑mails']) {
            const r=analyzeWord(word,'fr');
            expect(r.ipa,word).toBe('imɛl');
            expect(r.notes.join(' '),word).not.toContain('glide');
            expect(r.approximate).toBe(false);
        }
        expect(analyzeWord('mail','fr').notes.join(' ')).toContain('promenade');
        expect(analyzeWord('Gail','fr')).toMatchObject({ipa:'gɛl',approximate:true});
        expect(analyzeWord('syllabes','fr').notes.join(' ')).not.toContain('Here the i');
    });
    it('can show an unfamiliar glide without passing a spelling estimate off as a dictionary word',()=>{
        for (const [ending,ipa] of [['ail','aj'],['eille','ɛj'],['euil','œj'],['ouille','uj']]) {
            const result=analyzeWord('zaz'+ending,'fr');
            expect(result.approximate).toBe(true);
            expect(result.ipa.endsWith(ipa)).toBe(true);
        }
    });
    it('links each glide to recorded words and avoids a misleading single l',()=>{
        const {clips}=JSON.parse(readFileSync('src/learning/data/fr-speech.json'));
        for (const word of Object.keys(readings)) {
            const result=analyzeWord(word,'fr');
            for (const part of result.parts.filter(p=>p.sound==='j'&&p.letters.includes('l'))) {
                expect(part.letters,word).toMatch(/^(?:il|ill|ll)$/u);
                const models=comparisons(part,word,'fr');
                expect(models.some(m=>m.letters===part.letters),word).toBe(true);
                for(const m of models) expect(clips[m.word],m.word).toBeDefined();
            }
        }
    });
});
