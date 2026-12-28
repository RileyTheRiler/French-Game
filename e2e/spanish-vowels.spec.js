import { test, expect } from '@playwright/test';
import { riverStops } from '../src/learning/data/spanishVowels';
import { button } from './helpers';
import { start, audit, hear } from './recordedExamples';

const profiles = page=>page.evaluate(()=>['fr','es'].map(lang=>localStorage.getItem('lingolift.v1.'+lang)));

test('follow the river trip on a narrow phone, compare each sound and check meaning',async({page})=>{
    await page.setViewportSize({width:320,height:714});
    await start(page,'es','/sounds','.ll-river');
    const before=await profiles(page);
    const trip=page.getByRole('region',{name:'A day by the river'});
    const dialog=page.getByRole('dialog');
    for (const {name,pair,lines,prompt} of riverStops) {
        const stop=button(trip,name);
        await stop.click();
        await expect(stop).toHaveAttribute('aria-pressed','true');
        await expect(trip.getByRole('heading',{name:prompt})).toBeVisible();
        await expect(trip.locator('.ll-subtle')).toHaveCount(0);
        for (const [i,{word,syllables}] of pair.entries()) {
            const group=trip.getByRole('group',{name:word,exact:true});
            const tile=group.locator('.ll-river-syllables');
            await expect(tile).toContainText(syllables);
            await hear(page,group);
            await tile.click();
            await expect(dialog.locator('.sound-heading strong')).toHaveText(word);
            const vowel=dialog.locator('.pair').filter({has:page.getByText(i?'i':'í',{exact:true})});
            await expect(vowel.locator('.ipa')).toHaveText(i?'/j/':'/i/');
            await vowel.click();
            await expect(dialog.locator('.sound-tip .ipa')).toHaveText(i?'/j/':'/i/');
            await button(dialog,'Close pronunciation').click();
        }
        for(const [spanish] of lines) {
            const line=trip.getByRole('group',{name:spanish,exact:true});
            await hear(page,line);
            const target=line.locator('[data-pronounce]').last();
            await target.click();
            await expect(dialog.locator('.sound-heading strong')).toHaveText(await target.textContent());
            await page.keyboard.press('Escape');
        }
        await button(trip,'Check in English').click();
        await expect(trip.locator('.ll-subtle')).toHaveText(lines.map(([,meaning])=>meaning));
        await audit(page);
    }
    await button(trip,'Hide English').click();
    await expect(trip.locator('.ll-subtle')).toHaveCount(0);
    await page.getByLabel('Learning language').selectOption('fr');
    await expect(trip).toHaveCount(0);
    await page.getByLabel('Learning language').selectOption('es');
    await expect(button(trip,'Station')).toHaveAttribute('aria-pressed','true');
    expect(await profiles(page)).toEqual(before);
    expect(await page.pageErrors()).toEqual([]);
});

test('open a word by hover or keyboard, then move between words in the question',async({page})=>{
    await start(page,'es','/sounds','.ll-river');
    const trip=page.locator('.ll-river');
    await button(trip,'Town').click();
    const word=trip.locator('strong [data-pronounce="barrio"]');
    const dialog=page.getByRole('dialog');
    await word.hover();
    await expect(dialog.locator('.sound-heading .ipa')).toHaveText('/ˈbarjo/');
    await word.click();
    await page.keyboard.press('Escape');
    await expect(word).toBeFocused();
    const first=trip.locator('.ll-river-turn [data-pronounce]').first();
    await first.focus();
    await page.keyboard.press('End');
    const last=trip.locator('.ll-river-turn [data-pronounce="río"]');
    await expect(last).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(dialog.locator('.sound-heading .ipa')).toHaveText('/ˈrio/');
    await expect(dialog.locator('[data-stress] b')).toHaveText('í');
    await page.keyboard.press('Escape');
    await expect(last).toBeFocused();
    await audit(page);
});
