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
    await expect(main(page)).toContainText('2 marked Hard or better · 20 XP');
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
    await expect(q).toContainText('Clock paused');
    const before = await q.getByRole('timer').textContent();
    await page.clock.fastForward(40000);
    await expect(q.getByRole('timer')).toHaveText(before);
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

test('Falling Words catches accents, freezes on pause and reviews each missed word with audio', async ({
    page
}) => {
    test.setTimeout(90000);
    await seed(page, ['f5']);
    await page.clock.install();
    await page.goto('/game/falling-words');
    const input = page.getByRole('textbox', { name: 'Type the matching French word' });
    await expect(input).toBeVisible();
    await page.clock.fastForward(4800);
    await expect(page.locator('[data-drop]')).toContainText('coffee');
    await input.fill('cafe');
    await expect(main(page)).toContainText('Check the accents.');
    await input.fill('café');
    await expect(input).toHaveValue('');
    await expect(page.getByText(/Score: [1-9]/)).toBeVisible();
    await page.clock.fastForward(6200);
    await expect(page.locator('[data-drop]')).toHaveCount(1);
    await click(page, 'Pause');
    await expect(main(page)).toContainText('1 word caught');
    const heading = page.getByRole('heading', { name: 'Game paused' });
    await expect(heading).toBeFocused();
    const left = await main(page)
        .getByText(/s left/)
        .innerText();
    await page.clock.fastForward(140000);
    await expect(main(page)).toContainText(left);
    await button(page, 'Resume').press('Enter');
    await expect(input).toBeVisible();
    await page.clock.fastForward(36000);
    await page.keyboard.press('Escape');
    await expect(heading).toBeVisible();
    const reviews = page.getByRole('region', { name: 'Missed words' });
    await expect(reviews).toContainText('coffee');
    await hear(page, 'café');
    await reviews.locator('[data-pronounce]').first().click();
    await expect(page.getByRole('dialog')).toContainText('café');
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await click(page, 'Resume');
    await expect(input).toBeVisible();
    await page.clock.fastForward(125000);
    await expect(page.getByRole('heading', { name: "Time's Up!" })).toBeVisible();
    await expect(reviews.locator('[data-pronounce]')).toHaveCount(1);
    await scan(page);
    const records = await saved(page);
    expect(records[0].reviewHistory.map((r) => r.grade)).toEqual(expect.arrayContaining([1, 4]));
    await button(page, 'Return to Menu').press('Enter');
    await expect(page).toHaveURL(/\/french$/);
});

test('Falling Words keeps cards separate on phones, offers spoken prompts, and preserves time between modes', async ({
    page
}) => {
    test.setTimeout(90000);
    await seed(page, ['b1', 'o2', 'f5', 'f9', 't2', 'b4', 'c3', 'v5']);
    await page.addInitScript(() =>
        localStorage.setItem(
            'frenchApp_fw_ghost',
            JSON.stringify([
                { time: 0, score: 0 },
                { time: 5000, score: 21 }
            ])
        )
    );
    await page.clock.install();
    await page.goto('/game/falling-words');
    const timer = page.getByRole('timer');
    await expect(timer).toBeVisible();
    const chips = page.locator('[data-drop]');
    for (let i = 0; i < 5; i++) await page.clock.fastForward(4100);
    await expect.poll(() => chips.count()).toBeGreaterThan(1);
    const boxes = await chips.evaluateAll((nodes) =>
        nodes
            .map((n) => {
                const { top, bottom, left, right } = n.getBoundingClientRect();
                return { top, bottom, left, right };
            })
            .sort((a, b) => a.top - b.top)
    );
    for (const [i, b] of boxes.entries()) {
        expect(b.left).toBeGreaterThanOrEqual(0);
        expect(b.right).toBeLessThanOrEqual(320);
        if (i) expect(b.top).toBeGreaterThan(boxes[i - 1].bottom);
    }
    await click(page, 'Compete against your previous run');
    await expect(page.getByText('Previous score 21')).toBeVisible();
    await click(page, 'Compete against your previous run');
    await click(page, 'Listen then Type');
    await expect(chips).toHaveCount(1);
    await expect(chips.locator('[aria-label="Spoken word"]')).toBeVisible();
    await expect.poll(() => sound(page)).toBeGreaterThan(0);
    const before = await sound(page);
    await click(page, 'Replay');
    await expect.poll(() => sound(page)).toBeGreaterThan(before);
    await scan(page);
    const left = await timer.innerText();
    await click(page, 'Time Attack · switch to Zen Mode');
    await expect(timer).toHaveCount(0);
    await page.clock.fastForward(125000);
    await expect(chips).toHaveCount(1);
    await click(page, 'Zen Mode · switch to Time Attack');
    const seconds = (text) => text.split(':').reduce((n, x) => n * 60 + Number(x), 0);
    const remaining = seconds(await timer.innerText());
    expect(remaining).toBeLessThanOrEqual(seconds(left));
    expect(remaining).toBeGreaterThan(seconds(left) - 6);
    await click(page, 'Pause');
    await click(page, 'Finish round');
    await expect(main(page)).toContainText('Round complete');
    await button(page, 'Play Again').press('Enter');
    await expect(timer).toHaveText(/1:(30|29)/);
    await expect(page.getByRole('region', { name: 'Missed words' })).toHaveCount(0);
    await expect(page.getByText('Score: 0', { exact: true })).toBeVisible();
});

