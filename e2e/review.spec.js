import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { button } from './helpers';
import { GRAMMAR_DRILLS, grammarExamples } from '../src/data/grammar';
import { vocabularyList } from '../src/data/vocabulary';
import { getSentencesForWord } from '../src/data/contextClozeData';
import { ACHIEVEMENTS } from '../src/data/achievements';
const main = (page) => page.locator('main');
const click = (page, label) => button(page, label).click();
const score = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('frenchApp_progress'))?.xp || 0);
const sound = (page) => page.evaluate(() => window.spoken);
const fits = async (page) =>
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
        page.viewportSize().width
    );
async function scan(page) {
    await page.evaluate(() => document.fonts.ready);
    const { violations } = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();
    expect(violations.map((v) => [v.id, ...v.nodes.slice(0, 2).map((n) => [n.target, n.failureSummary])])).toEqual(
        []
    );
    await fits(page);
}

test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 320, height: 740 });
    await page.addInitScript(() => {
        Object.defineProperty(window, 'speechSynthesis', { value: undefined });
        window.spoken = 0;
        const play = HTMLMediaElement.prototype.play;
        HTMLMediaElement.prototype.play = async function () {
            await play.call(this);
            if (this.src.startsWith('blob:')) window.spoken++;
        };
    });
});
test.afterEach(async ({ page }) => {
    expect((await page.pageErrors()).map((e) => e.message)).toEqual([]);
});

async function hear(page, text) {
    const count = await sound(page);
    await click(page, 'Hear ' + text);
    await expect.poll(() => sound(page)).toBe(count + 1);
}

async function seed(page, ids, options = {}) {
    const words = ids.map((id) => (typeof id === 'string' ? vocabularyList.find((w) => w.id === id) : id));
    await page.addInitScript(
        ({ words, options }) => {
            if (!localStorage.getItem('frenchApp_vocab'))
                localStorage.setItem('frenchApp_vocab', JSON.stringify(words));
            if (!localStorage.getItem('frenchApp_progress'))
                localStorage.setItem('frenchApp_progress', JSON.stringify(options));
        },
        { words, options }
    );
}
const saved = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('frenchApp_vocab')));
const progress = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('frenchApp_progress')));
async function basePoints(page) {
    const stats = await progress(page);
    return (
        stats.xp -
        ACHIEVEMENTS.filter((a) => stats.unlockedAchievements.includes(a.id)).reduce(
            (sum, a) => sum + a.xpReward,
            0
        )
    );
}
async function contextLine(page, id) {
    const text = await main(page).locator('h2').innerText();
    const sentence = getSentencesForWord(id).find((item) => item.english === text);
    expect(sentence).toBeTruthy();
    return sentence;
}
test('SRS review reveals structured and string examples, marks a miss only once and respects due dates', async ({
    page
}) => {
    test.setTimeout(90000);
    await seed(page, [
        'b1',
        'f4',
        { id: 'old', french: 'bonjour', english: 'hello', example: 'Bonjour, comment ça va ?' }
    ]);
    await page.goto('/game/srs-review');
    await expect(main(page)).toContainText('Word 1 of 3');
    await click(page, 'Reveal translation');
    await expect(main(page)).toContainText(vocabularyList[0].example.english);
    await hear(page, vocabularyList[0].example.french);
    await scan(page);
    await page.getByRole('button', { name: /^Good/ }).press('Enter');
    await expect(main(page)).toContainText('Word 2 of 3');
    const sentence = await contextLine(page, 'f4');
    const choices = page.getByRole('group', { name: 'Missing word' }).getByRole('button');
    const labels = await choices.allTextContents();
    await choices.nth(labels.findIndex((l) => l !== sentence.answer)).press('Enter');
    await expect(main(page)).toContainText(sentence.french);
    await expect(page.getByRole('button', { name: /^Easy/ })).toHaveCount(0);
    await hear(page, sentence.french);
    await click(page, 'Save for more practice');
    await click(page, 'Reveal translation');
    await expect(main(page)).toContainText('Bonjour, comment ça va ?');
    await page.getByRole('button', { name: /^Hard/ }).click();
    await expect(main(page)).toContainText('2 recalled · 20 XP');
    await scan(page);
    await expect.poll(() => score(page)).toBe(20);
    const records = await saved(page);
    expect(records.map((w) => w.reviewHistory.map((r) => r.grade))).toEqual([[4], [1], [3]]);
    expect(records.every((w) => w.nextReview > Date.now())).toBe(true);
    await page.reload();
    await expect(main(page)).toContainText('All Caught Up');
});

