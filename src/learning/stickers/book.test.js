import { describe, expect, it } from 'vitest';
import { objects, places, direction, question } from './lines.js';
import { newBook, openBook, turn } from './book.js';

function sequence(seed) {
    return ()=> {
        seed=(1664525*seed+1013904223)>>>0;
        return seed/(2**32);
    };
}

describe('Lina’s two pictures',()=>{
    it('moves every sticker and changes both requests on replay, even with repeated random draws',()=>{
        const random=sequence(100);
        const pairs=new Set();
        let last;
        for(const pick of [()=>0,()=>0,()=>0.9999,...Array(200).fill(random)]) {
            const current=newBook(pick,last);
            const {first,second}=current;
            expect(first.thing).not.toBe(second.thing);
            expect(first.thing).not.toBe(last?.first.thing);
            expect(second.thing).not.toBe(last?.second.thing);
            for(const page of [first,second]) {
                expect(new Set(Object.values(page.items))).toEqual(new Set(objects));
                expect(page.items[page.place]).toBe(page.thing);
                pairs.add(page.thing+':'+page.place);
            }
            for(const place of places) expect(first.items[place]).not.toBe(second.items[place]);
            last=current;
        }
        expect(pairs.size).toBe(16);
    });

    for(const lang of ['fr','es']) {
        const step=(state,type,input)=>turn(state,lang,{type,input,place:input});
        it(lang+' allows repair, a different question, listening or reading and a new placement',()=>{
            const random=sequence(152);
            for(let i=0;i<32;i++) {
                const book=newBook(random);
                const {first,second}=book;
                const initial=openBook(book);
                const miss=places.find(p=>p!==first.place);
                const unclear=step(initial,'send',lang==='fr'?'Le banc !':'La banca');
                expect(unclear).toMatchObject({phase:'tell',clarify:'bench'});
                expect(unclear.attempt).toBeUndefined();
                const wrong=step(unclear,'send',direction(lang,first.thing,miss).text);
                expect(wrong).toEqual({book,phase:'tell',attempt:miss});
                const leave=step(wrong,'send','—');
                expect(leave.attempt).toBe(miss);
                const repair=step(leave,'send',direction(lang,first.thing,first.place,true).text);
                expect(repair).toEqual({book,phase:'matched',attempt:first.place});
                const ask=step(repair,'next');
                expect(ask).toEqual({book,phase:'ask'});
                const other=step(ask,'send',question(lang,first.thing).text);
                expect(other).toMatchObject({phase:'ask',other:first.thing});
                const clue=step(other,'send',question(lang,second.thing).text);
                expect(clue).toEqual({book,phase:'clue'});
                expect(step(clue,'place',second.place)).toBe(clue);
                for(const event of ['hear','read']) {
                    const placing=step(clue,event);
                    expect(placing).toEqual({book,phase:'place'});
                    expect(step(placing,'place','other')).toBe(placing);
                    const attempt=step(placing,'place',first.place===second.place?
                        places.find(p=>p!==second.place):first.place);
                    expect(attempt.phase).toBe('place');
                    const done=step(attempt,'place',second.place);
                    expect(done).toEqual({book,phase:'done',attempt:second.place});
                    expect(step(done,'place',miss)).toBe(done);
                }
            }
        });
        it(lang+' keeps a follow-up about the bench separate from a new conversation',()=>{
            const book=newBook(()=>0.56);
            const reply=lang==='fr'?'En dessous !':'¡Debajo!';
            const state=step(openBook(book),'send',lang==='fr'?'Au banc':'En el parque, la banca');
            expect(step(state,'send',reply).attempt).toBe('under');
            expect(step(openBook(book),'send',reply).attempt).toBeUndefined();
        });
    }
});
