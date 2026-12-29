import { test, expect } from '@playwright/test';
import { renderSheets } from '../scripts/partner-review.mjs';

test('a printed or offline role sheet keeps first and final choices separate without sending data',async({page,context})=>{
    test.setTimeout(60_000);
    const requests=[];
    page.on('request',r=>{if(!r.url().startsWith('data:')) requests.push(r.url());});
    await context.setOffline(true);
    const sheets=await renderSheets();
    expect(sheets).toHaveLength(32);
    for(const {html,sheet} of sheets.filter(({sheet})=>['Sun A','Moon W'].includes(sheet.id))) {
        await page.setViewportSize({width:320,height:700});
        await page.setContent(html);
        await page.evaluate(()=>document.fonts.ready);
        await expect(page.locator('h1')).toHaveText(sheet.title);
        expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
        expect(await page.locator('input:checked,script,form[action]').count()).toBe(0);
        const forms=page.getByRole('form');
        const a=forms.first(),b=forms.last();
        await a.getByRole('radio',{name:'First · Unsure'}).check();
        await a.getByRole('radio',{name:'Final · On the table'}).check();
        await a.getByRole('checkbox').check();
        await b.getByRole('radio',{name:'First · Behind the suitcase'}).check();
        await expect(page.locator('input:checked')).toHaveCount(4);
        await a.getByRole('button').click();
        await expect(b.locator('input:checked')).toHaveCount(1);
        await expect(a.locator('input:checked')).toHaveCount(0);
        await page.locator('summary').first().press('Enter');
        await expect(page.locator('details[open]')).toHaveCount(1);
        await page.setViewportSize({width:794,height:1123});
        await page.emulateMedia({media:'print'});
        await expect(page.locator('summary').first()).toBeHidden();
        expect(await page.evaluate(()=>document.querySelector('main').scrollHeight)).toBeLessThanOrEqual(1123);
        await page.emulateMedia({media:'screen'});
    }
    expect(requests).toEqual([]);
    expect(await page.pageErrors()).toEqual([]);
});
