import { expect } from '@playwright/test';
import { correctionPair } from '../src/learning/picnic/corrections.js';

const labels={library:'Library',bakery:'Bakery',market:'Market',station:'Train station',park:'Park',
    two:'14:00',three:'15:00',four:'16:00',five:'17:00'};

// Run the same interaction online, with the network off and in the public
// deployment. A digest check distinguishes the two orders and connected audio.
export async function sayChange(page,lang,card,{press=el=>el.click(),listen,check}={}) {
    const {target,original,change}=card;
    const previous=original[change], fresh=target[change];
    const keep=target[change==='time'?'place':'time'];
    const pair=correctionPair(lang,target,change,previous);
    const wrap=page.locator('.fix-wrap');
    const act=name=>press(wrap.getByRole('button',{name,exact:true}));
    const toggle=()=>act('Say what changed');
    const choices=wrap.locator('dd');
    const model=wrap.locator('.fix-model');
    const prompt=wrap.locator('.fix-plan>p');
    await expect(model).toHaveCount(0);
    await toggle();
    for(const [i,text] of pair.entries()){
        if(i) await act('Try the other order');
        await expect(prompt).toBeFocused();
        await expect(choices).toHaveText((i?[keep,previous,fresh]:[keep,fresh,previous]).map(x=>labels[x]));
        await expect(model).toHaveCount(0);
        await act('Show an example');
        await expect(model).toBeFocused();
        await expect(model).toHaveText(text);
        const lineWidth=await model.evaluate(line=>line.scrollWidth-line.clientWidth);
        expect(lineWidth,'punctuation fits beside the words').toBeLessThanOrEqual(1);
        await check?.(page);
        await listen?.(wrap,text,i?'Listen slowly':'Listen');
        if(i===0 && lang==='fr' && ['library','bakery'].includes(target.place)){
            const library=target.place==='library';
            const venue=library?'bibliothèque':'boulangerie';
            await press(model.locator('[data-pronounce="'+venue+'"]'));
            const panel=page.locator('.sound-popover');
            await expect(panel.locator('.sound-heading strong')).toHaveText(venue);
            const tile=panel.locator('.pair').filter({has:page.getByText(library?'o':'ge',{exact:true})});
            await press(tile);
            await expect(tile.locator('.ipa')).toHaveText(library?'/o/':'/ʒ/');
            await expect(panel).toContainText(library?'more open /ɔ/':'short /ə/');
            await press(panel.getByRole('button',{name:'Close pronunciation'}));
            await expect(panel).toBeHidden();
        }
        const word=lang==='fr'?(i?'mais':'pas'):(i?'sino':'no');
        await press(model.locator('[data-pronounce="'+word+'"]'));
        const panel=page.locator('.sound-popover');
        await expect(panel.locator('.sound-heading strong')).toHaveText(word);
        if(lang==='fr'){
            await expect(panel.locator('[data-liaison=true] .ipa')).toHaveText('/z/');
            await expect(panel).toContainText('Some speakers leave this link out.');
            const neighbour=text.split(' '+word+' ')[1].split(' ')[0];
            await listen?.(panel,word+' '+neighbour);
            await listen?.(panel,word,'Word alone');
        } else await listen?.(panel,word);
        await press(panel.getByRole('button',{name:'Close pronunciation'}));
        await expect(panel).toBeHidden();
    }
    await act('Cover example');
    await expect(model).toHaveCount(0);
    await toggle();
    await expect(choices).toHaveCount(0);
    await toggle();
    await expect(choices).toHaveText([keep,fresh,previous].map(x=>labels[x]));
    await expect(model).toHaveCount(0);
    await toggle();
}
