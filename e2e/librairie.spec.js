import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { enlargeText } from './reading';

const button = (page, name) => page.getByRole('button', { name, exact: true });
const filter = (page, name) => page.getByRole('combobox', { name, exact: true });
const card = (page, id) => page.locator(`a.book-tile[href^="/librairie/${id}"]`);
const sound = page => page.locator('.sound-popover');
const words = page => page.evaluate(() => JSON.parse(localStorage.getItem('frenchApp_vocab')));
const stats = page => page.evaluate(() => JSON.parse(localStorage.getItem('frenchApp_progress')));
const fits = async page => expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
const checkAxe = async (page, selector) => {
    const { violations } = await new AxeBuilder({ page }).include(selector).analyze();
    expect(violations.map(item => [item.id, item.nodes.map(node => node.target).slice(0, 3)])).toEqual([]);
};

test('a visit from Le Quartier uses reading choices and keeps the original story route', async ({ page }) => {
    await page.addInitScript(() => {
        localStorage.setItem('frenchApp_library_v1', JSON.stringify({
            readingLevel: 'B1', preferredGenres: ['travel', 'mystery'], onboardingComplete: true, updatedAt: 1
        }));
    });
    await page.goto('/neighborhood');
    await expect(button(page, /Bibliothèque/)).toBeDisabled();
    await button(page, 'La Librairie').click();
    await expect(page.getByRole('heading', { name: 'La Librairie', exact: true })).toBeVisible();
    await expect(filter(page, 'Reading comfort')).toHaveValue('B1');
    await expect(filter(page, 'Genre')).toHaveValue('mine');
    await expect(page.locator('.book-tile')).toHaveCount(2);
    await expect(card(page, 'detour')).toHaveCount(1);
    await expect(card(page, 'pas-mouilles')).toHaveCount(1);
    await checkAxe(page, '.bookshop');
    await button(page, 'All unlocked stories').click();
    await expect(page.locator('.book-tile')).toHaveCount(16);
    await filter(page, 'Genre').selectOption('fantasy');
    await card(page, 'reflet').click();
    await page.getByRole('link', { name: 'La Librairie' }).click();
    await expect(filter(page, 'Genre')).toHaveValue('fantasy');
    await button(page, 'My picks').click();
    await expect(filter(page, 'Genre')).toHaveValue('mine');
    await page.getByRole('link', { name: 'Classic reading room' }).click();
    await expect(page).toHaveURL(/\/reading-room$/);
});

test('direct links to locked regional chapters and discussions stay gated; unlocking enables browsing', async ({ page }) => {
    for (const path of ['/librairie/soupe', '/game/voice-call?chapter=soupe', '/librairie/unknown']) {
        await page.goto(path);
        await expect(page.getByRole('heading', { name: /isn’t available/ })).toBeVisible();
        await expect(page.locator('.book-lines,.guided-exchange')).toHaveCount(0);
    }
    await page.evaluate(() => localStorage.setItem('frenchApp_progress', JSON.stringify({ xp: 23000 })));
    await page.goto('/librairie');
    await button(page, 'All unlocked stories').click();
    await expect(page.locator('.book-tile')).toHaveCount(21);
    await filter(page, 'Region').selectOption('provence');
    await expect(card(page, 'soupe')).toHaveCount(1);
    await filter(page, 'Genre').selectOption('mystery');
    await expect(page.getByText('No stories match', { exact: false })).toBeVisible();
    await button(page, 'All unlocked stories').click();
    await card(page, 'soupe').click();
    await expect(page.locator('.book-story h1')).toContainText('La soupe de Marseille');
});

