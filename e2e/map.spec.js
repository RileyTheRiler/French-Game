import { test, expect } from '@playwright/test';
import { initialProfile, stages } from '../src/learning/model';
import { signs } from '../src/learning/data/signs';
import { button, getProfile } from './helpers';

async function startInTown(page, stage, extra = {}, lang = 'fr') {
    await page.addInitScript(
        ({ lang, profile }) => {
            const key = 'lingolift.v1.' + lang;
            if (!localStorage.getItem(key)) {
                localStorage.setItem(key, JSON.stringify(profile));
                localStorage.setItem('lingolift.language', lang);
            }
        },
        {
            lang,
            profile: { ...initialProfile(), highest: stage, position: stage, level: stages[stage].level, ...extra }
        }
    );
    await page.goto('/map');
    await expect(page.locator('.map-pin[aria-current="location"]')).toHaveText(signs[lang][stage]);
}

test.afterEach(async ({ page }) => {
    expect((await page.pageErrors()).map((e) => e.message)).toEqual([]);
});

test.describe('Small phone', () => {
    test.use({ hasTouch: true, viewport: { width: 320, height: 640 }, reducedMotion: 'reduce' });

    async function visibleToys(page) {
        const nav = await page.locator('.ll-nav').boundingBox();
        await expect(page.locator('.ll-toy')).toHaveCount(3);
        for (const toy of await page.locator('.ll-toy').all()) {
            await expect(toy).toBeInViewport({ ratio: 1 });
            const rect = await toy.boundingBox();
            expect(rect.y + rect.height).toBeLessThan(nav.y);
            await toy.tap({ trial: true });
        }
    }

    test('completed library keeps suggestions one tap away without covering the toys', async ({ page }) => {
        await page.goto('/');
        await page.locator('.lib-card').filter({ hasText: 'Simple stories' }).tap();
        await button(page, 'Choose genres').tap();
        await button(page, 'Build my library').tap();
        await expect(button(page, 'Edit library')).toBeFocused();
        await visibleToys(page);
        const words = button(page, 'Suggested words');
        await expect(words).toHaveAttribute('aria-expanded', 'false');
        await words.tap();
        await expect(page.locator('.lib-samples button').first()).toBeVisible();
        await words.tap();
        await visibleToys(page);
        await page.reload();
        await expect(button(page, 'Edit library')).toBeVisible();
        await visibleToys(page);
    });

    test('all three toys fit and locked places allow preview and word inspection only', async ({ page }) => {
        await page.goto('/');
        await expect(button(page, 'Skip for now')).toBeInViewport({ ratio: 1 });
        await button(page, 'Skip for now').tap();
        await expect(button(page, 'Choose stories')).toBeFocused();
        await visibleToys(page);
        await page.locator('.ll-map-link').tap();
        await expect(page.locator('h1')).toHaveText('Bellevue map');
        const pins = page.locator('.map-pin');
        await expect(pins).toHaveCount(7);
        await expect(page.locator('.map-pin[data-locked=true]')).toHaveCount(6);
        await pins.nth(2).tap();
        const detail = page.locator('.map-details');
        await expect(detail).toContainText('Marché');
        await expect(detail).toContainText('5 more words in the playroom');
        await expect(detail).toContainText('Child · Run');
        await expect(detail).toContainText('People to meet');
        await expect(button(page, 'Continue growing')).toBeInViewport({ ratio: 1 });
        await expect(page.locator('.map-pin[aria-current=location]')).toHaveText('Maison');
        await button(page, 'Word sounds').tap();
        await pins.nth(1).locator('[data-pronounce]').tap();
        const dialog = page.getByRole('dialog');
        await expect(dialog).toContainText('Boulangerie');
        await expect(dialog.locator('.pair').filter({ hasText: '/ɑ̃/' })).toContainText('an');
        await button(dialog, 'Close pronunciation').tap();
        await button(page, 'Inspecting words').tap();
        await expect(pins.nth(2)).toHaveAttribute('aria-pressed', 'true');
        expect(await getProfile(page, 'fr')).toBeNull();
        await page.getByLabel('Learning language').selectOption('es');
        await expect(page.locator('h1')).toHaveText('Villa Sol map');
        await expect(page.locator('.map-pin[aria-current=location]')).toHaveText('Casa');
        await pins.nth(6).tap();
        await expect(detail).toContainText('Teatro');
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
        await button(page, 'Continue growing').tap();
        await expect(page.locator('h1')).toHaveText('The playroom');
        expect((await getProfile(page, 'es')).highest).toBe(0);
    });

    test('every Spanish stop is reachable and reduced motion keeps travel immediate', async ({ page }) => {
        await startInTown(page, 6, {}, 'es');
        for (const index of [6, 2, 0, 1, 4, 3, 5]) {
            await page.locator('.map-pin').nth(index).tap();
            await expect(page.locator('.map-name')).toContainText(signs.es[index]);
            const action = page.locator('.map-details .ll-btn');
            await expect
                .poll(async () => {
                    const target = await action.boundingBox();
                    const nav = await page.locator('.ll-nav').boundingBox();
                    return target.y + target.height <= nav.y;
                })
                .toBe(true);
            await action.tap();
            await expect(page.locator('h1')).toHaveText(index ? stages[index].place : 'The playroom');
            expect((await getProfile(page, 'es')).position).toBe(index);
            expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
            await page.locator('.ll-map-link').tap();
        }
        const profile = await getProfile(page, 'es');
        expect(Object.values(profile.visits)).toEqual(Array(7).fill(1));
        expect(profile.records).toEqual({});
    });
});

test('a teenager can cycle with a ticket, deliver it, then revisit the playroom at the same age', async ({
    page
}) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await startInTown(page, 3, { carrying: 'ticket' });
    await expect(page.locator('.map-cargo')).toContainText('Le vendeur de fruits');
    await page.locator('.map-pin').nth(2).press('Enter');
    await button(page, 'Cycle here').press('Enter');
    await expect(page.locator('.map-token')).toHaveAttribute('data-moving', 'true');
    await expect(page.locator('h1')).toHaveText('The market');
    await expect(page.locator('.vehicle.bike')).toBeVisible();
    await button(page, 'Hand it over').click();
    await expect(page.locator('.ll-parcel')).toContainText('Delivery complete');
    await page.locator('.ll-map-link').click();
    await expect(page.locator('.map-cargo')).toHaveCount(0);
    await page.locator('.map-pin').first().click();
    await button(page, 'Cycle here').click();
    await expect(page.locator('.ll-crawler')).toHaveAttribute('data-stage', '3');
    await page.reload();
    await expect(page.locator('h1')).toHaveText('The playroom');
    await expect(page.locator('.ll-room-feedback')).toContainText('Tap the matching picture');
    expect(await getProfile(page, 'fr')).toMatchObject({
        highest: 3,
        position: 0,
        carrying: null,
        journeys: { ticket: true },
        visits: { 2: 1, 0: 1 }
    });
});

test('changing language midway through a trip cancels the arrival', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.clock.install();
    await startInTown(page, 1);
    await page.locator('.map-pin').first().click();
    await button(page, 'Walk here').click();
    await expect(page.locator('.map-token')).toHaveAttribute('data-moving', 'true');
    await page.getByLabel('Learning language').selectOption('es');
    await expect(page.locator('h1')).toHaveText('Villa Sol map');
    await page.clock.runFor(2500);
    await expect(page.locator('h1')).toHaveText('Villa Sol map');
    expect(await getProfile(page, 'es')).toBeNull();
    expect(await getProfile(page, 'fr')).toMatchObject({ position: 1, visits: {} });
});
