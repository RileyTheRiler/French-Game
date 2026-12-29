import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { enlargeText } from './reading';

test.use({ timezoneId: 'UTC' });

for (const [width, motion] of [[320, 'reduce'], [1280, 'no-preference']]) {
    test('French menu · the last activity and weekday labels are readable at ' + width, async ({ page }) => {
        await page.setViewportSize({ width, height: 790 });
        await page.emulateMedia({ reducedMotion: motion });
        // Wednesday guarantees a past day, today and a future day in the same view.
        await page.clock.setFixedTime(new Date('2026-12-30T14:00:00Z'));
        await page.addInitScript(() => {
            localStorage.setItem('frenchApp_progress', JSON.stringify({
                coins: 50, xp: 0, onboardingComplete: true,
                weeklyGoal: { currentWeekStart: '2026-12-28T00:00:00.000Z', sessionsThisWeek: ['Mon Dec 28 2026'] }
            }));
        });
        await page.goto('/french');
        const gameList = page.getByRole('region', { name: 'French activities' });
        const last = gameList.getByRole('button', { name: /Sentence Architect/ });
        await expect(last).toBeEnabled();
        // Focus and click targets must not precede their labels in a staggered reveal.
        expect(await last.evaluate(button => {
            for (let node = button; node && node.id !== 'main-content'; node = node.parentElement) {
                if (getComputedStyle(node).opacity !== '1') return false;
            }
            return true;
        })).toBe(true);
        await last.focus();
        await expect(last).toBeFocused();

        const shop = page.getByRole('button', { name: 'Shop', exact: true });
        await expect(shop).toHaveAccessibleDescription('50 coins');
        const days = page.getByRole('list', { name: 'This week' }).getByRole('listitem');
        await expect(days).toHaveCount(7);
        await expect(days.first()).toContainText('Monday, completed');
        await expect(days.nth(2)).toHaveAttribute('aria-current', 'date');
        await expect(days.last()).toContainText('Sunday');
        await page.evaluate(() => document.fonts.ready);
        expect(await days.evaluateAll(chips => chips.filter(chip => {
            const rect = chip.getBoundingClientRect();
            return rect.left < 0 || rect.right > innerWidth || chip.scrollWidth > chip.clientWidth + 1;
        }).map(chip => chip.innerText))).toEqual([]);

        const { violations } = await new AxeBuilder({ page })
            .include('#collection-activities')
            .include('[aria-label="Shop"]')
            .include('[aria-label="This week"]')
            .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
        expect(violations.map(v => [v.id, v.nodes.map(node => node.failureSummary)])).toEqual([]);
        await last.press('Enter');
        await expect(page).toHaveURL('/lab/sentence-blueprint');
        expect(await page.pageErrors()).toEqual([]);
    });
}

test('jump from the first shortcuts, search both languages and open the right activity', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 690 });
    await page.goto('/french');
    const profile = () => page.evaluate(() => ['es','fr'].map(lang => localStorage.getItem('lingolift.v1.' + lang)));
    const before = await profile();
    const jump = page.getByRole('button', { name: 'Browse all 39 activities' });
    const menu = page.getByRole('region', { name: 'French activities' });
    const input = menu.getByRole('searchbox', { name: 'Find an activity' });
    const cards = menu.locator('#activity-results button');
    await jump.click();
    await expect(input).toBeFocused();
    await expect(input).toBeInViewport();
    await expect(cards).toHaveCount(39);
    await expect(menu.locator('button:disabled')).toHaveCount(0);
    await input.fill('dictee');
    await expect(cards).toHaveCount(1);
    await expect(cards.first()).toContainText('La Dictée');
    await input.press('Escape');
    await expect(input).toBeFocused();
    await expect(cards).toHaveCount(39);
    await input.fill('unlisted activity');
    await expect(cards).toHaveCount(0);
    await expect(menu.getByRole('status')).toContainText('No matches');
    await menu.getByRole('button', { name: 'Clear' }).click();
    await expect(input).toBeFocused();
    await input.fill('Prononciation');
    await input.press('Enter');
    await expect(cards.first()).toBeFocused();
    await expect(cards.first()).toContainText('Pronunciation Coach');
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL('/pronunciation');
    await expect(page.getByRole('heading', { name: 'Pronunciation Coach' })).toBeVisible();
    expect(await profile()).toEqual(before);
    expect(await page.pageErrors()).toEqual([]);
});

test('French menu labels keep the English title searchable and the return shortcut usable', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 700 });
    await page.goto('/french');
    await page.getByRole('button', { name: 'Show French menu labels' }).click();
    const jump = page.getByRole('button', { name: 'Voir les 39 activités' });
    await jump.press('Enter');
    const menu = page.getByRole('region', { name: 'Activités de français' });
    const input = menu.getByRole('searchbox', { name: 'Chercher une activité' });
    await expect(input).toBeFocused();
    await input.fill('falling words');
    await expect(menu.getByRole('status')).toHaveText('1 sur 39 activités');
    await expect(menu.getByRole('heading', { name: 'Mots qui tombent' })).toBeVisible();
    await menu.getByRole('button', { name: 'Retour à l’accès rapide' }).click();
    await expect(page.getByRole('link', { name: 'Cartes mémoire' })).toBeFocused();
    await jump.click();
    await expect(input).toHaveValue('falling words');
    await menu.getByRole('button', { name: 'Effacer' }).click();
    await input.fill('Daily mix');
    await expect(menu.getByRole('heading', { name: 'Défi du jour' })).toBeVisible();
    await menu.getByRole('button', { name: /Défi du jour/ }).click();
    await expect(page).toHaveURL('/game/daily-mix');
    expect(await page.pageErrors()).toEqual([]);
});

test('the collection reflows with enlarged text and keeps a short result near the search box', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 710 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/french');
    const language = page.getByRole('button', { name: 'Show French menu labels' });
    const input = page.getByRole('searchbox', { name: 'Find an activity' });
    await expect(language).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    expect(await language.locator('span').evaluate(el => el.getClientRects().length)).toBe(1);
    await page.getByRole('button', { name: 'Browse all 39 activities' }).click();
    const top = (await input.boundingBox()).y;
    await input.fill('nothing to open');
    await expect(page.locator('#activity-results button')).toHaveCount(0);
    expect(Math.abs((await input.boundingBox()).y - top)).toBeLessThan(3);
    await input.press('Escape');
    await enlargeText(page, '#main-content');
    for (const selector of ['.collection-start', '#collection-activities']) {
        const clipped = await page.locator(selector).evaluate(root =>
            [...root.querySelectorAll('h1,h2,h3,h4,p,a,button,li,label,select,input')].flatMap(el => {
                const rect = el.getBoundingClientRect();
                if (!rect.width || !rect.height || el.closest('.sr-only,[aria-hidden="true"]')) return [];
                return rect.left < -1 || rect.right > innerWidth + 1 ||
                    (!el.matches('select,input') && el.scrollWidth > el.clientWidth + 3)
                    ? [el.tagName + ' ' + el.textContent.trim().slice(0, 50)] : [];
            }));
        expect(clipped).toEqual([]);
    }
});