test('tap, inspect, save, reload, review and see an active card in the text', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/librairie/tasse-bleue');
    const cup = page.locator('.book-lines [data-pronounce="tasse"]');
    await expect(cup.first()).toBeVisible();
    const before = await words(page);
    const original = await stats(page);
    await expect(cup.first()).not.toHaveAttribute('data-word-state');
    await cup.first().click();
    await expect(sound(page)).toContainText('In this sentence · cup');
    await expect(sound(page).locator('.sound-heading')).toContainText('/tas/');
    await expect(sound(page).locator('.sound-parts')).toContainText('silent');
    await button(page, 'Add to SRS').click();
    await expect(button(page, 'Due for review')).toHaveAttribute('aria-disabled', 'true');
    await page.keyboard.press('Escape');
    await expect(cup.first()).toBeFocused();
    const saved = (await words(page)).filter(word => word.french === 'tasse');
    expect(saved).toHaveLength(1);
    expect(saved[0]).toMatchObject({ english: 'cup', lastPracticed: 0, reviewHistory: [], chapterId: 'tasse-bleue' });
    expect(saved[0].srs.dueDate).toBeGreaterThan(0);
    expect(saved[0].nextReview).toBe(saved[0].srs.dueDate);
    expect((await words(page)).length).toBe(before.length + 1);
    expect((await stats(page)).xp).toBe(original.xp);
    await page.reload();
    await expect(cup.nth(1)).toHaveAttribute('data-word-state', 'due');
    await cup.nth(1).click();
    await expect(button(page, 'Due for review')).toBeVisible();
    await page.keyboard.press('Escape');
    await page.getByRole('link', { name: 'Review words' }).click();
    await expect(page.locator('#flashcard-container h2')).toContainText('tasse');
    await button(page, 'Reveal translation').click();
    await page.getByText('See it in the story', { exact: true }).click();
    await expect(page.locator('details[open]')).toContainText('La tasse est toujours vide.');
    await page.getByRole('button', { name: /Good/ }).first().click();
    await expect.poll(async () => (await words(page)).find(word => word.french === 'tasse').srs.repetition).toBe(1);
    await page.goto('/librairie/tasse-bleue');
    await expect(cup.first()).toHaveAttribute('data-word-state', 'active');
    await cup.first().click();
    await expect(button(page, 'In review')).toBeVisible();
    await fits(page);
});

test('reviewing café as a place keeps the original coffee card and shows the right story sentence', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 760 });
    await page.goto('/librairie/tasse-bleue');
    await page.locator('[data-pronounce="café"]').first().click();
    await button(page, 'Add to SRS').click();
    await page.keyboard.press('Escape');
    await page.getByRole('link', { name: 'Review words' }).click();
    const card = page.locator('#flashcard-container');
    await expect(card).toContainText('Tous les matins, Lina va au café de Rose.');
    await expect(card).not.toContainText('coffee');
    await button(page, 'Reveal translation').click();
    await expect(card).toContainText('In this passage · coffee shop');
    await expect(card).toContainText('On your original card · coffee');
    const saved = (await words(page)).filter(item => item.french === 'café');
    expect(saved).toHaveLength(1);
    expect(saved[0]).toMatchObject({ english: 'coffee', storyMeaning: 'coffee shop' });
});

test('hover previews the word, a keyboard save keeps a phrase together, and old snoozes survive', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('frenchApp_vocab', JSON.stringify([{
        id: 'existing', french: 'la tasse', english: 'cup', gender: 'f', snoozeUntil: Date.now() + 86400000
    }])));
    await page.goto('/librairie/tasse-bleue');
    const cup = page.locator('.book-lines [data-pronounce="tasse"]').first();
    await cup.hover();
    await expect(sound(page)).toContainText('In this sentence · cup');
    await expect(button(page, 'Snoozed')).toBeVisible();
    await page.keyboard.press('Escape');
    const chunk = page.locator('.book-lines [data-pronounce="il"]').first();
    await chunk.focus();
    await page.keyboard.press('ArrowRight');
    await expect(page.locator('.book-lines [data-pronounce="y"]').first()).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(sound(page)).toContainText('il y a · there is');
    await button(page, 'Add to SRS il y a').click();
    await page.keyboard.press('Escape');
    const list = await words(page);
    expect(list).toHaveLength(2);
    expect(list[0].snoozeUntil).toBeGreaterThan(Date.now());
    expect(list[1]).toMatchObject({ french: 'il y a', english: 'there is' });
    await expect(chunk).toHaveAttribute('data-word-state', 'due');
});

