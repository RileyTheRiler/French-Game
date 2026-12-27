import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { button } from './helpers';
import { verbChallenges, VERB_DATA, TENSES } from '../src/data/verbData';
import { agreementExamples } from '../src/data/patternDrillsData';

const main = (page) => page.locator('main');
const click = (page, label) => button(page, label).click();
const blitz = (page) => page.goto('/game/conjugation-blitz');
const form = (page) => page.getByRole('textbox', { name: 'Verb form' });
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

async function verbCard(page) {
    await expect(form(page)).toBeEditable();
    const name = await main(page).locator('h2').innerText();
    const tense = await main(page).locator('strong [data-phrase]').first().innerText();
    const pronoun = await page.locator('#blitz-rule [data-phrase]').innerText();
    const card = verbChallenges.find(
        (c) => c.verb.infinitive === name && c.tense.label === tense && c.pronoun === pronoun
    );
    expect(card).toBeTruthy();
    await expect(page.locator('#blitz-sentence')).toContainText(card.ending);
    return card;
}

test('Enter submits only one answer, a learner can hear and practise a missed form', async ({ page }) => {
    test.setTimeout(100000);
    await blitz(page);
    await click(page, 'Untimed practice');
    const unique = new Set();
    let first;
    for (let i = 0; i < 10; i++) {
        const card = await verbCard(page);
        unique.add(card.sentence);
        if (i === 0) {
            first = card;
            await expect(form(page)).toBeFocused();
            await form(page).press('Enter');
            await expect(button(page, 'Submit')).toBeDisabled();
            await form(page).fill('xx');
            await form(page).selectText();
            await click(page, 'ê');
            await expect(form(page)).toHaveValue('ê');
        } else {
            await form(page).fill(i === 1 ? card.sentence : card.answer);
        }
        await form(page).press('Enter');
        await expect(main(page)).toContainText(i ? 'Correct ·' : 'Check the form ·');
        await expect(main(page)).toContainText(card.sentence);
        await fits(page);
        if (i === 0) {
            await click(page, 'Hear ' + card.sentence);
            await expect.poll(() => sound(page)).toBe(1);
        }
        await click(page, i === 9 ? 'See results' : 'Next verb');
    }
    expect(unique.size).toBe(10);
    await expect(main(page)).toContainText('9 of 10 correct');
    await expect.poll(() => score(page)).toBe(18);
    await fits(page);
    await click(page, 'Practise missed forms');
    const retry = await verbCard(page);
    expect(retry).toBe(first);
    await form(page).fill(retry.phrase);
    await click(page, 'Submit');
    await click(page, 'See results');
    await expect(main(page)).toContainText('1 of 1 correct');
    await expect.poll(() => score(page)).toBe(20);
    await click(page, 'Choose round');
    await expect(button(page, 'Start game')).toBeVisible();
});

test('Blitz pauses for a word, handles expiry once and distinguishes an empty game', async ({ page }) => {
    test.setTimeout(85000);
    await page.clock.install();
    await blitz(page);
    await click(page, 'Start game');
    const item = await verbCard(page);
    await main(page).locator('h2 [data-pronounce]').click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await expect(form(page)).toBeDisabled();
    await page.clock.fastForward(70000);
    await page.keyboard.press('Escape');
    await click(page, 'Resume');
    await form(page).fill(item.answer);
    await form(page).press('Enter');
    await expect(main(page).getByRole('status')).toContainText(item.phrase);
    await click(page, 'Pause');
    await expect(form(page)).toBeDisabled();
    await click(page, 'Resume');
    await page.clock.fastForward(70000);
    await expect(main(page)).toContainText('1 of 1 correct');
    await expect.poll(() => score(page)).toBe(2);
    await click(page, 'Play again');
    await page.clock.fastForward(70000);
    await expect(main(page)).toContainText('No answers yet');
    expect(await score(page)).toBe(2);
});

test('WCAG · small-screen Conjugation Blitz and correction', async ({ page }) => {
    test.setTimeout(95000);
    await blitz(page);
    await expect(button(page, 'Start game')).toBeVisible();
    await scan(page);
    await click(page, 'Untimed practice');
    await expect(form(page)).toBeEditable();
    await scan(page);
    await click(page, 'Skip');
    await expect(main(page)).toContainText('Skipped');
    await scan(page);
});

const table = (page) => main(page).locator('[data-pattern-type]');
const possible = (page) => page.getByRole('group', { name: 'Possible forms' });
const models = (page) => main(page).getByRole('button', { name: /^Hear / });

async function startDrill(page, mode) {
    await page.goto('/learn/pattern-drills');
    await click(page, mode);
    await click(page, 'Start 10 exercises');
    await expect(table(page)).toBeVisible();
}

