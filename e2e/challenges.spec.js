import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { SURVIVAL_SCENARIOS } from '../src/data/survivalScenarios';
import { button } from './helpers';

const saved = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('frenchApp_progress')));
const fits = async (page) =>
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
const responses = (page) => page.getByRole('group', { name: 'Responses' });
const choose = (page, text) => responses(page).getByRole('button').filter({ hasText: text }).click();
const launch = (page, scenario) => page.getByText(scenario.titleEn, { exact: true }).click();
const current = (page) => page.locator('[data-scene]');

test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.addInitScript(() => {
        Object.defineProperty(window, 'speechSynthesis', { value: undefined });
        const play = HTMLMediaElement.prototype.play;
        window.clipsPlayed = [];
        HTMLMediaElement.prototype.play = async function () {
            await play.call(this);
            window.clipsPlayed.push(this.duration);
        };
    });
});

for (const [i, scenario] of SURVIVAL_SCENARIOS.entries()) {
    test('untimed French challenge · ' + scenario.titleEn, async ({ page }) => {
        if (i % 2 === 1 || i === 6) await page.setViewportSize({ width: 320, height: 740 });
        const errors = [];
        page.on('pageerror', (error) => errors.push(error.message));
        await page.goto('/survival-challenge');
        await button(page, 'Untimed').click();
        await fits(page);
        await launch(page, scenario);
        await expect(page.getByRole('timer')).toHaveCount(0);
        let stage = scenario.stages[0];
        while (!stage.isEnd) {
            await expect(current(page)).toHaveAttribute('data-scene', stage.id);
            await fits(page);
            const option = stage.options.find((o) => o.isCorrect);
            await choose(page, option.text);
            stage = scenario.stages.find((s) => s.id === option.nextStage);
        }
        await expect(page.getByRole('heading', { name: 'Mission complete!' })).toBeVisible();
        await expect(page.locator('main')).toContainText(stage.message);
        await expect(page.locator('main')).toContainText(scenario.vocabulary[0].french);
        await fits(page);
        await expect.poll(async () => (await saved(page)).xp).toBe(scenario.xpReward);
        const progress = await saved(page);
        expect(progress.survivalBest[scenario.id]).toBeUndefined();
        expect(await page.evaluate(() => localStorage.getItem('lingolift.v1.fr'))).toBeNull();
        await button(page, 'Try again').click();
        await expect(current(page)).toHaveAttribute('data-scene', scenario.stages[0].id);
        await button(page, 'Go back to previous page').click();
        await expect(button(page, 'Untimed')).toHaveAttribute('aria-pressed', 'true');
        expect((await saved(page)).xp).toBe(progress.xp);
        expect(errors).toEqual([]);
    });
}

test('a hint that spends the last seconds ends the challenge and allows a timed replay', async ({ page }) => {
    const [metro] = SURVIVAL_SCENARIOS;
    await page.clock.install();
    await page.goto('/survival-challenge');
    await launch(page, metro);
    await expect(current(page)).toBeVisible();
    await page.clock.fastForward(110000);
    await page.getByRole('button', { name: /Hint · 2/ }).click();
    await expect(page.getByRole('heading', { name: 'Time’s up!' })).toBeVisible();
    await expect(responses(page)).toHaveCount(0);
    expect((await saved(page)).xp).toBe(0);
    await button(page, 'Try again').click();
    await choose(page, 'Ouvrez');
    await expect(page.locator('main').getByRole('status')).toContainText('10 seconds lost');
    await page.getByRole('button', { name: /Hint · 2/ }).click();
    await expect(page.locator('main')).toContainText(metro.stages[2].hint);
    await choose(page, 'Je ne veux pas');
    await expect(page.locator('main')).toContainText(metro.stages[2].options[0].feedback);
    await choose(page, 'Pardon.');
    await choose(page, 'Merci beaucoup');
    await expect(page.getByRole('heading', { name: 'Mission complete!' })).toBeVisible();
    // The result renders before ProgressContext writes the reward.
    await expect.poll(async () => (await saved(page)).survivalBest.metro_strike ?? 0).toBeGreaterThan(0);
    const progress = await saved(page);
    expect(progress.survivalBest.metro_strike).toBeLessThanOrEqual(85);
    await page.clock.fastForward(130000);
    await button(page, 'Choose another').click();
    expect((await saved(page)).xp).toBe(progress.xp);
});

test('pauses for studying the timetable and speaks both prompts and responses without a system voice', async ({
    page
}) => {
    await page.setViewportSize({ width: 360, height: 750 });
    await page.clock.install();
    await page.goto('/survival-challenge');
    await launch(page, SURVIVAL_SCENARIOS[5]);
    await button(page, 'Listen to scene').click();
    await expect.poll(() => page.evaluate(() => window.clipsPlayed.length)).toBe(1);
    const timer = page.getByRole('timer');
    await expect(page.locator('main')).toContainText('Paused');
    const before = await timer.innerText();
    await page.clock.fastForward(20000);
    await expect(timer).toHaveText(before);
    await button(page, 'Stop audio').click();
    await current(page).getByRole('button', { name: 'Places', exact: true }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.clock.fastForward(20000);
    await expect(timer).toHaveText(before);
    await page.keyboard.press('Escape');
    await button(page, 'Sounds').click();
    await responses(page).locator('[data-pronounce="premier"]').click();
    await expect(page.locator('.sound-heading')).toContainText('premier');
    await expect(current(page)).toHaveAttribute('data-scene', 'start');
    await button(page, 'Close pronunciation').click();
    await button(page, 'Listen to response 2').click();
    await expect.poll(() => page.evaluate(() => window.clipsPlayed.length)).toBe(2);
    await button(page, 'Done').click();
    await choose(page, 'deuxième TGV');
    await expect(current(page)).toContainText('complet');
    await choose(page, 'consulte');
    await choose(page, 'premier TGV');
    await expect(current(page)).toContainText('billet papier');
    await page.clock.fastForward(65000);
    await expect(page.getByRole('heading', { name: 'Time’s up!' })).toBeVisible();
});

test('WCAG · French challenge in progress', async ({ page }) => {
    await page.goto('/survival-challenge');
    await launch(page, SURVIVAL_SCENARIOS[1]);
    await page.getByRole('button', { name: /Hint · 2/ }).click();
    await expect(page.locator('main')).toContainText(SURVIVAL_SCENARIOS[1].stages[0].hint);
    await page.evaluate(() => document.fonts.ready);
    const { violations } = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();
    expect(violations.map((v) => [v.id, ...v.nodes.slice(0, 3).map((n) => [n.target, n.failureSummary])])).toEqual(
        []
    );
});
