import { expect, it } from 'vitest';
import { soundExamples } from '../learning/data/patterns';
import { analyzeWord } from './analyze';
import { comparisons } from './comparisons';

const folded = text => text.normalize('NFC').toLowerCase();

it('never suggests the selected word as its own spelling comparison',()=>{
    const mistakes=[];
    for (const lang of ['fr','es']) {
        for (const word of new Set(soundExamples[lang])) {
            for (const part of analyzeWord(word,lang).parts) {
                const variants = [word,word.toUpperCase(),word.normalize('NFD')];
                for (const query of variants) {
                    const matches=comparisons(part,query,lang);
                    if (matches.some(entry=>folded(entry.word)===folded(query))) mistakes.push([word,part.letters]);
                }
            }
        }
    }
    expect(mistakes).toEqual([]);
});

it('can compare a group of sounds without breaking apart one spelling',()=>{
    for (const [lang,word,letters,sound,example] of [
        ['fr','destination','ti','sj','attention'],
        ['fr','rejoindre','oin','wɛ̃','point'],
        ['fr','loyer','oy','waj','voyage'],
        ['fr','taxi','x','ks','accepte'],
        ['fr','exactement','x','gz','exemple'],
        ['fr','discuter','sc','sk','discours'],
        ['fr','client','i','ij','calendrier'],
        ['es','expresión','x','ks','conexión'],
        ['es','exacto','x','ks','próximo']
    ]) {
        const part=analyzeWord(word,lang).parts.find(p=>p.letters===letters);
        expect(part?.sound,word).toBe(sound);
        const matches=comparisons(part,word,lang);
        expect(matches.map(ex=>ex.word),word).toContain(example);
        for (const entry of matches) {
            const {before,letters:highlight,after}=entry;
            expect(before+highlight+after).toBe(entry.word);
            const parts=analyzeWord(entry.word,lang).parts;
            const at=parts.findIndex((_,i)=>parts.slice(0,i).map(p=>p.letters).join('')===before);
            expect(parts[at],entry.word).toMatchObject({letters:highlight,sound});
        }
    }
});

it('keeps the accents and capitalization in the examples that a learner sees',()=>{
    const [part]=analyzeWord('gente','es').parts;
    const match=comparisons(part,'gente','es').find(entry=>entry.word==='México');
    expect(match).toMatchObject({before:'Mé',letters:'x',after:'ico'});
});

it.each([
    ['fr','TGV','T','VTT','T'],['fr','TGV','G','LGV','G'],['fr','TGV','V','VTT','V'],
    ['fr','L','L','LGV','L'],['fr','S','S','SMS','S'],['fr','M','M','SMS','M'],
    ['fr','GPS','P','SVP','P'],['fr','rayon','ay','crayon','ay'],['fr','album','um','forum','um'],
    ['fr','marketing','ng','parking','ng'],['fr','sandwich','ch','match','tch'],
    ['fr','match','tch','sandwich','ch'],['es','marketing','ng','camping','ng'],
    ['es','camping','ng','marketing','ng']
])('%s · %s has another recorded example for %s',(lang,word,letters,model,group)=>{
    const reading=analyzeWord(word,lang);
    const tile=reading.parts.find(p=>p.letters===letters);
    expect(tile?.sound).toBeTruthy();
    const match=comparisons(tile,word,lang).find(x=>x.word===model);
    expect(match).toMatchObject({letters:group});
});

it('keeps both sounds of the French loanword ending and each sound in letter names visible',()=>{
    for (const [word,group,sounds] of [
        ['match','tch',['t','ʃ']],['sandwich','ch',['t','ʃ']],['SMS','S',['ɛ','s']],
        ['LGV','G',['ʒ','e']],['VTT','T',['t','e']],['SVP','P',['p','e']]
    ]){
        const reading=analyzeWord(word,'fr');
        expect(reading.approximate).toBe(false);
        expect(reading.parts.find(t=>t.letters===group)?.sounds).toEqual(sounds);
    }
    for (const [word,ipa] of [['TGV','teʒeve'],['LGV','ɛlʒeve'],['VTT','vetete'],['SMS','ɛsɛmɛs'],['GPS','ʒepeɛs'],['SVP','ɛsvepe']]){
        const reading=analyzeWord(word,'fr');
        expect(reading.ipa).toBe(ipa);
        expect(reading.notes.join(' ')).toContain('letter');
    }
});
