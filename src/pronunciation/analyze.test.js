import { describe, expect, it } from 'vitest';
import { analyzeWord, splitSounds } from './analyze';
import readings from './fr.json';

describe('sound-to-letter maps', () => {
    it.each([
        ['fr', 'bonjour', 'bɔ̃ʒuʁ', 'b on j ou r'],
        ['fr', 'français', 'fʁɑ̃sɛ', 'f r an ç ai s'],
        ['fr', 'bateau', 'bato', 'b a t eau'],
        ['fr', 'parlent', 'paʁl', 'p a r l ent'],
        ['fr', 'fille', 'fij', 'f i ll e'],
        ['fr', 'femme', 'fam', 'f e mm e'],
        ['fr', 'poisson', 'pwasɔ̃', 'p oi ss on'],
        ['fr', 'pain', 'pɛ̃', 'p ain'],
        ['fr', 'est', 'ɛ', 'e s t'],
        ['fr', 'aujourd’hui', 'oʒuʁdɥi', 'au j ou r d ’ h u i'],
        ['fr', 'oignon', 'ɔɲɔ̃', 'oi gn on'],
        ['es', 'pícnic', 'ˈpiknik', 'p í c n i c'],
        ['es', 'Álex', 'ˈaleks', 'Á l e x'],
        ['es', 'Alex', 'ˈaleks', 'A l e x'],
        ['es', 'guitarra', 'giˈtara', 'gu i t a rr a'],
        ['es', 'chico', 'ˈt͡ʃiko', 'ch i c o'],
        ['es', 'pingüino', 'pinˈgwino', 'p i n g ü i n o'],
        ['es', 'acción', 'akˈsjon', 'a c c i ó n'],
        ['es', 'perro', 'ˈpero', 'p e rr o'],
        ['es', 'hola', 'ˈola', 'h o l a'],
        ['es', 'país', 'paˈis', 'p a í s'],
        ['es', 'calle', 'ˈkaʝe', 'c a ll e'],
        ['es', 'quiero', 'ˈkjeɾo', 'qu i e r o'],
        ['es', 'España', 'esˈpaɲa', 'E s p a ñ a'],
        ['es', 'muy', 'mui', 'm u y'],
    ])('%s · %s', (lang, word, ipa, letters) => {
        const result = analyzeWord(word, lang);
        expect(result.ipa).toBe(ipa);
        expect(result.parts.map(p => p.letters).join(' ')).toBe(letters);
        expect(result.approximate).toBe(false);
    });
    it('marks the first vowel of the picnic and the festival character, preserving each spelling', () => {
        for (const [word, vowel] of [['pícnic','í'], ['Álex','Á'], ['Alex','A'], ['hotel','e']]) {
            expect(analyzeWord(word,'es').parts.filter(p=>p.stress).map(p=>p.letters)).toEqual([vowel]);
        }
    });
    it('retains nasal sounds and affricates, but splits two sounds for oi', () => {
        expect(splitSounds('ɛ̃t͡ʃwa')).toEqual(['ɛ̃', 't͡ʃ', 'w', 'a']);
    });
    it('keeps unknown names understandable and marks estimates', () => {
        expect(analyzeWord('Zbibou', 'fr').approximate).toBe(true);
        expect(analyzeWord('constructor', 'fr').word).toBe('constructor');
        expect(analyzeWord('!!!', 'es')).toBeNull();
    });
    it('aligns all letters, preserving the original spelling', () => {
        for (const word of Object.keys(readings)) {
            const { parts } = analyzeWord(word, 'fr');
            expect(parts.map(part => part.letters).join('')).toBe(word);
        }
    });
});
