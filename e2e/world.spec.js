import { test, expect } from '@playwright/test';

const button = (page, name) => page.getByRole('button', { name, exact:true });
const saved = (page, lang='fr') => page.evaluate(l => JSON.parse(localStorage.getItem('lingolift.v1.'+l)),lang);
const language = (page, lang) => page.getByLabel('Learning language').selectOption(lang);
async function placeAtB1(page) {
    await page.goto('/check-in');
    await page.getByRole('button', {name:/B1/}).click();
    for (const correct of ['It was postponed.', 'Désolé, j’ai déjà prévu autre chose.', 'aiderait']) {
        await page.locator('.ll-choice').filter({hasText:correct}).click();
    }
    await page.getByLabel('Your answer in French').fill('leur');
    await button(page,'Check').click();
    await expect(page.getByRole('heading',{name:/4 of 4 correct/})).toBeVisible();
    await button(page,'Use this starting point').click();
}

test('A baby grows by finding distinct objects, can go outside and return home',async ({page})=>{
    await page.goto('/');
    for (const word of ['ball','milk','teddy bear','book','apple']) {
        await button(page,word).click();
        if (word!=='apple') await button(page,'Next').click();
    }
    await expect(page.getByRole('heading',{name:'Toddler',exact:true})).toBeVisible();
    expect((await saved(page)).position).toBe(0);
    await expect(page.locator('.ll-crawler')).toHaveAttribute('data-stage','1');
    await button(page,'Go outside').click();
    await expect(page.getByRole('heading',{name:'The bakery'})).toBeVisible();
    expect((await saved(page)).highest).toBe(1);
    await page.reload();
    await expect(page.getByRole('heading',{name:'The bakery'})).toBeVisible();
    await expect(button(page,'End of accessible street')).toBeDisabled();
    await page.keyboard.press('ArrowLeft');
    await expect(page.getByRole('heading',{name:'The playroom'})).toBeVisible();
});

test('a B1 check unlocks a bike, keyboard routes, saved luggage and a delivery',async ({page})=>{
    await placeAtB1(page);
    await expect(page.getByRole('heading',{name:'Teen',exact:true})).toBeVisible();
    await expect(page.locator('.vehicle.bike')).toBeVisible();
    await button(page,'Get off').click();
    await expect(page.locator('.vehicle')).toHaveCount(0);
    await button(page,'Cycle').click();
    await button(page,'Pick up').click();
    await page.keyboard.press('ArrowLeft');
    await expect(page.getByRole('heading',{name:'The market'})).toBeVisible();
    await page.reload();
    await button(page,'Hand it over').click();
    await expect(page.getByText('Delivery complete')).toBeVisible();
    expect((await saved(page)).journeys).toEqual({ticket:true});
    await page.getByLabel('Cycle to').selectOption('1');
    await expect(page.getByRole('heading',{name:'The bakery'})).toBeVisible();
});

test('two languages keep separate placement, toys and saves on a phone',async ({page})=>{
    await page.setViewportSize({width:375,height:812});
    await placeAtB1(page);
    await language(page,'es');
    await expect(page.getByText('la pelota',{exact:true})).toBeVisible();
    await button(page,'ball').click();
    await page.reload();
    await expect(page.getByLabel('Learning language')).toHaveValue('es');
    await expect(page.getByText('la leche',{exact:true})).toBeVisible();
    expect((await saved(page,'es')).highest).toBe(0);
    await language(page,'fr');
    await expect(page.getByRole('heading',{name:'Teen',exact:true})).toBeVisible();
    expect((await saved(page)).placement.level).toBe('B1');
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
});

test('choosing the wrong object does not grant an unlock', async ({page})=>{
    await page.goto('/');
    await page.locator('.ll-toy:not([aria-label=ball])').first().click();
    await expect(page.getByRole('progressbar')).toHaveAttribute('aria-valuenow','0');
    expect((await saved(page)).records['first-ball'].misses).toBe(1);
    await button(page,'Next').click();
    await button(page,'milk').focus();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('progressbar')).toHaveAttribute('aria-valuenow','1');
});

test('a malformed save is preserved and temporary mode is visible',async ({page})=>{
    await page.addInitScript(()=>localStorage.setItem('lingolift.v1.fr','broken'));
    await page.goto('/');
    await expect(page.getByRole('alert')).toContainText('preserved');
    await button(page,'ball').click();
    expect(await page.evaluate(()=>localStorage.getItem('lingolift.v1.fr'))).toBe('broken');
});
