import { test, expect } from '@playwright/test';
import { courses } from '../src/learning/course';
import { initialProfile, modes } from '../src/learning/model';

import { button, cardId, complete, getProfile } from './helpers';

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

for (const [lang, id, attempt, change, word, ipa] of [
    ['fr','bakery-recall-2','le cafe','change e to é','café','/kafe/'],
    ['es','time-recall-1','manana','change n to ñ','mañana','/maˈɲana/']
]) {
    test('compare '+lang+' spelling and pronunciation before retrying a miss', async ({page})=>{
        await page.clock.install();
        await page.setViewportSize({width:320,height:704});
        const profile = {...initialProfile(), saved:[id]};
        await page.addInitScript(({lang,profile})=>{
            localStorage.setItem('lingolift.language',lang);
            localStorage.setItem('lingolift.v1.'+lang,JSON.stringify(profile));
        },{lang,profile});
        await page.goto('/practice/saved');
        await page.locator('#response').fill(attempt);
        await button(page,'Check').click();
        await expect(page.locator('.ll-feedback')).toHaveAttribute('data-result','missed');
        await expect(page.locator('.ll-spelling')).toContainText(change);
        const submitted=page.locator('.ll-reply .sound-word').last();
        await submitted.click();
        const dialog=page.getByRole('dialog');
        await expect(dialog).toBeFocused();
        await page.keyboard.press('Escape');
        await expect(submitted).toBeFocused();
        // The panel can cover the word that triggered it at 320 px.
        // Let a full hover delay pass with the mouse still over that word.
        await page.clock.runFor(550);
        await expect(dialog).toHaveCount(0);
        const model=page.locator('.ll-spelling').getByRole('button',{name:word});
        await model.hover();
        await expect(dialog).toBeVisible();
        await page.keyboard.press('Escape');
        await model.press('Enter');
        await expect(page.getByRole('dialog').locator('.sound-heading')).toContainText(ipa);
        await page.keyboard.press('Escape');
        await button(page,'See results').click();
        await button(page,'Retry 1').click();
        await complete(page,courses[lang].index[id]);
        const record = (await getProfile(page,lang)).records[id];
        expect(record).toMatchObject({misses:1,correct:1,attempts:2});
        expect(JSON.stringify(record)).not.toContain(attempt);
        expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
    });
}

test('the B1 restaurant model joins the pronoun, plays the full correction and maps the elision',async({page})=>{
    const id = 'restaurant-verbs-0';
    const profile = {...initialProfile(), saved:[id]};
    await page.addInitScript(value=>{
        localStorage.setItem('lingolift.v1.fr',JSON.stringify(value));
        Object.defineProperty(window,'speechSynthesis',{ value:undefined });
        const play = HTMLMediaElement.prototype.play;
        HTMLMediaElement.prototype.play = async function() {
            await play.call(this);
            if (this.src.startsWith('blob:')) window.playedModel=this.duration;
        };
    }, profile);
    await page.goto('/practice/saved');
    await expect(page.locator('.ll-passage')).toContainText('J’___ savoir');
    await complete(page,courses.fr.index[id]);
    const solution = page.locator('.ll-solution');
    await expect(solution).toContainText('J’aimerais savoir si ce plat contient du lait.');
    await solution.getByRole('button',{name:'Listen',exact:true}).click();
    await expect.poll(()=>page.evaluate(()=>window.playedModel ?? 0)).toBeGreaterThan(1.5);
    await solution.locator('[data-pronounce="J’aimerais"]').click();
    await expect(page.getByRole('dialog').locator('.sound-heading')).toContainText('ʒ');
    await page.keyboard.press('Escape');
    await button(page,'See results').click();
    expect((await getProfile(page,'fr')).records[id]).toMatchObject({attempts:1,correct:1,assisted:0});
    expect(await page.pageErrors()).toEqual([]);
});
