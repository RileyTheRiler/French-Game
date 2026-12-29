import { describe, expect, it } from 'vitest';
import { deal, deliveries, examples, lanternLines, question } from './plans';
import { analyzeWord } from '../../pronunciation/analyze';
import { phraseTokens } from '../../pronunciation/tokenize';
import fr from '../data/fr-speech.json';
import es from '../data/es-speech.json';

describe('Lantern Night',()=>{
    it('crosses both possible locations with both hours and both kinds of change',()=>{
        expect(deliveries.map(c=>c.id).join('')).toBe('ABCDEFGH');
        const key=({target:{place,time},change})=>[place,time,change].join(' ');
        const cases=new Set(deliveries.map(key));
        for(const site of ['cinema','cafe']) for(const hour of ['six','seven']) {
            for(const change of ['place','time'])expect(cases.has([site,hour,change].join(' '))).toBe(true);
        }
        for(const {change,target,original} of deliveries){
            expect(original[change]).not.toBe(target[change]);
            expect({...original,[change]:target[change]}).toEqual(target);
        }
    });

    it('deals a different plan and kind of change unless a card was chosen',()=>{
        for(const [index,item] of deliveries.entries()){
            expect(deal('',null,(index+0.1)/8)).toBe(item);
            expect(deal(item.id,item)).toBe(item);
            const choices=[0,0.5,0.9999].map(roll=>deal('',item,roll));
            expect(new Set(choices).size).toBe(3);
            for(const choice of choices){
                expect(choice.change).not.toBe(item.change);
                expect(choice.target).not.toEqual(item.target);
            }
        }
    });

    it('keeps the place, the hour, and the rejected alternative in both word orders',()=>{
        expect(examples(deal('A'),'fr')).toEqual([
            'À sept heures, au café, pas au cinéma.',
            'À sept heures, pas au cinéma mais au café.'
        ]);
        expect(examples(deal('B'),'fr')).toEqual([
            'Au cinéma, à six heures, pas à sept.',
            'Au cinéma, pas à sept heures mais à six.'
        ]);
        expect(examples(deal('C'),'es')).toEqual([
            'A las siete, en el cine, no en el café.',
            'A las siete, no en el café, sino en el cine.'
        ]);
        expect(examples(deal('G'),'es')).toEqual([
            'En el café, a las siete, no a las seis.',
            'En el café, no a las seis, sino a las siete.'
        ]);
    });

    it.each(['fr','es'])('has every example, word and connected pair in %s',lang=>{
        const lines=lanternLines(lang);
        const clips=lang==='fr'?fr.clips:es.clips;
        expect(lines[0]).toBe(question[lang]);
        expect(new Set(lines).size).toBe(17);
        for(const line of lines){
            expect(clips[line.toLowerCase()],line).toBeDefined();
            for(const {word,next,phrase} of phraseTokens(line)){
                const result=analyzeWord(word,lang,next,phrase);
                expect(result.approximate,word).toBeFalsy();
                expect(result.parts.map(part=>part.letters).join('')).toBe(word);
                expect(clips[word.toLowerCase()],word).toBeDefined();
                if(result.link)expect(clips[(word+' '+next).toLowerCase()]).toBeDefined();
            }
        }
    });
});
