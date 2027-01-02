import { readFile } from 'node:fs/promises';
import { Buffer } from 'node:buffer';
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { enlargeText } from './reading';

const key = 'frenchApp_library_v1';
const button = (page, name) => page.getByRole('button', { name, exact: true });
const stored = page => page.evaluate(k => JSON.parse(localStorage.getItem(k)), key);
const accessible = async (page, selector = '.lib-setup') => {
    const { violations } = await new AxeBuilder({ page }).include(selector).analyze();
    expect(violations.map(v => [v.id, v.nodes.map(n => n.target)])).toEqual([]);
};

test('a new French reader can pick genres, go back, and start without earning a placement', async ({ page }) => {
    await page.goto('/');
    const setup = page.getByRole('region', { name: 'Curate your French library' });
    await expect(setup).toBeVisible();
    await expect(setup.getByRole('radio')).toHaveCount(4);
    await expect(setup).not.toContainText(/CEFR|A1|B2/);
    await expect(button(page, 'Choose genres')).toBeDisabled();
    await accessible(page);
    const first = page.getByRole('radio', { name: 'New to reading French' });
    await first.focus();
    await page.keyboard.press('Space');
    await page.keyboard.press('ArrowRight');
    await expect(page.getByRole('radio', { name: 'Simple stories' })).toBeChecked();
    await button(page, 'Choose genres').click();
    await expect(page.getByRole('heading', { name: 'Which stories catch your eye?' })).toBeFocused();
    await page.getByRole('checkbox', { name: 'Travel & Food' }).check();
    await page.getByRole('checkbox', { name: 'French Mystery' }).check();
    await button(page, 'Back').click();
    await expect(page.getByRole('radio', { name: 'Simple stories' })).toBeChecked();
    await button(page, 'Choose genres').click();
    await expect(page.getByRole('checkbox', { checked: true })).toHaveCount(2);
    expect(await stored(page)).toBeNull();
    await accessible(page);
    await button(page, 'Build my library').click();
    await expect(button(page, 'Edit library')).toBeFocused();
    await expect(button(page, 'Hear le quai · the platform')).toBeVisible();
    await expect(button(page, 'Hear une affiche · a poster')).toBeVisible();
    // A real pagehide should flush even when the learner leaves immediately.
    await page.reload();
    await expect(button(page, 'Edit library')).toBeVisible();
    expect(await stored(page)).toMatchObject({
        readingLevel: 'A2', preferredGenres: ['travel', 'mystery'], onboardingComplete: true
    });
    expect(await page.evaluate(() => ['lingolift.v1.fr', 'frenchApp_vocab', 'frenchApp_progress']
        .map(name => localStorage.getItem(name)))).toEqual([null, null, null]);
    await accessible(page, '.lib-home');
    await page.getByLabel('Learning language').selectOption('es');
    await expect(page.locator('.lib-paper')).toHaveCount(0);
    await page.getByLabel('Learning language').selectOption('fr');
    await expect(button(page, 'Edit library')).toBeVisible();
});

test('phone settings edit and cancel independently of placement, checklist and manual think time', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await page.addInitScript(() => {
        if (!localStorage.getItem('frenchApp_progress')) {
            localStorage.setItem('frenchApp_progress', JSON.stringify({ xp: 320, onboardingComplete: true }));
        }
    });
    await page.goto('/french');
    await expect(button(page, 'Choose stories')).toBeVisible();
    await expect(page.locator('.lib-setup')).toHaveCount(0);
    await button(page, 'Settings').click();
    await button(page, 'Edit French library').click();
    await page.getByRole('radio', { name: 'Advanced reader' }).check();
    await button(page, 'Choose genres').click();
    await button(page, 'Save changes').click();
    await expect(button(page, 'Edit French library')).toBeFocused();
    await expect(page.getByLabel('Think time').locator('option:checked')).toHaveText('Auto · Native Pace');
    await page.getByLabel('Think time').selectOption('conversational');
    await button(page, 'Edit French library').click();
    await page.getByRole('radio', { name: 'Simple stories' }).check();
    await page.keyboard.press('Escape');
    await expect(button(page, 'Edit French library')).toBeFocused();
    await expect(page.getByRole('dialog')).toContainText('Advanced reader');
    await page.keyboard.press('Escape');
    await expect(button(page, 'Settings')).toBeFocused();
    await page.reload();
    await expect(button(page, 'Edit library')).toBeVisible();
    expect(await stored(page)).toMatchObject({
        readingLevel: 'B2+', preferredGenres: [], thinkTimeOverride: 'conversational', onboardingComplete: true
    });
    expect(await page.evaluate(() => JSON.parse(localStorage.getItem('frenchApp_progress'))))
        .toMatchObject({ xp: 320, onboardingComplete: true });
    await expect(page.locator('.lib-samples button')).toHaveCount(4);
});