async function fillTable(page, wrong = false) {
    const infinitive = await table(page).locator('h2').innerText();
    const verb = VERB_DATA.find((item) => item.infinitive === infinitive);
    const label = await table(page).locator('form p [data-phrase]').innerText();
    const tense = TENSES.find((item) => item.label === label).id;
    const blanks = main(page).getByRole('textbox');
    await expect(blanks).toHaveCount(2);
    await expect(models(page)).toHaveCount(4);
    await expect(button(page, 'Check answers')).toBeDisabled();
    for (const [i, box] of (await blanks.all()).entries()) {
        const name = await box.getAttribute('name');
        await box.fill(wrong && i === 0 ? 'x' : verb.conjugations[tense][name]);
    }
    await blanks.last().press('Enter');
    await expect(models(page)).toHaveCount(6);
    await expect(table(page)).toContainText(wrong ? 'Review the forms' : 'That’s right');
}

async function chooseForm(page, wrong = false) {
    const question = table(page);
    const name = await question.locator('h2').innerText();
    const pattern = (await question.getAttribute('data-pattern-type')) === 'pattern_completion';
    const buttons = possible(page).getByRole('button');
    const texts = await buttons.allTextContents();
    expect(new Set(texts).size).toBe(texts.length);
    let answer;
    if (pattern) {
        expect(texts).toHaveLength(3);
        const subject = await question
            .locator('[data-pronoun]')
            .filter({ hasText: '___' })
            .getAttribute('data-pronoun');
        answer = VERB_DATA.find((verb) => verb.infinitive === name).conjugations.present[subject];
    } else {
        const prompt = await question.locator('p').nth(1).innerText();
        const adjective = prompt.match(/“([^”]+)”/)[1];
        const exercise = agreementExamples.find(
            (item) => item.noun.fullNoun === name && item.adjective.meaning === adjective
        );
        answer = exercise.correctAnswer;
    }
    expect(texts).toContain(answer);
    await button(possible(page), wrong ? texts.find((t) => t !== answer) : answer).click();
    await expect(question).toContainText(wrong ? 'Check the model' : 'That’s right');
    await expect(question).toContainText(answer);
}

test('mixed drills show the other forms, teach agreement, accept Enter and finish ten different turns', async ({
    page
}) => {
    test.setTimeout(115000);
    await startDrill(page, 'Mixed Practice');
    const visited = new Set();
    for (let i = 0; i < 10; i++) {
        await expect(table(page)).toContainText(i + 1 + ' of 10');
        const type = await table(page).getAttribute('data-pattern-type');
        visited.add(type);
        if (type === 'conjugation_table') await fillTable(page);
        else await chooseForm(page);
        await fits(page);
        await click(page, i === 9 ? 'See results' : 'Next exercise');
    }
    expect(visited.size).toBe(3);
    await expect(main(page)).toContainText('10 of 10 correct without help');
    await expect
        .poll(() =>
            page.evaluate(() => JSON.parse(localStorage.getItem('frenchApp_progress')).patternDrillsCompleted)
        )
        .toBe(1);
    await click(page, 'Play again');
    await expect(table(page)).toContainText('1 of 10');
    await click(page, 'Go back to previous page');
    await expect(page).toHaveURL(/\/french$/);
});

test('a learner can fill a table, hear the models, see errors and take guided help', async ({ page }) => {
    test.setTimeout(95000);
    await startDrill(page, 'Conjugation Tables');
    const boxes = main(page).getByRole('textbox');
    await boxes.last().fill('x');
    await click(page, 'é');
    await expect(boxes.last()).toHaveValue('xé');
    await expect(boxes.first()).toHaveValue('');
    await fillTable(page, true);
    await expect(table(page)).toContainText('You wrote · x');
    await models(page).first().click();
    await expect.poll(() => sound(page)).toBe(1);
    await click(page, 'Next exercise');
    await click(page, 'Show table · guided');
    await expect(table(page)).toContainText('Guided practice');
    await expect(models(page)).toHaveCount(6);
    expect(await score(page)).toBe(0);
});

test('inspect a pattern choice and take a hint without scoring a recall', async ({ page }) => {
    await startDrill(page, 'Pattern Completion');
    await click(page, 'Sounds');
    await possible(page).locator('[data-pronounce]').first().click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.keyboard.press('Escape');
    await click(page, 'Done');
    await click(page, 'Show hint');
    await chooseForm(page);
    await expect(table(page)).toContainText('Guided practice');
    expect(await score(page)).toBe(0);
    await click(page, 'Next exercise');
    await chooseForm(page, true);
    await expect(models(page)).toHaveCount(6);
});

test('WCAG · French agreement, explanation and adjective example', async ({ page }) => {
    test.setTimeout(90000);
    await startDrill(page, 'Agreement Matching');
    await scan(page);
    await chooseForm(page, true);
    await models(page).first().click();
    await expect.poll(() => sound(page)).toBe(1);
    await scan(page);
});

test('WCAG · French verb table and its corrected forms', async ({ page }) => {
    test.setTimeout(90000);
    await startDrill(page, 'Conjugation Tables');
    await scan(page);
    await fillTable(page, true);
    await scan(page);
});
