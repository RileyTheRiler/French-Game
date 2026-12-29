import { expect } from '@playwright/test';
import { orderAt, stalls } from '../src/learning/data/orders.js';

const button=(el,name)=>el.getByRole('button',{name,exact:true});

// Follow the public transcript of the change. An item can change while
// the original detail still applies, and vice versa.
export async function pickOrder(page,lang,listen,number=0) {
    const stall=page.locator('.stall');
    const speaker=stall.locator('.stall-audio');
    const quote=stall.locator('.stall-quote');
    const initial=orderAt(lang,number);
    if(number===0)await button(stall,'Start order').click();
    else await button(stall,'Another order').click();
    await expect(quote).toBeEmpty();
    await expect(button(stall,initial.firstLabel)).toBeDisabled();
    await listen(speaker,initial.opening);
    await button(stall,initial.firstLabel).click();
    await expect(stall.locator('h3')).toHaveText('One change');
    await expect(stall.locator('h3')).toBeFocused();
    await expect(quote).toBeEmpty();
    await button(stall,'Read message').press('Enter');
    const text=await quote.textContent();
    const order=[initial,orderAt(lang,number,true)].find(o=>o.update[0]===text);
    expect(order,text).toBeTruthy();
    await listen(speaker,text,'Listen slowly');
    await button(stall,order.label).click();
    await expect(stall.locator('h3')).toHaveText('At the counter');
    await expect(stall.locator('h3')).toBeFocused();
    await expect(stall.locator('.stall-bag')).toContainText(order.label);
    await expect(stall.locator('.stall-answer')).toHaveCount(0);
    await button(stall,'Show an example').click();
    await expect(stall.locator('.stall-answer>strong')).toHaveText(order.request);
    await listen(stall.locator('.stall-answer'),order.request);
    return order;
}

export async function hearPair(page,lang,listen) {
    const box=page.locator('.stall-notes');
    const entry=stalls[lang];
    const words=[...entry.pair,entry.transfer];
    for (const [n,[word]] of words.entries()){
        const row=box.locator('.stall-word').nth(n);
        await listen(row,word);
        await button(row,word).press('Enter');
        const panel=page.getByRole('dialog');
        await expect(panel.locator('.sound-heading strong')).toHaveText(word);
        await listen(panel,word,'Slowly');
        await page.keyboard.press('Escape');
    }
}
