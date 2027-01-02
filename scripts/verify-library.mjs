import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { recordingCheck } from './recording-check.mjs';

// A Vite preview has no functions. On Vercel verify that the SPA rewrite
// cannot swallow the endpoint, without sending an invite, audio or an offer.
export async function checkVoiceEndpoint(origin) {
    const url = origin + '/api/realtime-session';
    const result = await fetch(url, { redirect: 'error', signal: AbortSignal.timeout(15000) });
    assert.equal(result.status, 200, 'Voice availability check failed');
    assert.match(result.headers.get('content-type') ?? '', /application\/json/);
    assert.match(result.headers.get('cache-control') ?? '', /no-store/i);
    const availability = await result.json();
    assert.deepEqual(Object.keys(availability), ['enabled']);
    assert.equal(typeof availability.enabled, 'boolean');
    const anonymous = await fetch(url, {
        method: 'POST', redirect: 'error', signal: AbortSignal.timeout(15000),
        headers: { Origin: origin, 'Content-Type': 'application/json' },
        body: JSON.stringify({ check: true })
    });
    assert.equal(anonymous.status, availability.enabled ? 401 : 503);
    assert.deepEqual(await anonymous.json(), { error: availability.enabled ? 'invite' : 'disabled' });
    console.log('Verified private voice admission and no-store response. Enabled =', availability.enabled);
}

export async function checkFrenchLibrary(browser, baseURL) {
    const page = await browser.newPage({ baseURL, viewport: { width: 375, height: 812 },
        hasTouch: true, reducedMotion: 'reduce', serviceWorkers: 'block' });
    const button = name => page.getByRole('button', { name, exact: true });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.setDefaultTimeout(15000);
    try {
        const books = JSON.parse(await readFile(new URL('../src/data/library/chapters.json', import.meta.url), 'utf8'));
        const chapter = books.find(book => book.id === 'tasse-bleue');
        await page.addInitScript(() => Object.defineProperty(window, 'speechSynthesis', { value: undefined }));
        await page.goto('/');
        await page.locator('.lib-card').filter({ hasText: 'New to reading French' }).tap();
        await button('Choose genres').tap();
        await page.locator('.lib-card').filter({ hasText: 'Cozy Café Slice-of-Life' }).tap();
        await button('Build my library').tap();
        await button('Suggested words').tap();
        await button('Hear la tasse · the cup').waitFor();
        await button('Suggested words').tap();
        await page.getByRole('link', { name: 'La Librairie', exact: true }).tap();
        await page.locator('a.book-tile[href^="/librairie/tasse-bleue"]').tap();
        const cup = page.locator('.book-lines [data-pronounce="tasse"]').first();
        await cup.waitFor();
        const listen = await recordingCheck(page, 'fr');
        await listen(page, chapter.paragraphs[0].text, 'Listen to paragraph 1');
        await button('Stop paragraph 1').tap();
        await cup.tap();
        await page.locator('.sound-heading').filter({ hasText: '/tas/' }).waitFor();
        await button('Add to SRS').tap();
        await button('Due for review').waitFor();
        await page.reload();
        await page.locator('.book-lines [data-pronounce="tasse"][data-word-state="due"]').first().waitFor();
        await page.getByRole('link', { name: 'Discuss This Chapter' }).tap();
        await page.getByLabel('Your reply in French').fill('Paul arrive.');
        await button('Compare replies').tap();
        await page.locator('.guided-model').filter({ hasText: chapter.discussion.example }).waitFor();
        await page.goto('/game/voice-call?scene=bakery');
        await button('un croissant').tap();
        await page.locator('.counter-selection').filter({ hasText: 'a croissant' }).waitFor();
        await button('Live voice').waitFor();
        await page.getByLabel('Reply in French').waitFor();
        assert.deepEqual(errors, []);
        console.log('Verified reading choices, narration, tap-to-review, discussion and bakery counter.');
    } finally {
        await page.close();
    }
}
