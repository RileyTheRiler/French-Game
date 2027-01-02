import { test, expect } from '@playwright/test';
import { recordingCheck } from '../scripts/recording-check.mjs';
import { enlargeText } from '../e2e/reading';
import { catalog } from '../src/utils/libraryFilters';
import { nextQuestion } from '../src/data/library/followUps';

// The longest word, its punctuation and the two prompts vary by chapter.
// Test each authored text, including the regional shelves, on a narrow phone.
test.use({ hasTouch: true, isMobile: true, viewport: { width: 320, height: 640 } });

async function fits(page) {
    const problems = await page.evaluate(async () => {
        await document.fonts.ready;
        const issues = [];
        if (document.documentElement.scrollWidth > innerWidth + 1) issues.push('horizontal page overflow');
        for (const node of document.querySelectorAll(':is(.bookshop, .sound-popover) :is(button, a, textarea, h1, h2, p, summary, li), .sound-popover')) {
            const box = node.getBoundingClientRect();
            if (!box.width || !box.height) continue;
            if (box.left < -1 || box.right > innerWidth + 1 ||
                (node.clientWidth && node.scrollWidth > node.clientWidth + 3)) {
                issues.push(node.tagName + ' ' + node.textContent.slice(0, 40));
            }
        }
        return issues;
    });
    expect.soft(problems).toEqual([]);
}

for (const chapter of catalog) {
    test('French reader and both discussion turns at 200% · ' + chapter.title, async ({ page }) => {
        const errors = [];
        page.on('pageerror', error => errors.push(error.message));
        const button = name => page.getByRole('button', { name, exact: true });
        // Cover the locked regions with an existing learner. The main browser
        // suite separately checks the locks for a new reader.
        if (chapter.region !== 'paris') {
            await page.addInitScript(() => {
                if (!localStorage.getItem('frenchApp_progress')) {
                    localStorage.setItem('frenchApp_progress', JSON.stringify({ xp: 23000 }));
                }
            });
        }
        await page.goto('/librairie/' + chapter.id);
        const words = page.locator('.book-story [data-pronounce]');
        const glosses = [...chapter.titleGlosses, ...chapter.paragraphs.flatMap(p => p.glosses)];
        await expect(words).toHaveCount(glosses.length);
        expect(await words.evaluateAll(nodes => nodes.map(n => n.dataset.gloss))).toEqual(glosses);
        await fits(page);
        const listen = await recordingCheck(page, 'fr');
        for (const [index, paragraph] of chapter.paragraphs.entries()) {
            await listen(page, paragraph.text, 'Listen to paragraph ' + (index + 1));
        }
        await button('Stop paragraph ' + chapter.paragraphs.length).tap();
        await enlargeText(page, '.bookshop');
        await fits(page);
        const longest = await words.evaluateAll(nodes => nodes.reduce((at, word, i) =>
            word.textContent.length > nodes[at].textContent.length ? i : at, 0));
        await words.nth(longest).tap();
        await expect(page.locator('.sound-popover')).toContainText(glosses[longest]);
        await fits(page);
        await page.locator('.sound-popover .lib-save').tap();
        await expect(page.locator('.sound-popover .lib-save')).toContainText('Due for review');
        await page.keyboard.press('Escape');
        await expect(words.nth(longest)).toBeFocused();
        await page.locator('.book-answer').nth(chapter.quiz.answer).tap();
        await expect(page.getByText('Chapter read', { exact: true })).toBeVisible();
        await fits(page);
        await page.getByRole('link', { name: 'Discuss This Chapter' }).tap();
        await page.getByText('Story recap and useful words').tap();
        await expect(page.locator('.guided-review')).toContainText(chapter.summary);
        const discuss = await recordingCheck(page, 'fr');
        for (const turn of [chapter.discussion, nextQuestion(chapter)]) {
            await expect(page.locator('.guided-spoken').first()).toContainText(turn.question);
            await discuss(page, turn.question, 'Hear the question');
            await button('Show English').tap();
            await page.getByLabel('Your reply in French').fill(turn.example);
            await button('Compare replies').tap();
            await expect(page.locator('.guided-model')).toContainText(turn.example);
            await discuss(page, turn.example, 'Hear the example reply');
            await fits(page);
            await button(turn === chapter.discussion ? 'Next question' : 'Try again').tap();
        }
        await page.getByRole('link', { name: 'Back to chapter' }).tap();
        await expect(words.nth(longest)).toHaveAttribute('data-word-state', 'due');
        await page.reload();
        await expect(words.nth(longest)).toHaveAttribute('data-word-state', 'due');
        await expect(page.getByText('Chapter read', { exact: true })).toBeVisible();
        expect(errors).toEqual([]);
    });
}
