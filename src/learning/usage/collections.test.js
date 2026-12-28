import { expect, it } from 'vitest';
import { deal, searchItems, sets, usageSpeech } from './collections';
import { analyzeWord } from '../../pronunciation/analyze';
import { phraseTokens } from '../../pronunciation/tokenize';
import speech from '../data/fr-speech.json';

for (const set of Object.values(sets)) {
    it(set.title+' has a complete exchange for each word, including two distinct alternatives',()=>{
        expect(set.items).toHaveLength(set===sets.dialects?14:25);
        expect(new Set(set.items.map(item=>item.id)).size).toBe(set.items.length);
        expect(new Set(set.items.map(item=>item.example)).size).toBe(set.items.length);
        expect(new Set(set.items.map(item=>item.category))).toEqual(new Set(set.groups.map(group=>group.id)));
        for(const item of set.items) {
            for(const field of ['term','example','standard','meaning','scene','note']) expect(item[field],item.id).toBeTruthy();
            expect(item.note.length).toBeGreaterThan(30);
            expect(item.alternatives).toHaveLength(2);
            expect(new Set([item.answer,...item.alternatives].map(text=>text.toLowerCase()))).toHaveLength(3);
        }
    });
    it(set.title+' deals without replacement and preserves the selected group',()=>{
        for(const group of set.groups) {
            const rows=searchItems(set,group.id,'');
            expect(rows.length).toBeGreaterThanOrEqual(2);
            expect(rows.every(row=>row.category===group.id)).toBe(true);
            const first = deal(rows,()=>0.23);
            expect(first).toEqual(deal(rows,()=>0.23));
            expect(new Set(first.map(row=>row.id))).toEqual(new Set(rows.map(row=>row.id)));
            for(const row of first) expect(row.options).toContain(row.answer);
            for(const row of rows) expect(row).not.toHaveProperty('options');
        }
    });
}

it('matches accents, apostrophes, plus signs and English definitions without changing the displayed form',()=>{
    for(const [set,query,term] of [
        ['dialects','  deGun  ','Dégun'], ['dialects',"s'il vous plait",'S’il vous plaît'],
        ['dialects','hibiscus','Le bissap'], ['slang','a+','A+'], ['slang','annoying','Relou']
    ]) expect(searchItems(sets[set],null,query).map(item=>item.term)).toContain(term);
    expect(searchItems(sets.dialects,'quebec','septante')).toEqual([]);
});

it('keeps written chat conventions out of spoken models and regular word tokens',()=>{
    const written=sets.slang.items.filter(item=>item.spoken);
    expect(written.map(item=>item.term)).toEqual(['MDR','Slt','A+','JPP','Tkt','OKLM']);
    const {lines}=usageSpeech();
    for(const item of written) {
        expect(item.example.split(item.term)).toHaveLength(2);
        expect(lines).not.toContain(item.example);
        expect(lines).not.toContain(item.term);
        expect(lines).toContain(item.spoken);
        expect(lines).toContain(item.standard);
    }
});

it('supplies audio and phoneme breakdowns for all models, alternatives and ordinary words in texts',()=>{
    const { lines,fragments }=usageSpeech();
    for(const line of lines) expect(speech.clips[line.toLowerCase()],line).toBeDefined();
    for(const line of [...lines,...fragments]) {
        for(const {word,next,phrase} of phraseTokens(line)) {
            const reading=analyzeWord(word,'fr',next,phrase);
            expect(reading.parts.map(part=>part.letters).join('')).toBe(word);
            expect(reading.approximate,word).toBe(false);
            expect(speech.clips[word.toLowerCase()],word).toBeDefined();
            if(reading.link || reading.muted || phrase) {
                const text=phrase ?? word+' '+next;
                expect(speech.clips[text.toLowerCase()],text).toBeDefined();
            }
        }
    }
});

it('keeps the number intact and attaches a sound change to the last letter',()=>{
    for(const [word,noun,alone,context] of [
        ['quatre-vingts','euros','katʁvɛ̃','katʁvɛ̃z'],
        ['quatre-vingt-dix','ans','katʁvɛ̃dis','katʁvɛ̃diz'],
        ['quatre-vingt-neuf','ans','katʁvɛ̃nœf','katʁvɛ̃nœv'],
        ['quatre-vingt-dix','personnes','katʁvɛ̃dis','katʁvɛ̃di'],
        ['dix-huit','personnes','dizɥit','dizɥi'],
        ['soixante-dix','euros','swasɑ̃tdis','swasɑ̃tdiz'],
        ['dix-neuf','heures','diznœf','diznœv']
    ]) {
        expect(analyzeWord(word,'fr').ipa).toBe(alone);
        const reading = analyzeWord(word,'fr',noun);
        expect(reading.ipa).toBe(context);
        expect(reading.parts.at(-1).letters).toBe(word.at(-1));
        expect(speech.clips[word+' '+noun]).toBeDefined();
    }
});

it('distinguishes praise and relief from literal readings and uses the intended informal word',()=>{
    expect(searchItems(sets.slang,'verlan','chanme')[0].answer).toBe('Ses baskets sont super !');
    for(const [word,sound] of [
        ['cimer','simɛʁ'],['relou','ʁəlu'],['chanmé','ʃɑ̃me'],['keuf','kœf'],['seum','sœm'],
        ['essencerie','ɛsɑ̃sʁi'],['bissap','bisap'],['thiéboudiène','tjebudjɛn']
    ]) expect(analyzeWord(word,'fr').ipa).toBe(sound);
    expect(phraseTokens('À plus tard !')[1].phrase).toBeUndefined();
});
