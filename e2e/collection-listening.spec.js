import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { button } from './helpers';
import { CULTURE_ARTICLES } from '../src/data/cultureData';
import { ACCENT_CHARACTERS, TRACE_WORDS } from '../src/data/tracing';

const errors = new WeakMap();
const main = (page) => page.locator('main');
const stats = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('frenchApp_progress')));
const fits = async (page) =>
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
        page.viewportSize().width
    );
const back = (page) => button(page, 'Go back to previous page').click();
const clickText = (page, text) => main(page).locator('button').filter({ hasText: text }).first().click();

test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 741 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    errors.set(page, []);
    page.on('pageerror', (error) => errors.get(page).push(error.message));
    page.on('request', (req) => {
        if (req.url().includes('translate.google.com')) errors.get(page).push('External TTS request');
    });
    await page.addInitScript(() => {
        Object.defineProperty(window, 'speechSynthesis', { value: undefined });
        window.models = [];
        const play = HTMLMediaElement.prototype.play;
        HTMLMediaElement.prototype.play = async function () {
            const source = this.src;
            await play.call(this);
            if (source.startsWith('blob:'))
                window.models.push({ duration: this.duration, rate: this.playbackRate, player: this });
        };
    });
});

test.afterEach(async ({ page }) => {
    expect(errors.get(page)).toEqual([]);
});

const count = (page) => page.evaluate(() => window.models.length);
async function hear(page, target) {
    const n = await count(page);
    await target.click();
    await expect.poll(() => count(page), { timeout: 15000 }).toBeGreaterThan(n);
    const [seconds, rate] = await page.evaluate(() => [window.models.at(-1).duration, window.models.at(-1).rate]);
    expect(seconds).toBeGreaterThan(0.09);
    return rate;
}

async function checkAxe(page) {
    await page.evaluate(() => document.fonts.ready);
    const { violations } = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();
    expect(violations.map((v) => [v.id, ...v.nodes.slice(0, 2).map((n) => [n.target, n.failureSummary])])).toEqual(
        []
    );
}
const reviewAudio = (page) => page.getByRole('button', { name: /^Hear pronunciation for/ });

for (const path of ['/study-session', '/game/flashcards']) {
    test('reveal, listen and rate a card without accidental flips · ' + path, async ({ page }) => {
        await page.addInitScript(() => localStorage.setItem('frenchApp_audio', 'false'));
        await page.goto(path);
        const word = main(page).locator('h2 button[data-pronounce]').first();
        await word.focus();
        await page.keyboard.press('Enter');
        await expect(page.getByRole('dialog')).toBeVisible();
        await page.keyboard.press('Escape');
        await expect(word).toBeFocused();
        await fits(page);
        await button(page, 'Reveal translation').click();
        expect(await count(page)).toBe(0);
        await hear(page, reviewAudio(page));
        await hear(page, button(page, 'Listen to example'));
        await expect(button(page, 'Hide translation')).toBeVisible();
        await fits(page);
        await button(page, 'Hard').click();
        await expect(button(page, 'Reveal translation')).toBeVisible();
        const attempts = await page.evaluate(() =>
            JSON.parse(localStorage.getItem('frenchApp_vocab')).filter((w) => w.reviewHistory?.length)
        );
        expect(attempts).toHaveLength(1);
        if (path === '/game/flashcards') {
            await button(page, 'Pin').click();
            await button(page, 'Unpin').click();
            await button(page, 'Snooze 6h').click();
            await button(page, 'Unsnooze').click();
            await button(page, 'Reveal translation').focus();
            await page.keyboard.press('Enter');
            await page.keyboard.press('ArrowRight');
            await expect(page.locator('header')).toContainText('3 / 10');
        }
    });
}

test('visual story cards use the right number, reveal in context and reset when filtered', async ({ page }) => {
    await page.goto('/learn/story-cards');
    await button(page, 'Filter cards').click();
    await button(page, 'Numbers').click();
    const terms = ['un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix'];
    for (let i = 0; i < 10; i++) {
        const text = await main(page).locator('h2').innerText();
        expect(terms).toContain(text);
        await expect(main(page).locator('[data-picture]')).toHaveText(String(terms.indexOf(text) + 1));
        if (i === 0) {
            await hear(page, reviewAudio(page));
            await hear(page, button(page, 'Reveal translation'));
            await hear(page, button(page, 'Listen to example'));
            await fits(page);
        }
        if (i < 9) await button(page, 'Next card').click();
    }
    await expect(button(page, 'Next card')).toBeDisabled();
    await button(page, 'Previous card').click();
    await button(page, 'Filter cards').click();
    await button(page, 'Colors').click();
    await expect(main(page).locator('[data-color]')).toBeVisible();
    await expect(button(page, 'Previous card')).toBeDisabled();
    await fits(page);
});

