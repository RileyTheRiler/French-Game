import { expect, test } from '@playwright/test';
import { orderAt, stalls } from '../src/learning/data/orders';
import { recordingCheck } from '../scripts/recording-check.mjs';
import { audit, start } from './recordedExamples';
import { enlargeText } from './reading';
import { button, getProfile } from './helpers';
import { hearPair, pickOrder } from './order';

test.use({viewport:{width:360,height:740},hasTouch:true,reducedMotion:'reduce'});
test.afterEach(async({page})=>{
    expect(await page.pageErrors()).toEqual([]);
    const errors=(await page.consoleMessages()).filter(m=>m.type()==='error').map(m=>m.text());
    expect(errors).toEqual([]);
});
for(const lang of ['fr','es']) {
    test(lang+' · hear both messages, ask at the stall and compare the vowels',async({page})=>{
        await start(page,lang,'/sounds','.stall');
        const before=await getProfile(page,lang);
        const listen=await recordingCheck(page,lang);
        await pickOrder(page,lang,listen);
        await hearPair(page,lang,listen);
        await audit(page);
        await pickOrder(page,lang,listen,1);
        expect(await getProfile(page,lang)).toEqual(before);
        await button(page,'Close order').press('Space');
        await expect(page.locator('.stall h3')).toHaveCount(0);
    });

    test(lang+' · recover from a near miss, play without audio and change language',async({page})=>{
        await start(page,lang,'/sounds','.stall');
        const stall=page.locator('.stall');
        const first=orderAt(lang,0);
        await page.setViewportSize({width:320,height:704});
        await enlargeText(page);
        await button(stall,'Start order').press('Enter');
        await button(stall,'Read message').press('Space');
        await expect(stall.locator('.stall-quote')).toHaveText(first.opening);
        await button(stall,stalls[lang].items[1].labels[0]).tap();
        await expect(stall.getByRole('status')).toContainText(stalls[lang].object);
        await button(stall,first.item.labels[1]).tap();
        await expect(stall.getByRole('status')).toContainText(stalls[lang].detail);
        await audit(page);
        await button(stall,first.firstLabel).press('Enter');
        await stall.locator('summary').first().tap();
        await expect(stall.locator('.stall-repeat')).toContainText(first.opening);
        await expect(stall.locator('.stall-quote')).toHaveCount(1);
        await expect(stall.locator('.stall-choices button')).toHaveCount(4);
        await button(stall,'Read message').tap();
        const text=await stall.locator('.stall-quote').textContent();
        const order=text===first.update[0]?first:orderAt(lang,0,true);
        await button(stall,order.label).tap();
        await button(stall,'Show an example').tap();
        await expect(stall.locator('.stall-answer>strong')).toHaveText(order.request);
        await audit(page);
        expect(await page.evaluate(()=>window.played)).toEqual([]);
        await page.getByLabel('Learning language').selectOption(lang==='fr'?'es':'fr');
        await expect(button(stall,'Start order')).toBeVisible();
        await expect(stall.locator('.stall-answer')).toHaveCount(0);
    });
}

test('keep the whole changed request in view, including the comma after Finalement',async({page})=>{
    await page.setViewportSize({width:320,height:720});
    await start(page,'fr','/sounds','.stall');
    await enlargeText(page);
    const stall=page.locator('.stall');
    const select=name=>button(stall,name).press('Enter');
    for(const change of [false,true]){
        // Force each possible update after mounting the rest of the page.
        await page.evaluate(swap=>{Math.random=()=>swap ? 0.1 : 0.9;},change);
        await select('Start order');
        const current=orderAt('fr',0,change);
        await select('Read message');
        await select(current.firstLabel);
        await select('Read message');
        const line=stall.locator('.stall-quote');
        await expect(line).toHaveText(current.update[0]);
        await page.evaluate(()=>document.fonts.ready);
        expect(await line.evaluate(el=>el.scrollWidth-el.clientWidth)).toBeLessThanOrEqual(1);
        await select(current.label);
        await expect(stall.locator('.stall-bag')).toContainText(current.label);
        await select('Close order');
    }
});
