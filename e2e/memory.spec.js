import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { button } from './helpers';
import { vocabularyList } from '../src/data/vocabulary';

const board = (page) => page.getByRole('group', { name: 'Memory cards' });
const saved = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('frenchApp_progress')));
const down = (page) => board(page).getByRole('button', { name: /Face-down card/ });

test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.addInitScript(
        (words) => {
            // Keep the pairs in their original order for reproducible misses.
            Math.random = () => 0.99999;
            localStorage.setItem('frenchApp_vocab', JSON.stringify(words));
            Object.defineProperty(window, 'speechSynthesis', { value: undefined });
            const play = HTMLMediaElement.prototype.play;
            window.clipsPlayed = [];
            HTMLMediaElement.prototype.play = async function () {
                await play.call(this);
                window.clipsPlayed.push(this.duration);
            };
        },
        vocabularyList.slice(0, 8)
    );
});

for (const pairs of [6, 8]) {
    test('recover from a miss, inspect a word, finish and replay · ' + pairs + ' pairs', async ({ page }) => {
        const errors = [];
        page.on('pageerror', (error) => errors.push(error.message));
        await page.setViewportSize({ width: 320, height: 740 });
        await page.clock.install();
        await page.goto('/game/memory-match');
        await expect(down(page)).toHaveCount(12);
        if (pairs === 8) await page.getByLabel('Board size').selectOption('8');
        await expect(down(page)).toHaveCount(pairs * 2);
        await expect(board(page).locator('[data-pronounce]')).toHaveCount(0);
        expect(await board(page).ariaSnapshot()).not.toContain('bonjour');
        const cards = board(page).getByRole('button');
        await cards.first().press('Enter');
        await expect(cards.first()).toContainText('bonjour');
        await expect.poll(() => page.evaluate(() => window.clipsPlayed.length)).toBe(1);
        await button(page, 'Sounds').click();
        await cards.first().locator('[data-pronounce]').click();
        await expect(page.locator('.sound-heading')).toContainText('bonjour');
        await page.keyboard.press('Escape');
        await button(page, 'Done').click();
        await cards.nth(3).click();
        await expect(page.locator('main')).toContainText('Not a match');
        await expect(cards.nth(2)).toHaveAttribute('aria-disabled', 'true');
        await page.clock.fastForward(1900);
        await expect(down(page)).toHaveCount(pairs * 2);
        for (let i = 0; i < pairs; i++) {
            const partner = i % 2;
            await cards.nth(2 * i + partner).click();
            await cards.nth(2 * i + 1 - partner).click();
            if (i < pairs - 1) {
                await expect(down(page)).toHaveCount((pairs - i - 1) * 2);
                await expect(cards.nth(2 * i)).toContainText(vocabularyList[i].french);
            }
        }
        await expect(page.getByRole('heading', { name: 'Well done!' })).toBeFocused();
        await expect(page.locator('main')).toContainText(`${pairs + 1} turns`);
        await expect(page.getByRole('listitem')).toHaveCount(pairs);
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
        expect((await saved(page)).xp).toBe(30);
        await button(page, 'Play again').click();
        await expect(down(page)).toHaveCount(pairs * 2);
        await cards.first().click();
        await cards.nth(3).click();
        await button(page, 'Go back to previous page').click();
        await expect(page).toHaveURL(/\/french$/);
        await page.clock.fastForward(5000);
        expect((await saved(page)).xp).toBe(30);
        expect(errors).toEqual([]);
    });
}
test('WCAG · Memory Match with a French card revealed', async ({ page }) => {
    await page.goto('/game/memory-match');
    await down(page).first().click();
    await expect(board(page)).toContainText('bonjour');
    await page.evaluate(() => document.fonts.ready);
    const { violations } = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();
    expect(violations.map((v) => [v.id, ...v.nodes.slice(0, 3).map((n) => [n.target, n.failureSummary])])).toEqual(
        []
    );
});
