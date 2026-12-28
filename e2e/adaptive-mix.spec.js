import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { courses } from '../src/learning/course';
import { initialProfile, DAY } from '../src/learning/model';
import { seedMix, mixProfile } from './mix';
import { getProfile, cardId, button, complete } from './helpers';

const getPlan=page=>page.getByRole('region',{name:'Your next mix'});
const getWhy=page=>page.locator('.mix-reason');
async function fits(page) {
    await page.evaluate(()=>document.fonts.ready);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
    const {violations}=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
    expect(violations.map(v=>[v.id,v.nodes[0].target])).toEqual([]);
}
for(const [lang,other] of [['fr','es'],['es','fr']]){
    test(lang+' gives separate listening and repair suggestions with a reason on each card',async({page})=>{
        await page.setViewportSize(lang==='es'?{width:320,height:739}:{width:1320,height:857});
        const seed=await seedMix(page,lang);
        await page.goto('/practice');
        const plan=getPlan(page);
        await expect(plan).toContainText('Try A2');
        await expect(plan).toContainText('Try B2');
        await expect(plan.locator('li').first()).toContainText('1 of 3 correct at B1');
        await expect(plan.locator('li').last()).toContainText('4 of 4 correct at B1');
        await expect(page.locator('.ll-suggest')).toHaveAttribute('href','/practice/fix');
        await plan.locator('summary').focus();
        await page.keyboard.press('Enter');
        await expect(plan.getByText(/at least three cards/)).toBeVisible();
        await fits(page);
        await page.getByLabel('Learning language').selectOption(other);
        await expect(plan.locator('li')).toHaveCount(0);
        await expect(plan).toContainText('New cards start at A1');
        await expect(plan.getByRole('link',{name:'A1 only'})).toHaveCount(0);
        await page.getByLabel('Learning language').selectOption(lang);
        await page.goto('/progress');
        await expect(plan.locator('li')).toHaveCount(2);
        await plan.getByRole('link',{name:'Start my mix'}).click();
        const why=getWhy(page);
        await why.locator('summary').focus();
        await page.keyboard.press('Space');
        await expect(why).toContainText('Spot & repair');
        await expect(why).toContainText('1 of 3 correct at B1');
        await expect(why).toContainText('simpler');
        await fits(page);
        expect(await getProfile(page,lang)).toEqual(seed);
        const item=courses[lang].index[await cardId(page)];
        expect(item).toMatchObject({level:'A2',kind:'fix'});
        await complete(page,item);
        await expect(why).toHaveCount(0);
        await button(page,'Next').click();
        await expect(why).toHaveCount(1);
        await expect(why.locator('summary')).toBeVisible();
        await expect(why).not.toHaveAttribute('open','');
        await why.locator('summary').click();
        await expect(why).toContainText('harder');
        const listen=courses[lang].index[await cardId(page)];
        expect(listen).toMatchObject({kind:'listen',level:'B2'});
        await button(page,'Listen').click();
        await page.locator('.ll-choice').filter({hasText:listen.answer}).first().click();
        await expect(page.locator('.ll-feedback')).toHaveAttribute('data-result','correct');
        await button(page,'Next').click();
        await why.locator('summary').click();
        await expect(why).toContainText('last try');
        const after=await getProfile(page,lang);
        expect(after).toMatchObject({level:'B1',keepLevel:true,highest:3,position:3});
        expect(after.records[listen.id]).toMatchObject({correct:1,assisted:0});
        expect(await getProfile(page,other)).toBe(null);
        expect(await page.pageErrors()).toEqual([]);
    });
    test(lang+' can practise at just one level without losing reviews elsewhere or transferring the choice',async({page})=>{
        const start=Date.now();
        const p=mixProfile(lang,start);
        const advanced=courses[lang].bank.find(i=>i.level==='C2' && i.kind==='build');
        const record={unit:advanced.unit,level:'C2',kind:advanced.kind,skill:advanced.skill,attempts:1,correct:1,streak:1,
            solved:true,latest:'correct',misses:0,last:start-DAY,srs:{dueDate:start-1}};
        p.records[advanced.id]=record;
        await page.addInitScript(({lang,p})=>{
            const key='lingolift.v1.'+lang;
            if (localStorage.getItem(key))return;
            localStorage.setItem('lingolift.language',lang);
            localStorage.setItem(key,JSON.stringify(p));
        },{lang,p});
        await page.goto('/practice');
        const plan=getPlan(page);
        await expect(page.locator('.ll-suggest')).toHaveAttribute('href','/practice/review');
        await plan.getByRole('link',{name:'B1 only'}).click();
        const ids=[];
        for(let i=0;i<8;i++){
            const id=await cardId(page);
            const item=courses[lang].index[id];
            expect(item.level).toBe('B1');
            ids.push(id);
            await expect(getWhy(page).locator('summary')).toContainText('B1 only');
            await complete(page,item);
            await button(page,i===7?'See results':'Next').click();
        }
        expect(new Set(ids).size).toBe(8);
        const saved=await getProfile(page,lang);
        expect(saved.records[advanced.id]).toEqual(record);
        expect(saved).toMatchObject({level:'B1',highest:3,keepLevel:true});
        if(await page.getByRole('button',{name:/Retry/}).count()){
            await page.getByRole('button',{name:/Retry/}).click();
            await expect(getWhy(page)).toHaveCount(0);
        }
        await page.goto('/practice/mixed');
        await expect(page.locator('.ll-round')).toHaveAttribute('data-card',advanced.id);
        await getWhy(page).locator('summary').click();
        await expect(getWhy(page)).toContainText('due for review');
        await expect(getWhy(page).locator('summary')).not.toContainText('only');
        await page.getByLabel('Learning language').selectOption(other);
        await expect(page.locator('.ll-kicker')).toContainText(initialProfile().level);
        expect(await getProfile(page,lang)).toEqual(saved);
    });
}
