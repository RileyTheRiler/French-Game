// @vitest-environment node
import { expect, it } from 'vitest';
import { orderAt, orderLines, stalls } from './orders';
import { phraseTokens } from '../../pronunciation/tokenize';
import { analyzeWord } from '../../pronunciation/analyze';
import { withExamples } from '../lessonNotes';
import fr from './fr-speech.json';
import es from './es-speech.json';

for(const [lang,{clips}] of Object.entries({fr,es})){
    const stall=stalls[lang];
    it(lang+' · the second message changes a detail, keeping the object implicit',()=>{
        const opening=new Set(),final=new Set();
        for(let n=0;n<4;n++){
            const o=orderAt(lang,n);
            const [word]=stall.pair[o.object];
            const key=lang==='fr'&&o.object===1?'frites':word;
            expect(o.opening).toContain(key);
            expect(o.update[0]).not.toContain(key);
            expect(o.request).toContain(key);
            expect(o.last).not.toBe(o.first);
            expect(o.update).toBe(stall.updates[o.last]);
            expect(o.label).toBe(o.item.labels[o.last]);
            expect(orderAt(lang,n+1).object).not.toBe(o.object);
            expect(orderAt(lang,n+4)).toEqual(o);
            opening.add(o.opening);
            final.add(o.request);
        }
        expect(opening.size).toBe(4);
        expect(final.size).toBe(4);
    });

    it(lang+' · can also substitute the object while keeping the first salt or colour',()=>{
        const original=orderAt(lang,0);
        const seen=new Set();
        for(let i=0;i<4;i++){
            const order=orderAt(lang,i,true);
            const other=orderAt(lang,i,false);
            expect(order.opening).toBe(other.opening);
            expect(order.object).not.toBe(order.selected);
            expect(order.last).toBe(order.first);
            expect(order.update).toBe(stall.replacements[order.selected]);
            expect(order.label).toBe(stall.items[order.selected].labels[order.first]);
            expect(order.request).not.toBe(other.request);
            expect(order.update[0]).not.toMatch(/sel|azul|rojo|roja/);
            seen.add(order.request);
        }
        expect(seen).toContain(original.request);
        expect(seen.size).toBe(4);
    });

    it(lang+' · covers every message, model, embedded example and word with a known reading and recording',()=>{
        const lines=orderLines(lang);
        const note=withExamples(stall,'note');
        expect(note.note).not.toMatch(/[‹›]/);
        for(const [i,chunk] of note.noteParts.entries()) if(i%2===1)expect(lines).toContain(chunk);
        for(const line of lines){
            expect(clips[line.toLowerCase()],line).toBeDefined();
            for(const {word,next,phrase} of phraseTokens(line)){
                const reading=analyzeWord(word,lang,next,phrase);
                expect(reading?.approximate,word).toBe(false);
                expect(reading.parts.map(p=>p.letters).join('')).toBe(word);
                expect(clips[word.toLowerCase()],word).toBeDefined();
                if(reading.link||reading.muted||reading.beforeEt||reading.beforeSucre)
                    expect(clips[(word+' '+next).toLowerCase()]).toBeDefined();
            }
        }
    });
}

it('uses the right salt request and changes Spanish adjective gender only when needed',()=>{
    expect([0,1,2,3].map(i=>orderAt('fr',i).request)).toEqual([
        'Du maïs avec du sel, s’il vous plaît.', 'Des frites sans sel, s’il vous plaît.',
        'Du maïs sans sel, s’il vous plaît.', 'Des frites avec du sel, s’il vous plaît.'
    ]);
    expect([0,1,2,3].map(i=>orderAt('es',i).request)).toEqual([
        'El pingüino azul, por favor.', 'La guitarra roja, por favor.',
        'El pingüino rojo, por favor.', 'La guitarra azul, por favor.'
    ]);
});