test('the comprehension check and two guided turns work without a microphone or speech synthesis', async ({ page }) => {
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.addInitScript(() => {
        for (const key of ['SpeechRecognition', 'webkitSpeechRecognition', 'speechSynthesis']) {
            Object.defineProperty(window, key, { value: undefined });
        }
    });
    await page.setViewportSize({ width: 360, height: 780 });
    await page.goto('/librairie/tasse-bleue');
    await page.locator('.book-answer').first().click();
    await expect(page.getByText('Look for a clue', { exact: false })).toBeVisible();
    expect((await stats(page)).libraryChapters).toEqual({});
    await page.locator('.book-answer').nth(1).click();
    await expect(page.getByText('Chapter read')).toBeVisible();
    await checkAxe(page, '.bookshop');
    await page.getByRole('link', { name: 'Discuss This Chapter' }).click();
    await expect(page).toHaveURL(/voice-call\?chapter=tasse-bleue/);
    await expect(page.locator('.guided-spoken').first()).toContainText('Qui arrive au café ?');
    await page.getByText('Story recap and useful words').click();
    await expect(page.locator('.guided-review')).toContainText('la tasse · the cup');
    await button(page, 'Show English').click();
    await expect(page.getByText('Who comes to the café?')).toBeVisible();
    await page.getByLabel('Your reply in French').fill('Son frère Paul.');
    await button(page, 'Compare replies').click();
    await expect(page.locator('.guided-model')).toContainText('Le frère de Rose arrive au café.');
    await button(page, 'Next question').click();
    await expect(page.locator('.guided-spoken').first()).toContainText('Et toi, tu veux boire quoi ?');
    await expect(page.getByLabel('Your reply in French')).toHaveValue('');
    await button(page, 'See an example').click();
    await checkAxe(page, '.bookshop');
    await button(page, 'Try again').click();
    await expect(page.getByRole('heading', { name: 'Question 1 of 2' })).toBeFocused();
    await page.getByRole('link', { name: 'Back to chapter' }).click();
    await expect(page.getByText('Chapter read')).toBeVisible();
    expect((await stats(page)).libraryChapters).toEqual({ 'tasse-bleue': true });
    expect(await page.evaluate(() => JSON.stringify(localStorage))).not.toContain('Son frère Paul.');
    expect(errors).toEqual([]);
    await fits(page);
});

test('mobile filters, reader and discussion wrap with enlarged text', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 690 });
    await page.goto('/librairie');
    await button(page, 'Filter stories').click();
    await filter(page, 'Genre').selectOption('travel');
    await filter(page, 'Reading comfort').selectOption('B2+');
    await enlargeText(page, '.bookshop');
    await fits(page);
    await card(page, 'savoir-faire').click();
    await expect(page.locator('.book-lines').first()).toBeVisible();
    await fits(page);
    await page.getByRole('link', { name: 'Discuss This Chapter' }).click();
    await button(page, 'Show English').click();
    await fits(page);
});

test('mobile taps play real recordings, switch from paragraph to word, and keep an editable French dictation', async ({ browser, baseURL }) => {
    const page = await browser.newPage({ baseURL, hasTouch: true, isMobile: true, viewport: { width: 390, height: 812 } });
    try {
        await page.addInitScript(() => {
            window.takes = [];
            Object.defineProperty(window, 'speechSynthesis', { value: undefined });
            const play = HTMLMediaElement.prototype.play;
            HTMLMediaElement.prototype.play = async function () {
                await play.call(this);
                if (this.src.startsWith('blob:')) window.takes.push({ seconds: this.duration, rate: this.playbackRate });
            };
            window.SpeechRecognition = class {
                start() {
                    window.inputLanguage = this.lang;
                    this.onresult({ results: [[{ transcript: 'Le frère de Rose' }]] });
                }
            };
        });
        await page.goto('/librairie/tasse-bleue');
        await button(page, 'Listen to paragraph 1').tap();
        await expect.poll(() => page.evaluate(() => window.takes[0]?.seconds)).toBeGreaterThan(5);
        await page.locator('.book-lines [data-pronounce="tasse"]').first().tap();
        await button(page, 'Slowly').tap();
        await expect.poll(() => page.evaluate(() => window.takes[1]?.rate)).toBeLessThan(0.9);
        await expect(button(page, 'Listen to paragraph 1')).toBeVisible();
        await button(page, 'Add to SRS').tap();
        await button(page, 'Close pronunciation').tap();
        await page.getByRole('link', { name: 'Discuss This Chapter' }).tap();
        await expect(button(page, 'Dictate a reply')).toBeVisible();
        expect(await page.evaluate(() => window.inputLanguage)).toBeUndefined();
        await button(page, 'Dictate a reply').tap();
        await expect(page.getByLabel('Your reply in French')).toHaveValue('Le frère de Rose');
        expect(await page.evaluate(() => window.inputLanguage)).toBe('fr-FR');
        await page.getByLabel('Your reply in French').fill('Paul, le frère de Rose.');
        await button(page, 'Compare replies').tap();
        await button(page, 'Hear the example reply').tap();
        await expect.poll(() => page.evaluate(() => window.takes.at(-1)?.seconds)).toBeGreaterThan(1);
    } finally { await page.close(); }
});
