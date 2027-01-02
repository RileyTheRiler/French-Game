import { test, expect } from '@playwright/test';
import { button } from '../e2e/helpers';
import { clientEvents, installVoicePeer } from '../e2e/voice-peer';
import { scenes } from '../server/voice/scenes';
import { pointerText } from '../src/services/realtime/protocol';

// Walk every authored target in its actual scene. Alternate between narrow
// touch screens and desktop layouts. The peer uses silent tracks and handles
// admission locally. An accidental network request fails this audit.
for (const [index, scene] of scenes.entries()) {
    test.describe(scene.id, () => {
        const mobile = index % 2 === 0;
        test.use({ hasTouch: true, isMobile: mobile, viewport: mobile ?
            { width: 320, height: 640 } : { width: 1280, height: 840 } });

        test('point in order without prompting a reply or awarding credit', async ({ page, baseURL }) => {
            const errors = [];
            page.on('pageerror', error => errors.push(error.message));
            await page.route('**/*', route => {
                const url = new URL(route.request().url());
                if (url.origin === new URL(baseURL).origin && !url.pathname.startsWith('/api/')) return route.continue();
                errors.push('Unexpected network request');
                return route.abort();
            });
            await page.addInitScript(installVoicePeer, {});
            const market = scene.id.startsWith('market-');
            if (market || scene.chapterId) {
                await page.addInitScript(() => localStorage.setItem('frenchApp_progress', JSON.stringify({ xp: 23000 })));
            }
            if (market) {
                await page.goto('/culture-map');
                await page.locator('#city-' + scene.id.slice('market-'.length)).tap();
                await button(page, 'Cuisine').tap();
            } else {
                const name = scene.chapterId ? 'chapter=' + scene.chapterId : 'scene=' + scene.id;
                await page.goto('/game/voice-call?' + name);
            }

            const progress = () => page.evaluate(() => JSON.parse(localStorage.getItem('frenchApp_progress')));
            await button(page, 'Live voice').tap();
            await page.getByLabel('Private invitation').fill('private-test-invitation-never-for-real-use');
            expect(await page.evaluate(() => window.voiceLab.microphones)).toBe(0);
            const before = await progress();
            await button(page, 'Connect microphone').tap();
            await expect(button(page, 'End live call')).toBeVisible({ timeout: 9500 });
            await expect.poll(() => clientEvents(page, 'response.create')).toHaveLength(1);
            expect(await page.evaluate(() => window.voiceLab.requests[2].body.sceneId)).toBe(scene.id);

            const targets = page.locator(market ? '.voice-session button[aria-label^="Listen to "]' : '.counter-items .counter-item');
            await expect(targets).toHaveCount(scene.items.length);
            for (const [position, item] of scene.items.entries()) {
                const target = targets.nth(position);
                await expect(target).toHaveAccessibleName((market ? 'Listen to ' : '') + item.term);
                if (market && !mobile && position === 0) await target.hover();
                else if (market || position === 1) await target.focus();
                else await target.tap();
                await expect.poll(async () => (await clientEvents(page, 'conversation.item.create'))
                    .at(-1)?.item.content[0].text).toBe(pointerText(item));
            }
            const events = await clientEvents(page, 'conversation.item.create');
            expect(events.map(e => e.item.content[0].text)).toEqual(scene.items.map(pointerText));
            expect(events.every(e => e.item.role === 'system' && e.item.content.length === 1)).toBe(true);
            expect(await clientEvents(page, 'response.create')).toHaveLength(1);
            expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);

            await button(page, 'End live call').tap();
            await expect.poll(() => page.evaluate(() => window.voiceLab.input.getAudioTracks()[0].readyState)).toBe('ended');
            expect(await page.evaluate(() => window.voiceLab.client.readyState)).toBe('closed');
            const after = await progress();
            expect(after.xp).toBe(before.xp);
            expect(after.voiceObjectives).toEqual(before.voiceObjectives);
            expect(errors).toEqual([]);
        });
    });
}
