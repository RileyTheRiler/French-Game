import {test, expect} from '@playwright/test';

const sample={clientX:195,clientY:226,bubbles:true};
const atRest={...sample,pointerType:'mouse',movementX:0,movementY:0};

async function openWords(page) {
    await page.clock.install();
    await page.goto('/sounds');
    const word=page.locator('button[data-pronounce="Les"]');
    await expect(word).toBeVisible();
    await word.scrollIntoViewIfNeeded();
    return {word,panel:page.getByRole('dialog',{name:'Pronunciation of Les'})};
}

test.describe('touch-only input',()=>{
    test.use({hasTouch:true,viewport:{width:390,height:844}});
    test('an emulated mouse move over a new word cannot open the guide on a phone',async({page})=>{
        const {word,panel}=await openWords(page);
        expect(await page.evaluate(()=>matchMedia('(any-hover: none)').matches)).toBe(true);
        // WebKit can send this mouse event after a tap has changed the screen.
        // A new page may have mounted after the original pointerup.
        await word.dispatchEvent('pointermove',atRest);
        await page.clock.fastForward(500);
        await expect(panel).toHaveCount(0,{timeout:500});
        await word.tap();
        await expect(panel).toContainText('/lez/');
        await panel.getByRole('button',{name:'Close pronunciation'}).tap();
        await expect(panel).toHaveCount(0);
    });

    test('only an intentional tap can select letters under the last touch',async({page})=>{
        const {word,panel}=await openWords(page);
        await word.tap();
        const part=panel.locator('.pair').first();
        await part.dispatchEvent('pointermove',atRest);
        await expect(part).toHaveAttribute('data-active','false',{timeout:500});
        await part.tap();
        await expect(part).toHaveAttribute('aria-pressed','true');
        await expect(part).toHaveAttribute('data-active','true');
    });
});

test('a mouse and a touchscreen can alternate without opening a word at the last tap',async({page})=>{
    const {word,panel}=await openWords(page);
    expect(await page.evaluate(()=>matchMedia('(any-hover: hover)').matches)).toBe(true);
    await page.locator('main').dispatchEvent('pointerup',{...sample,pointerType:'touch'});
    await word.dispatchEvent('pointermove',atRest);
    await page.clock.fastForward(500);
    await expect(panel).toHaveCount(0,{timeout:500});
    await word.dispatchEvent('pointermove',{...atRest,clientX:198,movementX:3});
    await page.clock.fastForward(500);
    await expect(panel).toContainText('/lez/');
    await page.keyboard.press('Escape');
    await expect(panel).toHaveCount(0);
    await word.press('Enter');
    await expect(panel).toContainText('/lez/');
});
