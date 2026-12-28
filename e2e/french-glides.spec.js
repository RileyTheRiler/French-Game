import { test, expect } from '@playwright/test';
import { audit, hear, start } from './recordedExamples';
import { button, getProfile } from './helpers';
import { frenchEndings } from '../src/learning/data/frenchEndings';

test('hear each ending, inspect the letters and replay a sentence without changing progress',async({page})=>{
    test.setTimeout(90000);
    await start(page,'fr','/sounds','.ll-endings');
    const before=await getProfile(page,'fr');
    const game=page.locator('.ll-endings');
    const first=game.getByRole('group',{name:'Word 1'});
    const second=game.getByRole('group',{name:'Word 2'});
    const choices=['Same','Different','Different','Same','Same','Different'];
    for (const [i,pair] of frenchEndings.entries()) {
        await expect(game.locator('.ll-kicker')).toContainText('Pair '+(i+1)+' of 6');
        await expect(game.locator('[data-pronounce]')).toHaveCount(0);
        const choice=button(game,choices[i]);
        await expect(choice).toBeDisabled();
        await hear(page,first);
        await expect(choice).toBeDisabled();
        await hear(page,second);
        await expect(choice).toBeEnabled();
        await choice.press('Enter');
        await expect(game.locator('.ending-result')).toBeFocused();
        await expect(game.locator('.ending-result')).toContainText('Yes.');
        await expect(game.locator('.ending-duo [data-pronounce]')).toHaveText(pair.words.map(([w])=>w));
        const word=first.locator('[data-pronounce]');
        if (i===0) {
            await word.hover();
            await expect(page.getByRole('dialog')).toBeVisible();
        }
        await word.press('Enter');
        const panel=page.getByRole('dialog');
        await expect(panel.locator('.pair:not(.quiet)').last().locator('b')).toHaveText(['il','ll','l','il','ill','ll'][i]);
        await expect(panel.locator('.pair:not(.quiet)').last().locator('.ipa')).toHaveText(['j','j','l','j','j','l'].map(s=>'/'+s+'/')[i]);
        await page.keyboard.press('Escape');
        await expect(panel).toBeHidden();
        await game.locator('summary').press('Enter');
        for (const [n,[line]] of pair.lines.entries()){
            const example=game.locator('.ending-context>div').nth(n);
            await expect(example.locator('p').first()).toHaveText(line);
            await hear(page,example);
        }
        if(i===3) await audit(page);
        await button(game,i===5?'Play again':'Next pair').press('Space');
        await expect(game.getByRole('heading')).toBeFocused();
    }
    await expect(game.locator('.ll-kicker')).toContainText('Pair 1 of 6');
    await expect(button(game,'Same')).toBeDisabled();
    expect(await getProfile(page,'fr')).toEqual(before);
    expect(await page.pageErrors()).toEqual([]);
});

test('retry a sound, compare a missed ending and leave the French exercise on a language switch',async({page})=>{
    await start(page,'fr','/sounds','.ll-endings');
    const game=page.locator('.ll-endings');
    await hear(page,game.getByRole('group',{name:'Word 2'}));
    await hear(page,game.getByRole('group',{name:'Word 2'}));
    await expect(button(game,'Different')).toBeDisabled();
    await hear(page,game.getByRole('group',{name:'Word 1'}));
    await button(game,'Different').click();
    await expect(game.locator('.ending-result')).toContainText('Listen again. Both end in /j/.');
    await hear(page,game.getByRole('group',{name:'Word 1'}));
    await page.getByLabel('Learning language').selectOption('es');
    await expect(game).toHaveCount(0);
    await expect(page.locator('.ll-river')).toBeVisible();
    await page.getByLabel('Learning language').selectOption('fr');
    await expect(button(game,'Same')).toBeDisabled();
    await expect(game.locator('[data-pronounce]')).toHaveCount(0);
    expect(await page.pageErrors()).toEqual([]);
});

test.describe('silent comparison',()=>{
    test.use({viewport:{width:320,height:710},hasTouch:true,reducedMotion:'reduce'});
    test('open the spelling even if the device has no voice or usable audio',async({page})=>{
        await page.addInitScript(()=>{ window.Audio=class { constructor(){ throw Error('Playback blocked'); } }; });
        await start(page,'fr','/sounds','.ll-endings');
        const game=page.locator('.ll-endings');
        const before=await getProfile(page,'fr');
        await button(game,'Listen').first().tap();
        await expect(game.getByRole('status')).toContainText('Audio unavailable');
        await expect(button(game,'Same')).toBeDisabled();
        await button(game,'Show words').tap();
        await expect(game.locator('.ending-result')).toContainText('Both end in /j/.');
        await expect(game.locator('.ending-result')).not.toContainText('Yes.');
        await game.locator('[data-pronounce=bouteille]').tap();
        const dialog=page.getByRole('dialog');
        await expect(dialog.locator('.pair b')).toHaveText(['b','ou','t','e','ill','e']);
        await page.keyboard.press('Escape');
        await button(game,'Next pair').tap();
        await expect(game.getByRole('status')).toHaveCount(0);
        await button(game,'Show words').tap();
        await expect(game.locator('.ending-sound .ipa')).toHaveText(['/j/','/l/']);
        await audit(page);
        expect(await getProfile(page,'fr')).toEqual(before);
        expect(await page.pageErrors()).toEqual([]);
    });
});
