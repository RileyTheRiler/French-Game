import { describe, expect, it } from 'vitest';
import { playroomWords } from '../data/first';
import { addToBook, startBook, unusedPictures } from './pictureBook';

for (const lang of ['fr','es']) describe(lang+' · two people and one picture book',()=>{
    it('can spend three pictures on either page without losing a speaker change',()=>{
        for (const draw of [0,.25,.5,.75,.9999]) {
            const blank=startBook(()=>draw);
            const {plan,turns}=blank;
            expect(plan.map(slot=>slot.ask).slice(0,2)).toEqual([true,false]);
            expect(plan.filter(slot=>slot.ask)).toHaveLength(2);
            const people=plan.map(s=>s.recipient);
            expect(people.filter(p=>p==='mum')).toHaveLength(draw<.5?3:1);
            expect(turns.map(t=>people[t.slot]).sort()).toEqual(['baby','mum']);
            for (const {choices} of turns) expect([...choices].sort()).toEqual(['baby','me','mum']);
        }
    });

    it('keeps the four referents distinct and changes no course card',()=>{
        const cards=playroomWords(lang);
        const blank=startBook();
        let book=blank;
        for(const picture of cards.slice(0,4)) {
            book=addToBook(book,picture);
            expect(addToBook(book,picture)).toBe(book);
            expect(unusedPictures(cards,book.stickers)).not.toContain(picture);
        }
        expect(addToBook(book,cards[4])).toBe(book);
        expect(book.stickers.map(item=>item.recipient)).toEqual(blank.plan.map(slot=>slot.recipient));
        expect(blank.stickers).toEqual([]);
        expect(cards).toEqual(playroomWords(lang));
    });
});
