// Optional full offline walkthrough after npm run build.
// The catalog is the expected reading. This checks UI, privacy and playback,
// leaving the linguistic judgments to the reference checks and listeners.
import assert from 'node:assert/strict';
import { access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { preview } from 'vite';
import { chromium, expect } from '@playwright/test';
import { lantern, button } from '../e2e/lantern.js';
import { deliveries, lanternLines } from '../src/learning/lantern/plans.js';
import { analyzeWord } from '../src/pronunciation/analyze.js';
import { phraseTokens } from '../src/pronunciation/tokenize.js';
import { recordingCheck } from './recording-check.mjs';

const counts = { turns: 0, covered: 0, cleared: 0, lines: 0, words: 0, groups: 0, links: 0, plays: 0 };

async function inspectLine(page, lang, text, touch, hear) {
    const tokens = phraseTokens(text);
    const line = page.locator('.ln-words');
    const words = line.locator('[data-pronounce]');
    const panel = page.locator('.sound-popover');
    await expect(line).toHaveText(text);
    await expect(words).toHaveText(tokens.map(t => t.word));
    if (touch) await words.first().tap();
    else await words.first().press('Enter');

    for (const [i, { word, next, phrase }] of tokens.entries()) {
        const model = analyzeWord(word, lang, next, phrase);
        assert(!model.approximate, word);
        await expect(panel.locator('.sound-heading strong')).toHaveText(word);
        await expect(panel.locator('.sound-navigate span')).toHaveText(`${i + 1} / ${tokens.length}`);
        const shown = await panel.evaluate(el => ({
            lang: el.querySelector('.sound-heading strong').lang,
            ipa: el.querySelector('.sound-heading .ipa').textContent,
            groups: [...el.querySelectorAll('.pair')].map(b => [
                b.querySelector('b').textContent, b.querySelector('.ipa').textContent, b.dataset.liaison === 'true'
            ]),
            first: el.querySelector('[aria-label="Previous word"]').disabled,
            last: el.querySelector('[aria-label="Next word"]').disabled
        }));
        assert.deepEqual(shown, {
            lang, ipa: `/${model.ipa}/`,
            groups: model.parts.filter(p => !p.separator).map(p => [
                p.letters, p.sound ? p.sounds.map(k => `/${k}/`).join(' ') : 'silent', Boolean(p.link)
            ]),
            first: i === 0, last: i === tokens.length - 1
        }, `${text} · word ${i + 1} · ${word}`);

        const linked = model.link || model.muted || model.beforeEt || model.beforeSucre;
        await hear(panel, phrase || (linked ? word + ' ' + next : word));
        counts.plays++;
        if (linked) {
            await hear(panel, word, 'Word alone');
            counts.plays++;
            counts.links++;
        }
        counts.words++;
        counts.groups += shown.groups.length;
        if (i + 1 < tokens.length) {
            // Some letters also have accessible names containing "next word".
            if (touch) await button(panel, 'Next word').tap();
            else await page.keyboard.press('ArrowRight');
        }
    }
    await page.keyboard.press('Escape');
    await expect(panel).toBeHidden();
    await expect(words.last()).toBeFocused();
    counts.lines++;
}

async function checkLanguage(browser, baseURL, lang, touch) {
    const context = await browser.newContext({
        baseURL, hasTouch: touch, isMobile: touch, reducedMotion: 'reduce',
        viewport: touch ? { width: 360, height: 754 } : { width: 1280, height: 820 }
    });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('request', r => {
        if (!r.url().startsWith(baseURL) && !/^(blob|data):/.test(r.url())) errors.push(r.url());
    });
    await page.addInitScript(() => Object.defineProperty(window, 'speechSynthesis', { value: undefined }));
    await page.goto('/');
    await page.getByRole('heading', { name: 'The playroom' }).waitFor();
    await page.waitForFunction(async () => (await navigator.serviceWorker.ready).active?.state === 'activated',
        undefined, { timeout: 120000 });
    await page.reload();
    await expect.poll(() => page.evaluate(() => Boolean(navigator.serviceWorker.controller))).toBe(true);
    await context.setOffline(true);
    await page.goto('/lantern-night');
    await page.getByLabel('Learning language').selectOption(lang);
    const game = page.locator('.ln');
    await expect(game.locator('.ln-card')).toBeVisible();
    const hear = await recordingCheck(page, lang);
    const remaining = new Set(lanternLines(lang));
    const storage = () => page.evaluate(() => JSON.stringify([localStorage, sessionStorage]));
    const before = await storage();
    const check = async () => {
        const stage = await game.locator('[data-stage]').getAttribute('data-stage');
        if (!['handover', 'first', 'ask', 'second', 'ready', 'start'].includes(stage)) return;
        assert.doesNotMatch(await game.ariaSnapshot(), /18:00|19:00|café|cin[eé](?:ma)?\b|first note|second note|Lina only/iu);
        if (stage === 'start') counts.cleared++;
        else counts.covered++;
    };
    const listen = async (scope, clip, action) => {
        // Only visit each complete question or model once. The standard
        // handoff already checks the rest of the playback controls.
        if (remaining.delete(clip)) await inspectLine(page, lang, clip, touch, hear);
        await hear(scope, clip, action);
    };
    const press = el => touch ? el.tap() : el.press('Enter');
    for (const { id } of deliveries) {
        await lantern(page, lang, { code: id, press, check, listen, repair: false });
        assert.equal(await storage(), before);
        counts.turns++;
        console.log(lang, id, counts.words, 'words checked so far');
    }
    assert.deepEqual([...remaining], []);
    assert.equal(await page.evaluate(() => navigator.onLine), false);
    assert.deepEqual(errors, []);
    await context.close();
}

await access(new URL('../dist/sw.js', import.meta.url));
const server = await preview({
    root: fileURLToPath(new URL('../', import.meta.url)), configFile: false, appType: 'spa',
    preview: { host: 'localhost', port: 0, open: false }
});
let browser;
try {
    browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
    const url = server.resolvedUrls.local[0];
    await checkLanguage(browser, url, 'fr', true);
    await checkLanguage(browser, url, 'es', false);
    assert.equal(counts.covered, counts.turns * 6);
    assert.equal(counts.cleared, counts.turns);
    console.log('Offline handoffs verified', counts);
} finally {
    await browser?.close();
    await server.close();
}
