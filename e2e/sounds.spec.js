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
