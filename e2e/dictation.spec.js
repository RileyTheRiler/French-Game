import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { DICTATION_SENTENCES } from '../src/data/dictationSentences';
import { button } from './helpers';

const entry = (page) => page.getByRole('textbox', { name: 'Write what you hear in French' });
const saved = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('frenchApp_progress')));
const fits = async (page) =>
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);

test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.addInitScript(() => {
        Math.random = () => 0.99999;
        Object.defineProperty(window, 'speechSynthesis', { value: undefined });
        window.plays = [];
        const play = HTMLMediaElement.prototype.play;
        HTMLMediaElement.prototype.play = async function () {
            await play.call(this);
            window.plays.push([this.duration, this.playbackRate]);
        };
    });
});

for (const level of ['A1', 'A2', 'B1']) {
    test('French dictation with no system voice · ' + level, async ({ page }) => {
        const errors = [];
        page.on('pageerror', (e) => errors.push(e.message));
        if (level !== 'B1') await page.setViewportSize({ width: 320, height: 740 });
        await page.goto('/game/dictation');
        await page.getByLabel('Dictation level').selectOption(level);
        const set = DICTATION_SENTENCES.filter((s) => s.level === level);
        await fits(page);
        for (const [i, sentence] of set.entries()) {
            await expect(page.locator('main')).not.toContainText(sentence.text);
            await expect(page.locator('main')).toContainText(`Sentence ${i + 1} of 5`);
            await button(page, 'Listen').click();
            await expect.poll(() => page.evaluate(() => window.plays.length)).toBe(i + 1);
            await entry(page).fill(sentence.text.toLowerCase().replace(/[.?]/g, '').replaceAll("'", '’'));
            await entry(page).press('Enter');
            await expect(page.getByRole('heading', { name: 'Correct!' })).toBeFocused();
            await expect(page.locator('main')).toContainText(sentence.text);
            await expect(page.locator('main')).toContainText(sentence.translation);
            await expect(page.locator('main')).toContainText(sentence.grammar);
            await fits(page);
            expect((await saved(page)).xp).toBe(15 * (i + 1));
            await button(page, i < 4 ? 'Next sentence' : 'New set').click();
        }
        await expect(entry(page)).toHaveValue('');
        await page.getByLabel('Dictation level').selectOption('Mixed');
        await expect(page.locator('main')).toContainText('Sentence 1 of 15');
        expect(errors).toEqual([]);
    });
}

test('slow model, accent detail, word sounds and replacement at the caret', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await page.goto('/game/dictation');
    await page.getByLabel('Dictation level').selectOption('A2');
    await button(page, 'Listen slowly').click();
    await expect.poll(() => page.evaluate(() => window.plays[0]?.[1])).toBeLessThan(0.8);
    await entry(page).fill('Nous allons au cinema ce soir.');
    await button(page, 'Check answer').click();
    await expect(page.locator('main')).toContainText('Check the accents');
    await expect(page.locator('main')).toContainText('Write é in cinéma');
    await page.locator('[data-pronounce="cinéma"]').first().click();
    await expect(page.locator('.sound-heading')).toContainText('cinéma');
    await page.keyboard.press('Escape');
    await button(page, 'Try again').click();
    await expect(entry(page)).toBeFocused();
    await entry(page).evaluate((field) => {
        const index = field.value.indexOf('ema');
        field.setSelectionRange(index, index + 1);
    });
    await button(page, 'é').click();
    await expect(entry(page)).toHaveValue('Nous allons au cinéma ce soir.');
    await entry(page).press('Enter');
    await expect(page.locator('main')).toContainText('Correct after practice');
    expect((await saved(page)).xp).toBe(0);
    await fits(page);
});

test('missing audio allows a guided correction and a new challenge', async ({ page }) => {
    await page.route('**/speech/fr-*.bin', (r) => r.abort());
    await page.goto('/game/dictation');
    await button(page, 'Listen').click();
    await expect(page.locator('main')).toContainText('Audio unavailable.');
    await button(page, 'Reveal sentence').click();
    await expect(page.locator('main')).toContainText("Je m'appelle Thomas.");
    await button(page, 'Try again').click();
    await entry(page).fill('Je m’appelle Jean.');
    await button(page, 'Check answer').click();
    await expect(page.locator('main')).toContainText('Compare the two sentences');
    await button(page, 'Next sentence').click();
    await expect(entry(page)).toHaveValue('');
    await expect(page.locator('main')).not.toContainText('Audio unavailable.');
    expect((await saved(page)).xp).toBe(0);
});

test('WCAG · French dictation controls', async ({ page }) => {
    await page.goto('/game/dictation');
    await expect(entry(page)).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    const { violations } = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();
    expect(violations.map((v) => [v.id, ...v.nodes.slice(0, 3).map((n) => [n.target, n.failureSummary])])).toEqual(
        []
    );
});
