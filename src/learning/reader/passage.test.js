import { expect, it } from 'vitest';
import { courses } from '../course';
import { compareRecall, courseExamples, coverWord, readable, readingPages, readingWords } from './passage';
import { phraseTokens } from '../../pronunciation/tokenize';
import { analyzeWord } from '../../pronunciation/analyze';
import { readFileSync } from 'node:fs';

it('paginates a long import without losing text or cutting a word in two',()=>{
    const sentence='  On a dit « où ? »\nHola, señor. L’e\u0301cole est à côté. 🪁 \n\n';
    const source=sentence.repeat(460)+'‐';
    const pages=readingPages(source);
    expect(pages.length).toBeGreaterThan(20);
    expect(pages.join('')).toBe(source.normalize('NFC'));
    const words=text=>readingWords(text).map(p=>p.word);
    expect(pages.flatMap(words)).toEqual(words(source.normalize('NFC')));
    expect(pages.slice(0,-1).every(s=>/\s$/u.test(s))).toBe(true);
});

it('keeps accents and repetitions distinct while masking every copy of the same spelling',()=>{
    expect(coverWord('Où ? OÙ ? Ou là-bas ?','où')).toEqual({count:2,text:'____ ? ____ ? Ou là-bas ?'});
    expect(coverWord("L’ours a vu l'ours. Un ours.",'l’ours')).toEqual({count:2,text:'____ a vu ____. Un ours.'});
    expect(coverWord('Dámelo. DÁMELO, dijo él. El té.','dámelo').text).toBe('____. ____, dijo él. El té.');
    expect(coverWord('¿Cómo? Como.','como').text).toBe('¿Cómo? ____.');
    expect(coverWord('Un arc-en-ciel et un arc‑en‑ciel.','arc-en-ciel').count).toBe(2);
});

it.each([
    ['où','ou','marks'],['école','E\u0301COLE','same'],['para','pará','marks'],['te','té','marks'],
    ['señor','senor','other'],['lait','le lait','other'],['¿Cómo?','cómo','same'],['l’eau',"l'eau",'same'],
    ['','café','empty'],['.','la','empty'],['Hola 👋','hola','same'],['garçon','garcon','marks']
])('compares %s to the word on the page, %s', (input,target,result)=>{
    expect(compareRecall(input,target)).toBe(result);
});

it('offers controls only for words within the sound guide’s alphabet and length range',()=>{
    const huge='a'.repeat(81);
    const text='¿Qué? 水 © 576 '+huge+' porte‑clés.';
    expect(readingWords(text).map(p=>p.word)).toEqual(['Qué','porte‑clés']);
    expect(readable('pingüino')).toBe(true);
    expect(readable('œufs')).toBe(true);
    expect(readable(huge)).toBe(false);
});

for(const lang of ['fr','es']) {
    it(lang+' · retains agreement and the vocabulary source when suggesting articles',()=>{
        const index=courseExamples(courses[lang]);
        const [key,answer]=lang==='fr'?['ballon','le ballon']:['pelota','la pelota'];
        expect(index.get(key)).toContainEqual({answer,meaning:'ball'});
        expect(index.get(answer)).toContainEqual({answer,meaning:'ball'});
        expect(index.has('constructor')).toBe(false);
    });
    it(lang+' · offers complete course passages with recorded readings at six levels',()=>{
        const {units}=courses[lang];
        const {clips}=JSON.parse(readFileSync('src/learning/data/'+lang+'-speech.json'));
        expect(units).toHaveLength(24);
        expect(new Set(units.map(u=>u.level)).size).toBe(6);
        for(const {read:[passage,question,answer]} of units) {
            expect(question).toBeTruthy();
            expect(answer).toBeTruthy();
            expect(Object.hasOwn(clips,passage.normalize('NFC').trim().toLowerCase()),passage).toBe(true);
            expect(readingWords(passage)).toEqual(phraseTokens(passage));
            for(const {word,next,phrase} of readingWords(passage)){
                const model=analyzeWord(word,lang,next,phrase);
                expect(model?.parts.map(p=>p.letters).join('').toLowerCase()).toBe(word.toLowerCase());
            }
        }
    });
}

it('keeps unspaced captions, compounds and emoji intact within reasonable page sizes',()=>{
    const row='🎭L’eau,porte‑clés,¿niña?,pingüino.';
    const full=row.repeat(200);
    const pages=readingPages(full,45);
    expect(pages.join('')).toBe(full);
    expect(pages.every(p=>p.length<=45)).toBe(true);
    expect(pages.every(p=>!p.includes('\uFFFD') && !/[\uD800-\uDFFF]/u.test(p))).toBe(true);
    const words=text=>readingWords(text).map(p=>p.word);
    expect(pages.flatMap(words)).toEqual(words(full));
});

it('keeps a block of blank lines with the neighbouring page and respects tabs',()=>{
    const text='\n'.repeat(95)+'Hola.\n'.repeat(4)+'\n'.repeat(130)+'Chao.\t'.repeat(8)+'\n'.repeat(90);
    const pages=readingPages(text,43);
    expect(pages.every(p=>p.trim())).toBe(true);
    expect(pages.join('')).toBe(text);
});

it('allows a single very long string without breaking the next word or creating a fake word',()=>{
    const long='a'.repeat(470);
    const rows=readingPages(long+'\técole,niño.\n'+long+' '+long,40);
    expect(rows[0].trim()).toBe(long);
    expect(rows.flatMap(row=>readingWords(row).map(p=>p.word))).toEqual(['école','niño']);
    expect(rows.join('')).toBe(long+'\técole,niño.\n'+long+' '+long);
});
