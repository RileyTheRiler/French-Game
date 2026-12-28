import { test, expect } from '@playwright/test';
import { start, hear, audit, simulatedMicrophone } from './recordedExamples';
import { button, getProfile } from './helpers';
import { scenesFor } from '../src/learning/relay/content';

const press=(page,name)=>button(page,name).click();
const target=(page,answers)=>page.locator('.relay-action')
    .filter({hasText:answers[0].label}).filter({hasText:answers[1].label});

function identify(scene,texts,field='line') {
    return scene.details.map(detail=>detail.options.find(choice=>texts.includes(choice[field])));
}

async function entry(page,lang,scene,width=940) {
    await page.setViewportSize({width,height:780});
    await start(page,lang,'/relay/'+scene.id,'.relay-menu');
    await expect(page.locator('.relay-ticket')).toContainText(scene.title);
    await expect(page.locator('.relay-scene')).toHaveCount(6);
    await expect(page.locator('.relay-scene[aria-current]')).toContainText(scene.title);
}

async function read(page,location) {
    await press(location,'Show text');
    await expect(location.locator('.relay-transcript')).toBeVisible();
    return location.locator('.relay-transcript').textContent();
}

async function noGrade(page) {
    expect(await getProfile(page,'fr')).toBeNull();
    expect(await getProfile(page,'es')).toBeNull();
}

test.afterEach(async({page})=>{
    expect((await page.pageErrors()).map(e=>e.message)).toEqual([]);
});

for (const lang of ['fr','es']) {
    const scenes=scenesFor(lang);
    for(const [index,scene] of scenes.entries()) {
        test(lang+' solo · '+scene.id+' · ask about the missing constraint, confirm the answer and repair a mix-up',async({page})=>{
            await entry(page,lang,scene,[391,980,425,720,320,1170][index]);
            await press(page,'Play solo');
            const messages=page.locator('.relay-message');
            const questions=page.locator('.relay-question');
            await expect(questions).toHaveCount(0);
            await hear(page,messages.first());
            await expect(questions).toHaveCount(2);
            const first=await read(page,messages.first());
            const given=scene.details.findIndex(d=>d.options.some(o=>o.line===first));
            expect(given).toBeGreaterThan(-1);
            const same=questions.filter({hasText:scene.details[given].question});
            const other=questions.filter({hasText:scene.details[1-given].question});
            await press(same,'Ask');
            await expect(page.getByRole('status')).toContainText('confirms the first detail');
            await expect(button(page,scene.action)).toHaveCount(0);
            await hear(page,other);
            await other.locator('summary').click();
            await expect(other).toContainText(scene.details[1-given].meaning);
            await press(other,'Ask');
            await expect(messages).toHaveCount(2);
            await hear(page,messages.last(),true);
            const second=await read(page,messages.last());
            await press(messages.last(),'Hide text');
            await expect(messages.last().locator('.relay-transcript')).toHaveCount(0);
            await expect(button(page,scene.action)).toBeEnabled();
            await hear(page,messages.last());
            await read(page,messages.last());
            const answers=identify(scene,[first,second]);
            await press(page,scene.action);
            await expect(page.locator('.relay-action')).toHaveCount(4);
            const wrong=scene.details[0].options.find(o=>o!==answers[0]);
            await target(page,[wrong,answers[1]]).click();
            await expect(page.locator('.relay-repair')).toHaveText(new RegExp('Check '+scene.details[0].name.toLowerCase()));
            await expect(page.locator('.relay-repair')).toBeFocused();
            await press(page,'Check a detail');
            await expect(messages.last()).toContainText(second);
            await press(page,scene.action);
            await target(page,answers).click();
            await expect(page.locator('.relay-success')).toContainText(scene.outcome);
            await page.getByText('Compare with the original request').click();
            await expect(page.locator('details')).toContainText(first);
            await expect(page.locator('details')).toContainText(second);
            await noGrade(page);
            await press(page,'New request');
            await expect(messages).toHaveCount(1);
            await expect(page.locator('.relay-transcript')).toHaveCount(0);
            await expect(questions).toHaveCount(0);
        });
    }

    test(lang+' pair · keep requests private through six scenes and let players clarify and switch roles',async({page})=>{
        test.setTimeout(100000);
        await entry(page,lang,scenes[0],lang==='fr'?360:1040);
        for (const [i,scene] of scenes.entries()) {
            await expect(page.locator('.relay-ticket')).toContainText(scene.title);
            await press(page,'Play together');
            const instructions=page.locator('.relay-instruction>p');
            const goals=await instructions.allTextContents();
            expect(goals).toHaveLength(2);
            const answers=identify(scene,goals,'goal');
            const hide=async()=>{
                await press(page,'Cover and pass');
                await expect(page.locator('.relay-pass')).toContainText('Pass to the listener');
                await expect(instructions).toHaveCount(0);
                await press(page,'I’m the listener');
                const visible=await page.locator('main').textContent();
                for (const answer of scene.details.flatMap(detail=>detail.options)) {
                    expect(visible).not.toContain(answer.goal);
                    expect(visible).not.toContain(answer.line);
                }
            };
            await page.locator('.relay-instruction summary').last().click();
            await hear(page,page.locator('.relay-instruction').last());
            await hide();
            await expect(button(page,'I have both details')).toHaveCount(0);
            await press(page,'Ask in my own words');
            await press(page,'Pass back to speaker');
            await expect(page.locator('.relay-pass')).toContainText('Pass to the speaker');
            await press(page,'I’m the speaker');
            await expect(instructions).toHaveText(goals);
            await hide();
            await press(page,'Ask again');
            await button(page,'Use this question').first().click();
            await press(page,'I have both details');
            await target(page,answers).click();
            await expect(page.locator('.relay-success')).toContainText(scene.outcome);
            if(i===0) {
                await press(page,'Swap roles');
                await expect(instructions).toHaveCount(2);
                const swapped=identify(scene,await instructions.allTextContents(),'goal');
                expect(swapped).not.toEqual(answers);
                await hide();
                await press(page,'Ask in my own words');
                await press(page,'I have both details');
                await target(page,swapped).click();
            }
            if(i<5) await page.getByRole('link',{name:'Next scene'}).click();
        }
        await noGrade(page);
        await page.getByRole('link',{name:'Explore the story'}).click();
        await expect(page).toHaveURL(/\/story$/);
    });
}

