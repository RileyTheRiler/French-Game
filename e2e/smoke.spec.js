import { test, expect } from '@playwright/test';

test('home renders usable learning content', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/French/i);
    await expect(page.getByRole('heading', { name: 'The playroom' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'ball', exact: true })).toBeVisible();
});

test('Falling Words starts and accepts keyboard input', async ({ page }) => {
    await page.goto('/game/falling-words');
    await expect(page.getByRole('heading', { name: 'Falling Words' })).toBeVisible();
    await page.getByPlaceholder('Type the French translation...').fill('test');
    await expect(page.getByText('Score: 0')).toBeVisible();
});

test('onboarding has selectable practice goals', async ({ page }) => {
    await page.goto('/onboarding');
    for (const name of ['Explore Le Quartier', 'Review Study Session', 'Try Falling Words']) {
        await page.getByRole('button', { name: new RegExp(name) }).click();
    }
    await expect(page.getByRole('button', { name: 'Claim rewards & continue' })).toBeEnabled();
});
