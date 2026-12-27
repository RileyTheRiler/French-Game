import { expect,test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { button, getProfile } from './helpers';
import { practiceGuide } from '../src/learning/practiceGuide';
import { courses } from '../src/learning/course';
import { levels } from '../src/learning/model';

for (const lang of ['fr','es']) {
    test(lang+' · evidence guide works by keyboard, gives sources and links a mission to a new task',async ({page})=>{
        await page.setViewportSize({width:lang==='fr'?1220:320,height:780});
        const external=[];
        page.on('request',req=>{
            if (/^https:/.test(req.url())) external.push(req.url());
        });
        await page.goto(lang==='fr'?'/practice':'/progress');
        await page.getByLabel('Learning language').selectOption(lang);
        await page.getByRole('link',{name:'How practice works'}).click();
        await expect(page.getByRole('heading',{name:'How practice works'})).toBeVisible();
        const guide=page.locator('.ll-guide');
        const original=await getProfile(page,lang);
        for (const row of practiceGuide) {
            const topic=guide.locator('details').filter({hasText:row.title});
            await topic.locator('summary').press('Enter');
            await expect(topic).toContainText(row.limit);
            await expect(topic.getByRole('link',{name:row.action})).toHaveAttribute('href',row.link);
            for (const [label,address] of row.sources) {
                await expect(topic.getByRole('link',{name:label})).toHaveAttribute('href',address);
            }
        }
        await page.evaluate(()=>document.fonts.ready);
        expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
        const {violations}=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
        expect(violations.map(v=>[v.id,v.nodes[0].target,v.nodes[0].failureSummary])).toEqual([]);
        expect(await getProfile(page,lang)).toEqual(original);
        for (const level of levels) {
            const mission=courses[lang].units.find(unit=>unit.level===level);
            await button(page,level).click();
            await expect(guide.getByRole('link',{name:'Start the mission'})).toHaveAttribute('href','/mission/'+mission.id);
            await expect(guide.getByRole('link',{name:'Write a new reply'})).toHaveAttribute('href','/messages/'+mission.id);
        }
        await guide.getByRole('link',{name:'Write a new reply'}).click();
        await expect(page).toHaveURL('/messages/reviewer');
        await expect(page.getByRole('textbox')).toBeVisible();
        expect(await page.pageErrors()).toEqual([]);
        expect(external).toEqual([]);
    });
}
