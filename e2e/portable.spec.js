import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import { lantern, button } from './lantern.js';
import { hearNumber } from './number-sounds.js';
import { tryNunca } from './letter-position.js';

test.use({ viewport: { width: 360, height: 700 }, hasTouch: true, reducedMotion: 'reduce' });

// Load exactly the bytes the browser saved, with networking and installed
// site data unavailable. Opening a file from a phone's Files app is manual.
async function saved(page, browser, label, name) {
    await page.goto('/progress#offline-games');
    const card = page.locator('#offline-games');
    await expect(card).toBeFocused();
    await expect(card.locator('h3')).toBeInViewport();
    const [file] = await Promise.all([
        page.waitForEvent('download'),
        card.getByRole('link', { name: label }).press('Enter')
    ]);
    expect(file.suggestedFilename()).toBe(name);
    const source = await readFile(await file.path(), 'utf8');
    expect(source.includes('@@VERSION@@')).toBe(false);
    const copy = await browser.newPage({
        offline: true,
        viewport: { width: 360, height: 700 },
        reducedMotion: 'reduce',
        hasTouch: true
    });
    const issues = [];
    copy.on('pageerror', (error) => issues.push(error.message));
    copy.on('console', (m) => {
        if (m.type() === 'error') issues.push(m.text().slice(0, 128));
    });
    copy.on('request', (r) => {
        if (!/^(data|blob):/.test(r.url())) issues.push(r.url().slice(0, 128));
    });
    await copy.setContent(source);
    return {
        copy,
        async close() {
            await copy.close();
            expect(issues).toEqual([]);
            expect(await page.pageErrors()).toEqual([]);
        }
    };
}

test('use all three games in the downloaded file without the network', async ({ page, browser }) => {
    test.setTimeout(90000);
    const { copy, close } = await saved(page, browser, 'Download games', 'LingoLift-three-games.html');
    try {
        const language = copy.getByLabel('Learning language');
        const act = (name) => button(copy, name).tap();
        await copy.evaluate(() => {
            const play = HTMLMediaElement.prototype.play;
            window.played = 0;
            HTMLMediaElement.prototype.play = async function () {
                await play.call(this);
                if (this.src.startsWith('blob:')) window.played++;
            };
        });
        let count = 0;
        const listen = async (scope, word, name = 'Listen') => {
            await button(scope, name).tap();
            await expect
                .poll(() => copy.evaluate(() => window.played), { message: 'Play ' + word })
                .toBe(++count);
        };
        await language.selectOption('es');
        await act('Follow the ball');
        const view = copy.locator('.age-card');
        await listen(view, 'pelota');
        await act('Hide the words');
        await act('6 · Ask');
        await expect(view.locator('.age-model')).toHaveCount(0);
        await act('7 · Find');
        await act('Show the words');
        const toy = view.locator('[data-pronounce="pelota"]');
        await toy.tap();
        const panel = copy.getByRole('dialog');
        await expect(panel.locator('.sound-heading strong')).toHaveText('pelota');
        await listen(panel, 'pelota');
        await act('Close pronunciation');
        await act('All games');
        await expect(button(copy, 'Follow the ball')).toBeFocused();
        await act('Which n is it?');
        const sounds = copy.locator('.ll-lookup');
        await tryNunca(sounds, { press: (b) => b.tap(), listen });
        // Keep the scroll position left by the Spanish exercise. If the
        // examples anchor the page, the x moves between focus and click.
        await language.selectOption('fr');
        await hearNumber(sounds, 'six', { press: (b) => b.tap(), listen });
        await act('All games');
        await act('Lantern Night');
        await lantern(copy, 'fr', { code: 'B', listen, press: (b) => b.tap() });
        await act('All games');
        await expect(language).toHaveValue('fr');
    } finally {
        await close();
    }
});

test('take an optional note with offline directions and then clear it', async ({ page, browser }) => {
    const { copy, close } = await saved(page, browser, 'Get the optional sheet', 'LingoLift-one-turn.html');
    try {
        await copy.getByLabel('Spanish').check();
        await copy.getByLabel('Offline file', { exact: true }).check();
        await copy.getByRole('button', { name: /One letter in context/ }).tap();
        await expect(copy.locator('a')).toHaveCount(0);
        await expect(copy.locator('main')).toContainText('Which n in nunca?');
        await button(copy, 'Note what happened').tap();
        await copy.getByLabel('No prediction', { exact: true }).check();
        await button(copy, 'Review notes').tap();
        const result = copy.locator('#result');
        await expect(result).toContainText('Offline file');
        await expect(result).toContainText('No prediction');
        await expect(result).not.toContainText('What did you use most?');
        await copy.locator('#erase').tap();
        await copy.locator('[data-action="erase"]').tap();
        await expect(result).toHaveCount(0);
        await expect(copy.getByLabel('Live site', { exact: true })).toBeChecked();
    } finally {
        await close();
    }
});
