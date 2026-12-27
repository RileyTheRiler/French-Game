import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { button } from './helpers';
import { vocabularyList } from '../src/data/vocabulary';
import { DAY } from '../src/learning/model';

const now = Date.parse('2026-03-01T10:00:00Z');
const saved = page=>page.evaluate(()=>JSON.parse(localStorage.getItem('frenchApp_vocab')));
const main = page=>page.getByRole('main');
const report = async (page)=>{
    await page.evaluate(()=>document.fonts.ready);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
    const {violations} = await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
    expect(violations.map(v=>[v.id,v.nodes[0].target,v.nodes[0].failureSummary])).toEqual([]);
    await expect(main(page)).not.toContainText(/fluency|mastery rate|learning velocity|faster than average|AI insights/i);
};

test('a new French collection shows no invented CEFR date, results or learning style',async ({page})=>{
    await page.goto('/french');
    await button(page,'Vocabulary practice history').click();
    await expect(main(page)).toContainText('0 of '+vocabularyList.length+' words');
    await expect(main(page)).toContainText('No dated attempts');
    await report(page);
    await page.getByRole('link',{name:'Your practice plan'}).click();
    await expect(main(page)).toContainText('No topic entries yet');
    await report(page);
    await page.getByRole('link',{name:'Review suggested cards'}).click();
    await expect(button(page,'Reveal translation')).toBeVisible();
    await button(page,'Go back to previous page').click();
    await expect(main(page)).toContainText('Your practice plan');
    expect(await page.pageErrors()).toEqual([]);
});

test('a small screen shows recorded dates, self-ratings and misses, then offers only the selected topic',async ({page})=>{
    await page.setViewportSize({width:320,height:740});
    await page.emulateMedia({reducedMotion:'reduce'});
    await page.clock.setFixedTime(new Date(now));
    const srs = {interval:6,repetition:2,ef:2.5,dueDate:now+5*DAY};
    const words = [
        {...vocabularyList[0],lastPracticed:now,srs,
            reviewHistory:[{timestamp:now,correct:true,format:'self'},{timestamp:now-DAY,correct:false}]},
        {...vocabularyList[1],snoozeUntil:now+DAY},
        vocabularyList.find(w=>w.category==='food'),vocabularyList.find(w=>w.category==='animals')
    ];
    await page.addInitScript(words=>{
        if(localStorage.getItem('frenchApp_vocab')) return;
        localStorage.setItem('frenchApp_vocab',JSON.stringify(words));
        localStorage.setItem('frenchApp_progress',JSON.stringify({
            xp:30000,
            errorPatterns:{b1:{count:5}},
            categoryStats:{basics:{correct:0,attempts:5,totalResponseTime:2},food:{correct:5,attempts:5}}
        }));
    },words);
    await page.goto('/mastery');
    await expect(main(page)).toContainText('1 of 4 words');
    await expect(main(page)).toContainText('Self-rated cards');
    await expect(main(page)).toContainText('Other or older entries');
    await page.getByText('Dates and attempt counts').click();
    await expect(main(page).locator('time')).toHaveCount(2);
    await report(page);
    await page.getByRole('link',{name:'Your practice plan'}).click();
    await expect(main(page)).toContainText('Try again · Basics');
    await expect(main(page)).toContainText('0 of 5');
    await expect(main(page)).toContainText('5 recorded misses');
    await expect(button(page,'Hear bonjour')).toBeVisible();
    await report(page);
    await page.getByRole('link',{name:'Practise Basics'}).click();
    await expect(button(page,'Hear pronunciation for bonjour')).toBeVisible();
    await button(page,'Reveal translation').click();
    await button(page,'Good').click();
    await expect(main(page)).toContainText('You reviewed 1 card');
    await expect.poll(async ()=>(await saved(page))[0].reviewHistory.length).toBe(3);
    const updated = (await saved(page))[0];
    expect(updated.srs).toEqual(srs);
    expect(updated.reviewHistory[0]).toMatchObject({early:true,format:'self'});
    await button(page,'Return to practice plan').click();
    await expect(main(page)).toContainText('1 of 6');
    await page.getByRole('link',{name:'See vocabulary history'}).click();
    await page.getByText('Dates and attempt counts').click();
    await expect(main(page)).toContainText('2 attempts');
    expect(await page.pageErrors()).toEqual([]);
});
