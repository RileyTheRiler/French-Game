import { describe, it, expect } from 'vitest';
import { checkAnswer, normalize } from '../spelling/forms';
import { scenes } from './steps';
import { growthScene, matchedWording } from './content';
import { wordingLines } from './wordings';

for (const lang of ['fr','es']) {
    describe(lang+' · Comparing a reply with the story model',()=>{
        const turns=scenes.flatMap(({id})=>growthScene(lang,id).turns);
        const versions=turns.flatMap(t=>t.wordings ?? []);

        it('offers every recorded version in exactly one context and explains the difference',()=>{
            const lines=wordingLines(lang);
            expect(lines).toHaveLength(lang==='fr'?16:26);
            expect(versions.map(v=>v.text).sort()).toEqual([...lines].sort());
            expect(new Set(lines.map(normalize)).size).toBe(lines.length);
            for (const {note} of versions) expect(note.trim().length).toBeGreaterThan(20);
        });
        it('only compares known alternatives, keeping attempts out of feedback',()=>{
            for (const turn of turns) {
                expect(matchedWording(turn,turn.answer)).toBeUndefined();
                expect(matchedWording(turn,'Unrecognised private draft.')).toBeUndefined();
                for (const way of turn.wordings ?? []) {
                    const typed='  '+normalize(way.text).toUpperCase().normalize('NFD')+'!!!';
                    expect(checkAnswer(turn,typed)).toBe('correct');
                    expect(matchedWording(turn,typed)).toBe(way);
                    expect(matchedWording(turn,typed+' extra')).toBeUndefined();
                    expect(matchedWording(turn,typed).text).not.toContain('!!!');
                }
            }
        });
        it('keeps form feedback separate from an accent retry',()=>{
            const line=lang==='fr'?growthScene('fr','hello').turns[2]:growthScene('es','where').turns[2];
            const input=lang==='fr'?'Maman cherie':'Esta atras del arbol';
            expect(checkAnswer(line,input)).toBe('accent');
            expect(matchedWording(line,input)).toBeUndefined();
        });
        it('explains why the original quantity, fruit and reported promise change',()=>{
            const {turns}=growthScene(lang,'list');
            expect(turns[2].prompt).toContain('whole club');
            expect(turns[3].prompt).toContain('enough pears');
            expect(growthScene(lang,'promise').turns[3].prompt).toContain('I’ll bring the string too');
        });
    });
}
