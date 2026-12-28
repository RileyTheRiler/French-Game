import { test, expect } from '@playwright/test';
import { button, getProfile } from './helpers';
import { audit, hear, start } from './recordedExamples';
import { initialProfile, place, recordScene } from '../src/learning/model';
import { growthScene } from '../src/learning/growth/content';

async function atTurn(page,lang,id,turn) {
    let profile=place(initialProfile(),'A1',[]);
    for (const scene of ['hello','more','my-turn','where']) {
        for(let i=0;i<(scene===id?turn:4);i++) profile=recordScene(profile,scene,i,true);
        if(scene===id) break;
    }
    await page.addInitScript(({lang,profile})=>{
        const key='lingolift.v1.'+lang;
        if(!localStorage.getItem(key)) localStorage.setItem(key,JSON.stringify(profile));
    },{lang,profile});
    await start(page,lang,'/grow/'+id,'.kite-turn');
    return profile;
}

test.describe('A story can accept more than one wording',()=>{
    test.use({viewport:{width:320,height:724},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
    for(const lang of ['fr','es']) {
        test(lang+' · compare an accepted wording by ear and revisit the examples privately',async({page})=>{
            const before=await atTurn(page,lang,'my-turn',2);
            const {turns}=growthScene(lang,'my-turn');
            await button(page,'Type instead').tap();
            const typed=lang==='fr'?'MOI, je veux le ballon!!!':'YO quiero la pelota!!!';
            await page.locator('#response').fill(typed);
            await button(page,'Check').tap();
            const success=page.locator('.kite-success');
            const chosen=success.locator('.kite-matched');
            await expect(chosen.locator('.kite-example>p').first()).toHaveText(turns[2].also[0]);
            await expect(success.locator('.kite-example').nth(1)).toContainText(turns[2].answer);
            await expect(success.locator('.kite-difference')).toHaveText(turns[2].wordings[0].note);
            await expect(success).not.toContainText('!!!');
            await hear(page,chosen,true);
            await hear(page,success.locator('.kite-example').nth(1));
            const pron=chosen.locator('[data-pronounce]').first();
            await pron.tap();
            await expect(page.getByRole('dialog').locator('.pair').first()).toBeVisible();
            await page.keyboard.press('Escape');
            await expect(pron).toBeFocused();
            await audit(page);
            await button(page,'Next turn').tap();
            await expect(page.locator('.kite-matched')).toHaveCount(0);
            await page.locator('#response').fill(turns[3].answer);
            await button(page,'Check').tap();
            await expect(success.locator('.kite-matched')).toHaveCount(0);
            await expect(success.locator('.kite-wording')).toHaveCount(0);
            const other=button(success,'Another way to say it');
            await other.tap();
            await expect(other).toHaveAttribute('aria-expanded','true');
            await expect(success.locator('.kite-wording')).toContainText(turns[3].also[0]);
            await hear(page,success.locator('.kite-wording'));
            await audit(page);
            await other.tap();
            await expect(success.locator('.kite-wording')).toHaveCount(0);
            const after=recordScene(recordScene(before,'my-turn',2,true),'my-turn',3,true);
            expect(await getProfile(page,lang)).toEqual(after);
            await page.reload();
            await page.getByRole('link',{name:'Growth journal',exact:true}).click();
            const entry=page.locator('.kite-entry').filter({has:page.getByRole('heading',{name:'My turn'})});
            await entry.locator('.kite-review summary').tap();
            await button(entry,'Another way to say it').first().tap();
            await expect(entry.locator('.kite-wording')).toContainText(turns[2].also[0]);
            await expect(entry).not.toContainText('Your wording');
            await hear(page,entry.locator('.kite-wording'),true);
            await audit(page);
            await page.getByLabel('Learning language').selectOption(lang==='fr'?'es':'fr');
            await expect(page.locator('.kite-reports')).toHaveCount(1);
            await expect(page.locator('.kite-wording')).toHaveCount(0);
            expect(await getProfile(page,lang)).toEqual(after);
            expect(await getProfile(page,lang==='fr'?'es':'fr')).toBeNull();
            expect(await page.pageErrors()).toEqual([]);
        });
    }
});

test('Spanish · correct an accent, compare three locations and use the keyboard',async({page})=>{
    const before=await atTurn(page,'es','where',3);
    await page.locator('#response').fill('Esta bajo la banca.');
    await page.keyboard.press('Enter');
    await expect(page.getByRole('alert')).toContainText('accent');
    await expect(page.locator('.kite-compare')).toHaveCount(0);
    await page.locator('#response').fill('Está bajo la banca');
    await page.keyboard.press('Enter');
    const card=page.locator('.kite-success');
    await expect(card.locator('.kite-matched')).toContainText('Está bajo la banca.');
    await expect(card).toContainText('Está debajo de la banca.');
    await button(card,'Another way to say it').press('Enter');
    await expect(card.locator('.kite-compare')).toContainText('El gato está debajo de la banca.');
    await expect(card.locator('.kite-compare .kite-wording')).toHaveCount(1);
    await card.locator('[data-pronounce="bajo"]').press('Enter');
    await expect(page.getByRole('dialog').locator('.sound-heading')).toContainText('bajo');
    await page.keyboard.press('Escape');
    await audit(page);
    expect(await getProfile(page,'es')).toEqual(recordScene(before,'where',3,true,true));
    expect(await page.pageErrors()).toEqual([]);
});

test('a later start can visit a first request without being awarded the same age again',async({page})=>{
    const placed=place(initialProfile(),'C2',[]);
    let before=placed;
    for(let i=0;i<3;i++) before=recordScene(before,'hello',i,true);
    await page.addInitScript(saved=>localStorage.setItem('lingolift.v1.fr',JSON.stringify(saved)),before);
    await start(page,'fr','/grow/hello','.kite-turn');
    await page.locator('#response').fill("De l'eau");
    await button(page,'Check').click();
    await expect(page.locator('.kite-after')).not.toContainText('New stage');
    await expect(page.locator('.kite-after a')).toContainText('Two words together');
    await page.locator('.kite-after a').click();
    await expect(page.locator('h1')).toHaveText('Two words together');
    expect(await getProfile(page,'fr')).toEqual(recordScene(before,'hello',3,true));
    await expect(page.locator('.kite-links')).toContainText('earlier chapter');
    expect(await page.pageErrors()).toEqual([]);
});
