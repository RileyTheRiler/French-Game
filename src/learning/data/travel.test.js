// @vitest-environment node
import { expect,it } from 'vitest';
import { readFileSync } from 'node:fs';
import { dealTrips,travelDesk,travelLines,travelNotes } from './travel.js';
import { analyzeWord } from '../../pronunciation/analyze.js';
import { phraseTokens } from '../../pronunciation/tokenize.js';
import { comparisons } from '../../pronunciation/comparisons.js';

for (const lang of ['fr','es']) {
    it(lang+' · both plans are possible in both sentence orders',()=>{
        const {words,plans}=travelDesk[lang];
        const notes=travelNotes(lang);
        expect(new Set(notes.map(n=>n.text)).size).toBe(4);
        for(const plan of plans){
            const alternatives=notes.filter(n=>n.icon===plan.icon);
            expect(alternatives.map(n=>n.text.startsWith(n.ask))).toEqual([false,true]);
            for(const n of alternatives) {
                for(const word of words) expect(n.text).toContain(word);
                const request=lang==='fr'?(n.icon==='train'?'TGV':'VTT'):(n.icon==='tent'?'camping':'marketing');
                expect(n.ask).toContain(request);
                expect(n.detail).not.toContain(request);
                expect(n.reply).toBe(plan.reply);
            }
        }
    });

    it(lang+' · all possible deals keep each note and guest once',()=>{
        const all=new Set();
        for(let a=0;a<4;a++) for(let b=0;b<3;b++) for(let c=0;c<2;c++) {
            const draws=[a/4,b/3,c/2];
            const deal=dealTrips(lang,()=>draws.shift());
            expect(deal.map(n=>n.guest)).toEqual(travelDesk[lang].guests);
            expect(new Set(deal.map(n=>n.text)).size).toBe(4);
            all.add(deal.map(n=>n.text).join('\n'));
        }
        expect(all.size).toBe(24);
    });

    it(lang+' · complete messages, replies and sound tiles all have recordings',()=>{
        const {clips}=JSON.parse(readFileSync(new URL('./'+lang+'-speech.json',import.meta.url)));
        for(const line of travelLines(lang)){
            expect(clips[line.toLowerCase()]).toBeDefined();
            for(const {word,next,phrase} of phraseTokens(line)){
                const reading=analyzeWord(word,lang,next,phrase);
                expect(reading.approximate,word).toBe(false);
                expect(clips[word.toLowerCase()],word).toBeDefined();
                for(const part of reading.parts) if(part.sound && !part.link){
                    expect(comparisons(part,word,lang).length,word+' · '+part.letters).toBeGreaterThan(0);
                }
            }
        }
    });
}

it('shows the French glide in louer and the vowel in loue',()=>{
    const rent=analyzeWord('louer','fr');
    expect(rent.ipa).toBe('lwe');
    expect(rent.parts.map(p=>[p.letters,p.sound])).toEqual([['l','l'],['ou','w'],['er','e']]);
    const present=analyzeWord('loue','fr');
    expect(present.ipa).toBe('lu');
    expect(present.parts.map(p=>[p.letters,p.sound])).toEqual([['l','l'],['ou','u'],['e','']]);
});

it('marks the borrowed Spanish endings and the middle consonants of the request',()=>{
    for(const [word,ipa] of [['camping','ˈkampiŋ'],['marketing','ˈmaɾketiŋ']]){
        const reading=analyzeWord(word,'es');
        expect(reading.ipa).toBe(ipa);
        expect(reading.parts.at(-1)).toMatchObject({letters:'ng',sound:'ŋ'});
        expect(reading.notes.join(' ')).toContain('first syllable');
    }
    expect(analyzeWord('Salgo','es').parts[3]).toMatchObject({letters:'g',variant:'ɣ'});
    expect(analyzeWord('llevas','es').parts[2]).toMatchObject({letters:'v',variant:'β'});
});