test('setup reflows with 200% text spacing and skipping keeps practice, re-entry and Spanish available', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 740 });
    await page.goto('/');
    await enlargeText(page, '.lib-setup');
    const width = () => page.evaluate(() => document.documentElement.scrollWidth);
    expect(await width()).toBe(320);
    await page.getByRole('radio', { name: 'Comfortable reader' }).check();
    await button(page, 'Choose genres').click();
    expect(await width()).toBe(320);
    await button(page, 'Skip for now').click();
    await expect(button(page, 'Choose stories')).toBeFocused();
    await page.reload();
    await expect(button(page, 'Choose stories')).toBeVisible();
    expect(await stored(page)).toMatchObject({ dismissed: true, onboardingComplete: false, readingLevel: null });
    await button(page, 'Choose stories').click();
    await expect(page.getByRole('radio', { checked: true })).toHaveCount(0);
    await button(page, 'Cancel').click();
    await button(page, 'ball').click();
    await expect(button(page, 'Next')).toBeVisible();
});

test('Spanish first launch never writes to the French library', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('lingolift.language', 'es'));
    await page.goto('/');
    await expect(page.getByLabel('Learning language')).toHaveValue('es');
    await expect(page.locator('.lib-setup')).toHaveCount(0);
    await page.getByLabel('Learning language').selectOption('fr');
    await expect(page.locator('.lib-setup')).toBeVisible();
    expect(await stored(page)).toBeNull();
});

test('backups include preferences and an invalid reading choice cannot partly import a save', async ({ page }) => {
    await page.goto('/french');
    await page.getByRole('radio', { name: 'Comfortable reader' }).check();
    await button(page, 'Choose genres').click();
    await page.getByRole('checkbox', { name: 'Sci-Fi & Fantasy' }).check();
    await button(page, 'Build my library').click();
    await button(page, 'Settings').click();
    const [download] = await Promise.all([page.waitForEvent('download'), button(page, 'Export data').click()]);
    const { libraryPreferences, ...old } = JSON.parse(await readFile(await download.path(), 'utf8'));
    expect(libraryPreferences).toMatchObject({ readingLevel: 'B1', preferredGenres: ['fantasy'] });
    const restore = payload => page.getByLabel('Import from file').setInputFiles({
        name: 'saved.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(payload))
    });
    const xp = () => page.evaluate(() => JSON.parse(localStorage.getItem('frenchApp_progress')).xp);
    const original = await xp();
    const next = { ...old, progress: { ...old.progress, xp: 920 } };
    await restore({ ...next, libraryPreferences: { ...libraryPreferences, readingLevel: 'UNKNOWN' } });
    await expect(page.getByText('Choose a French collection backup.')).toBeVisible();
    expect(await xp()).toBe(original);
    page.once('dialog', dialog => dialog.accept());
    await restore(next);
    await expect.poll(xp).toBe(920);
    await expect(page.getByRole('dialog')).toContainText('Comfortable reader');
    page.once('dialog', dialog => dialog.accept());
    await restore({ ...old, libraryPreferences: { ...libraryPreferences, readingLevel: 'A2' } });
    await expect(page.getByRole('dialog')).toContainText('Simple stories');
    await expect.poll(xp).toBe(original);
    await page.reload();
    await expect(button(page, 'Edit library')).toBeVisible();
    expect(await stored(page)).toMatchObject({ readingLevel: 'A2', preferredGenres: ['fantasy'] });
});
