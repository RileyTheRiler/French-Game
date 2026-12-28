import { expect,test } from '@playwright/test';
import { button, getProfile } from './helpers';
import { start,audit } from './recordedExamples';
import { vocabularyList as deck } from '../src/data/vocabulary';
import { GRAMMAR_DRILLS,grammarExamples } from '../src/data/grammar';
import { ACHIEVEMENTS } from '../src/data/achievements';

const main=page=>page.locator('main');
const click=(page,text)=>button(page,text).click();
const choices=page=>page.getByRole('group',{name:'Answer choices'});
const progress=page=>page.evaluate(()=>JSON.parse(localStorage.getItem('frenchApp_progress')));
const words=page=>page.evaluate(()=>JSON.parse(localStorage.getItem('frenchApp_vocab')));
const events=async page=>(await words(page)).flatMap(w=>w.reviewHistory??[]);
const points=async page=>{
    const stats=await progress(page);
    return stats.xp-ACHIEVEMENTS.filter(a=>stats.unlockedAchievements.includes(a.id)).reduce((n,a)=>n+a.xpReward,0);
};
const wordFor=async node=>{
    const id=await node.getAttribute('data-word')??await node.getAttribute('data-speed');
    const word=deck.find(w=>w.id===id);
    expect(word,id).toBeDefined();
    return word;
};
async function hear(page,label) {
    const before=await page.evaluate(()=>window.played.length);
    await click(page,label);
    await expect.poll(()=>page.evaluate(()=>window.played.length)).toBe(before+1);
}
async function checkResult(page,mode,score) {
    await expect.poll(async()=>(await progress(page)).focusModeStats[mode].completed).toBe(1);
    await expect.poll(()=>points(page)).toBe(score);
    expect(await getProfile(page,'fr')).toBeNull();
    expect(await getProfile(page,'es')).toBeNull();
}

test.beforeEach(async({page})=>{
    test.setTimeout(80000);
    await page.emulateMedia({reducedMotion:'reduce'});
});
test.afterEach(async({page})=>{
    expect((await page.pageErrors()).map(e=>e.message)).toEqual([]);
});

test('ten grammar prompts give spoken explanations and a review before the next round',async({page})=>{
    await start(page,'es','/focus','h1');
    await expect(main(page).getByRole('link')).toHaveCount(4);
    await audit(page);
    await main(page).getByRole('link',{name:/Grammar practice/}).press('Enter');
    const current=page.locator('[data-turn=grammar]');
    const seen=new Set();
    let missed;
    for(let i=0;i<10;i++) {
        await expect(main(page)).toContainText('Question '+(i+1)+' of 10');
        const id=await current.getAttribute('data-question');
        const drill=GRAMMAR_DRILLS.find(row=>row.id===id);
        seen.add(id);
        const [model,translation,why]=grammarExamples[id];
        if(!i) {
            await audit(page);
            missed=model;
        }
        if(drill.prompt.includes('___')) {
            await expect(current.locator('[lang=fr]').first()).toContainText('blank');
        }
        const label=!i?drill.options.find(o=>o!==drill.answer):drill.answer;
        await button(choices(page),label).press('Enter');
        await expect(current).toContainText(model);
        await expect(current).toContainText(translation);
        await expect(current).toContainText(why);
        if(!i) {
            await expect(current).toContainText('You chose '+label);
            await hear(page,'Hear '+model);
            await audit(page);
        }
        await click(page,'Continue');
    }
    expect(seen.size).toBe(10);
    await expect(main(page)).toContainText('9 of 10 correct without help');
    await expect(page.getByRole('region',{name:'Review examples'})).toContainText(missed);
    await checkResult(page,'grammarHour',90);
    await audit(page);
    await click(page,'New round');
    await expect(main(page)).toContainText('Question 1 of 10');
    await main(page).getByRole('link',{name:'Focus Training',exact:true}).click();
    await expect(main(page)).toContainText('1 round completed');
    await checkResult(page,'grammarHour',90);
});

test('Listening Lab on a narrow phone waits for sound, separates guided words and saves just the independent reviews',async({page})=>{
    await page.setViewportSize({width:320,height:764});
    await start(page,'es','/focus/listeningLab','[data-turn=listen]');
    const current=page.locator('[data-turn=listen]');
    const revisited=[];
    const seen=new Set();
    for(let i=0;i<12;i++){
        await expect(main(page)).toContainText('Question '+(i+1)+' of 12');
        const word=await wordFor(current);
        await expect(choices(page)).toHaveCount(0);
        if(!i) await audit(page);
        if(i===1) {
            await click(page,'Show word · guided');
            await expect(current).toContainText('Guided practice · '+word.french);
        } else await hear(page,'Listen to the word');
        await expect(choices(page).getByRole('button')).toHaveCount(3);
        seen.add(word.id);
        const options=await choices(page).getByRole('button').allTextContents();
        const option=i===2?options.find(o=>o!==word.english):word.english;
        await button(choices(page),option).click();
        await expect(current).toContainText(word.example.french);
        await expect(current).toContainText(word.english);
        if(!i){
            await hear(page,'Hear '+word.example.french);
            await current.locator('[data-pronounce]').first().click();
            await expect(page.getByRole('dialog',{name:/Pronunciation of/})).toBeVisible();
            await page.keyboard.press('Escape');
            await audit(page);
        }
        if(i===1||i===2) revisited.push(word);
        await click(page,'Continue');
    }
    expect(seen.size).toBe(12);
    await expect(main(page)).toContainText('10 of 11 correct without help');
    await expect(main(page)).toContainText('1 with the spelling shown');
    const review=page.getByRole('region',{name:'Review examples'});
    for(const word of revisited) await expect(review).toContainText(word.example.french);
    await expect.poll(async()=>(await events(page)).length).toBe(11);
    const entries=await words(page);
    expect(entries.find(w=>w.id===revisited[0].id).reviewHistory).toHaveLength(0);
    expect(entries.find(w=>w.id===revisited[1].id).reviewHistory[0]).toMatchObject({correct:false,format:'choice'});
    await checkResult(page,'listeningLab',200);
    await audit(page);
    await main(page).getByRole('link',{name:'Try a dictation'}).click();
    await expect(page).toHaveURL(/\/game\/dictation$/);
});

