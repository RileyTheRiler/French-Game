import { test, expect } from '@playwright/test';

test('read French spelling without accidentally flipping a review card', async ({ page }) => {
    await page.goto('/study-session');
    const target = page.locator('h2 [data-pronounce]').first();
    await expect(target).toBeVisible();
    await target.hover();
    const panel = page.getByRole('dialog', { name: /Pronunciation of/i });
    await expect(panel).toBeVisible();
    await target.click();
    await expect(panel.locator('.pair').first()).toBeVisible();
    await panel.locator('.pair').first().focus();
    await page.keyboard.press('Escape');
    await expect(panel).toBeHidden();
    await expect(page.getByRole('button', { name: 'Reveal translation' })).toBeVisible();
    await target.focus();
    await page.keyboard.press('Enter');
    await expect(panel).toBeVisible();
});

test('French liaison uses the word in context and closes on Escape', async ({ page }) => {
    await page.goto('/sounds');
    const word = page.locator('[data-pronounce="Les"]');
    await word.hover();
    const guide = page.getByRole('dialog',{name:'Pronunciation of Les'});
    await expect(guide).toContainText('/lez/');
    await expect(guide).toContainText('Les amis');
    await expect(guide.locator('[data-liaison=true]')).toContainText('/z/');
    await word.click();
    await page.keyboard.press('Escape');
    await expect(word).toBeFocused();
    await expect(guide).toBeHidden();
});

test('inspect a Spanish answer on a phone, then choose it explicitly',async ({page})=>{
    await page.setViewportSize({width:360,height:760});
    await page.goto('/practice/talk');
    await page.getByLabel('Learning language').selectOption('es');
    const inspect=page.locator('[data-lens-control]');
    const answer=page.locator('.ll-choice').filter({hasText:'Dos bolillos, por favor.'});
    await inspect.click();
    await answer.locator('[data-pronounce="bolillos"]').click();
    const guide=page.getByRole('dialog',{name:'Pronunciation of bolillos'});
    await expect(guide).toContainText('/ʝ/');
    await expect(guide.locator('.pair[data-stress=true]')).toContainText('i');
    await expect(page.locator('.ll-feedback')).toHaveCount(0);
    await expect(guide).toBeInViewport();
    await guide.getByRole('button',{name:'Close pronunciation'}).click();
    await inspect.click();
    await answer.click();
    await expect(page.locator('.ll-feedback')).toHaveAttribute('data-result','correct');
});

test('lookup shows silent spellings, alternate words and malformed input',async ({page})=>{
    await page.goto('/sounds');
    const search=page.locator('#sound-search');
    await search.fill('chat');
    await search.press('Enter');
    await expect(page.locator('.ll-lookup .pair.quiet')).toContainText('silent');
    await search.fill('deux mots');
    await search.press('Enter');
    await expect(page.getByRole('alert')).toContainText('one word');
    await page.getByLabel('Learning language').selectOption('es');
    await search.fill('estoy');
    await search.press('Enter');
    await expect(page.locator('.ll-lookup .sound-heading')).toContainText('/esˈtoi/');
});

test('inspect a sentence with the keyboard, walk both ways and return focus',async({page})=>{
    const errors=[];
    page.on('pageerror',error=>errors.push(error.message));
    await page.goto('/story/A1');
    const first=page.locator('[data-pronounce="À"]').first();
    await first.focus();
    await page.keyboard.press('Enter');
    const dialog=page.getByRole('dialog');
    await expect(dialog).toHaveAccessibleName('Pronunciation of À');
    await expect(dialog.getByRole('button',{name:'Previous word'})).toBeDisabled();
    await page.keyboard.press('ArrowRight');
    await expect(dialog).toHaveAccessibleName('Pronunciation of la');
    await dialog.getByRole('button',{name:'Next word'}).click();
    await expect(dialog).toHaveAccessibleName('Pronunciation of boulangerie');
    await page.keyboard.press('ArrowLeft');
    await page.keyboard.press('Escape');
    await expect(page.locator('.ll-passage [data-pronounce="la"]').first()).toBeFocused();
    expect(errors).toEqual([]);
});

test('keyboard inspection of a response never submits it or loses focus',async({page})=>{
    await page.goto('/practice/talk');
    const answer=page.locator('.ll-choice').first();
    const words=answer.locator('[data-pronounce]');
    await expect(words.first()).toBeVisible();
    const [first,second]=await words.allTextContents();
    await page.locator('[data-lens-control]').click();
    await answer.focus();
    await page.keyboard.press('Enter');
    const dialog=page.getByRole('dialog');
    await expect(dialog).toHaveAccessibleName('Pronunciation of '+first);
    if(second){
        await page.keyboard.press('ArrowRight');
        await expect(dialog).toHaveAccessibleName('Pronunciation of '+second);
    }
    await page.keyboard.press('Escape');
    await expect(answer).toBeFocused();
    await expect(page.locator('.ll-feedback')).toHaveCount(0);
    await page.keyboard.press('Escape');
    await page.keyboard.press('Enter');
    await expect(page.locator('.ll-feedback')).toBeVisible();
});

test('the current street sign and the illustrated story support sound lookup',async({page})=>{
    await page.setViewportSize({width:390,height:810});
    await page.goto('/');
    for(const word of ['ball','milk','teddy bear','book','apple']) {
        await page.getByRole('button',{name:word,exact:true}).click();
        if (word!=='apple') await page.getByRole('button',{name:'Next',exact:true}).click();
    }
    await page.getByRole('button',{name:'Go outside'}).click();
    const sign=page.locator('.ll-sign');
    await expect(sign).toHaveCount(1);
    await sign.click();
    await expect(page.getByRole('dialog')).toHaveAccessibleName('Pronunciation of Boulangerie');
    await page.keyboard.press('Escape');
    await page.locator('.bird-invite').click();
    await page.getByLabel('Learning language').selectOption('es');
    await expect(sign).toHaveText('Panadería');
    await sign.click();
    await expect(page.getByRole('dialog')).toHaveAccessibleName('Pronunciation of Panadería');
    await expect(page.getByRole('dialog').locator('[data-stress=true] b')).toHaveText('í');
});
