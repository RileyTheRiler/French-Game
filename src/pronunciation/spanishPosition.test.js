// @vitest-environment node
import {expect,it} from 'vitest';
import {analyzeWord,soundTip} from './analyze';
import {comparisons} from './comparisons';
import {contrastingLetters} from './spanishPosition';

const spanish=word=>analyzeWord(word,'es');
const variants=(word,phoneme)=>spanish(word).parts.filter(p=>p.sound===phoneme).map(p=>p.variant??p.sound);

it.each([
    ['pingüino','n',['ŋ','n']], ['PINGÜINO','n',['ŋ','n']], ['banco','n',['ŋ']], ['tengo','n',['ŋ']],
    ['nunca','n',['n','ŋ']], ['invitación','n',['m','n']], ['enviar','n',['m']], ['conviene','n',['m','n']],
    ['confirmar','n',['ɱ']], ['antes','n',['n̪']], ['tienda','n',['n̪']], ['niño','n',['n']],
    ['mano','n',['n']], ['cine','n',['n']], ['envío','b',['b']], ['beber','b',['b','β']],
    ['vivir','b',['b','β']], ['abuela','b',['β']], ['libro','b',['β']], ['también','b',['b']],
    ['dado','d',['d','ð']], ['caldo','d',['d']], ['dónde','d',['d','d']], ['padre','d',['ð']],
    ['amigo','g',['ɣ']], ['agua','g',['ɣ']], ['guitarra','g',['g']], ['pingüino','g',['g']]
])('%s · gives a position-specific tip for %s', (word,sound,expected)=>{
    expect(variants(word,sound)).toEqual(expected);
});

it('keeps the phonemes, stress marks and broad reading of both n letters',()=>{
    const reading=spanish('pingüino');
    expect(reading.ipa).toBe('pinˈgwino');
    const [first,second]=reading.parts.filter(p=>p.letters==='n');
    expect(soundTip(first.sound,first.variant)).toContain('back of your tongue');
    expect(soundTip(second.sound,second.variant)).toContain('ridge');
    expect(first.sound).toBe(second.sound);
    expect(first.sounds).toEqual(['n']);
    expect(reading.parts.find(p=>p.stress).letters).toBe('i');
    expect(analyzeWord('gagner','fr').parts.every(p=>!p.variant)).toBe(true);
});

it('uses the same variant for spoken examples, including a repeated letter inside a word',()=>{
    for(const word of ['pingüino','bebida','nunca','confirmar','dado','envío','banco','tengo','invitación','agua','abuela']){
        const {parts}=spanish(word);
        for(const part of parts.filter(p=>['b','d','g','n'].includes(p.sound))){
            const examples=comparisons(part,word,'es');
            expect(examples.length,word+' '+part.letters).toBeGreaterThan(0);
            for(const {word:other,before,letters,after} of examples){
                expect(before+letters+after).toBe(other);
                const candidates=spanish(other).parts;
                const ex=candidates.find((_,i)=>candidates.slice(0,i).map(p=>p.letters).join('')===before);
                expect(ex.sound).toBe(part.sound);
                expect(ex.variant,word+' and '+other).toBe(part.variant);
            }
        }
    }
});

it('finds the two positions regardless of case and repeated syllables',()=>{
    for (const [text,letter,positions] of [
        ['PINGÜINO','n',[2,6]], ['Beber','b',[0,2]], ['Nunca','n',[0,2]], ['dado','d',[0,2]],
        ['vivir','v',[0,2]], ['VIVIR','v',[0,2]], ['invitación','n',[1,9]]
    ]) expect(contrastingLetters(spanish(text).parts),text).toEqual({letter,positions});
    for(const text of ['nene','tanto','dónde','niño','guitarra','huevo','nananan','ninguna','granero']){
        expect(contrastingLetters(spanish(text).parts),text).toBeUndefined();
    }
});
