import { Buffer } from 'node:buffer';
import { readFileSync } from 'node:fs';
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { button } from './helpers';
import { ACHIEVEMENTS } from '../src/data/achievements';
import { BRANCHING_STORIES } from '../src/data/branchingStories';
import { GRADED_READERS } from '../src/data/gradedReaders';
import { passageText } from '../src/data/passage';

// Collection achievements are credited separately on the first book and
// the second ending. The activity itself should pay exactly once.
function baseXP(stats) {
    return (
        stats.xp -
        ACHIEVEMENTS.filter((a) => stats.unlockedAchievements.includes(a.id)).reduce(
            (sum, a) => sum + a.xpReward,
            0
        )
    );
}
const saved = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('frenchApp_progress')));
const fits = async (page) =>
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
const open = (page, item) => page.locator('main button').filter({ hasText: item.title }).first().click();
const back = (page) => button(page, 'Go back to previous page').click();
const storyRoute = '/game/branching-story';
const passage = (page) => page.locator('[data-passage]');

test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.addInitScript(() => {
        Object.defineProperty(window, 'speechSynthesis', { value: undefined });
        const play = HTMLMediaElement.prototype.play;
        window.played = [];
        HTMLMediaElement.prototype.play = async function () {
            await play.call(this);
            if (this.src.startsWith('blob:')) window.played.push([this.duration, this.playbackRate]);
        };
    });
});

async function listen(page, name) {
    const count = await page.evaluate(() => window.played.length);
    await button(page, name).click();
    await expect.poll(() => page.evaluate(() => window.played.length)).toBe(count + 1);
    return page.evaluate(() => window.played.at(-1));
}

async function accessible(page) {
    await page.evaluate(() => document.fonts.ready);
    const { violations } = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();
    expect(violations.map((v) => [v.id, ...v.nodes.slice(0, 3).map((n) => [n.target, n.failureSummary])])).toEqual(
        []
    );
}

async function finishBook(page, book) {
    await expect(passage(page)).toHaveText(passageText(book.content));
    await fits(page);
    await button(page, 'Check understanding').click();
    for (const [i, quiz] of book.comprehension.entries()) {
        await expect(page.locator('main h3')).toHaveText(quiz.question);
        await fits(page);
        await button(page.locator('main'), quiz.correctAnswer).click();
        await button(page, i + 1 === book.comprehension.length ? 'Finish reading' : 'Next question').click();
    }
    await button(page, 'Return to library').click();
}

test('three endings of dix play in context and alone at phone width', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto('/sounds');
    const words = page.locator('.ll-examples > div [data-pronounce=dix]');
    const dialog = page.getByRole('dialog', { name: 'Pronunciation of dix' });
    const durations = [];
    for (const [index, ipa] of ['dis', 'di', 'diz'].entries()) {
        await words.nth(index).click();
        await expect(dialog.locator('.sound-heading')).toContainText('/' + ipa + '/');
        await expect(dialog.locator('.pair').last()).toContainText(['/s/', 'silent', '/z/'][index]);
        const count = await page.evaluate(() => window.played.length);
        await button(dialog, 'Listen').click();
        await expect.poll(() => page.evaluate(() => window.played.length)).toBe(count + 1);
        const duration = await page.evaluate(() => window.played.at(-1)[0]);
        if (index) {
            const [alone] = await listen(page, 'Word alone');
            expect(alone).toBe(durations[0]);
            expect(duration).toBeGreaterThan(alone);
        }
        durations.push(duration);
        await fits(page);
        await page.keyboard.press('Escape');
    }
});

test('tap a gloss, move to its neighbour, listen slowly and review without losing the question', async ({
    page
}) => {
    await page.setViewportSize({ width: 340, height: 750 });
    await page.goto('/reading-room');
    await button(page, 'Enfants').click();
    await page.getByLabel('Reading level').selectOption('B2');
    await button(page, 'Clear filters').click();
    await open(page, GRADED_READERS[0]);
    const word = passage(page).locator('[data-pronounce=lapin]');
    await word.hover();
    const panel = page.getByRole('dialog', { name: /Pronunciation of/ });
    await expect(panel).toContainText('rabbit');
    await word.click();
    await expect(panel).toContainText('/lapɛ̃/');
    await page.keyboard.press('ArrowRight');
    await expect(panel).toContainText('white');
    await page.keyboard.press('Escape');
    await button(page, 'Normal speed').click();
    const [duration, rate] = await listen(page, 'Listen to passage');
    expect(duration).toBeGreaterThan(4);
    expect(rate).toBeLessThan(1);
    await button(page, 'Check understanding').click();
    await listen(page, 'Listen to question');
    await listen(page, 'Listen to option 2');
    await button(page, 'Gris').click();
    await expect(button(page, 'Gris')).toBeDisabled();
    await button(page, 'Review passage').click();
    await expect(passage(page)).toContainText('lapin');
    await button(page, 'Hide passage').click();
    await button(page, 'Try again').click();
    await button(page, 'Blanc').click();
    await button(page, 'Next question').click();
    await button(page, 'Des carottes').click();
    await button(page, 'Finish reading').click();
    await expect(page.locator('main')).toContainText('1 of 2 on the first try');
    const stats = await saved(page);
    expect(stats.readingRoomProgress.petit_lapin.score).toBe(1);
    await button(page, 'Read again').click();
    await finishBook(page, GRADED_READERS[0]);
    expect(baseXP(await saved(page))).toBe(baseXP(stats));
    await fits(page);
});

