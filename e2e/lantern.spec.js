import { expect, test } from '@playwright/test';
import { button, cover, lantern } from './lantern';
import { start, audit } from './recordedExamples';
import { enlargeText } from './reading';
import { recordingCheck } from '../scripts/recording-check.mjs';
import { deliveries } from '../src/learning/lantern/plans';

test.use({viewport:{width:375,height:812},hasTouch:true,reducedMotion:'reduce'});
test.afterEach(async({page})=>{
    expect(await page.pageErrors()).toEqual([]);
    expect((await page.consoleMessages()).filter(m=>m.type()==='error').map(m=>m.text())).toEqual([]);
});
const visit=(page,lang='fr')=>start(page,lang,'/lantern-night','.ln-card');
const stored=page=>page.evaluate(()=>[...Object.values(localStorage),...Object.values(sessionStorage)].join('|'));
const tap=el=>el.tap();

for(const lang of ['fr','es']){
    for(const {id} of deliveries){
        test(lang+' · delivery '+id+' hides both plans, then plays both models and the word sounds',async({page})=>{
            await visit(page,lang);
            const before=await stored(page);
            const listen=await recordingCheck(page,lang);
            await lantern(page,lang,{code:id,repair:id!=='A',press:tap,listen});
            expect(await stored(page)).toBe(before);
        });
    }

    test(lang+' · reach the square through Practice and leave both answers on paper',async({page})=>{
        await start(page,lang,'/practice','.ll-mode[href="/lantern-night"]');
        await page.getByRole('link',{name:/Lantern Night/}).tap();
        const press=el=>el.press('Enter');
        const act=name=>press(button(page,name));
        const card=await cover(page,'A',press);
        await act('I’m Sam · My turn');
        await act('Set first answer aside');
        await act('I’ve heard Lina’s reply');
        await act('Keep this answer');
        await act('We’re together · Reveal');
        await expect(page.locator('.ln-text').filter({hasText:'Check your paper'})).toHaveCount(2);
        await act('Yes · Light the lanterns');
        await act('Clear notes and play again');
        const next=await cover(page,'',press);
        expect(next.target).not.toEqual(card.target);
        expect(next.change).not.toBe(card.change);
    });
}

test('an unfinished answer stays local and clears on exit, route, language, navigation or reload',async({page})=>{
    test.setTimeout(60_000);
    const tag='lantern_private_29';
    const requests=[];
    page.on('request',r=>{
        if(r.url().includes(tag)||r.postData()?.includes(tag))requests.push(r.url());
    });
    await visit(page);
    const act=name=>button(page,name).tap();
    const input=page.getByLabel(/Your first answer/);
    for(const exit of ['cancel','language','hide','route','reload']){
        await expect(page.locator('[data-stage]')).toHaveAttribute('data-stage','start');
        await cover(page,'',tap);
        await act('I’m Sam · My turn');
        await expect(input).toHaveValue('');
        await input.fill(tag);
        await act('End turn');
        await expect(page.locator('textarea')).toHaveCount(0);
        await expect(page.locator('body')).not.toContainText(tag);
        await act('Keep playing');
        await expect(input).toHaveValue(tag);
        await act('Set first answer aside');
        expect(await stored(page)).not.toContain(tag);
        if(exit==='cancel'){
            await act('End turn');
            await act('Clear and start over');
        }
        if(exit==='language')await page.getByLabel('Learning language').selectOption('es');
        if(exit==='hide')await page.evaluate(()=>window.dispatchEvent(new PageTransitionEvent('pagehide',{persisted:true})));
        if(exit==='route'){
            await page.locator('.ln-heading a').tap();
            await expect(page.locator('.ll-mode').first()).toBeVisible();
            await page.goBack();
        }
        if(exit==='reload')await page.reload();
        await expect(page.locator('[data-stage]')).toHaveAttribute('data-stage','start');
        await expect(page.locator('body')).not.toContainText(tag);
        expect(await stored(page)).not.toContain(tag);
    }
    expect(requests).toEqual([]);
});

test('the handoff and two corrections work at 200% with wider spacing and keyboard input',async({page})=>{
    test.setTimeout(90_000);
    await visit(page);
    await enlargeText(page,'.ln');
    await audit(page);
    await lantern(page,'fr',{code:'D',press:el=>el.press('Enter'),check:audit});
});

test('a literal note has no markup and a long second answer wraps at phone width',async({page})=>{
    await visit(page,'es');
    const act=name=>button(page,name).tap();
    await cover(page,'F',tap);
    await act('I’m Sam · My turn');
    const first='<strong>¿En el café?</strong>';
    await page.locator('textarea').fill(first);
    await act('Set first answer aside');
    await act('I’ve heard Lina’s reply');
    await page.locator('textarea').fill('a'.repeat(180));
    await act('Keep this answer');
    await act('We’re together · Reveal');
    await expect(page.locator('.ln-text')).toHaveText([first,'a'.repeat(180)]);
    await expect(page.locator('.ln-text strong')).toHaveCount(0);
    await audit(page);
});
