import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { courses } from '../src/learning/course';
import { initialProfile, DAY } from '../src/learning/model';
import { button, cardId, complete, getProfile } from './helpers';

const start = Date.parse('2026-03-01T10:00:00Z');
const saved = ['bakery-recall-0', 'bakery-build-0', 'bakery-everyday-0', 'bakery-read-0', 'bakery-grammar-0'];

for (const lang of ['fr','es']) {
    test(lang+' distinguishes a retry from due reviews and shows help alongside each answer format', async ({page})=>{
        await page.setViewportSize(lang==='es' ? {width:320,height:740} : {width:1280,height:850});
        await page.clock.setFixedTime(new Date(start));
        await page.addInitScript(({lang,p})=>{
            const key = 'lingolift.v1.'+lang;
            if (localStorage.getItem(key)) return;
            localStorage.setItem('lingolift.language',lang);
            localStorage.setItem(key,JSON.stringify(p));
        },{lang,p:{...initialProfile(),saved}});
        await page.goto('/practice/saved');
        for (const id of saved) {
            await expect(page.locator('.ll-round')).toHaveAttribute('data-card',id);
            await complete(page,courses[lang].index[id]);
            await button(page,id===saved.at(-1) ? 'See results' : 'Next').click();
        }
        await page.goto('/practice/saved');
        await complete(page,courses[lang].index[saved[0]]);
        const before = await getProfile(page,lang);
        expect(before.records[saved[0]].srs.dueDate).toBe(start+DAY);
        expect(before.recent).toHaveLength(saved.length);
        const panel = page.getByRole('region',{name:'After a day'});
        await page.goto('/progress');
        await expect(panel).toContainText('No reviews after a full day yet');
        await page.clock.setFixedTime(new Date(start+DAY));
        await page.goto('/practice/review');
        for (let n=0; n<saved.length; n++) {
            const id = await cardId(page);
            expect(saved).toContain(id);
            const card = courses[lang].index[id];
            if (card.kind==='everyday') {
                await page.locator('#response').fill('Some other wording');
                await button(page,'Check').click();
                await expect(page.locator('.ll-feedback')).toContainText('Compare your wording');
            } else if (card.kind==='grammar') {
                await button(page,'Show answer').click();
            } else if (card.kind==='recall') {
                await page.locator('#response').fill('incorrect');
                await button(page,'Check').click();
            } else await complete(page,card);
            await button(page,n===saved.length-1 ? 'See results' : 'Next').click();
        }
        await page.getByRole('link',{name:'Review progress'}).click();
        const row = label=>panel.locator('.ll-later-row').filter({hasText:label});
        await expect(row('Chose an answer')).toContainText('1 correct · 0 missed · 1 with help');
        await expect(row('Typed an answer')).toContainText('0 correct · 1 missed · 1 to compare');
        await expect(row('Arranged words')).toContainText('1 correct · 0 missed');
        await panel.getByText('How we count reviews').click();
        await expect(panel).toContainText('last 100');
        await page.getByText('Which answers count?').click();
        await page.evaluate(()=>document.fonts.ready);
        expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
        const {violations} = await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
        expect(violations.map(v=>[v.id,v.nodes[0].target])).toEqual([]);
        await button(page,'A2').click();
        await expect(panel).toContainText('No reviews after a full day yet');
        await button(page,'A1').click();
        await expect(row('Typed an answer')).toBeVisible();
        const switcher = page.getByLabel('Learning language');
        await switcher.selectOption(lang==='fr'?'es':'fr');
        await expect(panel).toContainText('No reviews after a full day yet');
        await switcher.selectOption(lang);
        await page.reload();
        await expect(row('Chose an answer')).toBeVisible();
        expect(await page.pageErrors()).toEqual([]);
    });
}
