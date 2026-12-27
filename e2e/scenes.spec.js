import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { button, getProfile } from './helpers';
import { escenas } from '../src/data/scenesEs';
import { VIDEO_CONTENT } from '../src/data/videoContent';
import { MEDIA_CLIPS } from '../src/data/mediaClips';
import { sceneReplies, sceneSteps } from '../src/learning/data/sceneReplies';

const main = (page) => page.locator('main');
const click = (page, name) => button(page, name).click();
const language = (page) => page.getByLabel('Learning language');
const caption = (page) => page.getByRole('region', { name: 'Current caption' });
const fits = async (page) =>
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
        page.viewportSize().width
    );
const plays = (page) => page.evaluate(() => window.started.length);

test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 738 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.addInitScript(() => {
        Object.defineProperty(window, 'speechSynthesis', { value: undefined });
        const play = HTMLMediaElement.prototype.play;
        window.started = [];
        HTMLMediaElement.prototype.play = async function () {
            await play.call(this);
            if (this.src.startsWith('blob:')) window.started.push(this);
        };
    });
});
test.afterEach(async ({ page }) => {
    expect((await page.pageErrors()).map((error) => error.message)).toEqual([]);
});
const option = (page, text) =>
    page.locator('.ll-choice').filter({ has: page.locator('[data-phrase]').filter({ hasText: text }) });

for (const clip of [...escenas, ...VIDEO_CONTENT, ...MEDIA_CLIPS]) {
    test('scene answers and optional response · ' + clip.lang + ' · ' + clip.id, async ({ page }) => {
        test.setTimeout(90000);
        await page.addInitScript((lang) => localStorage.setItem('lingolift.language', lang), clip.lang);
        await page.goto('/scenes/' + clip.id);
        await expect(caption(page)).toContainText(clip.transcript[0].text);
        await click(page, 'Play scene');
        await expect.poll(() => plays(page)).toBe(1);
        await click(page, 'Check understanding');
        await expect.poll(() => page.evaluate(() => window.started[0].paused)).toBe(true);
        for (const [i, question] of clip.comprehensionQuestions.entries()) {
            await expect(main(page).locator('h2')).toHaveText(question.question);
            await fits(page);
            await option(page, question.correctAnswer).click();
            await expect(main(page)).toContainText(clip.transcript[question.line - 1].english);
            await fits(page);
            await click(page, i === clip.comprehensionQuestions.length - 1 ? 'Try it aloud' : 'Next question');
        }
        const profile = await getProfile(page, clip.lang);
        expect(profile.completed['scene:' + clip.id]).toBeGreaterThan(0);
        expect(profile.recent).toEqual([]);
        expect(profile.highest).toBe(0);
        const [model, meaning] = sceneReplies[clip.lang][clip.id];
        const [path, level, task] = sceneSteps[clip.id];
        const transfer = main(page).getByRole('link', { name: 'Try it in town · ' + level + ' ' + task });
        await expect(transfer).toHaveAttribute('href', path);
        await expect(main(page)).toContainText(clip.retell);
        await expect(main(page)).not.toContainText(model);
        await click(page, 'Compare with an example');
        await expect(main(page)).toContainText(model);
        await expect(main(page)).toContainText(meaning);
        await click(page, 'Listen');
        await expect.poll(() => plays(page)).toBe(2);
        await fits(page);
        await main(page).getByRole('link', { name: 'More scenes' }).click();
        await expect(page.locator('.ll-screen-grid article')).toHaveCount(9);
        await expect(main(page).getByText('Reviewed · Play again', { exact: false })).toHaveCount(1);
    });
}

