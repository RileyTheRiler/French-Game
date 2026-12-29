import { expect, it } from 'vitest';
import { analyzeWord } from './analyze';

for(const [lang,word,ipa,alignment] of [
    ['fr','Noël','nɔɛl','N:n o:ɔ ë:ɛ l:l'],
    ['fr','NAÏF','naif','N:n A:a Ï:i F:f'],
    ['fr','naïveté','naivte','n:n a:a ï:i v:v e: t:t é:e'],
    ['fr','maïs','mais','m:m a:a ï:i s:s'],
    ['fr','mais','mɛ','m:m ai:ɛ s:'],
    ['es','pingüino','pinˈgwino','p:p i:i n:n g:g ü:w i:i n:n o:o'],
    ['es','guitarra','giˈtara','gu:g i:i t:t a:a rr:r a:a'],
    ['es','bilingüe','biˈlingwe','b:b i:i l:l i:i n:n g:g ü:w e:e'],
    ['es','guerra','ˈgera','gu:g e:e rr:r a:a']
]){
    it(word+' · assigns each written vowel to the right sound',()=>{
        const reading=analyzeWord(word,lang);
        expect(reading.approximate).toBe(false);
        expect(reading.ipa).toBe(ipa);
        expect(reading.parts.map(p=>p.letters+':'+p.sound).join(' ')).toBe(alignment);
        if(lang==='es'&&word.includes('ü')) expect(reading.notes.join(' ')).toContain('/w/');
        if(lang==='fr'&&/[Ïïë]/.test(word)) expect(reading.notes.join(' ')).toContain('two vowels');
    });
}
