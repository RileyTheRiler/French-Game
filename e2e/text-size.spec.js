import { test, expect } from '@playwright/test';
import { playroomWords } from '../src/learning/data/first';
import { button } from './helpers';
import { enlargeText } from './reading';

test.use({viewport:{width:320,height:724},hasTouch:true,reducedMotion:'reduce'});

async function fits(page) {
    expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
}

test('large text keeps all six levels and all four destinations in reach', async({page})=>{
    await page.goto('/practice');
    await page.getByLabel('Learning language').selectOption('es');
    await enlargeText(page);
    const levels=page.getByRole('group',{name:'Spanish practice level'});
    await expect(levels.getByRole('button')).toHaveText(['A1','A2','B1','B2','C1','C2']);
    await expect(page.getByRole('navigation',{name:'Main'}).getByRole('link')).toHaveCount(4);
    for (const width of [1280,971,801,800,568,390,320]) {
        await page.setViewportSize({width,height:724});
        await fits(page);
        const outside=await page.evaluate(()=>{
            const rect=selector=>document.querySelector(selector).getBoundingClientRect();
            const header=rect('.ll-header'), group=rect('.ll-levels'), nav=rect('.ll-nav');
            const bottomMenu=getComputedStyle(document.querySelector('.ll-nav')).position==='fixed';
            const problems=[];
            const targets=document.querySelectorAll('.ll-brand,.ll-language,.ll-nav a,.ll-levels button');
            for (const node of targets) {
                const limits=node.closest('.ll-levels')?group:node.closest('.ll-nav')&&bottomMenu?nav:header;
                const r=node.getBoundingClientRect();
                if (r.left<Math.max(0,limits.left)-1 || r.right>Math.min(innerWidth,limits.right)+1 ||
                    r.top<limits.top-1 || r.bottom>limits.bottom+1 || node.scrollWidth>node.clientWidth+1)
                    problems.push(node.textContent);
            }
            if (bottomMenu && parseFloat(getComputedStyle(document.querySelector('.ll-main')).paddingBottom)<nav.height)
                problems.push('menu covers the end of the page');
            return problems;
        });
        expect(outside,'viewport '+width).toEqual([]);
    }
    const c2=levels.getByRole('button',{name:'C2'});
    await c2.tap();
    await expect(c2).toHaveAttribute('aria-pressed','true');
    await page.getByRole('link',{name:'Progress',exact:true}).tap();
    await expect(page).toHaveURL(/\/progress$/);
});

test('large text shows the selected chapter and keeps the partner cover in view',async({page})=>{
    await page.goto('/story/A1');
    await enlargeText(page);
    await page.getByLabel('Story chapter').selectOption('C2');
    const current=page.locator('.story-selector > span');
    await expect(current).toContainText('C2');
    expect(await current.evaluate(el=>el.scrollWidth-el.clientWidth)).toBeLessThanOrEqual(1);
    await fits(page);
    await page.goto('/stickers/together');
    await enlargeText(page);
    await expect(page.locator('.pt-label')).toBeVisible();
    await fits(page);
});

for (const lang of ['fr','es']) {
    test('the enlarged picture prompt stays above every toy in '+lang,async({page})=>{
        await page.goto('/');
        await page.getByLabel('Learning language').selectOption(lang);
        await enlargeText(page);
        for (const word of playroomWords(lang)) {
            await expect(page.locator('.ll-bubble strong')).toHaveText(word.answer);
            await fits(page);
            const clear=await page.locator('.ll-playroom').evaluate(room=>{
                const box=room.getBoundingClientRect();
                const bubble=room.querySelector('.ll-bubble').getBoundingClientRect();
                const toys=room.querySelectorAll('.ll-toy .prop');
                return bubble.left>=box.left-1 && bubble.right<=box.right+1 && toys.length===3 &&
                    [...toys].every(toy=>toy.getBoundingClientRect().top>=bubble.bottom-1);
            });
            expect(clear,word.answer).toBe(true);
            // Look at the next picture without finishing the five-word outing.
            await page.locator('.ll-toy:not([aria-label="'+word.meaning+'"])').first().tap();
            await button(page,'Next').tap();
        }
    });
}
