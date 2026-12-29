import { test, expect } from '@playwright/test';
import { recordingCheck } from '../scripts/recording-check.mjs';

// Leave time for layout and the browser's pointer boundary events, even if
// the mouse has not moved since the last click.
const settle=page=>page.evaluate(()=>new Promise(resolve=>
    requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve(true))))
));
const button=(el,name)=>el.getByRole('button',{name,exact:true});

async function openBear(page) {
    await page.setViewportSize({width:375,height:810});
    await page.goto('/grow');
    await page.locator('.kite-about summary').click();
    await button(page,'18 to 30 months').click();
    await button(page,'Reports for teddy bear').click();
    await button(page,'Try a phrase').click();
    await button(page,'Show an example').click();
    await page.evaluate(()=>document.fonts.ready);
    await page.locator('.phrase-text [data-pronounce="Regarde"]').click();
    const panel=page.getByRole('dialog',{name:'Pronunciation of Regarde'});
    await panel.locator('.pair').first().waitFor();
    await settle(page);
    return panel;
}

test('a longer tip leaves the first R of Regarde under the pointer',async({page})=>{
    const panel=await openBear(page);
    const first=panel.locator('.pair').first();
    const start=await first.boundingBox();
    await first.hover();
    await settle(page);
    const finish=await first.boundingBox();
    expect(Math.abs(finish.y-start.y),'a tip moved the letters').toBeLessThan(1);
    expect(Math.abs(finish.x-start.x)).toBeLessThan(1);
    await expect(panel.locator('.sound-comparisons button').first()).toHaveText('bonjour');
    await expect(panel.locator('.sound-tip')).toContainText('/ʁ/');
    await panel.locator('.pair').last().hover();
    await expect(panel.locator('.sound-comparisons button').first()).toHaveText('chaise');
    await expect(panel.locator('.sound-tip')).toContainText('silent');
});

test('a chosen group keeps its recording when the mouse crosses a different letter',async({page})=>{
    const panel=await openBear(page);
    const listen=await recordingCheck(page,'fr');
    const first=panel.locator('.pair').first(),last=panel.locator('.pair').last();
    await first.click();
    await settle(page);
    await last.hover();
    await expect(first).toHaveAttribute('aria-pressed','true');
    await expect(panel.locator('.sound-comparisons button').first()).toHaveText('bonjour');
    await listen(panel,'bonjour','bonjour');
    await last.click();
    await expect(first).toHaveAttribute('aria-pressed','false');
    await expect(last).toHaveAttribute('aria-pressed','true');
    await listen(panel,'chaise','chaise');
    await last.click();
    await expect(last).toHaveAttribute('aria-pressed','false');
    await first.hover();
    await expect(panel.locator('.sound-tip')).toContainText('/ʁ/');
});

test('Spanish keyboard selection stays on the chosen group until changed or cleared',async({page})=>{
    await page.goto('/sounds');
    await page.getByLabel('Learning language').selectOption('es');
    const lookup=page.locator('.ll-lookup');
    const text=lookup.getByRole('textbox');
    await text.fill('pelota');
    await text.press('Enter');
    await expect(lookup.locator('.sound-heading strong')).toHaveText('pelota');
    const tiles=lookup.locator('.pair');
    const first=tiles.first(),second=tiles.nth(1);
    await first.focus();
    await expect(lookup.locator('.sound-tip')).toContainText('/p/');
    await first.press('Enter');
    await page.keyboard.press('Tab');
    await expect(second).toBeFocused();
    await expect(first).toHaveAttribute('aria-pressed','true');
    await expect(lookup.locator('.sound-tip')).toContainText('/p/');
    await second.press('Space');
    await expect(lookup.locator('.sound-tip')).toContainText('/e/');
    await second.press('Space');
    await expect(lookup.locator('.pair[aria-pressed=true]')).toHaveCount(0);
    await first.hover();
    await expect(lookup.locator('.sound-tip')).toContainText('/p/');
});
