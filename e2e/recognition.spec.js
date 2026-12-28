import { expect,test } from '@playwright/test';
import { button, getProfile } from './helpers';
import { audit, start } from './recordedExamples';
import { vocabularyList } from '../src/data/vocabulary';
import { preferenceActivities } from '../src/data/preferenceActivities';

const stored=page=>page.evaluate(()=>JSON.parse(localStorage.getItem('frenchApp_progress')));
const click=(page,text)=>button(page,text).click();
const link=(page,name)=>page.getByRole('link',{name,exact:true});

async function answerAll(page,checkAudio=false) {
    const seen=[];
    for (let i=0;i<9;i++) {
        const word=page.locator('.rc-word');
        await expect(page.locator('.rc-progress')).toContainText((i+1)+' of 9');
        const text=await word.locator('strong').innerText();
        const item=vocabularyList.find(w=>w.french===text);
        expect(item,text).toBeDefined();
        seen.push(item);
        const choices=page.locator('.rc-choice');
        await expect(choices).toHaveCount(4);
        const options=await choices.allTextContents();
        expect(options).toContain(item.english);
        if (!i && checkAudio) {
            await click(page,'Hear '+text);
            await expect.poll(()=>page.evaluate(()=>window.played.length)).toBe(1);
            await word.locator('[data-pronounce]').first().click();
            await expect(page.getByRole('dialog',{name:/Pronunciation of/i})).toBeVisible();
            await page.keyboard.press('Escape');
            await expect(word.locator('[data-pronounce]').first()).toBeFocused();
        }
        if(i===1) await click(page,'I’m not sure');
        else await button(page.getByRole('group',{name:'Which meaning fits?'}),
            i?item.english:options.find(o=>o!==item.english)).press('Enter');
        const feedback=page.locator('.rc-feedback');
        await expect(feedback).toBeFocused();
        await expect(feedback).toContainText(item.english);
        await expect(feedback).toContainText(item.example.french);
        await expect(feedback).toContainText(item.example.english);
        if (!i&&checkAudio) {
            await click(page,'Hear '+item.example.french);
            await expect.poll(()=>page.evaluate(()=>window.played.length)).toBeGreaterThan(1);
            await audit(page);
        }
        await click(page,i===8?'Review my answers':'Next word');
    }
    expect(new Set(seen.map(w=>w.category)).size).toBe(9);
    await expect(page.getByRole('heading',{name:'7 of 9 meanings matched'})).toBeVisible();
    await expect(page.locator('main')).toContainText('1 unsure · 1 different choice');
    await expect(page.locator('main details')).toHaveCount(9);
    return seen;
}

test.beforeEach(async({page})=>{
    await page.emulateMedia({reducedMotion:'reduce'});
});
test.afterEach(async({page})=>{
    expect((await page.pageErrors()).map(e=>e.message)).toEqual([]);
});

test('first sample stays visible at phone width, plays words and examples and allows ungraded recall',async({page})=>{
    test.setTimeout(80000);
    await page.setViewportSize({width:320,height:740});
    await start(page,'es','/placement','.rc-word');
    await audit(page);
    const seen=await answerAll(page,true);
    await audit(page);
    await expect.poll(async()=>(await stored(page)).placementComplete).toBe(true);
    const result=(await stored(page)).placementResult;
    expect(result).toMatchObject({kind:'word-recognition',totalQuestions:9,matched:7,unsure:1,accuracy:78});
    expect(result.startingLevel).toBeUndefined();
    await page.locator('main details summary').first().press('Enter');
    await expect(page.locator('main details').first()).toContainText(seen[0].example.french);
    await click(page,'Try from memory');
    const field=page.getByRole('textbox',{name:'French from memory'});
    await expect(page.locator('h2.rc-recall')).toHaveText(seen[1].english);
    await audit(page);
    await click(page,'é');
    await expect(field).toHaveValue('é');
    await field.fill(seen[1].french);
    await field.press('Enter');
    await expect(page.locator('.rc-feedback')).toContainText('Matches the card');
    await click(page,'Next form');
    await expect(page.locator('h2.rc-recall')).toHaveText(seen[0].english);
    await field.fill('autre proposition');
    await click(page,'Check form');
    await expect(page.locator('.rc-feedback')).toContainText('Compare with this card');
    await click(page,'Next form');
    await click(page,'Show model');
    await click(page,'Finish recall');
    await expect(page.locator('main')).toContainText('Try the words another day');
    expect((await stored(page)).placementResult).toEqual(result);
    expect(await page.evaluate(()=>JSON.stringify(localStorage).includes('autre proposition'))).toBe(false);
    expect(await getProfile(page,'fr')).toBeNull();
    expect(await getProfile(page,'es')).toBeNull();
    expect(await page.evaluate(()=>localStorage.getItem('lingolift.language'))).toBe('es');
    const topic=page.locator('main a[href*="flashcards?topic="]');
    await expect(topic).toHaveAttribute('href','/game/flashcards?topic='+seen[1].category);
    await topic.click();
    await expect(page).toHaveURL(new RegExp('topic='+seen[1].category));
});

