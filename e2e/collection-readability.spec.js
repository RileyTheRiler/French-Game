import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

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
            .include('[aria-label="French activities"]')
            .include('[aria-label="Shop"]')
            .include('[aria-label="This week"]')
            .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
        expect(violations.map(v => [v.id, v.nodes.map(node => node.failureSummary)])).toEqual([]);
        await last.press('Enter');
        await expect(page).toHaveURL('/lab/sentence-blueprint');
        expect(await page.pageErrors()).toEqual([]);
    });
}