test('audio failure still allows guided practice with no word points',async({page})=>{
    await page.addInitScript(words=>{
        localStorage.setItem('frenchApp_vocab',JSON.stringify(words));
        Object.defineProperty(window,'speechSynthesis',{value:undefined});
        HTMLMediaElement.prototype.play=()=>Promise.reject(new Error('no audio'));
    },deck.slice(0,2));
    await page.goto('/focus/listeningLab');
    for(let i=0;i<2;i++){
        await click(page,'Listen to the word');
        await expect(main(page)).toContainText('Audio unavailable');
        await expect(choices(page)).toHaveCount(0);
        await click(page,'Show word · guided');
        await choices(page).getByRole('button').first().press('Enter');
        await click(page,'Continue');
    }
    await expect(page.getByRole('heading',{name:'Guided practice'})).toBeVisible();
    await checkResult(page,'listeningLab',0);
    expect(await events(page)).toEqual([]);
});

test('sprint pauses on word inspection, keeps the final answer at expiry and reviews missed examples',async({page})=>{
    await page.setViewportSize({width:320,height:740});
    await page.clock.install();
    await start(page,'es','/focus/vocabSprint','h1');
    await click(page,'Start sprint');
    const card=page.locator('[data-speed]');
    const timer=page.getByRole('timer');
    await expect(timer).toBeVisible();
    await card.locator('[data-pronounce]').first().click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await expect(main(page)).toContainText('Clock paused');
    const pausedAt=await timer.textContent();
    await page.clock.fastForward(145000);
    await expect(timer).toHaveText(pausedAt);
    await page.keyboard.press('Escape');
    await click(page,'Resume');
    const missed=await wordFor(card);
    const wrong=(await choices(page).getByRole('button').allTextContents()).find(text=>text!==missed.english);
    await button(choices(page),wrong).click();
    await expect(card).toContainText(missed.english);
    const target=await wordFor(card);
    expect(target.id).not.toBe(missed.id);
    await button(choices(page),target.english).press('Enter');
    await expect(card).toContainText('1 match');
    await page.clock.fastForward(123000);
    await expect(main(page)).toContainText('Time’s up');
    await expect(main(page)).toContainText('1 match · 5 bonus XP');
    await expect(choices(page)).toHaveCount(0);
    await click(page,'Finish round');
    await expect(main(page)).toContainText('1 of 2 choices matched');
    await expect(main(page)).toContainText(missed.example.french);
    await checkResult(page,'vocabSprint',5);
    await hear(page,'Hear '+missed.example.french);
    await audit(page);
    expect(await events(page)).toEqual([]);
});

test('sprint supports twelve untimed prompts and allows finishing a timed round early',async({page})=>{
    await page.clock.install();
    await start(page,'fr','/focus/vocabSprint','h1');
    await audit(page);
    await click(page,'12 prompts without a timer');
    const card=page.locator('[data-speed]');
    await expect(page.getByRole('timer')).toHaveCount(0);
    await page.clock.fastForward(241000);
    for(let i=0;i<12;i++){
        await expect(card).toContainText('Word '+(i+1)+' of 12');
        const word=await wordFor(card);
        if(!i) await audit(page);
        await button(choices(page),word.english).press('Enter');
    }
    await expect(main(page)).toContainText('12 matches · 60 bonus XP');
    await click(page,'Finish round');
    await expect(main(page)).toContainText('Untimed practice');
    await checkResult(page,'vocabSprint',60);
    await click(page,'New round');
    await click(page,'Start sprint');
    const word=await wordFor(card);
    await button(choices(page),word.english).click();
    await click(page,'Pause');
    await click(page,'Finish early');
    await click(page,'Finish round');
    await expect.poll(async()=>(await progress(page)).focusModeStats.vocabSprint.completed).toBe(2);
    await expect.poll(()=>points(page)).toBe(65);
    await click(page,'Back to Focus Training');
    await expect(main(page)).toContainText('2 rounds completed');
});

test('invalid routes and a one-meaning personal deck offer a way out',async({page})=>{
    await page.addInitScript(words=>localStorage.setItem('frenchApp_vocab',JSON.stringify(words)),deck.slice(6,8));
    await page.goto('/focus/typo');
    await expect(page).toHaveURL(/\/focus$/);
    for(const mode of ['listeningLab','vocabSprint']){
        await main(page).locator('a[href="/focus/'+mode+'"]').click();
        await expect(main(page)).toContainText('This round needs two different meanings');
        await audit(page);
        await main(page).getByRole('link',{name:'Focus Training',exact:true}).click();
    }
    await main(page).locator('a[href="/focus/listeningLab"]').click();
    await main(page).getByRole('link',{name:'Try grammar practice'}).click();
    await expect(main(page)).toContainText('Question 1 of 10');
    expect(await points(page)).toBe(0);
});
