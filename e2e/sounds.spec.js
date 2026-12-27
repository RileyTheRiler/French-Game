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
