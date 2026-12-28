import { expect,test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { button, getProfile } from './helpers';
import { courses } from '../src/learning/course';
import { levels } from '../src/learning/model';
import { messagesFor } from '../src/learning/messages/content';
import { chapters } from '../src/learning/messages/festival';

const option = (page,text)=>page.getByRole('link',{name:text});
const field = page=>page.getByRole('textbox');
const panel = page=>page.locator('.fm-comparison');

async function load(page, lang, width) {
    await page.setViewportSize({width,height:784});
    await page.addInitScript(lang=>{
        if (!localStorage.getItem('lingolift.language')) localStorage.setItem('lingolift.language',lang);
        Object.defineProperty(window,'speechSynthesis',{ value:undefined });
        window.clips=[];
        const play=HTMLMediaElement.prototype.play;
        HTMLMediaElement.prototype.play=async function(){
            await play.call(this);
            window.clips.push({duration:this.duration, rate:this.playbackRate, src:this.src.slice(0,5)});
        };
    },lang);
}

async function fits(page) {
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
    expect(await page.pageErrors()).toEqual([]);
}

async function scan(page){
    await page.evaluate(()=>document.fonts.ready);
    const {violations} = await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
    expect(violations.map(v=>[v.id,v.nodes[0].target,v.nodes[0].failureSummary])).toEqual([]);
    await fits(page);
}

for(const lang of ['fr','es']){
    const tasks = messagesFor(courses[lang]);
    test(lang+' receives a message, tries a new reply, hears the example and keeps the first result',async ({page})=>{
        await load(page,lang,lang==='fr'?1220:391);
        const first=tasks[0];
        await page.goto('/practice');
        await option(page,/Festival messages/).click();
        await expect(page.getByRole('heading',{name:chapters.A1})).toBeVisible();
        await expect(page.locator('.fm-envelope')).toHaveCount(4);
        await scan(page);
        await option(page,/Lunch for two/).press('Enter');
        await expect(page.getByText(first.goal)).toBeVisible();
        await expect(button(page,'Check draft')).toBeDisabled();
        await expect(page.locator('.fm-card')).not.toContainText(first.answer);
        await expect(page.locator('.fm-card')).not.toContainText(first.earlier);
        await button(page,'Listen').click();
        await expect.poll(()=>page.evaluate(()=>window.clips.length)).toBe(1);
        await field(page).fill(first.also[0]);
        await button(page,'Check draft').press('Enter');
        await expect(panel(page).getByRole('heading',{name:'You matched an example'})).toBeFocused();
        await expect(panel(page)).toContainText(first.earlier);
        await expect(panel(page)).toContainText(first.reply);
        await button(page.locator('.fm-draft'),'Listen').click();
        await expect.poll(()=>page.evaluate(()=>window.clips.length)).toBe(2);
        await button(page,'Listen slowly').click();
        await expect.poll(()=>page.evaluate(()=>window.clips.length)).toBe(3);
        const clips = await page.evaluate(()=>window.clips);
        expect(clips.every(c=>c.src==='blob:' && c.duration>0.3)).toBe(true);
        expect(clips.at(-1).rate).toBeLessThan(1);
        const word = lang==='fr'?'sandwichs':'sándwiches';
        await page.locator('.fm-model [data-pronounce="'+word+'"]').first().click();
        await expect(page.getByRole('dialog')).toContainText(lang==='fr'?'sɑ̃dwitʃ':'sandwit͡ʃes');
        await page.keyboard.press('Escape');
        await expect(page.getByRole('dialog')).toHaveCount(0);
        await scan(page);
        await option(page,/Next message/).click();
        await expect(page.locator('h1')).toHaveText(tasks[1].title);
        await field(page).fill('Unsaved words');
        await page.getByLabel('Learning language').selectOption(lang==='fr'?'es':'fr');
        await expect(field(page)).toHaveValue('');
        await expect(page.locator('.fm-bubble')).not.toContainText(tasks[1].line);
        await page.getByLabel('Learning language').selectOption(lang);
        await option(page,/Festival messages/).click();
        await expect(page.locator('.fm-banner')).toContainText('1 of 4');
        await page.reload();
        await expect(page.locator('.fm-envelope').first()).toContainText('First draft matched an example');
        const profile = await getProfile(page,lang);
        expect(profile.messages).toEqual({bakery:{first:'matched',finished:true}});
        expect(profile.recent).toEqual([]);
        expect(profile.highest).toBe(0);
        expect(JSON.stringify(profile)).not.toContain(first.also[0]);
    });

    test(lang+' can correct an accent, compare another reply and practise again at 320px',async ({page})=>{
        await load(page,lang,320);
        const task=tasks.find(t=>t.id===(lang==='fr'?'directions':'pharmacy'));
        const omitted=lang==='fr'?'ù':'í';
        const text=task.answer.replace(omitted,lang==='fr'?'u':'i');
        await page.goto('/messages/'+task.id);
        await field(page).fill(text);
        await button(page,'Check draft').click();
        await expect(page.locator('#fm-feedback')).toContainText('Check the accents');
        await expect(field(page)).toHaveValue(text);
        await expect(panel(page)).toHaveCount(0);
        const index=task.answer.indexOf(omitted);
        await field(page).evaluate((input,n)=>input.setSelectionRange(n,n+1),index);
        await button(page,omitted).click();
        await expect(field(page)).toHaveValue(task.answer);
        await button(page,'Check draft').click();
        await expect(panel(page)).toContainText('You matched an example');
        await expect(panel(page)).toContainText('First draft differed in spelling');
        await button(page,'Write again').click();
        await expect(page.locator('#fm-goal')).toBeFocused();
        await field(page).fill('My own private wording');
        await button(page,'Check draft').click();
        await expect(page.locator('#fm-feedback')).toContainText('I can’t check that wording');
        await expect(field(page)).toHaveValue('My own private wording');
        await button(page,'Show example').click();
        await expect(panel(page)).toContainText('Compare your reply');
        await expect(panel(page)).toContainText('Other wording may work');
        const p=await getProfile(page,lang);
        expect(JSON.stringify(p)).not.toContain('private');
        expect(p.messages[task.id]).toEqual({first:'spelling',finished:true});
        await fits(page);
        await page.goto('/progress');
        await button(page,task.level).click();
        const levelsGroup=page.getByRole('group',{name:/practice level/});
        const transition=await levelsGroup.getByRole('button').evaluateAll(nodes=>nodes.map(node=>getComputedStyle(node).transitionProperty));
        expect(transition.some(css=>/background|^all$/.test(css))).toBe(false);
        const results=page.getByRole('region',{name:'Festival messages'});
        await expect(results.locator('div').filter({hasText:'Spelling to check'}).last()).toContainText('1');
        await scan(page);
    });

    test(lang+' separates help and unlisted writing on an advanced message, including after reload',async ({page})=>{
        await load(page,lang,360);
        await page.goto('/messages');
        await button(page,'C2').click();
        await page.locator('.fm-envelope').last().click();
        const task=tasks.at(-1);
        await expect(page.locator('h1')).toHaveText(task.title);
        await button(page,'Translate').click();
        await expect(page.locator('.fm-bubble')).toContainText(task.opening);
        await button(page,'See earlier phrase').click();
        await expect(page.locator('#fm-feedback')).toContainText(task.earlier);
        await button(page,'Get a cue').click();
        await expect(page.locator('#fm-feedback')).toContainText(task.cue);
        await expect(page.locator('.fm-card')).not.toContainText(task.answer);
        await scan(page);
        await page.reload();
        await field(page).fill(task.answer);
        await button(page,'Check draft').click();
        await expect(panel(page)).toContainText('Opened help first');
        await option(page,/All messages/).click();
        await expect(page.locator('h2').first()).toContainText(chapters.C2);
        const other=tasks.at(-2);
        await page.locator('.fm-envelope').nth(2).click();
        await field(page).fill(other.earlier);
        await button(page,'Check draft').click();
        await expect(page.locator('#fm-feedback')).toContainText('phrase from the mission');
        await button(page,'Show example').click();
        await expect(panel(page)).toContainText('First draft left for comparison');
        await expect(panel(page)).toContainText(other.note);
        await fits(page);
        const p=await getProfile(page,lang);
        expect(p.messages).toEqual({mentor:{first:'guided',finished:true},voice:{first:'compare',finished:true}});
        expect(p.recent).toHaveLength(0);
        expect(p.records).toEqual({});
    });

    for (const level of levels) {
        test(lang+' can write all four '+level+' festival replies in sequence',async({page})=>{
            await load(page,lang,lang==='fr'?1024:360);
            const chapter=tasks.filter(t=>t.level===level);
            await page.goto('/messages');
            await button(page,level).click();
            await page.locator('.fm-envelope').first().click();
            for (const [i,task] of chapter.entries()) {
                await expect(page.locator('h1')).toHaveText(task.title);
                await expect(page.locator('.fm-bubble')).toContainText(task.line);
                await field(page).fill(task.answer);
                await button(page,'Check draft').click();
                await expect(panel(page)).toContainText('You matched an example');
                await expect(panel(page)).toContainText(task.reply);
                await expect(panel(page)).toContainText(task.note);
                await fits(page);
                await option(page,i===3?/All messages/:/Next message/).click();
            }
            await expect(page.locator('.fm-banner')).toContainText('4 of 4');
        });
    }
}

test('the festival accepts two spellings for one name and keeps the stressed vowel',async({page})=>{
    await load(page,'es',320);
    await page.goto('/messages/meet');
    await field(page).fill('Me llamo Alex y vivo aquí.');
    await button(page,'Check draft').click();
    await expect(panel(page)).toContainText('You matched an example');
    for (const [word,letter] of [['Alex','A'],['Álex','Á']]) {
        await page.locator('[data-pronounce="'+word+'"]').first().click();
        const dialog=page.getByRole('dialog');
        await expect(dialog.locator('.sound-heading .ipa')).toHaveText('/ˈaleks/');
        await expect(dialog.locator('[data-stress=true] b')).toHaveText(letter);
        const count=await page.evaluate(()=>window.clips.length);
        await dialog.getByRole('button',{name:'Listen',exact:true}).click();
        await expect.poll(()=>page.evaluate(()=>window.clips.length)).toBe(count+1);
        await page.keyboard.press('Escape');
    }
    await fits(page);
});
