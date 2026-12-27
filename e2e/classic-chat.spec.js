import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { button } from './helpers';
import { SCENARIOS } from '../src/data/conversationScenarios';
import { CONVERSATION_PROMPTS } from '../src/data/conversationPrompts';
import { examples } from '../src/utils/ConversationAnalyzer';

const saved=page=>page.evaluate(()=>JSON.parse(localStorage.getItem('frenchApp_progress')));
const fits=async page=>expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
const selectCard=(page,title)=>page.getByText(title,{exact:true}).click();
const log=page=>page.getByRole('log');
const freeInput=page=>page.getByLabel('Write a reply in French');
const input=page=>page.getByLabel('Reply in French',{exact:true});

test.beforeEach(async({page})=>{
    await page.addInitScript(()=>{
        Object.defineProperty(window,'speechSynthesis',{value:undefined});
        const play=HTMLMediaElement.prototype.play;
        window.clipsPlayed=[];
        HTMLMediaElement.prototype.play=async function(){
            await play.call(this);
            window.clipsPlayed.push(this.duration);
        };
    });
    await page.emulateMedia({reducedMotion:'reduce'});
});

for(const scene of SCENARIOS) {
    test('French scene · '+scene.title,async({page})=>{
        await page.setViewportSize({width:360,height:780});
        const errors=[];
        page.on('pageerror',err=>errors.push(err.message));
        await page.goto('/game/conversation');
        await selectCard(page,scene.title);
        await expect(log(page)).toContainText(scene.initialMessage);
        await fits(page);
        let node=scene.nodes.start;
        const before=(await saved(page)).conversationsCompleted;
        while(!node.end) {
            const option=node.options[0];
            await input(page).fill(option.text);
            await input(page).press('Enter');
            node=scene.nodes[option.nextNode];
            await expect(log(page)).toContainText(node.message);
        }
        await expect(page.getByText(/Scenario complete!/)).toBeVisible();
        await fits(page);
        await expect.poll(async()=>(await saved(page)).conversationsCompleted).toBe(before+1);
        await button(page,'Choose Another Scenario').click();
        await expect(page.getByRole('heading',{name:'Conversation Practice'})).toBeVisible();
        expect(errors).toEqual([]);
    });
}

test('the classic bakery keeps corrections editable and cancels an old reply on exit',async({page})=>{
    await page.clock.install();
    await page.setViewportSize({width:320,height:710});
    await page.goto('/game/conversation');
    await selectCard(page,'At the Bakery');
    await log(page).getByRole('button',{name:'Listen'}).first().click();
    await expect.poll(()=>page.evaluate(()=>window.clipsPlayed.length)).toBe(1);
    await input(page).fill('Je voudrais deux baguettes, s’il vous plaît.');
    await input(page).press('Enter');
    await expect(log(page)).toContainText('Edit your reply');
    await expect(input(page)).toHaveValue('Je voudrais deux baguettes, s’il vous plaît.');
    await expect(log(page)).not.toContainText('Autre chose');
    await page.getByRole('button',{name:'Donne-moi du pain.'}).click();
    const feedback=page.getByRole('dialog',{name:'Learning Moment'});
    await expect(feedback).toContainText('stranger');
    const term=feedback.locator('[data-pronounce="voudrais"]');
    await term.click();
    const inspector=feedback.getByRole('dialog',{name:'Pronunciation of voudrais'});
    await expect(inspector).toBeVisible();
    await button(inspector,'Listen').click();
    await expect.poll(()=>page.evaluate(()=>window.clipsPlayed.length)).toBeGreaterThan(1);
    await page.keyboard.press('Escape');
    await expect(inspector).toHaveCount(0);
    await expect(term).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await expect(log(page)).toContainText('pain de campagne');
    await input(page).fill('Pardon. Je voudrais une baguette.');
    await input(page).press('Enter');
    await expect(log(page)).toContainText('Autre chose');
    await fits(page);
    await input(page).fill('Non merci.');
    await button(page,'Send reply').click();
    await expect(log(page)).toContainText('Un euro vingt');
    await input(page).fill('Voilà. Merci beaucoup !');
    // Quit in the same browser task as submission. A separate Playwright
    // command can arrive after the 400 ms reply on a busy test machine.
    const leave=await button(page,'Go back to previous page').elementHandle();
    await button(page,'Send reply').evaluate((send,exit)=>{
        send.click();
        send.click();
        exit.click();
    },leave);
    await selectCard(page,'Ordering a Coffee');
    await page.clock.fastForward(500);
    await expect(page.getByRole('button',{name:/Show Options/})).toBeVisible();
    await expect(log(page)).not.toContainText('Bonne journée');
    expect((await saved(page)).conversationsCompleted).toBe(0);
});