for (const [i, book] of GRADED_READERS.entries()) {
    test('read and check · ' + book.title, async ({ page }) => {
        if (i % 2 === 0) await page.setViewportSize({ width: 320, height: 690 });
        const errors = [];
        page.on('pageerror', (err) => errors.push(err.message));
        await page.goto('/reading-room');
        await open(page, book);
        await finishBook(page, book);
        const stats = await saved(page);
        expect(stats.readingRoomProgress[book.id]).toMatchObject({
            completed: true,
            score: book.comprehension.length
        });
        expect(baseXP(stats)).toBe(book.xpReward);
        expect(errors).toEqual([]);
    });
}

function allPaths(story, id = story.startNode, history = []) {
    const scene = story.nodes[id];
    const path = [...history, id];
    if (scene.type === 'ending') return [path];
    const next = scene.choices?.map((c) => c.nextNode) ?? [scene.onCorrect];
    return next.flatMap((target) => allPaths(story, target, path));
}

async function unlock(page) {
    await page.addInitScript(() => {
        if (!localStorage.getItem('frenchApp_progress')) localStorage.setItem('frenchApp_progress', '{"xp":125}');
    });
}

const selectChoice = (page, text) =>
    page.getByRole('group', { name: 'Story choices' }).locator('button').filter({ hasText: text }).first().click();

for (const story of BRANCHING_STORIES) {
    for (const [i, choice] of story.nodes[story.startNode].choices.entries()) {
        test(story.title + ' · ' + choice.nextNode + ' · all paths and rewards', async ({ page }) => {
            test.setTimeout(120000);
            const errors = [];
            page.on('pageerror', (err) => errors.push(err.message));
            page.on('console', (msg) => {
                if (msg.type() === 'error') errors.push(msg.text().slice(0, 240));
            });
            if (i === 0) await page.setViewportSize({ width: 320, height: 720 });
            await unlock(page);
            await page.goto(storyRoute);
            await open(page, story);
            const paths = allPaths(story).filter((path) => path[1] === choice.nextNode);
            let xp = 125;
            const found = new Set();
            for (const path of paths) {
                let bonus = 0;
                for (const [n, id] of path.entries()) {
                    const scene = story.nodes[id];
                    if (scene.content) await expect(passage(page)).toHaveText(passageText(scene.content));
                    await fits(page);
                    if (scene.type === 'ending') {
                        if (!found.has(id)) xp += scene.xpReward + bonus;
                        found.add(id);
                        await expect(page.locator('main h3')).toHaveText(scene.title);
                        const stats = await saved(page);
                        expect(baseXP(stats)).toBe(xp);
                        expect(stats.branchingStoriesProgress[story.id]).toMatchObject({
                            endings: [...found],
                            history: [],
                            currentNode: null
                        });
                    } else if (scene.type === 'quiz') {
                        await button(page, scene.correctAnswer).click();
                        await expect(page.locator('main')).toContainText(scene.feedback.correct);
                        bonus += scene.xpBonus;
                        await button(page, 'Continue').click();
                    } else {
                        await selectChoice(page, scene.choices.find((c) => c.nextNode === path[n + 1]).text);
                    }
                }
                await button(page, 'Play again').click();
            }
            expect(errors).toEqual([]);
        });
    }
}

test('collection checkpoint, narration, returning to a scene and correction before an ending', async ({
    page
}) => {
    const story = BRANCHING_STORIES[1];
    await page.goto(storyRoute);
    await expect(page.locator('main button').filter({ hasText: BRANCHING_STORIES[0].title })).toBeDisabled();
    await open(page, story);
    await listen(page, 'Listen to choice 1');
    await selectChoice(page, story.nodes.start.choices[0].text);
    await listen(page, 'Listen to passage');
    await back(page);
    await page.reload();
    await open(page, story);
    await expect(passage(page)).toHaveText(passageText(story.nodes.cheese_stand.content));
    await button(page, 'Previous scene').click();
    await selectChoice(page, story.nodes.start.choices[1].text);
    await selectChoice(page, story.nodes.fruit_stand.choices[0].text);
    const quiz = story.nodes.buy_strawberries;
    await button(
        page,
        quiz.options.find((o) => o !== quiz.correctAnswer)
    ).click();
    await expect(page.locator('main')).toContainText(quiz.feedback.incorrect);
    await button(page, 'Try again').click();
    await button(page, quiz.correctAnswer).click();
    await button(page, 'Continue').click();
    await expect(page.locator('main h3')).toHaveText(story.nodes.ending_healthy.title);
    await button(page, 'Return to stories').click();
    await open(page, story);
    await expect(passage(page)).toHaveText(passageText(story.nodes.start.content));
});

