import { test, expect } from '@playwright/test';
import { audit, hear, start } from './recordedExamples';
import { button, getProfile } from './helpers';
import { initialProfile, place, recordScene } from '../src/learning/model';
import { lineFor, moves } from '../src/learning/growth/moves';

async function openPark(page,lang) {
    let profile=place(initialProfile(),'C2',[]);
    for(let i=0;i<4;i++) profile=recordScene(profile,'coach',i,true);
    await page.addInitScript(({lang,profile})=>{
        localStorage.setItem('lingolift.v1.'+lang,JSON.stringify(profile));
    },{lang,profile});
    await start(page,lang,'/grow/moves','.mp-panel');
    return profile;
}

for(const lang of ['fr','es']) {
    test.describe('Moving through town · '+lang,()=>{
        test.use({viewport:lang==='fr'?{width:1280,height:850}:{width:320,height:710},reducedMotion:'reduce'});
        test('play all 21 actions and hear the individual language models',async({page})=>{
            test.setTimeout(110000);
            const errors=[];
            page.on('pageerror',e=>errors.push(e.message));
            const before=await openPark(page,lang);
            await expect(page.locator('#move option')).toHaveCount(moves.length);
            await audit(page);
            for (const move of moves) {
                await page.getByLabel(/^(Earlier|Current) move$/).selectOption(move.id);
                const scene=page.locator('.mp-park');
                await expect(scene).toHaveAttribute('data-move',move.id);
                const [text,meaning]=lineFor(move.id,lang);
                await expect(page.locator('.mp-utterance')).toHaveText(text);
                await expect(page.locator('.mp-line')).toContainText(meaning);
                await hear(page,page.locator('.mp-line'));
                await expect(scene).toHaveAttribute('data-run','1');
                expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(page.viewportSize().width);
                if (move.id==='plans') await expect(scene.locator('.bike')).toHaveCount(2);
                if (move.id==='hello') {
                    await page.locator('.mp-utterance [data-pronounce]').first().click();
                    await expect(page.getByRole('dialog').locator('.pair').first()).toBeVisible();
                    await page.keyboard.press('Escape');
                }
            }
            await page.locator('#move').selectOption('more');
            await button(page,'Back to now').click();
            await expect(page.locator('#move')).toHaveValue('closing');
            await button(page,'Guide a new group').press('Enter');
            await expect(page.locator('.mp-park')).toHaveAttribute('data-run','1');
            expect(await getProfile(page,lang)).toEqual(before);
            expect(errors).toEqual([]);
        });
        test('an unscored listening game accepts a correction and a new prompt',async({page})=>{
            const before=await openPark(page,lang);
            await button(page,'Listen and choose').click();
            await hear(page,page.locator('.mp-game'));
            await button(page,'Read instead').click();
            const script=await page.locator('.mp-utterance').textContent();
            const target=moves.find(m=>lineFor(m.id,lang)[0]===script);
            const correct=lineFor(target.id,lang)[1];
            const options=page.locator('.ll-choice span');
            const wrong=(await options.allTextContents()).find(text=>text!==correct);
            await button(page,wrong).click();
            await expect(page.getByRole('alert')).toContainText('Listen again');
            await button(page,correct).click();
            await expect(page.locator('.mp-park')).toHaveAttribute('data-move',target.id);
            await audit(page);
            await button(page,'Another line').click();
            await button(page,'Read instead').click();
            await expect(page.locator('.mp-utterance')).not.toHaveText(script);
            await button(page,'Back to moves').click();
            await expect(page.locator('#move')).toHaveValue('closing');
            expect(await getProfile(page,lang)).toEqual(before);
        });
    });
}

test('a baby has one action, then a different language opens its own park',async({page})=>{
    await page.goto('/grow');
    await page.getByRole('link',{name:'Play in the park'}).click();
    await expect(page.locator('#move option')).toHaveCount(1);
    await expect(button(page,'Listen and choose')).toHaveCount(0);
    await expect(page.locator('.mp-line')).toContainText('Your family says');
    await button(page,'Reach for a toy').click();
    await expect(page.locator('.mp-park')).toHaveAttribute('data-run','1');
    await page.getByLabel('Learning language').selectOption('es');
    await expect(page.locator('.mp-park')).toHaveAttribute('data-run','0');
    await expect(page.locator('.mp-utterance')).toHaveText('¿Ves la pelota?');
    expect(await getProfile(page,'fr')).toBeNull();
    expect(await getProfile(page,'es')).toBeNull();
});