for(const prompt of CONVERSATION_PROMPTS){
    test('French free chat · '+prompt.title,async({page})=>{
        const errors=[];
        page.on('pageerror',err=>errors.push(err.message));
        if(prompt.difficulty!=='Advanced') await page.setViewportSize({width:360,height:780});
        await page.goto('/game/free-chat');
        await button(page,prompt.difficulty).click();
        await selectCard(page,prompt.title);
        await expect(log(page)).toContainText(prompt.starterMessages[0].text);
        await expect(button(page,'Helpful Vocabulary')).toBeVisible();
        await fits(page);
        const phrase=examples[prompt.expectedTopics[0]];
        await freeInput(page).fill(phrase);
        await freeInput(page).press('Enter');
        await expect(log(page)).toContainText(phrase);
        await expect(log(page).getByRole('button',{name:'Listen'})).toHaveCount(2);
        await log(page).getByRole('button',{name:'Listen'}).last().click();
        await expect.poll(()=>page.evaluate(()=>window.clipsPlayed.length)).toBe(1);
        await freeInput(page).fill('Au revoir !');
        await button(page,'Send message').click();
        await expect(freeInput(page)).toHaveCount(0);
        await button(page,'Review conversation').click();
        await expect(page.getByRole('heading',{name:'Conversation review'})).toBeVisible();
        await expect(page.getByRole('listitem').filter({hasText:prompt.expectedTopics[0]}).first()).toBeVisible();
        await expect(page.getByText('Fluency',{exact:true})).toHaveCount(0);
        await fits(page);
        await page.getByRole('button',{name:/Claim .* XP/}).click();
        await expect(page.getByRole('heading',{name:'Free Conversation'})).toBeVisible();
        await expect.poll(async()=>(await saved(page)).conversationsCompleted).toBe(1);
        const after=await saved(page);
        expect(after.conversationStats).toMatchObject({avgFluency:0,avgAccuracy:0});
        expect(after.conversationHistory[0].metrics.turns).toBe(2);
        expect(JSON.stringify(after.conversationHistory)).not.toContain(phrase);
        expect(errors).toEqual([]);
    });
}

test('mobile accent keys, a correction, word sounds and retry stay in the selected chat',async({page})=>{
    await page.setViewportSize({width:320,height:680});
    await page.goto('/game/free-chat');
    await selectCard(page,'Ordering at a Café');
    await button(page,'àéç French Accents').click();
    await freeInput(page).fill('La caf');
    await freeInput(page).press('End');
    await button(page,'é').click();
    await expect(freeInput(page)).toHaveValue('La café');
    await freeInput(page).press('Enter');
    await expect(log(page)).toContainText('masculine article');
    await log(page).locator('[data-pronounce="café"]').first().click();
    await expect(page.getByRole('dialog')).toContainText('/kafe/');
    await page.keyboard.press('Escape');
    await fits(page);
    await button(page,'Review conversation').click();
    await expect(page.getByText('Worth a second look')).toBeVisible();
    await expect(page.getByText(/masculine article/)).toBeVisible();
    await button(page,'Practice again').click();
    await expect(log(page)).not.toContainText('masculine article');
    await expect(freeInput(page)).toHaveValue('');
    expect((await saved(page)).conversationsCompleted).toBe(0);
});

for(const [route,title] of [['/game/conversation','At the Bakery'],['/game/free-chat','Meeting Someone New']]){
    test('WCAG with the chat open · '+title,async({page})=>{
        await page.goto(route);
        await selectCard(page,title);
        await expect(log(page)).toBeVisible();
        await page.evaluate(()=>document.fonts.ready);
        const {violations}=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
        expect(violations.map(v=>[v.id,...v.nodes.slice(0,3).map(n=>[n.target,n.failureSummary])])).toEqual([]);
    });
}