for (const [path, item] of [
    ['/reading-room', GRADED_READERS[0]],
    [storyRoute, BRANCHING_STORIES[1]]
]) {
    test('WCAG · ' + path, async ({ page }) => {
        await page.goto(path);
        await expect(page.locator('main button').filter({ hasText: item.title })).toBeVisible();
        await accessible(page);
        await open(page, item);
        await expect(passage(page)).toBeVisible();
        await accessible(page);
        if (path === '/reading-room') {
            await button(page, 'Check understanding').click();
            await button(page, 'Gris').click();
            await accessible(page);
        }
    });
}

test('silent, pronounced and linking s in plus each play the displayed form', async ({page}) => {
    await page.setViewportSize({width:320,height:695});
    await page.goto('/sounds');
    // Two different MP3s can have the same duration. Check the actual
    // audio data against the correct catalog entry.
    await page.evaluate(() => {
        const create = URL.createObjectURL;
        URL.createObjectURL = blob => { window.currentExample = blob; return create(blob); };
    });
    const frSpeech=JSON.parse(readFileSync('src/learning/data/fr-speech.json','utf8'));
    const checkClip=async key=>{
        const [pack,start,length]=frSpeech.clips[key];
        const expected=readFileSync('public/speech/'+frSpeech.files[pack]).subarray(start,start+length);
        const played=await page.evaluate(async () => Array.from(new Uint8Array(await window.currentExample.arrayBuffer())));
        expect(Buffer.from(played).equals(expected),key).toBe(true);
    };
    const words=page.locator('.ll-examples > div [data-pronounce=plus]');
    const dialog=page.getByRole('dialog',{name:'Pronunciation of plus'});
    await expect(words).toHaveCount(3);
    for(const [index,ipa] of ['ply','plys','plyz'].entries()) {
        const word=words.nth(index);
        const row=word.locator('xpath=ancestor::p/..');
        const count=await page.evaluate(()=>window.played.length);
        await button(row,'Listen').click();
        await expect.poll(()=>page.evaluate(()=>window.played.length)).toBe(count+1);
        await checkClip(['plus tôt','à plus !','plus utile'][index]);
        await word.click();
        await expect(dialog.locator('.sound-heading')).toContainText('/'+ipa+'/');
        await expect(dialog.locator('.pair').last()).toContainText(['silent','/s/','/z/'][index]);
        await button(dialog,'Listen').click();
        await expect.poll(()=>page.evaluate(()=>window.played.length)).toBe(count+2);
        await checkClip(['plus','à plus !','plus utile'][index]);
        await fits(page);
        await page.keyboard.press('Escape');
    }
});

test('French endings and clothing labels keep their own sounds at phone width', async ({page})=>{
    await page.setViewportSize({width:320,height:704});
    await page.goto('/sounds');
    await expect(page.getByRole('heading',{name:'Listen for the second c'})).toBeVisible();
    const dialog=page.getByRole('dialog');
    for(const [word,sound,ipa] of [['convainc','silent','kɔ̃vɛ̃'],['convaincre','/k/','kɔ̃vɛ̃kʁ']]) {
        await page.locator('.ll-examples [data-pronounce="'+word+'"]').click();
        await expect(dialog.locator('.sound-heading')).toContainText('/'+ipa+'/');
        await expect(dialog.locator('.pair').nth(4)).toContainText(sound);
        const prior=await page.evaluate(()=>window.played.length);
        await button(dialog,'Listen').click();
        await expect.poll(()=>page.evaluate(()=>window.played.length)).toBe(prior+1);
        await fits(page);
        await page.keyboard.press('Escape');
    }
    const input=page.getByRole('textbox',{name:'Look up a French word'});
    for(const [word,ipa] of [['gourmet','guʁmɛ'],['S','ɛs'],['s’il','sil'],['M','ɛm'],['L','ɛl']]) {
        await input.fill(word);
        await input.press('Enter');
        await expect(page.locator('.ll-lookup .sound-heading')).toContainText('/'+ipa+'/');
        await expect(page.locator('.ll-lookup').getByText(/On clothing labels/)).toHaveCount(word.length===1?1:0);
        const prior=await page.evaluate(()=>window.played.length);
        await button(page.locator('.ll-lookup'),'Listen').click();
        await expect.poll(()=>page.evaluate(()=>window.played.length)).toBe(prior+1);
    }
    await accessible(page);
    await fits(page);
});