test('Falling Words draws each step at the intended position as a phone keyboard resizes the track', async ({page}) => {
    await seed(page, ['b1', 'o2', 'f5', 'f9', 't2', 'b4', 'c3', 'v5'], {
        difficultySettings: { learnerType: 'scholar', showHints: true, hintDelay: 0 }
    });
    await page.clock.install();
    await page.goto('/game/falling-words');
    await expect(page.getByRole('timer')).toBeVisible();
    const board = page.getByRole('group', {name:'Falling words', exact:true});
    const chips = board.locator('[data-drop]');
    for (let i=0;i<5;i++) await page.clock.fastForward(4100);
    await expect.poll(() => chips.count()).toBeGreaterThan(1);
    for (const height of [740, 900, 600, 915, 475, 860, 530]) {
        await page.setViewportSize({width:320,height});
        await page.clock.fastForward(300);
        const positions = await board.evaluate(el => {
            const track=el.getBoundingClientRect();
            return Array.from(el.querySelectorAll('[data-drop]'), item => {
                const {top, bottom, height}=item.getBoundingClientRect();
                const fraction=parseFloat(item.style.top)/100;
                return {
                    top:top-track.top, bottom:bottom-track.top,
                    intended:fraction*(track.height-height), trackHeight:track.height
                };
            }).sort((a,b)=>a.top-b.top);
        });
        expect(positions.length).toBeGreaterThan(0);
        for (const [i, box] of positions.entries()) {
            expect(Math.abs(box.top-box.intended)).toBeLessThan(1);
            expect(box.top).toBeGreaterThanOrEqual(-0.02);
            expect(box.bottom).toBeLessThanOrEqual(box.trackHeight+0.02);
            if(i) expect(box.top).toBeGreaterThan(positions[i-1].bottom);
        }
    }
});

test('Falling Words offers a playable alternative when all French words are snoozed', async ({ page }) => {
    await seed(page, [{ ...vocabularyList[0], snoozeUntil: Date.now() + 86400000 }]);
    await page.goto('/game/falling-words');
    await expect(main(page)).toContainText('No words available');
    await expect(page.getByRole('timer')).toHaveCount(0);
    await click(page, 'Play course words');
    await expect(page).toHaveURL(/\/practice\/falling$/);
    await expect(main(page)).toContainText('Falling Words');
});

test('Falling Words accepts a matching transcript only while the same prompt is on screen', async ({ page }) => {
    test.setTimeout(90000);
    await seed(page, ['f5']);
    await page.addInitScript(() => {
        window.SpeechRecognition = class {
            start() {
                window.recognizer = this;
            }
            abort() {
                this.onend?.();
            }
        };
        window.speak = (transcript) => {
            const active = window.recognizer;
            active.onresult({ results: [[{ transcript }]] });
            active.onend();
        };
    });
    await page.clock.install();
    await page.goto('/game/falling-words');
    const input = page.getByRole('textbox', { name: 'Type the matching French word' });
    await expect(input).toBeVisible();
    await expect(main(page)).toContainText('speech service');
    await page.clock.fastForward(4800);
    await expect(page.locator('[data-drop]')).toContainText('coffee');
    await input.fill('ca');
    await click(page, 'Speak the word');
    await page.evaluate(() => window.speak('pain'));
    await expect(main(page)).toContainText('Try again');
    await expect(input).toHaveValue('ca');
    await click(page, 'Speak the word');
    await page.clock.fastForward(36000);
    await expect(page.locator('[data-drop]')).toContainText('coffee');
    await page.evaluate(() => window.speak('Café.'));
    await expect(page.getByText('Score: 0')).toBeVisible();
    await expect(input).toHaveValue('ca');
    await click(page, 'Speak the word');
    await page.evaluate(() => window.speak('Café.'));
    await expect(main(page)).toContainText('Caught!');
    await expect(page.getByText(/Score: [1-9]/)).toBeVisible();
    await expect(input).toHaveValue('');
    await expect.poll(async () => (await saved(page))[0].reviewHistory.length).toBe(2);
    await fits(page);
});

test('Falling Words ignores a cancelled transcript after resuming the same drop', async ({page}) => {
    await seed(page,['f5']);
    await page.addInitScript(()=>{
        window.takes=[];
        window.SpeechRecognition=class {
            start(){ window.takes.push(this); }
            abort(){ this.aborted=true; this.onend?.(); }
            say(){ this.onresult?.({results:[[{transcript:'Café.'}]]}); }
        };
    });
    await page.clock.install();
    await page.goto('/game/falling-words');
    const input=page.getByRole('textbox',{name:'Type the matching French word'});
    await expect(input).toBeVisible();
    await page.clock.fastForward(4800);
    await expect(page.locator('[data-drop]')).toContainText('coffee');
    await input.fill('caf');
    await click(page,'Speak the word');
    await click(page,'Pause');
    await click(page,'Resume');
    await click(page,'Speak the word');
    await page.evaluate(()=>window.takes[0].say());
    await expect(input).toHaveValue('caf');
    await expect(page.getByText('Score: 0')).toBeVisible();
    await click(page,'Cancel dictation');
    expect(await page.evaluate(()=>window.takes.map(t=>t.aborted))).toEqual([true,true]);
    await click(page,'Speak the word');
    await page.evaluate(()=>window.takes[1].say());
    await expect(input).toHaveValue('caf');
    await page.evaluate(()=>window.takes[2].say());
    await expect(main(page)).toContainText('Caught!');
    await expect(input).toHaveValue('');
    await expect.poll(async ()=>(await saved(page))[0].reviewHistory.length).toBe(1);
    await fits(page);
});
