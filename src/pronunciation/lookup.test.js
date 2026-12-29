// @vitest-environment node
import {expect,it} from 'vitest';
import {readFileSync} from 'node:fs';
import {readFrenchDictionary} from '../../scripts/french-dictionary.mjs';
import {makeList,selectEntry} from '../../scripts/french-lookup.mjs';
import {compareFrench} from '../../scripts/check-french.mjs';
import {analyzeWord} from './analyze';
import extra from './fr-lookup.json';

const lookup=word=>analyzeWord(word,'fr',undefined,undefined,extra);

it.each([
    ['écrivent','ekʁiv','ent',''],['jouaient','ʒwɛ','aient','ɛ'],
    ['adoptent','adɔpt','ent',''],['acceptent','aksɛpt','cc','ks'],
    ['déplacent','deplas','ent',''],['CRAYONS','kʁɛjɔ̃','AY','ɛj'],
    ['album','albɔm','um','ɔm'],['poêle','pwal','oê','wa'],
    ['paysage','peizaʒ','ay','ei'],['agriculteur','agʁikyltœʁ','eu','œ']
])('%s · aligns each selected dictionary form',(word,ipa,letters,sound)=>{
    const reading=lookup(word);
    expect(reading).toMatchObject({ipa,approximate:false});
    expect(reading.parts).toContainEqual(expect.objectContaining({letters,sound}));
    expect(reading.parts.map(p=>p.letters).join('')).toBe(word);
});

it('applies the extra entries to segments, preserving the apostrophe and case',()=>{
    const reading=lookup('L’aGRICULTEUR');
    expect(reading.ipa).toBe('lagʁikyltœʁ');
    expect(reading.parts[1]).toMatchObject({letters:'’',separator:true});
    expect(reading.parts.map(p=>p.letters).join('')).toBe('L’aGRICULTEUR');
    expect(lookup('e\u0301crivent')).toEqual(lookup('écrivent'));
});

it('round-trips every extra entry and preserves all course spellings',()=>{
    const keys=Object.keys(extra);
    expect(keys.length).toBeGreaterThan(35000);
    const broken=[];
    for(const word of keys) {
        const reading=lookup(word);
        if(reading.approximate || reading.ipa!==extra[word] ||
           reading.parts.map(p=>p.letters).join('')!==word ||
           reading.parts.flatMap(p=>p.sounds).join('')!==extra[word]) broken.push(word);
    }
    expect(broken.slice(0,10)).toEqual([]);
    const {clips}=JSON.parse(readFileSync(new URL('../learning/data/fr-speech.json',import.meta.url)));
    expect(Object.keys(clips).filter(word=>Object.hasOwn(extra,word))).toEqual([]);
},30000);

it('keeps an unrecognized or unalignable reading labelled as an estimate',()=>{
    for(const word of ['Gail','Zyzouu','Constructorr','Zûlop']){
        expect(lookup(word).approximate).toBe(true);
    }
    expect(analyzeWord('Zûlop','fr',undefined,undefined,{zûlop:'zzz'}).approximate).toBe(true);
    expect(analyzeWord('chat','fr',undefined,undefined,{chat:'kat'})).toEqual(analyzeWord('chat','fr'));
    expect(analyzeWord('album','es',undefined,undefined,extra)).toEqual(analyzeWord('album','es'));
});

it('keeps distinct readings, existing course words and unrelated guesses out of the generated set',()=>{
    expect(()=>readFrenchDictionary('export default {}')).toThrow(/original/);
    expect(selectEntry('ferment',['fɛʁmɑ̃','fɛʁm'])).toBeUndefined();
    expect(selectEntry('souvent',['suvɑ̃'])).toBeUndefined();
    expect(selectEntry('prennent',['pʁɛ̃n'])).toBeUndefined();
    expect(selectEntry('vent!',['vɑ̃'])).toBeUndefined();
    expect(selectEntry('un mot',['ymo'])).toBeUndefined();
    const source=new Map([['adoptent',['adɔpt']],['accueillent',['akœj']],['parlent',['paʁl']]]);
    expect(makeList(source).list).toMatchObject({adoptent:'adɔpt'});
    expect(makeList(source).list).not.toHaveProperty('parlent');
});

it('compares the same terms before and after without counting unlisted forms as agreements',()=>{
    const terms=['adoptent','jouaient','Zûlop'];
    const reference=new Map([['adoptent',['adɔpt']],['jouaient',['ʒwɛ']]]);
    expect(compareFrench(terms,reference).counts).toMatchObject({exact:0,unlisted:1});
    expect(compareFrench(terms,reference,extra).counts).toMatchObject({exact:2,unlisted:1});
});
