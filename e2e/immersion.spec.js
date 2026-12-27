import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { button } from './helpers';
import { MEDIA_CLIPS } from '../src/data/mediaClips';
import { VIDEO_CONTENT } from '../src/data/videoContent';

const library = [
    ...VIDEO_CONTENT.map((clip) => ({ clip, path: '/video-immersion' })),
    ...MEDIA_CLIPS.map((clip) => ({ clip, path: '/media-center' }))
];
const errors = new WeakMap();
const open = (page, clip) => button(page, 'Open ' + (clip.titleEn || clip.title));
const click = (page, name) => button(page, name).click();
const saved = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('frenchApp_progress')));
const main = (page) => page.locator('main');
const caption = (page) => page.getByRole('region', { name: 'Current caption' });
const audio = (page) => page.locator('audio').first();
const fits = async (page) => {
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
        page.viewportSize().width
    );
};
const inspect = async (page) => {
    await page.evaluate(() => document.fonts.ready);
    const { violations } = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();
    expect(violations.map((v) => [v.id, ...v.nodes.slice(0, 2).map((n) => [n.target, n.failureSummary])])).toEqual(
        []
    );
};

test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 734 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    errors.set(page, []);
    page.on('pageerror', (err) => errors.get(page).push(err.message));
    page.on('request', (req) => {
        if (req.url().includes('/videos/') || req.url().includes('/images/media/'))
            errors.get(page).push('Unplayable legacy resource');
    });
    await page.addInitScript(() => {
        Object.defineProperty(window, 'speechSynthesis', { value: undefined });
        const play = HTMLMediaElement.prototype.play;
        window.played = [];
        HTMLMediaElement.prototype.play = async function () {
            await play.call(this);
            if (this.src.startsWith('blob:'))
                window.played.push({ audio: this, duration: this.duration, rate: this.playbackRate });
        };
    });
});
test.afterEach(async ({ page }) => {
    expect(errors.get(page)).toEqual([]);
});

for (const { clip, path } of library) {
    test('play, answer, revisit and inspect results · ' + clip.id, async ({ page }) => {
        test.setTimeout(80000);
        await page.goto(path);
        await open(page, clip).click();
        await expect(caption(page)).toContainText(clip.transcript[0].text);
        // Some lines last under a second. Observe the actual rendered captions
        // without relying on how often the test process samples the browser.
        await caption(page).evaluate((section) => {
            window.captions = [];
            const observer = new MutationObserver(() => window.captions.push(section.textContent));
            observer.observe(section, { subtree: true, childList: true, characterData: true });
        });
        await page.getByRole('combobox', { name: 'Speed', exact: true }).selectOption('0.6');
        await click(page, 'Play scene');
        await expect.poll(() => page.evaluate(() => window.played[0]?.duration || 0)).toBeGreaterThan(8);
        await expect
            .poll(() => page.evaluate(() => window.captions.join(' ')), { timeout: 14000 })
            .toContain(clip.transcript[1].english);
        await click(page, 'Pause scene');
        await fits(page);
        await click(page, 'Start over');
        await click(page, 'Next line');
        await expect(caption(page)).toContainText(clip.transcript[1].text);
        await click(page, 'Next line');
        await expect(caption(page)).toContainText(clip.transcript[2].text);
        await click(page, 'Check understanding');
        await expect.poll(() => page.evaluate(() => window.played[0].audio.paused)).toBe(true);
        for (const [i, question] of clip.comprehensionQuestions.entries()) {
            await expect(main(page).locator('h3')).toHaveText(question.question);
            await click(page, question.correctAnswer);
            await expect(main(page)).toContainText(clip.transcript[question.line - 1].english);
            await fits(page);
            await click(page, i + 1 === clip.comprehensionQuestions.length ? 'See results' : 'Next question');
        }
        const total = clip.comprehensionQuestions.length;
        await expect(main(page)).toContainText(total + ' of ' + total + ' correct on the first try');
        await click(page, 'Return to library');
        await expect(main(page)).toContainText('Best quiz · 100%');
        await page.reload();
        await expect(main(page)).toContainText('Best quiz · 100%');
        expect((await saved(page)).mediaProgress[clip.id]).toMatchObject({ watched: true, quizScore: 100 });
        await fits(page);
    });
}