test('shadowing plays slowly, stops and works without a microphone', async ({ page }) => {
    await page.addInitScript(() => Object.defineProperty(navigator, 'mediaDevices', { value: undefined }));
    await page.goto('/listen-repeat-lab');
    await main(page).locator('button').first().click();
    await button(page, 'Slow playback off').click();
    expect(await hear(page, button(page, 'Listen to example'))).toBeLessThan(0.8);
    await button(page, 'Stop example').click();
    await button(page, 'Record your voice').click();
    await expect(
        page
            .getByRole('status')
            .filter({ hasText: /recording|microphone/i })
            .first()
    ).toBeVisible();
    await fits(page);
    await button(page, 'I practised aloud').click();
    await expect(main(page)).toContainText('Practised 1');
    expect((await stats(page)).shadowingProgress.s1.attempts).toBe(1);
});

test('podcast plays actual sentences, pauses for inspection and counts only finished items', async ({ page }) => {
    await page.goto('/learn/podcast');
    await clickText(page, 'Sentence Practice');
    await button(page, 'Animals').click();
    await hear(page, button(page, 'Start Listening Session'));
    await button(page, 'Pause audio').click();
    await expect(main(page)).toContainText('1 / 7');
    await expect(main(page)).toContainText('Sentence');
    await button(page, 'Hide Translation').click();
    await expect(main(page).locator('[data-translation]')).toHaveCount(0);
    await button(page, 'Next item').click();
    await expect(main(page)).toContainText('2 / 7');
    await button(page, 'Previous item').click();
    await button(page, '0.75x').click();
    expect(await hear(page, button(page, 'Play audio'))).toBeCloseTo(0.75);
    await main(page).locator('h2 [data-pronounce]').first().click();
    await hear(page, button(page.getByRole('dialog'), 'Listen'));
    await page.keyboard.press('Escape');
    await expect(button(page, 'Play audio')).toBeVisible();
    await button(page, 'Dim screen').click();
    await button(page, 'Playlist').click();
    const list = page.getByRole('group', { name: 'Playlist items' });
    await expect(list.getByRole('button')).toHaveCount(7);
    await fits(page);
    await list.getByRole('button').last().click();
    await button(page, '1.5x').click();
    await hear(page, button(page, 'Play audio'));
    await expect(main(page)).toContainText('1 of 7 items in full', { timeout: 17000 });
    await button(page, 'New session').click();
    await expect(button(page, 'Start Listening Session')).toBeVisible();
});

test('mixed listening advances and changing the activity cancels playback', async ({ page }) => {
    await page.goto('/learn/podcast');
    await button(page, 'Basics').click();
    await hear(page, button(page, 'Start Listening Session'));
    await expect(main(page)).toContainText('2 / 16', { timeout: 12000 });
    await expect.poll(() => count(page)).toBeGreaterThan(1);
    await back(page);
    await expect(button(page, 'Start Listening Session')).toBeVisible();
    expect(await page.evaluate(() => window.models.every((model) => model.player.paused))).toBe(true);
    await back(page);
    await expect(page).toHaveURL(/\/french$/);
});

test('read culture articles, reveal a practical request and play a saved phrase in a deck', async ({ page }) => {
    await page.goto('/cultural-deep-dive');
    for (const article of CULTURE_ARTICLES) {
        await clickText(page, article.title);
        const term = article.highlights.at(-1);
        await button(page, 'Compare with an example').click();
        await expect(main(page)).toContainText(article.model.french);
        await hear(page, button(page, 'Listen to ' + term.french));
        await fits(page);
        if (article.id === 'festivals_ete') {
            const word = main(page).locator('strong [data-pronounce=Tour]').first();
            await word.click();
            await expect(page.getByRole('dialog')).toContainText('cycling race');
            await page.keyboard.press('Escape');
            await button(page, 'Save ' + article.model.french).click();
            await expect(button(page, 'Saved ' + article.model.french)).toBeDisabled();
        }
        await button(page, 'Finish article').click();
    }
    expect((await stats(page)).cultureArticlesRead).toHaveLength(CULTURE_ARTICLES.length);
    await clickText(page, CULTURE_ARTICLES[0].title);
    await button(page, 'Review saved phrases (1)').click();
    await expect(main(page)).toContainText('C’est gratuit');
    await button(page, 'Reveal translation').click();
    await expect(main(page)).toContainText('Is it free?');
    await button(page, 'Good').click();
    await expect(page.getByRole('heading', { name: 'Review complete' })).toBeVisible();
    await fits(page);
});

