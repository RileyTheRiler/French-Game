import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { REGIONS } from '../src/data/regionData';
import { button } from './helpers';

const saved = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('frenchApp_progress')));
const fits = async (page) =>
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
const back = (page) => button(page, 'Go back to previous page').click();

test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.addInitScript(() => {
        Object.defineProperty(window, 'speechSynthesis', { value: undefined });
        const play = HTMLMediaElement.prototype.play;
        window.started = [];
        HTMLMediaElement.prototype.play = async function () {
            await play.call(this);
            window.started.push(this.duration);
        };
    });
});

async function accessible(page) {
    await page.evaluate(() => document.fonts.ready);
    const { violations } = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();
    expect(violations.map((v) => [v.id, ...v.nodes.slice(0, 3).map((n) => [n.target, n.failureSummary])])).toEqual(
        []
    );
}

test('preview a city, then open an available one with the keyboard and keep reviewed items', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 740 });
    await page.goto('/culture-map');
    await button(page, 'Preview Marseille').press('Enter');
    await expect(page.locator('main')).toContainText('Opens at collection level 3');
    await expect(page.locator('#visit-provence')).toBeDisabled();
    const boxes = await page
        .getByRole('group', { name: 'Cities in metropolitan France' })
        .getByRole('button')
        .evaluateAll((nodes) => nodes.map((node) => node.getBoundingClientRect().toJSON()));
    expect(boxes.length).toBe(6);
    for (const [index, box] of boxes.entries()) {
        expect(box.left).toBeGreaterThan(0);
        expect(box.right).toBeLessThan(320);
        for (const other of boxes.slice(index + 1)) {
            expect(
                box.bottom <= other.top ||
                    box.top >= other.bottom ||
                    box.left >= other.right ||
                    box.right <= other.left
            ).toBe(true);
        }
    }
    await fits(page);
    await button(page, 'Visit Paris').press('Enter');
    await button(page, 'Mark reviewed le métro').click();
    await expect(button(page, 'Reviewed le métro')).toBeDisabled();
    await expect(page.locator('main')).toContainText('1 / 13 items checked');
    expect((await saved(page)).xp).toBe(10);
    await back(page);
    await expect(button(page, 'Visit Paris')).toBeFocused();
    await page.reload();
    await page.locator('#visit-paris').click();
    await expect(button(page, 'Reviewed le métro')).toBeDisabled();
    await button(page, 'Cuisine').click();
    await button(page, 'Mark reviewed Croque-monsieur').click();
    await expect(button(page, 'Reviewed Croque-monsieur')).toBeDisabled();
    expect((await saved(page)).xp).toBe(20);
    expect((await saved(page)).regionProgress.paris).toBe(15);
    await fits(page);
});

test('an earlier percentage is preserved without guessing which terms were reviewed', async ({ page }) => {
    await page.addInitScript(() =>
        localStorage.setItem('frenchApp_progress', JSON.stringify({ xp: 20, regionProgress: { paris: 38 } }))
    );
    await page.goto('/culture-map');
    await button(page, 'Visit Paris').click();
    await expect(page.locator('main')).toContainText('Previous best 38%');
    await button(page, 'Mark reviewed le métro').click();
    await expect(button(page, 'Reviewed le métro')).toBeDisabled();
    expect((await saved(page)).xp).toBe(20);
    expect((await saved(page)).regionProgress.paris).toBe(38);
});

for (const [index, region] of REGIONS.entries()) {
    test('words, food and a practical exchange · ' + region.capital, async ({ page }) => {
        const errors = [];
        page.on('pageerror', (error) => errors.push(error.message));
        await page.addInitScript(() => localStorage.setItem('frenchApp_progress', JSON.stringify({ xp: 3600 })));
        if (index % 2 || index === 2) await page.setViewportSize({ width: 320, height: 740 });
        await page.goto('/culture-map');
        await button(page, 'Visit ' + region.capital).click();
        const first = region.dialectWords[0];
        await expect(page.locator('main')).toContainText(first.example);
        if (region.id === 'brittany') {
            await expect(page.locator('[lang="br"]').first()).toHaveText('Kenavo');
            await expect(page.locator('[lang="br"] [data-pronounce]')).toHaveCount(0);
        }
        await button(page, 'Listen to ' + first.word).click();
        await expect.poll(() => page.evaluate(() => window.started.length)).toBe(1);
        await fits(page);
        await button(page, 'Cuisine').click();
        const food = region.cuisineVocabulary[0].vocabulary[0];
        await expect(page.locator('main')).toContainText(food.meaning);
        await button(page, 'Listen to ' + food.word).click();
        await expect.poll(() => page.evaluate(() => window.started.length)).toBe(2);
        const dish = region.cuisineVocabulary[0].dish;
        await page.locator('main [data-pronounce]').first().click();
        await expect(page.locator('.sound-heading')).toContainText(dish.split(' ')[0]);
        await page.keyboard.press('Escape');
        await fits(page);
        await button(page, 'Culture').click();
        await expect(page.locator('main')).toContainText(region.culturalTips[0].english);
        await expect(page.locator('main')).toContainText(region.landmarks.at(-1));
        await button(page, 'Listen to ' + region.culturalTips[0].phrase).click();
        await expect.poll(() => page.evaluate(() => window.started.length)).toBe(3);
        await fits(page);
        expect(errors).toEqual([]);
    });
}

test('WCAG · France map and cuisine', async ({ page }) => {
    await page.goto('/culture-map');
    await expect(button(page, 'Visit Paris')).toBeVisible();
    await accessible(page);
    await button(page, 'Visit Paris').click();
    await button(page, 'Cuisine').click();
    await expect(button(page, 'Listen to le jambon')).toBeVisible();
    await accessible(page);
});
