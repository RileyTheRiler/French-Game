import { fireEvent, render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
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

it('retains the exact occurrence of a repeated word until the phrase changes',async()=>{
    const user=userEvent.setup();
    const renderPhrase=text=><div><Words>{text}</Words><button>Continue</button></div>;
    const {getByRole,getAllByRole,rerender}=render(renderPhrase('Très, très bien.'));
    expect(getByRole('toolbar')).toHaveAttribute('aria-keyshortcuts','ArrowLeft ArrowRight Home End');
    const words=getAllByRole('button');
    await user.tab();
    expect(words[0]).toHaveFocus();
    await user.keyboard('{ArrowRight}');
    expect(words[1]).toHaveFocus();
    await user.tab();
    expect(words.at(-1)).toHaveFocus();
    await user.tab({shift:true});
    expect(words[1]).toHaveFocus();
    await user.tab();
    rerender(renderPhrase('Encore une fois.'));
    await user.tab({shift:true});
    expect(getByRole('button',{name:'Encore'})).toHaveFocus();
});

it('limits navigation to unmodified keys and stops them from controlling the game',async()=>{
    const events=[];
    const {getByRole}=render(<div onKeyDown={e=>events.push(e.key)}>
        <Words lang="es">Mira aquí.</Words>
    </div>);
    const first=getByRole('button',{name:'Mira'});
    const second=getByRole('button',{name:'aquí'});
    await userEvent.setup().tab();
    for(const modifier of ['altKey','ctrlKey','metaKey','shiftKey']) {
        expect(fireEvent.keyDown(first,{key:'ArrowRight',[modifier]:true})).toBe(true);
        expect(first).toHaveFocus();
    }
    expect(fireEvent.keyDown(first,{key:'ArrowLeft'})).toBe(false);
    expect(first).toHaveFocus();
    expect(fireEvent.keyDown(first,{key:'ArrowRight'})).toBe(false);
    expect(second).toHaveFocus();
    expect(events).toHaveLength(4);
});

it('keeps individual words and answer choices out of the grouped keyboard controls',()=>{
    const {queryByRole,getByRole,container}=render(<>
        <Words>Bonjour</Words>
        <button><Words lang="es" interactive={false}>Sí, por favor.</Words></button>
    </>);
    expect(queryByRole('toolbar')).toBeNull();
    expect(getByRole('button',{name:'Bonjour'}).tabIndex).toBe(0);
    expect(container.querySelector('button button')).toBeNull();
    expect(container.querySelectorAll('span[data-pronounce][tabindex]')).toHaveLength(0);
});
