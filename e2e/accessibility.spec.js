import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

for (const path of ['/', '/map', '/practice', '/progress', '/sounds', '/check-in', '/practice/build', '/practice/talk', '/practice/falling', '/mission/bakery', '/story/A1', '/meet/bakery', '/meet/last_bus', '/game/voice-call']) {
    test('WCAG scan of '+path, async ({page}) => {
        await page.goto(path);
        await expect(page.locator('h1')).toBeVisible();
        await page.evaluate(()=>document.fonts.ready);
        const { violations } = await new AxeBuilder({page})
            .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
        const failures = violations.map(v => [v.id, ...v.nodes.slice(0,3).map(node=>[node.target, node.failureSummary])]);
        expect(failures).toEqual([]);
    });
}
