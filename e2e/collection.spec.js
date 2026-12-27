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