test('replays keep a previously saved placement and a high game score unchanged',async({page})=>{
    test.setTimeout(75000);
    const previous={accuracy:89,totalQuestions:9,xpAward:990,startingLevel:4,timestamp:1536304994000};
    await page.addInitScript(previous=>localStorage.setItem('frenchApp_progress',JSON.stringify({
        // A returning player at this XP has already collected both level awards.
        unlockedAchievements:['level_5','level_10'],
        placementComplete:true,onboardingComplete:true,xp:9384,placementResult:previous
    })),previous);
    await page.goto('/learn');
    await link(page,'French vocabulary check').click();
    await answerAll(page);
    expect(await stored(page)).toMatchObject({xp:9384,placementResult:previous});
    await click(page,'New sample');
    await expect(page.locator('.rc-progress')).toContainText('1 of 9');
    expect((await stored(page)).placementResult).toEqual(previous);
});

test('onboarding works on a small phone and continues to the vocabulary check without assigning a level',async({page})=>{
    await page.setViewportSize({width:320,height:748});
    await page.goto('/onboarding');
    await expect(page.getByRole('heading',{name:'Choose what to try'})).toBeVisible();
    for(const text of ['Explore Le Quartier','Review Study Session','Try Falling Words']) {
        const item=page.getByRole('button',{name:new RegExp(text)});
        await item.press('Enter');
        await expect(item).toHaveAttribute('aria-pressed','true');
    }
    await audit(page);
    await click(page,'Claim rewards & continue');
    await expect(page.locator('.rc-word')).toBeVisible();
    expect(await stored(page)).toMatchObject({onboardingComplete:true,placementComplete:false});
});

test('activity preferences produce real shortcuts, are editable, and changing a weekly goal is optional',async({page})=>{
    test.setTimeout(75000);
    await page.setViewportSize({width:348,height:740});
    await page.addInitScript(()=>{
        if(!localStorage.getItem('frenchApp_progress')) localStorage.setItem('frenchApp_progress',
            JSON.stringify({weeklyGoal:{sessionsPerWeek:5},xp:312}));
    });
    await page.goto('/learn');
    await link(page,'Practice preferences').click();
    await expect(button(page,'Save preferences')).toBeDisabled();
    await expect(page.locator('.rc-preferences')).toHaveCount(5);
    for(const item of await page.locator('.rc-preferences').all()) await item.locator('button').first().click();
    await expect(button(page,'Save preferences')).toBeEnabled();
    await audit(page);
    await click(page,'Save preferences');
    await expect(page).toHaveURL(/\/learn$/);
    const saved=await stored(page);
    expect(saved.weeklyGoal.sessionsPerWeek).toBe(5);
    expect(saved.learningProfile.preferAudio).toBe(true);
    const links=page.getByRole('heading',{name:'Your shortcuts'}).locator('..');
    for (const row of preferenceActivities(saved.learningProfile)) await expect(links.locator('a[href="'+row.to+'"]')).toContainText(row.title);
    await link(page,'Practice preferences').click();
    await expect(page.locator('.rc-choice[aria-pressed=true]')).toHaveCount(5);
    await expect(page.locator('.rc-preferences')).toHaveCount(5);
    for(const item of await page.locator('.rc-preferences').all()) await item.locator('button').last().click();
    await page.getByRole('checkbox',{name:/3 sessions/}).check();
    await click(page,'Save preferences');
    await expect(page).toHaveURL(/\/learn$/);
    await page.reload();
    await expect(links).toBeVisible();
    const changed=await stored(page);
    expect(changed.weeklyGoal.sessionsPerWeek).toBe(3);
    expect(changed.learningProfile.preferGrammar).toBe(false);
    for (const row of preferenceActivities(changed.learningProfile)) await expect(links.locator('a[href="'+row.to+'"]')).toContainText(row.title);
    await links.locator('a[href*="studio=writing"]').click();
    await expect(page.locator('.studio-scroll')).toContainText('Introduce Yourself');
    expect(await getProfile(page,'fr')).toBeNull();
});
