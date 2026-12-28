import { test, expect } from '@playwright/test';
import { button, cardId, complete, getProfile } from '../e2e/helpers';
import { playChapterScenes } from '../e2e/kite';
import { courses } from '../src/learning/course';
import { messagesFor } from '../src/learning/messages/content';
import { growth, stages } from '../src/learning/model';
import { errands } from '../src/learning/data/errands';

// This audit uses the public controls. Never seed ability, grant visits, force
// the order of the questions or write to the learner's storage.
async function fits(page, context) {
    const extra = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    expect(extra, context).toBeLessThanOrEqual(1);
}

async function answer(page, item, path) {
    if (item.kind !== 'listen') return complete(page, item, path);
    await button(page, 'Listen').click();
    const choices = page.locator('.ll-choice');
    await expect(choices).toHaveCount(3, { timeout: 12000 });
    await choices.filter({ has: page.getByText(item.answer, { exact: true }) }).click();
    await expect(page.locator('.ll-feedback')).toHaveAttribute('data-result', 'correct');
}

async function playRound(page, course, count, section, path = 0) {
    for (let i = 0; i < count; i++) {
        const id = await cardId(page);
        const item = course.index[id];
        expect(item, id).toBeDefined();
        expect([item.unit, item.kind], id).toContain(section);
        await fits(page, id);
        await answer(page, item, path);
        await fits(page, id + ' feedback');
        await button(page, i + 1 === count ? 'See results' : 'Next').click();
    }
    await expect(page.locator('.ll-summary')).toBeVisible();
    await fits(page, section + ' summary');
}

async function travel(page, place) {
    await page.locator('.ll-map-link').click();
    const pin = page.locator('.map-pin').nth(place);
    await expect(pin).toHaveAttribute('data-locked', 'false');
    await pin.click();
    await page.locator('.map-details .ll-btn').click();
    await expect(page.locator('h1')).toHaveText(stages[place].place);
}

for (const [lang, course] of Object.entries(courses)) {
    test.describe('Complete ' + lang + ' course', () => {
        if (lang === 'es') test.use({ viewport: { width: 360, height: 760 }, hasTouch: true, isMobile: true });

        test('grow up through the missions, travel, deliver and practise every card', async ({ page }) => {
            const errors = [];
            page.on('pageerror', (e) => errors.push(e.message));
            await page.addInitScript(() => Object.defineProperty(window, 'speechSynthesis', { value: undefined }));
            await page.goto('/');
            await page.getByLabel('Learning language').selectOption(lang);
            await expect(page.locator('.ll-who h2')).toHaveText('Baby');
            for (const [i, item] of course.first.slice(0, 5).entries()) {
                await button(page, item.meaning).click();
                await button(page, i === 4 ? 'Go outside' : 'Next').click();
            }
            const messages = messagesFor(course);
            for (let stage = 1; stage < stages.length; stage++) {
                const { level, name } = stages[stage];
                const units = course.units.filter((u) => u.level === level);
                await test.step(level + ' · ' + name, async () => {
                    await expect(page.locator('.ll-who h2')).toHaveText(name);
                    await playChapterScenes(page,lang,stage);
                    const beforeMissions=await getProfile(page,lang);
                    expect(beforeMissions.highest).toBe(stage);
                    expect(growth(beforeMissions).trail.current).toBeUndefined();
                    expect(growth(beforeMissions).ready).toBe(false);
                    for (const [n, unit] of units.entries()) {
                        await travel(page, stage);
                        await page.locator('.ll-local a[href="/mission/' + unit.id + '"]').click();
                        await expect(page.locator('.ll-study h1')).toHaveText(unit.title);
                        await fits(page, unit.id + ' introduction');
                        await button(page, 'Start mission').click();
                        await playRound(page, course, 10, unit.id, n % 2);
                        const profile = await getProfile(page, lang);
                        expect(growth(profile, stage).count).toBe(n + 1);
                        expect(profile.highest).toBe(Math.min(6, stage + Number(n >= 1)));
                        const message = messages.find(task => task.id === unit.id);
                        await page.locator('.ll-summary a[href="/messages/' + unit.id + '"]').click();
                        await expect(page.locator('.fm-card')).toContainText(message.line);
                        await page.getByRole('textbox').fill(message.answer);
                        await button(page, 'Check draft').click();
                        await expect(page.locator('.fm-answer')).toContainText(message.reply);
                        await fits(page, unit.id + ' festival reply');
                        await page.locator('.ll-nav a[href="/"]').click();
                        await expect(page.locator('.ll-map-link')).toBeVisible();
                    }
                    // The second half of a band's missions can be explored
                    // after unlocking the next stage, even on a return trip.
                    const after = await getProfile(page, lang);
                    expect(growth(after, stage).ready).toBe(true);
                    await page.reload();
                    await expect(page.locator('.ll-who h2')).toHaveText(stages[after.highest].name);
                    console.log(lang, level, 'missions complete');
                });
            }
            await expect(page.locator('.ll-grow')).toContainText('completed the growth trail');
            await test.step('Deliver all six parcels', async () => {
                for (const errand of errands) {
                    await travel(page, errand.from);
                    await button(page, 'Pick up').click();
                    await expect(page.locator('.ll-parcel')).toContainText(errand[lang][0]);
                    await travel(page, errand.to);
                    await button(page, 'Hand it over').click();
                    await expect(page.locator('.ll-parcel')).toContainText(errand[lang][1]);
                    await button(page, 'Done').click();
                }
            });
            for (const { level } of stages.slice(1)) {
                await test.step(level + ' · free practice', async () => {
                    // Four missions introduced eight of the 24 retrieval cards.
                    // Two fresh batches of eight cover the rest. The builder
                    // will revisit one model per mission in its round of eight.
                    for (const mode of ['recall', 'recall', 'build', 'speak', 'everyday', 'fix']) {
                        await page.locator('.ll-nav a[href="/practice"]').click();
                        await button(page, level).click();
                        await page.locator('.ll-modes a[href="/practice/' + mode + '"]').click();
                        await playRound(page, course, mode === 'fix' ? 4 : 8, mode);
                    }
                    const profile = await getProfile(page, lang);
                    const missing = course.bank.filter(
                        (item) => item.level === level && !profile.records[item.id]
                    );
                    expect(missing.map((item) => item.id)).toEqual([]);
                    console.log(lang, level, 'all cards practised');
                });
            }
            await page.goto('/');
            await expect(page.locator('.ll-who h2')).toHaveText('Mentor');
            const profile = await getProfile(page, lang);
            expect(profile.placement).toBeNull();
            expect(Object.keys(profile.completed).length).toBe(course.units.length);
            expect(Object.keys(profile.journeys).length).toBe(errands.length);
            expect(Object.keys(profile.messages)).toHaveLength(messages.length);
            expect(Object.values(profile.messages).every(entry=>entry.first==='matched' && entry.finished)).toBe(true);
            for (const item of course.bank) {
                const record = profile.records[item.id];
                expect(record.misses, item.id).toBe(0);
                if (item.kind === 'speak') {
                    expect(record.assisted, item.id).toBe(1);
                    expect(record.attempts, item.id).toBe(0);
                } else {
                    expect(record.correct, item.id).toBeGreaterThan(0);
                }
            }
            await page.getByLabel('Learning language').selectOption(lang === 'fr' ? 'es' : 'fr');
            await expect(page.locator('.ll-who h2')).toHaveText('Baby');
            expect(errors).toEqual([]);
        });
    });
}
