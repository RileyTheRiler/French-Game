import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { button } from './helpers';
import { sentences, errorPuzzle } from '../src/systems/ExerciseGenerator';
import { corrections } from '../src/data/frenchPhrases';
import { GRAMMAR_DRILLS, GRAMMAR_TIPS, grammarExamples } from '../src/data/grammar';
const main = (page) => page.locator('main');
const click = (page, label) => button(page, label).click();
const score = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('frenchApp_progress'))?.xp || 0);
const sound = (page) => page.evaluate(() => window.spoken);
const fits = async (page) =>
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
        page.viewportSize().width
    );
async function scan(page) {
    await page.evaluate(() => document.fonts.ready);
    const { violations } = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();
    expect(violations.map((v) => [v.id, ...v.nodes.slice(0, 2).map((n) => [n.target, n.failureSummary])])).toEqual(
        []
    );
    await fits(page);
}

test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 320, height: 740 });
    await page.addInitScript(() => {
        Object.defineProperty(window, 'speechSynthesis', { value: undefined });
        window.spoken = 0;
        const play = HTMLMediaElement.prototype.play;
        HTMLMediaElement.prototype.play = async function () {
            await play.call(this);
            if (this.src.startsWith('blob:')) window.spoken++;
        };
    });
});
test.afterEach(async ({ page }) => {
    expect((await page.pageErrors()).map((e) => e.message)).toEqual([]);
});

async function hear(page, text) {
    const count = await sound(page);
    await click(page, 'Hear ' + text);
    await expect.poll(() => sound(page)).toBe(count + 1);
}
const totalAttempts = (page) =>
    page.evaluate(() =>
        Object.values(JSON.parse(localStorage.getItem('frenchApp_progress')).categoryPerformance).reduce(
            (sum, item) => sum + item.attempts,
            0
        )
    );

for (const route of ['cloze', 'error-spotting'])
    test(route + ' handles correction, audio, keyboard selection and replay', async ({ page }) => {
        const blank = route === 'cloze';
        const group = page.getByRole('group', { name: blank ? 'Missing word' : 'Find the error' });
        await page.goto('/game/' + route);
        await expect(group).toBeVisible();
        const seen = new Set();
        const initial = await score(page);
        for (let i = 0; i < 5; i++) {
            const translation = await main(page).locator('h2').innerText();
            const item = blank
                ? sentences.find((s) => s.english === translation)
                : errorPuzzle(corrections.find((s) => s[1] === translation));
            seen.add(item.id || translation);
            const correct = blank ? item.french : item.correctSentence;
            const choices = group.getByRole('button');
            const labels = await choices.allTextContents();
            const answerIndex = labels.findIndex((label) =>
                blank
                    ? Object.values(item.words).some((w) => w.french === label)
                    : label.replace(/[.,!?]/g, '').trim() === item.error.target
            );
            expect(answerIndex).toBeGreaterThanOrEqual(0);
            if (i === 0) {
                await scan(page);
                await choices.nth((answerIndex + 1) % labels.length).press('Enter');
                await expect(main(page).getByRole('status')).toContainText(blank ? 'Look for' : 'fits');
                expect(await score(page)).toBe(initial);
            }
            await choices.nth(answerIndex).press('Enter');
            await expect(main(page)).toContainText(correct);
            if (i === 0) {
                await expect(main(page)).toContainText('Solved with help');
                await hear(page, correct);
                await scan(page);
            }
            await click(page, i === 4 ? 'Finish round' : 'Next sentence');
        }
        expect(seen.size).toBe(5);
        await expect(main(page)).toContainText('4 of 5 on the first try');
        await expect.poll(() => score(page)).toBe(initial + 5 * (blank ? 10 : 15));
        if (blank) await page.getByRole('combobox').selectOption('3');
        await click(page, 'Try another round');
        await expect(main(page)).toContainText('Sentence 1 of 5');
        await expect(group).toBeVisible();
    });

test('grammar hints teach a rule, guided answers stay separate and explanations play', async ({ page }) => {
    await page.goto('/game/grammar');
    await expect(button(page, 'Show hint')).toBeVisible();
    const card = page.locator('[data-question]');
    const group = page.getByRole('group', { name: 'Answer choices' });
    const seen = new Set();
    for (let i = 0; i < 10; i++) {
        const id = await card.getAttribute('data-question');
        seen.add(id);
        const drill = GRAMMAR_DRILLS.find((d) => d.id === id);
        const tip = GRAMMAR_TIPS.find((t) => t.id === drill.tip);
        if (!i) {
            await click(page, 'Show hint');
            await expect(card.getByRole('status')).toContainText(tip.content);
            await scan(page);
        }
        const choice = i === 1 ? drill.options.find((o) => o !== drill.answer) : drill.answer;
        await button(group, choice).press('Enter');
        const [model, translation, why] = grammarExamples[id];
        for (const text of [model, translation, why]) await expect(card).toContainText(text);
        if (!i) {
            await expect(card).toContainText('Correct with a hint');
            await hear(page, model);
            expect(await totalAttempts(page)).toBe(0);
            await card.getByRole('button', { name: /Grammar Insight/i }).click();
            await expect(card).toContainText(tip.whyItMatters);
            await scan(page);
        }
        if (i === 1) await expect(card.locator('h3')).toContainText('Use ' + drill.answer);
        await click(page, i === 9 ? 'Finish' : 'Next question');
    }
    expect(seen.size).toBe(10);
    await expect(main(page)).toContainText('8 of 9 correct without hints');
    await expect.poll(() => totalAttempts(page)).toBe(9);
    await scan(page);
    await page.getByRole('slider').press('End');
    await click(page, 'Try again');
    await expect(page.getByRole('slider')).toHaveValue('5');
    await expect(group).toBeVisible();
    await expect(main(page)).not.toContainText('Guided practice');
});