test('balance subtitle help with listening, pause to inspect a word and seek to a specific turn', async ({
    page
}) => {
    test.setTimeout(85000);
    const clip = VIDEO_CONTENT[0];
    await page.setViewportSize({ width: 1280, height: 850 });
    await page.goto('/video-immersion');
    await open(page, clip).click();
    await page.getByRole('combobox', { name: 'Speed', exact: true }).selectOption('0.6');
    await click(page, 'Play scene');
    await expect.poll(() => page.evaluate(() => window.played[0]?.rate)).toBe(0.6);
    await caption(page).locator('[data-pronounce=Bonjour]').click();
    await expect(page.getByRole('dialog', { name: 'Pronunciation of Bonjour' })).toBeVisible();
    await expect.poll(() => audio(page).evaluate((a) => a.paused)).toBe(true);
    await page.keyboard.press('Escape');
    const captions = page.getByRole('combobox', { name: 'Captions', exact: true });
    await captions.selectOption('fr');
    await expect(caption(page)).not.toContainText('Hello!');
    await captions.selectOption('english');
    await expect(caption(page)).not.toContainText('Bonjour');
    await captions.selectOption('off');
    await expect(caption(page)).toContainText('Captions are off');
    await captions.selectOption('both');
    await page.locator('summary').filter({ hasText: 'Transcript' }).click();
    await click(page, 'Play line 5');
    await expect(caption(page)).toContainText(clip.transcript[4].text);
    await expect.poll(() => page.evaluate(() => window.played.length)).toBe(2);
    await expect.poll(() => audio(page).evaluate((a) => a.paused), { timeout: 9500 }).toBe(true);
    await expect(caption(page)).toContainText(clip.transcript[4].text);
    await click(page, 'Previous line');
    await expect(caption(page)).toContainText(clip.transcript[3].text);
    await click(page, 'Start over');
    await expect(caption(page)).toContainText(clip.transcript[0].text);
    await page.getByRole('slider', { name: 'Scene position' }).press('End');
    await expect(caption(page)).toContainText(clip.transcript.at(-1).text);
    await click(page, 'Play scene');
    await expect(caption(page)).toContainText(clip.transcript[0].text);
    await click(page, 'Go back to previous page');
    await expect(open(page, clip)).toBeVisible();
    expect(await page.evaluate(() => window.played.every(({ audio }) => audio.paused))).toBe(true);
});

test('correct a misunderstanding with the spoken clue and keep the best result without extra awards', async ({
    page
}) => {
    test.setTimeout(90000);
    const clip = MEDIA_CLIPS.find((c) => c.id === 'news_headline');
    await page.goto('/media-center');
    const scores = [];
    for (const miss of [true, false, true, false]) {
        await open(page, clip).click();
        await click(page, 'Check understanding');
        for (const [i, q] of clip.comprehensionQuestions.entries()) {
            if (miss && i === 0) {
                await click(page, q.options[0]);
                await expect(main(page)).toContainText(q.clue);
                await expect(main(page)).not.toContainText(clip.transcript[q.line - 1].english);
                const n = await page.evaluate(() => window.played.length);
                await click(page, 'Replay evidence');
                await expect.poll(() => page.evaluate(() => window.played.length)).toBe(n + 1);
                await click(page, 'Try again');
            }
            await click(page, q.correctAnswer);
            await click(page, i === 0 ? 'Next question' : 'See results');
        }
        await expect(main(page)).toContainText((miss ? 1 : 2) + ' of 2 correct on the first try');
        await click(page, 'Return to library');
        const progress = await saved(page);
        scores.push([progress.mediaProgress[clip.id].quizScore, progress.xp]);
    }
    expect(scores.map((item) => item[0])).toEqual([50, 100, 100, 100]);
    expect(scores[1][1]).toBeGreaterThan(scores[0][1]);
    expect(scores[2]).toEqual(scores[1]);
    expect(scores[3]).toEqual(scores[1]);
});

test('find scenes without accents, reset an empty filter and play a phrase', async ({ page }) => {
    await page.goto('/media-center');
    const search = page.getByLabel('Search scenes');
    await search.fill('meteo');
    await expect(main(page).locator('article')).toHaveCount(1);
    await click(page, 'Drama');
    await expect(main(page).getByRole('status')).toContainText('No scenes');
    await click(page, 'Reset filters');
    await expect(main(page).locator('article')).toHaveCount(6);
    await click(page, 'Interviews');
    await expect(main(page).locator('article')).toHaveCount(2);
    const clip = MEDIA_CLIPS.find((c) => c.id === 'interview_chef');
    await open(page, clip).click();
    await page.locator('summary').filter({ hasText: 'Useful phrases' }).click();
    await click(page, 'Hear parcours');
    await expect.poll(() => page.evaluate(() => window.played.length)).toBe(1);
    await click(page, 'Go back to previous page');
    await expect(main(page).locator('article')).toHaveCount(2);
});

test('missing audio leaves a complete, navigable transcript and can be retried', async ({ page }) => {
    const clip = VIDEO_CONTENT[1];
    await page.route('**/speech/*.bin', (route) => route.abort());
    await page.goto('/video-immersion');
    await open(page, clip).click();
    await expect(main(page).getByRole('status')).toContainText('Audio unavailable');
    await click(page, 'Next line');
    await expect(caption(page)).toContainText(clip.transcript[1].english);
    await page.unroute('**/speech/*.bin');
    await click(page, 'Retry audio');
    await click(page, 'Play scene');
    await expect.poll(() => page.evaluate(() => window.played.length)).toBe(1);
});

for (const path of ['/media-center', '/video-immersion']) {
    test('WCAG · scene library and player · ' + path, async ({ page }) => {
        test.setTimeout(80000);
        await page.goto(path);
        await main(page).locator('article').first().waitFor();
        await inspect(page);
        await open(page, library.find((item) => item.path === path).clip).click();
        await expect(button(page, 'Play scene')).toBeEnabled();
        await inspect(page);
        await fits(page);
    });
}
