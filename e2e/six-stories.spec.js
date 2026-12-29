import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { recordingCheck } from '../scripts/recording-check.mjs';
import { STORIES } from '../src/data/stories';
import { ACHIEVEMENTS } from '../src/data/achievements';
import { calculateRewards } from '../src/utils/rewardSystem';
import { button } from './helpers';
import { enlargeText } from './reading';
import { startBook, cover, readBook, savedBookStats } from './six-stories';

test.use({viewport:{width:340,height:740},reducedMotion:'reduce'});
test.afterEach(async ({page})=>expect(await page.pageErrors()).toEqual([]));

async function library(page,xp=0) {
    await page.addInitScript(value=>{
        Object.defineProperty(window,'speechSynthesis',{value:undefined});
        if(!localStorage.getItem('frenchApp_progress')) {
            localStorage.setItem('frenchApp_progress',JSON.stringify({xp:value}));
        }
    },xp);
    await page.goto('/game/story');
    await expect(cover(page,STORIES[0])).toBeEnabled();
}

for(const [index,story] of STORIES.entries()) {
    test('French library · '+story.title+' · hearing, proof and a changed detail',async ({page})=>{
        await library(page,400);
        const before = await savedBookStats(page);
        const listen = await recordingCheck(page,'fr');
        const retry = index % 2 === 1;
        await readBook(page,story,listen,retry);
        const earned = calculateRewards('story',{
            baseXp:story.xpReward, length:story.content.length,
            difficulty:['','Beginner','Intermediate','Advanced'][story.level],
            quizPerfect:!retry
        });
        await expect.poll(async()=> (await savedBookStats(page)).storiesCompleted).toBe(1);
        const stats = await savedBookStats(page);
        const bonus = ACHIEVEMENTS.filter(a=>stats.unlockedAchievements.includes(a.id))
            .reduce((total,a)=>total+a.xpReward,0);
        expect(stats.xp-bonus-400).toBe(earned.xp);
        expect(stats.perfectQuizzes).toBe(Number(!retry));
        expect(stats.coins-before.coins).toBe(earned.coins);
        await page.reload();
        await expect(cover(page,story)).toBeEnabled();
        expect((await savedBookStats(page)).storiesCompleted).toBe(1);
    });
}

test('the two open books come first, browsing a word leaves the answer available',async({page})=>{
    await library(page);
    const buttons=page.locator('[data-book]');
    await expect(buttons).toHaveCount(6);
    for(let i=0;i<2;i++)await expect(buttons.nth(i)).toBeEnabled();
    for(let i=2;i<6;i++)await expect(buttons.nth(i)).toBeDisabled();
    await expect(buttons.nth(1)).toHaveAttribute('data-book','story5');
    await buttons.first().press('Enter');
    const passage=page.locator('[data-passage]');
    const coffee=passage.locator('[data-pronounce="café"]').first();
    await coffee.hover();
    const panel=page.getByRole('dialog',{name:/Pronunciation of/});
    await expect(panel).toContainText('coffee');
    await coffee.press('Enter');
    await page.keyboard.press('ArrowLeft');
    await expect(panel).toContainText('some');
    await page.keyboard.press('Escape');
    await expect(passage.locator('[data-pronounce="du"]')).toBeFocused();
    await button(page,'Check understanding').click();
    await button(page,'Sounds').click();
    const answer=button(page,'Du café');
    await answer.locator('[data-pronounce="café"]').click();
    await expect(panel).toContainText('/kafe/');
    await page.keyboard.press('Escape');
    await expect(answer).toBeEnabled();
    await button(page,'Done').click();
    await answer.click();
    await expect(button(page,'Finish reading')).toBeVisible();
    await button(page,'Go back to previous page').click();
    await expect(buttons.first()).toBeFocused();
    await buttons.nth(1).click();
    await expect(page.locator('main')).toContainText('samedi');
    expect((await savedBookStats(page)).storiesCompleted).toBe(0);
});

test('both notices stay below the actions on a phone and all three words retain who misses whom',async({page})=>{
    await library(page,400);
    const letter=STORIES[5];
    await startBook(page,letter);
    const passage=page.locator('[data-passage]');
    const panel=page.getByRole('dialog',{name:/Pronunciation of/});
    await passage.locator('[data-pronounce="tu"]').click();
    for (const word of ['tu','me','manques']) {
        if(word!=='tu')await page.keyboard.press('ArrowRight');
        await expect(panel).toHaveAccessibleName('Pronunciation of '+word);
        await expect(panel).toContainText('tu me manques · I miss you');
    }
    await page.keyboard.press('Escape');
    await button(page,'Check understanding').click();
    await button(page,letter.quiz.correctAnswer).click();
    await button(page,'Finish reading').click();
    const notices=page.locator('[data-reading-notices]');
    await expect(notices).toContainText('Story Scholar');
    await expect(notices).toContainText('Quiz Whiz');
    await button(page,'Show an example').click({timeout:1800});
    const back=button(page,'Back to Library');
    const link=await back.boundingBox();
    expect((await notices.boundingBox()).y).toBeGreaterThanOrEqual(link.y+link.height-1);
    const {violations}=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
    expect(violations).toEqual([]);
    await back.click();
    await expect(cover(page,letter)).toBeFocused();
});

test('Sounds and the reading controls fit at 200% text with extra spacing', async({page})=>{
    await page.setViewportSize({width:320,height:688});
    await library(page,400);
    await enlargeText(page,'[data-book="story1"]');
    async function fits() {
        const clipped = await page.locator('.collection-nav *,header *,main *').evaluateAll(elements=>
            elements.filter(el=>{
                if (el.closest('svg,.sr-only')) return false;
                const box = el.getBoundingClientRect();
                return box.width > 0 && (box.left < -2 || box.right > innerWidth+2 ||
                    (el.clientWidth > 0 && el.scrollWidth > el.clientWidth + 2));
            }).map(el=>[el.tagName,el.textContent.slice(0,25)]));
        expect(clipped).toEqual([]);
    }
    await fits();
    await startBook(page,STORIES[5]);
    await fits();
    await button(page,'Check understanding').click();
    await button(page,'Fatigué').click();
    await button(page,'Review passage').click();
    await fits();
    await button(page,'Try again').click();
    await button(page,'Triste mais heureux').click();
    await fits();
    await button(page,'Finish reading').click();
    await button(page,'Show an example').click();
    await fits();
});

test('a beginner can open the two level 1 books from the original menu',async({page})=>{
    await page.goto('/french');
    const libraryLink=page.getByRole('button').filter({has:page.getByRole('heading',{name:'Story Mode',exact:true})});
    await expect(libraryLink).toBeEnabled();
    await libraryLink.click();
    await expect(page).toHaveURL(/\/game\/story$/);
    await startBook(page,STORIES[4]);
    await button(page,'Go back to previous page').click();
    await startBook(page,STORIES[0]);
    await button(page,'Go back to previous page').click();
    await expect(cover(page,STORIES[1])).toBeDisabled();
    expect((await savedBookStats(page)).xp).toBe(0);
});