test('scene controls follow the language, recover a wrong answer and never grade guided speaking', async ({
    page
}) => {
    test.setTimeout(95000);
    await page.goto('/practice');
    await page.getByRole('link', { name: 'Listening scenes' }).click();
    await page.getByRole('link', { name: 'Open Ordering at a Café' }).click();
    await click(page, 'Play scene');
    await expect.poll(() => plays(page)).toBe(1);
    await language(page).selectOption('es');
    await expect(caption(page)).toContainText('¡Buenos días!');
    await expect.poll(() => page.evaluate(() => window.started[0].paused)).toBe(true);
    await caption(page).locator('[data-pronounce=Buenos]').click();
    await expect(page.getByRole('dialog')).toContainText('/ˈbwenos/');
    await page.keyboard.press('Escape');
    await page.getByRole('combobox', { name: 'Captions' }).selectOption('es');
    await expect(caption(page)).not.toContainText('Good morning');
    await click(page, 'Check understanding');
    await click(page, 'Word sounds');
    await option(page, 'Negro').click();
    await expect(page.getByRole('dialog', { name: 'Pronunciation of Negro' })).toBeVisible();
    await expect(page.locator('.ll-choice')).toHaveCount(3);
    await page.keyboard.press('Escape');
    await click(page, 'Inspecting words');
    await option(page, 'Negro').click();
    await expect(main(page)).toContainText('Listen for another clue');
    await click(page, 'Listen slowly');
    await expect.poll(() => plays(page)).toBe(2);
    await click(page, 'Try again');
    for (const text of ['Con leche', 'Las conchas', 'Cincuenta y cinco pesos']) {
        await option(page, text).click();
        await click(page, text.startsWith('Cincuenta') ? 'Try it aloud' : 'Next question');
    }
    await expect(main(page)).toContainText('2 of 3 on the first try');
    await expect(button(page, 'Record a response')).toBeVisible();
    await main(page)
        .getByRole('link', { name: /Order a coffee from Nora/ })
        .click();
    await expect(page.locator('.town-line')).toContainText('¿Qué va a tomar?');
    await page.locator('.town-choice').filter({ hasText: 'Un café, por favor.' }).click();
    await expect(page.locator('.town-line')).toContainText('¿Lo quiere negro o con leche?');
    await page.goBack();
    await page.reload();
    await main(page).getByRole('link', { name: 'All scenes' }).click();
    await expect(main(page)).toContainText('Reviewed');
    await language(page).selectOption('fr');
    await expect(main(page)).toContainText('Au comptoir');
    await expect(main(page)).not.toContainText('Reviewed');
    await language(page).selectOption('es');
    await expect(main(page)).toContainText('Reviewed');
    await page.goto('/scenes/unknown');
    await expect(page).toHaveURL(/\/scenes$/);
});

for (const path of ['/scenes', '/scenes/cafe_order', '/scenes/movie_trailer']) {
    test('WCAG · Spanish ' + path, async ({ page }) => {
        test.setTimeout(95000);
        await page.setViewportSize({ width: path.endsWith('trailer') ? 1140 : 320, height: 825 });
        await page.goto(path);
        await language(page).selectOption('es');
        const scan = async () => {
            await page.evaluate(() => document.fonts.ready);
            const { violations } = await new AxeBuilder({ page })
                .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
                .analyze();
            expect(
                violations.map((v) => [v.id, ...v.nodes.slice(0, 2).map((n) => [n.target, n.failureSummary])])
            ).toEqual([]);
        };
        if (path === '/scenes') {
            await expect(main(page)).toContainText('Un desayuno en la plaza');
            await scan();
        } else {
            await expect(button(page, 'Play scene')).toBeEnabled();
            await page.locator('summary').filter({ hasText: 'Transcript' }).click();
            await page.locator('summary').filter({ hasText: 'Useful phrases' }).click();
            await scan();
            await click(page, 'Check understanding');
            await expect(main(page).locator('.ll-choice').first()).toBeVisible();
            await scan();
        }
        await fits(page);
    });
}

test('a late recording keeps the caption the learner reached by hand', async ({ page }) => {
    const clip = VIDEO_CONTENT[0];
    let release;
    const gate = new Promise((resolve) => {
        release = resolve;
    });
    await page.route('**/speech/*.bin', async (route) => {
        await gate;
        await route.continue();
    });
    await page.goto('/scenes/' + clip.id);
    try {
        await expect(button(page, 'Play scene')).toBeDisabled();
        await click(page, 'Next line');
        await click(page, 'Next line');
        await expect(caption(page)).toContainText(clip.transcript[2].text);
    } finally {
        release();
    }
    await expect(button(page, 'Play scene')).toBeEnabled();
    const audio = page.locator('.scene-window audio');
    await expect.poll(() => audio.evaluate((a) => a.currentTime)).toBeGreaterThan(1);
    await expect(caption(page)).toContainText(clip.transcript[2].text);
    await click(page, 'Replay this line');
    await expect.poll(() => plays(page)).toBe(1);
});