test('writing guide preserves ink, undo removes it, and both sets replay', async ({ page }) => {
    test.setTimeout(120000);
    await page.goto('/learn/writing-pad');
    const canvas = page.getByLabel('Draw é here or type it below');
    await hear(page, button(page, 'Listen to example'));
    await canvas.scrollIntoViewIfNeeded();
    const rect = await canvas.boundingBox();
    await page.mouse.move(rect.x + 36, rect.y + 40);
    await page.mouse.down();
    await page.mouse.move(rect.x + 120, rect.y + 125, { steps: 6 });
    await page.mouse.up();
    const ink = () =>
        canvas.evaluate((c) =>
            c
                .getContext('2d')
                .getImageData(0, 0, c.width, c.height)
                .data.some((value) => value !== 0)
        );
    expect(await ink()).toBe(true);
    await button(page, 'Tracing guide').click();
    expect(await ink()).toBe(true);
    await button(page, 'Undo').click();
    expect(await ink()).toBe(false);
    await expect(button(page, 'Done')).toBeDisabled();
    for (const [label, items] of [
        ['Characters', ACCENT_CHARACTERS],
        ['Words', TRACE_WORDS]
    ]) {
        if (label === 'Words') await button(page, label).click();
        await fits(page);
        for (const item of items) {
            await expect(main(page).locator('h2')).toHaveText(item.word || item.example);
            await page.locator('summary').click();
            await page.getByLabel('Type the example').fill(item.word || item.char);
            await button(page, 'Done').click();
        }
        await expect(page.getByRole('heading', { name: 'Practice complete' })).toBeVisible();
        await button(page, 'Practice again').click();
    }
});

test('create and play a custom word and quiz, editing the correct option before saving', async ({ page }) => {
    await page.goto('/lesson-creator');
    await clickText(page, 'Create Flashcard Deck');
    await page.getByLabel('Lesson Title').fill('At the bakery');
    await page.getByLabel('French', { exact: true }).fill('bonjour');
    await page.getByLabel('English', { exact: true }).fill('hello');
    await button(page, 'Add Word').click();
    await button(page, 'Save Lesson').click();
    await fits(page);
    await button(page, 'Study At the bakery').click();
    await button(page, 'Reveal translation').click();
    await hear(page, reviewAudio(page));
    await button(page, 'Finish Lesson').click();
    await clickText(page, 'Create Custom Quiz');
    await page.getByLabel('Quiz Title').fill('Market');
    await page.getByLabel('New Question').fill('Ask for a baguette.');
    for (const [i, opt] of ['un pain', 'un café', 'deux pommes', 'une salade'].entries()) {
        await page.getByLabel('Option ' + (i + 1), { exact: true }).fill(opt);
    }
    await button(page, 'Mark option 1 correct').click();
    await page.getByLabel('Option 1', { exact: true }).fill('une baguette');
    await button(page, 'Add Question').click();
    await button(page, 'Save Quiz').click();
    await button(page, 'Study Market').click();
    await expect(button(page, 'Listen to question')).toHaveCount(0);
    // A learner-written phrase may have no complete recording or system voice.
    await button(page, 'Listen to option 1').click();
    await expect(main(page).getByText('Audio unavailable')).toBeVisible();
    await fits(page);
    await hear(page, button(page, 'Listen to option 2'));
    await button(page, 'un café').click();
    await button(page, 'Try again').click();
    await button(page, 'une baguette').click();
    await button(page, 'Finish Lesson').click();
    await expect(button(page, 'Study Market')).toBeVisible();
});

for (const path of [
    '/study-session',
    '/game/flashcards',
    '/listen-repeat-lab',
    '/learn/podcast',
    '/learn/writing-pad',
    '/learn/story-cards',
    '/cultural-deep-dive'
]) {
    test('WCAG · ' + path, async ({ page }) => {
        await page.goto(path);
        if (path === '/listen-repeat-lab') await main(page).locator('button').first().click();
        if (path === '/learn/podcast') {
            await button(page, 'Start Listening Session').click();
            await button(page, 'Pause audio').click();
        }
        if (path === '/cultural-deep-dive') await clickText(page, CULTURE_ARTICLES[0].title);
        if (['/study-session', '/game/flashcards'].includes(path))
            await button(page, 'Reveal translation').click();
        await expect(main(page)).toBeVisible();
        await fits(page);
        await checkAxe(page);
    });
}
