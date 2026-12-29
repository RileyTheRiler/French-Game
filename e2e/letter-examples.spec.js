import { expect, test } from '@playwright/test';
import { recordingCheck } from '../scripts/recording-check.mjs';
import { patternSets } from '../src/pronunciation/spellingPatterns';
import { compareNumbers } from './number-sounds';
import { compareX } from './compare-x';
import { start, audit } from './recordedExamples';
import { enlargeText } from './reading';

const profile=page=>page.evaluate(()=>['fr','es'].map(lang=>localStorage.getItem('lingolift.v1.'+lang)));
for (const lang of ['fr','es']) {
    test(lang+' · compare how x changes, keep the profile and return focus',async({page})=>{
        await page.setViewportSize({width:375,height:810});
        await start(page,lang,'/sounds','.ll-spelling-prompt');
        const before=await profile(page);
        await compareX(page,lang,await recordingCheck(page,lang));
        await expect(page.locator('.ll-spelling-prompt [data-pronounce]')).toBeFocused();
        await expect(page.getByRole('dialog')).toHaveCount(0);
        expect(await profile(page)).toEqual(before);
    });

    test(lang+' · opening a comparison reveals the last word without another scroll',async({page})=>{
        await page.setViewportSize({width:390,height:844});
        await start(page,lang,'/sounds','.ll-spelling-prompt');
        await page.locator('.ll-spelling-prompt button').click();
        const dialog=page.getByRole('dialog');
        await dialog.locator('.pair').filter({has:page.getByText('x',{exact:true})}).click();
        const pattern=dialog.locator('.sound-pattern');
        const summary=pattern.locator('summary');
        await summary.click();
        await expect(pattern.getByRole('button').last()).toBeInViewport({ratio:.98});
        await expect(summary).toBeInViewport({ratio:.98});
        await expect(dialog.getByRole('button',{name:'Predict a sound'})).toBeInViewport({ratio:.98});
        await expect(dialog.locator('.pair[aria-pressed=true] b')).toHaveText('x');
    });

    test(lang+' · read and hear every spelling set in the lookup',async({page})=>{
        test.setTimeout(60000);
        await start(page,lang,'/sounds','.ll-lookup');
        const before=await profile(page);
        const lookup=page.locator('.ll-lookup');
        const text=lookup.getByRole('textbox');
        const listen=await recordingCheck(page,lang);
        for (const [letters,{words}] of Object.entries(patternSets[lang])) {
            await text.fill(words[0]);
            await text.press('Enter');
            await expect(lookup.locator('.sound-heading strong')).toHaveText(words[0]);
            const group=lookup.locator('.pair').filter({has:page.getByText(letters,{exact:true})}).first();
            await group.press('Enter');
            const detail=lookup.locator('.sound-pattern');
            const summary=detail.locator('summary');
            await expect(summary).toHaveText('Compare '+letters+' across words');
            const items=detail.getByRole('button');
            await expect(items).toHaveCount(0);
            await summary.press('Enter');
            await expect(items).toHaveCount(words.length);
            for (const [i,word] of words.entries()) {
                await expect(items.nth(i).locator('b')).toHaveText(new RegExp('^'+letters+'$','i'));
                await expect(items.nth(i)).toHaveAccessibleName(word);
                await listen(detail,word,word);
            }
            await expect(group).toHaveAttribute('aria-pressed','true');
            await group.press('Space');
            await expect(detail).toHaveCount(0);
        }
        expect(await profile(page)).toEqual(before);
    });

    test(lang+' · large text leaves the comparisons inside the word panel',async({page})=>{
        await page.setViewportSize({width:320,height:680});
        await start(page,lang,'/sounds','.ll-spelling-prompt');
        await enlargeText(page);
        await page.locator('.ll-spelling-prompt button').press('Enter');
        const dialog=page.getByRole('dialog');
        const tiles=dialog.locator('.pair');
        await tiles.filter({has:page.getByText('x',{exact:true})}).press('Enter');
        const pattern=dialog.locator('.sound-pattern');
        const summary=pattern.locator('summary');
        await summary.press('Space');
        await page.keyboard.press('Tab');
        await expect(pattern.getByRole('button').first()).toBeFocused();
        await pattern.getByRole('button').last().focus();
        await expect(pattern.getByRole('button').last()).toBeInViewport();
        const overflow=await dialog.evaluate(el=>[el,...el.querySelectorAll('.sound-pattern,summary,.sound-pattern button,.sound-pattern span')].
            filter(x=>x.clientWidth&&x.scrollWidth>x.clientWidth+1).map(x=>x.innerText));
        expect(overflow).toEqual([]);
        await audit(page);
        await tiles.first().press('Space');
        await expect(dialog.locator('.sound-pattern[open]')).toHaveCount(0);
        await page.keyboard.press('Escape');
        await expect(page.locator('.ll-spelling-prompt button')).toBeFocused();
    });
}

test('compare the x in six and dix under keyboard control and hear every example',async({page})=>{
    test.setTimeout(60_000);
    await page.setViewportSize({width:330,height:680});
    await start(page,'fr','/sounds','.ll-lookup');
    await enlargeText(page,'.ll-lookup');
    const before=await profile(page);
    await compareNumbers(page,{
        press:b=>b.press('Enter'),
        listen:await recordingCheck(page,'fr'),
        check:()=>audit(page)
    });
    expect(await profile(page)).toEqual(before);
    await expect(page.locator('.ll-lookup .sound-pattern summary')).toHaveText('Compare x across words');
    await page.locator('.ll-lookup .pair').first().press('Enter');
    await expect(page.locator('.sound-number')).toHaveCount(0);
    expect(await page.pageErrors()).toEqual([]);
});
