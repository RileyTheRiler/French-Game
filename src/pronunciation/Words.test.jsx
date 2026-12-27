import { render } from '@testing-library/react';
import { it, expect } from 'vitest';
import Words from './Words';

it.each([
    ['fr','« Vous avez faim ? » Oui, merci.', ['« Vous', 'faim ? »', 'Oui,', 'merci.']],
    ['fr','Demain, je vais à l’école !', ['Demain,','l’école !']],
    ['es','¡Hola! ¿Cómo estás? «Hasta mañana».', ['¡Hola!', '¿Cómo', 'estás?', '«Hasta', 'mañana».']],
    ['es','Nos vemos a las nueve.', ['nueve.']]
])('groups %s punctuation without changing the pronunciation targets or copied words', (lang,text,chunks)=>{
    for (const interactive of [true,false]) {
        const {container,unmount}=render(<Words lang={lang} interactive={interactive}>{text}</Words>);
        expect(container.textContent).toBe(text);
        const groups = Array.from(container.querySelectorAll('.sound-ending'));
        expect(groups.map(node=>node.textContent)).toEqual(chunks);
        for (const group of groups) {
            const word = group.querySelector('[data-pronounce]');
            expect(word.dataset.pronounce).toBe(word.textContent);
            expect(word.textContent).toMatch(/^[\p{L}’]+$/u);
            expect(word.tagName).toBe(interactive?'BUTTON':'SPAN');
        }
        unmount();
    }
});
