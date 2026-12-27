import { test, expect } from '@playwright/test';

test('a damaged classic save is kept verbatim and does not prevent the app opening', async ({ page }) => {
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.addInitScript(() => {
        localStorage.setItem('frenchApp_progress', '{"xp":35,"weeklyGoal":{"sessionsThisWeek":false}}');
        localStorage.setItem('frenchApp_vocab', '[null]');
        localStorage.setItem('frenchApp_decks', 'not json');
        localStorage.setItem('frenchApp_audio', 'bad');
        localStorage.setItem('frenchApp_messaging', 'null');
    });
    await page.goto('/french');
    await expect(page.getByRole('heading', { name: 'LingoLift' })).toBeVisible();
    await expect(page.getByRole('alert').filter({ hasText: 'French collection' })).toContainText('preserved');
    expect(await page.evaluate(() => [
        localStorage.getItem('frenchApp_progress'), localStorage.getItem('frenchApp_vocab'), localStorage.getItem('frenchApp_decks')
    ])).toEqual(['{"xp":35,"weeklyGoal":{"sessionsThisWeek":false}}', '[null]', 'not json']);
    expect(errors).toEqual([]);
});

test('an existing account retains saved decks, words and progress and stops writing once synced', async ({ page }) => {
    await page.addInitScript(() => {
        localStorage.setItem('frenchApp_user', JSON.stringify({ id: 'existing', email: 'test@example.org' }));
        localStorage.setItem('frenchApp_progress', JSON.stringify({ xp: 240, updatedAt: 1 }));
        localStorage.setItem('frenchApp_vocab', JSON.stringify([{ id: 15, french: 'la pomme', english: 'apple', category: 'basics' }]));
        localStorage.setItem('frenchApp_decks', JSON.stringify([{ id: 'old', name: 'Ma cuisine', wordIds: [15] }]));
        const write = Storage.prototype.setItem;
        window.collectionCopies = 0;
        Storage.prototype.setItem = function (key, value) {
            if (key === 'frenchApp_cloud_existing') window.collectionCopies++;
            return write.call(this, key, value);
        };
    });
    await page.goto('/decks');
    await expect(page.getByText('Ma cuisine')).toBeVisible();
    await expect.poll(() => page.evaluate(() => window.collectionCopies)).toBe(1);
    await page.clock.install();
    await page.clock.runFor(4000);
    expect(await page.evaluate(() => {
        const copy = JSON.parse(localStorage.getItem('frenchApp_cloud_existing'));
        return [window.collectionCopies, copy.progress.xp, copy.vocabulary[0].french];
    })).toEqual([1, 240, 'la pomme']);
    await expect(page.getByRole('alert').filter({ hasText: 'French collection' })).toHaveCount(0);
});

test('phone controls lead to the original menu and bilingual world', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto('/french');
    for (const name of ['Settings', 'Set goals', 'Dictionary', 'Shop']) {
        const box = await page.getByRole('button', { name, exact: true }).boundingBox();
        expect(box.x).toBeGreaterThanOrEqual(0);
        expect(box.x + box.width).toBeLessThanOrEqual(360);
    }
    await page.getByRole('link', { name: 'Falling Words' }).click();
    await expect(page.getByRole('textbox')).toBeInViewport();
    const timed = page.getByRole('button', { name: 'Time Attack · switch to Zen Mode', exact: true });
    const untimed = page.getByRole('button', { name: 'Zen Mode · switch to Time Attack', exact: true });
    await expect(page.getByRole('button', { name: 'Listen then Type' })).toBeInViewport({ ratio: 1 });
    await expect(timed).toBeInViewport({ ratio: 1 });
    await timed.click();
    await expect(untimed).toBeInViewport({ ratio: 1 });
    await expect(page.getByRole('timer')).toHaveCount(0);
    await untimed.click();
    await expect(page.getByRole('timer')).toBeInViewport({ ratio: 1 });
    await page.getByRole('button', { name: /Go back/ }).click();
    await expect(page).toHaveURL(/\/french$/);
    await page.getByRole('link', { name: 'World' }).click();
    await expect(page.getByRole('heading', { name: 'The playroom' })).toBeVisible();
});

test('room placement and personal milestones persist through a return to the collection', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 780 });
    await page.goto('/french');
    await page.getByRole('button', { name: /Memory Palace/ }).click();
    await page.getByRole('button', { name: 'Add Words' }).click();
    await page.getByRole('button', { name: /La pomme/ }).click();
    await page.getByRole('button', { name: 'Place selected word' }).press('Enter');
    await expect(page.getByText('1 item placed')).toBeVisible();
    await page.reload();
    await expect(page.getByText('La pomme')).toBeVisible();
    await page.getByRole('button', { name: 'Back' }).click();
    await page.getByRole('button', { name: /Visionary Goals/ }).click();
    await page.getByRole('button', { name: 'Mark as Achieved' }).first().click();
    await page.getByRole('button', { name: 'Yes, I did it!' }).click();
    await page.getByRole('link', { name: 'World' }).click();
    await page.goto('/dream-goals');
    await expect(page.getByText(/Achieved on/)).toBeVisible();
});

test('the French bakery opens a working conversation', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 760 });
    await page.goto('/neighborhood');
    await page.getByRole('button', { name: 'Boulangerie' }).click();
    const dialog = page.getByRole('dialog', { name: 'Marie' });
    await expect(dialog).toContainText('Une baguette bien chaude');
    await dialog.getByRole('textbox').fill('Bonjour !');
    await dialog.getByRole('button', { name: 'Send message' }).click();
    await expect(dialog.getByText('Bonjour !', { exact: true }).first()).toBeVisible();
    await dialog.getByRole('button', { name: 'Close conversation' }).click();
    await expect(dialog).toHaveCount(0);
});
