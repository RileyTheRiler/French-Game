import { expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { fireEvent, render, within } from '@testing-library/react';
import Sheet from '../scripts/partner/Sheet.jsx';
import { allSheets, places, sheets } from '../scripts/partner/pages.mjs';

it('prints only the speaker’s two locations and leaves all twenty response choices blank',()=>{
    for(const sheet of allSheets()) {
        const html=renderToStaticMarkup(<Sheet sheet={sheet} logo="logo.svg"/>);
        const doc=new DOMParser().parseFromString(html,'text/html');
        expect(doc.querySelector('script,form[action],input:checked,input[type=text],audio')).toBeNull();
        expect(doc.querySelectorAll('form')).toHaveLength(2);
        expect(doc.querySelectorAll('input[type=radio]')).toHaveLength(20);
        expect(doc.querySelectorAll('input[type=checkbox]')).toHaveLength(2);
        const marks=doc.querySelectorAll('section');
        expect(marks).toHaveLength(4);
        for(const [i,t] of sheet.turns.entries()) {
            const block=marks[i];
            expect(block.querySelector('strong').getAttribute('lang')).toBe(sheet.lang);
            expect(block.querySelector('strong').textContent).toBe(t.label);
            if(t.action==='ask') {
                expect(block.querySelector('figure,details,[role=img]')).toBeNull();
                expect(block.querySelector('form button').type).toBe('reset');
            } else {
                const message=`The ${t.english} is ${places[t.place].toLowerCase()}.`;
                expect(block.querySelector('[role=img]').getAttribute('aria-label')).toBe(message);
                expect(block.querySelector('details').textContent).toContain(message);
                expect(block.querySelector('.prompt b')!==null).toBe(t.pause);
            }
        }
    }
});

it('keeps an unsure first interpretation after clarification, and clears each turn separately',()=>{
    const ui=render(<Sheet sheet={sheets('es','market','Sun')[0]} logo="logo.svg"/>);
    const [one,two]=ui.getAllByRole('form').map(el=>within(el));
    const unsure=one.getByRole('radio',{name:'First · Unsure'});
    const choice=one.getByRole('radio',{name:'Final · Under the table'});
    const independent=two.getByRole('radio',{name:'First · On the table'});
    const asked=one.getByRole('checkbox');
    for(const input of [unsure,asked,choice,independent]) fireEvent.click(input);
    for(const input of [unsure,asked,choice,independent]) expect(input.checked).toBe(true);
    fireEvent.click(one.getByRole('button',{name:'Clear turn 2'}));
    for(const input of [unsure,asked,choice]) expect(input.checked).toBe(false);
    expect(independent.checked).toBe(true);
});
