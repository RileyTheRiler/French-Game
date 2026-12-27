import { test, expect } from '@playwright/test';
import { courses, followStory } from '../src/learning/course';
import { modes } from '../src/learning/model';

const button = (page,name) => page.getByRole('button',{name,exact:true});
const cardId = page => page.locator('.ll-round').getAttribute('data-card');
const getProfile = (page,lang) => page.evaluate(l => JSON.parse(localStorage.getItem('lingolift.v1.'+l)),lang);

async function complete(page, item, path=0) {
    if (item.kind==='story') {
        const branch=followStory(item,path);
        await page.locator('.ll-choice').filter({hasText:branch.action}).click();
        await expect(page.locator('.ll-passage').last()).toHaveText(branch.scene);
        item=branch;
    }
    if (item.kind==='listen') await button(page,'Read transcript · guided').click();
    if (item.kind==='speak') {
        await button(page,'I practised aloud').click();
    } else if (item.options) {
        const choices=page.locator('.ll-choice');
        const index=(await choices.allTextContents()).findIndex(text=>text.slice(1).trim()===item.answer);
        expect(index, item.id).toBeGreaterThanOrEqual(0);
        await choices.nth(index).click();
    } else if (item.kind==='build') {
        const available=page.locator('.ll-pool button:enabled');
        for (const token of item.answer.split(/\s+/)) {
            const index=(await available.allTextContents()).indexOf(token);
            expect(index).toBeGreaterThanOrEqual(0);
            await available.nth(index).click();
        }
        await button(page,'Check').click();
    } else {
        await page.locator('#response').fill(item.answer);
        await button(page,'Check').click();
    }
    const assisted = ['listen','speak'].includes(item.kind);
    await expect(page.locator('.ll-feedback')).toHaveAttribute('data-result',assisted ? 'guided' : 'correct');
}

for (const lang of ['fr','es']) {
    test.describe(lang+' activities',()=>{
        test.beforeEach(async ({page})=>{
            await page.addInitScript(l=>localStorage.setItem('lingolift.language',l),lang);
            if(lang==='es') await page.setViewportSize({width:375,height:812});
        });

        for(const mode of Object.keys(modes)) {
            if(mode==='review') continue;
            test(mode+' can submit, save and advance', async ({page})=>{
                const errors = [];
                page.on('pageerror',e=>errors.push(e.message));
                await page.goto('/practice/'+mode);
                await expect(page.getByRole('heading',{name:modes[mode][0],exact:true})).toBeVisible();
                const id=await cardId(page);
                const item=courses[lang].index[id];
                if(mode!=='mixed') expect(item.kind).toBe(mode==='falling' ? 'recall' : mode);
                if(mode==='falling') {
                    await button(page,'Pause').click();
                    await button(page,'Resume').click();
                    await button(page,'Untimed').click();
                    await expect(page.getByText('Relaxed mode')).toBeVisible();
                }
                await complete(page,item,lang==='fr'?0:1);
                const record=(await getProfile(page,lang)).records[id];
                if(['listen','speak'].includes(item.kind)) {
                    expect(record.assisted).toBe(1);
                    expect(record.attempts).toBe(0);
                } else expect(record.correct).toBe(1);
                await button(page,'Next').click();
                await expect(page.locator('.ll-round')).not.toHaveAttribute('data-card',id);
                if(mode==='talk') await expect(page.locator('.ll-dialogue-history')).toContainText(item.answer);
                expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
                expect(errors).toEqual([]);
            });
        }

        test('review waits for the due date and separates saved cards from errors',async ({page})=>{
            await page.clock.setFixedTime(new Date('2026-05-01T10:00:00Z'));
            await page.goto('/practice/recall');
            const id=await cardId(page);
            await button(page,'Save for later').click();
            await page.locator('#response').fill('incorrect');
            await button(page,'Check').click();
            await expect(page.locator('.ll-feedback')).toHaveAttribute('data-result','missed');
            await page.goto('/practice/errors');
            await expect(page.locator('.ll-round')).toHaveAttribute('data-card',id);
            await page.goto('/practice/saved');
            await expect(page.locator('.ll-round')).toHaveAttribute('data-card',id);
            await button(page,'Remove saved card').click();
            await page.goto('/practice/review');
            await expect(page.getByRole('heading',{name:'Nothing due yet'})).toBeVisible();
            await page.clock.setFixedTime(new Date('2026-05-01T10:11:00Z'));
            await button(page,'Check again').click();
            await expect(page.locator('.ll-round')).toHaveAttribute('data-card',id);
            await complete(page,courses[lang].index[id]);
            await button(page,'See results').click();
            await expect(page.getByRole('heading',{name:'Practice complete'})).toBeVisible();
            const profile=await getProfile(page,lang);
            expect(profile.saved).toHaveLength(0);
            expect(profile.records[id].correct).toBe(1);
            expect(profile.records[id].misses).toBe(1);
            expect(profile.records[id].srs.dueDate).toBe(Date.parse('2026-05-02T10:11:00Z'));
        });
    });
}
