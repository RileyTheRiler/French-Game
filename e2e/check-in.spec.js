import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { placementCards } from '../src/learning/course';
import { levels } from '../src/learning/model';
import { button, getProfile } from './helpers';

async function respond(page, item) {
    if (item.options) {
        await page.locator('.ll-choice').filter({ hasText: item.answer }).click();
    } else {
        await page.locator('#response').fill(item.answer);
        await button(page, 'Check').click();
    }
}

for (const lang of ['fr', 'es']) {
    test('review each ' + lang + ' starting band, play models and keep only the decision', async ({ page }) => {
        test.setTimeout(75000);
        if (lang === 'es') await page.setViewportSize({ width: 320, height: 682 });
        await page.addInitScript(() => {
            Object.defineProperty(window, 'speechSynthesis', { value: undefined });
            const play = HTMLMediaElement.prototype.play;
            window.played = 0;
            HTMLMediaElement.prototype.play = async function () {
                await play.call(this);
                window.played++;
            };
        });
        await page.goto('/check-in');
        await page.getByLabel('Learning language').selectOption(lang);
        await page.locator('.ll-check-list .ll-choice').first().click();
        for (const [i, level] of levels.entries()) {
            if (i) await button(page, 'Try ' + level).click();
            const questions = placementCards(lang, i);
            for (const item of questions) {
                if (item.term) {
                    const word = page.locator('h2 [data-pronounce]');
                    await expect(word).toHaveText(item.term);
                    if (i === 0 && item.kind === 'verbs') {
                        await word.press('Enter');
                        await expect(page.getByRole('dialog').locator('.sound-heading')).toContainText(item.term);
                        await page.keyboard.press('Escape');
                        await expect(word).toBeFocused();
                    }
                }
                await respond(page, item);
            }
            await expect(page.locator('h1')).toHaveText(level + ' · 4 of 4 correct');
            const review = page.locator('.ll-check-reviews details').first();
            await review.locator('summary').click();
            await expect(review.locator('li[data-correct=true]')).toHaveCount(4);
            for (const [index, question] of questions.entries()) {
                const entry = review.locator('li').nth(index);
                await expect(entry).toContainText(question.why);
                if (index < 2) await expect(entry).toContainText(question.answer);
                else
                    await expect(entry.locator('.ll-check-model p')).toHaveText(
                        question.text.replace('___', question.answer)
                    );
            }
            if (i === 5 && lang === 'fr')
                await expect(review).toContainText('Les sonates que j’ai entendu jouer étaient inédites.');
            await button(review.locator('li').last(), 'Listen').click();
            await expect.poll(() => page.evaluate(() => window.played)).toBe(i + 1);
            expect(
                await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)
            ).toBeLessThanOrEqual(1);
            expect(await getProfile(page, lang)).toBeNull();
        }
        await button(page, 'Use this starting point').click();
        await expect(page.locator('.ll-who h2')).toHaveText('Mentor');
        const saved = await getProfile(page, lang);
        expect(saved.placement.details).toEqual(
            levels.map((_, band) => ({ band, score: 4, production: true, passed: true }))
        );
        expect(saved.records).toEqual({});
        expect(saved.recent).toEqual([]);
        expect(await page.pageErrors()).toHaveLength(0);
    });
}

test('skipped and incorrect answers get a model, with no personal text stored', async ({ page }) => {
    await page.goto('/check-in');
    await page.locator('.ll-check-list .ll-choice').first().click();
    await button(page, 'I’m not sure').click();
    const questions = placementCards('fr', 0);
    await respond(page, questions[1]);
    await respond(page, questions[2]);
    await page.locator('#response').fill('sais');
    await button(page, 'Check').click();
    await expect(page.locator('h1')).toHaveText('A1 · 2 of 4 correct');
    await page.locator('.ll-check-reviews summary').press('Enter');
    const items = page.locator('.ll-check-reviews li');
    await expect(items.first()).toContainText('Skipped');
    await expect(items.last()).toContainText('Your answer · sais');
    await expect(items.last()).toContainText('Tu as une sœur ?');
    await items.last().locator('[data-pronounce=as]').click();
    await expect(page.getByRole('dialog')).toContainText('/a/');
    await page.keyboard.press('Escape');
    const { violations } = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();
    expect(violations.map((v) => v.id)).toEqual([]);
    await button(page, 'Use this starting point').click();
    await expect(page.locator('.ll-who h2')).toHaveText('Baby');
    expect(JSON.stringify(await getProfile(page, 'fr'))).not.toContain('sais');
});

test('inspect an infinitive inside a verb instruction without consuming a hint', async ({ page }) => {
    await page.goto('/practice/verbs');
    const term = page.locator('.ll-question h2 [data-pronounce]');
    await expect(term).toHaveCount(1);
    await term.click();
    await expect(page.getByRole('dialog')).toContainText(await term.innerText());
    await page.keyboard.press('Escape');
    await expect(page.locator('.ll-guided')).toHaveCount(0);
    await expect(page.locator('#response')).toHaveValue('');
});
