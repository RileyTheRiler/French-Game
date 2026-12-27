import { render } from '@testing-library/react';
import { expect,it } from 'vitest';
import { courses, followStory } from './course';
import { notePhrases, withExamples } from './lessonNotes';
import { birdChapters } from './data/bird';
import { towns } from './data/town';
import { townFrench } from './data/town-fr';
import { townSpanish } from './data/town-es';
import { phraseTokens } from '../pronunciation/tokenize';
import { analyzeWord } from '../pronunciation/analyze';
import Explanation from '../pronunciation/Explanation';
import fr from './data/fr-speech.json';
import es from './data/es-speech.json';

for (const [lang,course] of Object.entries(courses)) {
    it(lang+' notes preserve every labelled phrase and provide recorded words with aligned readings',()=>{
        const {clips}=lang==='fr'?fr:es;
        const inventory=notePhrases([course.units, birdChapters(lang), lang==='fr'?townFrench:townSpanish]);
        const choices=towns[lang].flatMap(town=>Object.values(town.nodes).flatMap(node=>node.choices));
        const items=course.reviewBank.flatMap(item=>item.kind==='story' ?
            item.paths.map((_,i)=>followStory(item,i)) : [item]).concat(choices);
        const shown=[];
        for (const item of items) {
            const text = item.why ?? item.note;
            if (!text) continue;
            expect(text).not.toMatch(/[‹›]/u);
            if (!item.noteParts) continue;
            expect(item.noteParts.join('')).toEqual(text);
            expect(item.noteParts.length%2).toBe(1);
            for (let i=1;i<item.noteParts.length;i+=2) {
                const term=item.noteParts[i];
                expect(term.trim()).toBe(term);
                shown.push(term);
                const words=phraseTokens(term);
                expect(words.length).toBeGreaterThan(0);
                for(const {word,next} of words){
                    const reading=analyzeWord(word,lang,next);
                    expect(reading.approximate,word).toBeFalsy();
                    expect(clips[word.toLowerCase()],word).toBeDefined();
                    if(reading.link||reading.muted)expect(clips[(word+' '+next).toLowerCase()],word+' '+next).toBeDefined();
                }
            }
        }
        expect(shown.length).toBeGreaterThan(200);
        expect(shown.sort()).toEqual(inventory.sort());
    });
}

it('reads French words only in marked examples, including linked words within the same example',()=>{
    const item=withExamples({why:'Use ‹on› on its own or ‹on arrive› in a sentence.'});
    const {container}=render(<Explanation item={item} lang="fr"/>);
    expect(container.textContent).toBe('Use on on its own or on arrive in a sentence.');
    const words=Array.from(container.querySelectorAll('button[data-pronounce]'));
    expect(words.map(node=>node.textContent)).toEqual(['on','on','arrive']);
    expect(words[0].dataset.next).toBeUndefined();
    expect(words[1].dataset.next).toBe('arrive');
    expect(words[2].dataset.next).toBeUndefined();
});