test('SRS review accepts an inflected answer and applies the adaptive interval', async ({ page }) => {
    const previous = vocabularyList.find((w) => w.id === 'c3');
    await seed(page, [
        { ...vocabularyList[0], srs: { dueDate: Date.now() - 8 * 86400000, interval: 1, repetition: 1 } },
        {
            ...previous,
            reviewHistory: Array(5).fill({ correct: false, timestamp: Date.now() - 5 }),
            lapses: 3,
            srs: { dueDate: Date.now() - 86400000, repetition: 2, ef: 2.5, interval: 6 }
        }
    ]);
    await page.goto('/game/srs-review');
    await click(page, 'Reveal translation');
    await page.getByRole('button', { name: /^Again/ }).click();
    const line = await contextLine(page, 'c3');
    await button(page.getByRole('group', { name: 'Missing word' }), line.answer).press('Enter');
    await expect(main(page)).toContainText('Correct');
    await expect(main(page)).toContainText(line.french);
    await page.getByRole('button', { name: /^Good/ }).click();
    await expect.poll(() => score(page)).toBe(10);
    const card = (await saved(page)).find((w) => w.id === 'c3');
    expect(card.srs.repetition).toBe(3);
    expect(card.srs.interval).toBeLessThan(15);
    expect(card.srs.interval).toBeGreaterThan(0);
});

async function completeMix(page, guided = false) {
    const reached = new Set();
    const turn = page.locator('[data-turn]');
    for (let i = 0; i < 6; i++) {
        await expect(main(page)).toContainText('Challenge ' + (i + 1) + ' of');
        const type = await turn.getAttribute('data-turn');
        const id = await turn.getAttribute('data-word');
        const word = vocabularyList.find((w) => w.id === id);
        reached.add(type);
        if (type === 'cloze') {
            const line = await contextLine(page, id);
            await button(page.getByRole('group', { name: 'Missing word' }), line.answer).click();
            await expect(turn).toContainText(line.french);
            if (!i && !guided) {
                await hear(page, line.french);
                await scan(page);
            }
        } else if (type === 'grammar') {
            const q = await turn.getAttribute('data-question');
            await button(
                page.getByRole('group', { name: 'Answer choices' }),
                GRAMMAR_DRILLS.find((d) => d.id === q).answer
            ).click();
            await expect(turn).toContainText(grammarExamples[q][0]);
        } else if (type === 'recall') {
            await click(page, 'Reveal French');
            await expect(turn).toContainText(word.example.french);
            await click(page, 'Got it');
            continue;
        } else {
            if (type === 'listen') {
                const before = await sound(page);
                await click(page, 'Listen to the word');
                await expect.poll(() => sound(page)).toBe(before + 1);
                if (guided) await click(page, 'Show word · guided');
            }
            await button(page.getByRole('group', { name: 'Answer choices' }), word.english).click();
            await expect(turn).toContainText(word.example.french);
        }
        await click(page, 'Continue');
    }
    expect(reached).toEqual(new Set(['cloze', 'grammar', 'translate', 'listen', 'recall']));
}

test('Daily Mix awards the last turn without a timer and excludes a revealed listening prompt', async ({
    page
}) => {
    test.setTimeout(90000);
    await seed(page, ['b1', 'f4', 'b2', 'o2', 'fam1'], { speedRoundEnabled: false });
    await page.goto('/game/daily-mix');
    await completeMix(page, true);
    await expect(main(page)).toContainText('4 of 4 correct without help');
    await expect(main(page)).toContainText('2 guided or self-checked');
    await expect.poll(() => basePoints(page)).toBe(110);
    const words = await saved(page);
    expect(words.map((w) => w.reviewHistory.length).sort()).toEqual([0, 1, 1, 1, 1]);
    await expect(main(page)).toContainText((await score(page)) + ' XP · 25 coins');
    await scan(page);
});

test('Daily Mix speed round pauses on inspection and includes the final match in the saved result', async ({
    page
}) => {
    test.setTimeout(90000);
    await page.clock.install();
    await seed(page, ['b1', 'f4', 'b2', 'o2', 'fam1']);
    await page.goto('/game/daily-mix');
    await completeMix(page);
    await click(page, 'Start speed round');
    const q = page.locator('[data-speed]');
    const target = await q.getAttribute('data-speed');
    await q.locator('[data-pronounce]').first().click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.clock.fastForward(40000);
    await page.keyboard.press('Escape');
    await click(page, 'Resume');
    const options = page.getByRole('group', { name: 'Answer choices' });
    await button(options, vocabularyList.find((w) => w.id === target).english).click();
    await expect(q).toContainText('1 match');
    await page.clock.fastForward(40000);
    await expect(main(page)).toContainText('1 match · 5 bonus XP');
    await click(page, 'Finish round');
    await expect(main(page)).toContainText('5 of 5 correct without help');
    await expect.poll(() => basePoints(page)).toBe(135);
    await expect(main(page)).toContainText((await score(page)) + ' XP · 25 coins');
    expect((await saved(page)).map((w) => w.reviewHistory.length)).toEqual([1, 1, 1, 1, 1]);
});