test('phone word inspection and keyboard support in all roles, including the narrowest board',async({page})=>{
    const scene=scenesFor('fr')[4];
    await entry(page,'fr',scene,320);
    await audit(page);
    await button(page,'Play together').press('Enter');
    const words=page.locator('.relay-instruction>p');
    const answers=identify(scene,await words.allTextContents(),'goal');
    await audit(page);
    await button(page,'Cover and pass').press('Enter');
    await audit(page);
    await button(page,'I’m the listener').press('Enter');
    await audit(page);
    await button(page,'Ask in my own words').press('Enter');
    await button(page,'I have both details').press('Enter');
    await audit(page);
    const card=target(page,answers);
    await press(page,'Word sounds');
    await card.locator('[data-pronounce]').first().click();
    const sounds=page.getByRole('dialog',{name:/Pronunciation of/i});
    await expect(sounds).toBeVisible();
    await hear(page,sounds);
    await page.keyboard.press('Escape');
    await expect(page.locator('.relay-action')).toHaveCount(4);
    await expect(card).toBeFocused();
    await press(page,'Inspecting words');
    await card.press('Enter');
    await expect(page.locator('.relay-success')).toBeVisible();
    await audit(page);
});

test('missing audio offers text, switching languages clears private instructions and keeps the selected scene',async({page})=>{
    const scene=scenesFor('es')[2];
    await page.route('**/speech/*.bin',route=>route.abort());
    await entry(page,'es',scene,385);
    await press(page,'Play solo');
    await press(page,'Listen');
    await expect(page.locator('.relay-transcript')).toBeVisible();
    await audit(page);
    await press(page,'Exit round');
    await press(page,'Play together');
    await expect(page.locator('.relay-instruction')).toHaveCount(2);
    await page.getByLabel('Learning language').selectOption('fr');
    await expect(page.locator('.relay-instruction')).toHaveCount(0);
    await expect(page.locator('.relay-ticket')).toContainText(scene.title);
    await expect(page.locator('h1')).toHaveText('Festival relay');
    await noGrade(page);
});

test('a follow-up recording ends on leaving the scene and never changes proficiency',async({page})=>{
    await simulatedMicrophone(page);
    const scene=scenesFor('es')[0];
    await entry(page,'es',scene);
    await press(page,'Play together');
    const answers=identify(scene,await page.locator('.relay-instruction>p').allTextContents(),'goal');
    await press(page,'Cover and pass');
    await press(page,'I’m the listener');
    await press(page,'Ask in my own words');
    await press(page,'I have both details');
    await target(page,answers).click();
    await press(page,'Record a reply');
    await press(page,'Stop');
    const clip=page.getByLabel('Your recorded reply');
    await expect(clip).toHaveAttribute('src',/^blob:/);
    const url=await clip.getAttribute('src');
    await page.getByRole('link',{name:'Next scene'}).click();
    await expect.poll(()=>page.evaluate(url=>window.revoked.includes(url),url)).toBe(true);
    await expect.poll(()=>page.evaluate(()=>window.take.getTracks().every(t=>t.readyState==='ended'))).toBe(true);
    await noGrade(page);
});
