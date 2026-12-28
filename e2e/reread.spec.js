import { expect,test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { button, cardId, getProfile } from './helpers';
import { courses } from '../src/learning/course';
import { initialProfile, levels } from '../src/learning/model';
import { reread } from '../src/learning/data/reread';
import { readingLabels } from '../src/learning/reading';

for (const [lang,course] of Object.entries(courses)) {
    for (const level of levels) {
        test(lang+' '+level+' · reread all four passages without adding results or changing the review queue',async ({page})=>{
            await page.setViewportSize({width:level==='A1'?320:level==='C2'?390:1080,height:788});
            await page.addInitScript(({lang,profile})=>{
                localStorage.setItem('lingolift.language',lang);
                const key='lingolift.v1.'+lang;
                if (!localStorage.getItem(key)) localStorage.setItem(key,JSON.stringify(profile));
                Object.defineProperty(window,'speechSynthesis',{value:undefined});
                window.clipsPlayed=[];
                const play=HTMLMediaElement.prototype.play;
                HTMLMediaElement.prototype.play=async function(){
                    await play.call(this);
                    window.clipsPlayed.push(this.duration);
                };
            },{lang,profile:{...initialProfile(),level}});
            await page.goto('/practice/read');
            const visited = new Set();
            for (let i=0;i<4;i++) {
                await expect(page.locator('.ll-question')).toBeVisible();
                const item = course.index[await cardId(page)];
                const task = reread[item.unit];
                visited.add(item.id);
                const context=page.locator('.ll-context');
                await expect(context).toContainText(readingLabels[task.primary]);
                expect((await context.textContent()).split(readingLabels[task.primary])).toHaveLength(2);
                const answer = i===0 ? item.options[1] : item.answer;
                await button(page.locator('.ll-options'),answer).click();
                const panel = page.locator('.ll-reread');
                const opening = panel.locator('summary');
                await expect(opening).toHaveText('Read again · '+readingLabels[task.follow]);
                const profile = await getProfile(page,lang);
                expect(profile.recent).toHaveLength(i+1);
                await opening.press('Enter');
                await expect(panel.getByRole('heading',{name:task.question})).toBeVisible();
                await expect(panel.locator('blockquote')).toHaveCount(0);
                if (level==='A1' && i===0) {
                    await button(panel,'Listen').click();
                    await expect.poll(()=>page.evaluate(()=>window.clipsPlayed.at(-1) ?? 0)).toBeGreaterThan(0.5);
                }
                await button(panel.locator('.ll-options'),i===1 ? task.other[0] : task.answer).click();
                const clue=panel.locator('blockquote');
                await expect(clue).toHaveText(task[lang]);
                await expect(clue.locator('[data-pronounce]').first()).toBeVisible();
                await expect(panel.getByRole('heading',{name:i===1?'Look at this clue':'You found it'})).toBeFocused();
                await expect(panel).toContainText(task.why);
                await expect(panel).toContainText(task.answer);
                expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
                if (level==='C2' && i===0) {
                    const scan = await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
                    expect(scan.violations.map(v=>v.id)).toEqual([]);
                }
                expect(await getProfile(page,lang)).toEqual(profile);
                await button(page,i===3?'See results':'Next').click();
            }
            expect(visited.size).toBe(4);
            await page.getByRole('link',{name:'Review progress'}).click();
            await page.getByText('What did I read for?').click();
            await expect(page.locator('.ll-reading dl')).toBeVisible();
            await expect(page.getByRole('meter',{name:'Reading'})).toHaveAttribute('value','3');
            const summary=await page.locator('.ll-reading dd').allTextContents();
            expect(summary.reduce((n,str)=>n+Number(str.split(' ')[2]),0)).toBe(4);
            expect(summary.reduce((n,str)=>n+parseInt(str),0)).toBe(3);
            expect(await page.pageErrors()).toEqual([]);
        });
    }
}
